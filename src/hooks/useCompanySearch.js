import { useMemo, useState } from 'react';
import Fuse from 'fuse.js';
import {
  FUSE_OPTIONS,
  MAX_FUSE_SCORE,
  MIN_QUERY_LENGTH,
  SEARCH_DEBOUNCE_MS,
  compactCinQuery,
  hasSearchableContent,
  isCinLikeQuery,
  normalizeQuery,
} from '../utils/searchConfig';
import { normalizeSearchText, stripLegalTokens } from '../utils/csvParser';
import { PAGE_SIZE } from '../utils/constants';
import { useDebounce } from './useDebounce';

function sortEntries(entries, sortBy) {
  if (sortBy === 'relevance') {
    return entries;
  }

  const copy = [...entries];
  copy.sort((a, b) => {
    const itemA = a.item;
    const itemB = b.item;

    switch (sortBy) {
      case 'name_asc':
        return (itemA.name || '').localeCompare(itemB.name || '');
      case 'name_desc':
        return (itemB.name || '').localeCompare(itemA.name || '');
      case 'capital_desc':
        return itemB.paidUpCapital - itemA.paidUpCapital;
      case 'capital_asc':
        return itemA.paidUpCapital - itemB.paidUpCapital;
      case 'incorporated_desc':
        return (itemB.incorporated || '').localeCompare(itemA.incorporated || '');
      case 'incorporated_asc':
        return (itemA.incorporated || '').localeCompare(itemB.incorporated || '');
      default:
        return 0;
    }
  });
  return copy;
}

function getExactMatchRank(item, normalizedQuery) {
  if (!normalizedQuery) return 3;
  if (item.searchName === normalizedQuery) return 0;
  if (item.searchOldName === normalizedQuery) return 1;
  if (item.searchName.startsWith(normalizedQuery)) return 2;
  return 3;
}

export function useCompanySearch(companies) {
  const [rawQuery, setRawQuery] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [entityType, setEntityType] = useState('ALL');
  const [onlyWithOldName, setOnlyWithOldName] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedQuery = useDebounce(rawQuery, SEARCH_DEBOUNCE_MS);
  const cleanQuery = normalizeQuery(debouncedQuery);
  const isQueryTooShort = cleanQuery.length > 0 && cleanQuery.length < MIN_QUERY_LENGTH;
  const isSymbolOnlyQuery =
    cleanQuery.length >= MIN_QUERY_LENGTH && !hasSearchableContent(cleanQuery);

  const fuse = useMemo(() => new Fuse(companies, FUSE_OPTIONS), [companies]);

  const searchedEntries = useMemo(() => {
    if (!cleanQuery) {
      return companies.map((item) => ({ item, matches: [], score: 0 }));
    }

    if (isQueryTooShort || isSymbolOnlyQuery) {
      return [];
    }

    const normalizedFullQuery = normalizeSearchText(cleanQuery);
    const coreQuery = stripLegalTokens(cleanQuery);
    const effectiveQuery =
      coreQuery.length >= MIN_QUERY_LENGTH ? coreQuery : normalizedFullQuery || cleanQuery;

    const candidateQueries = new Set([effectiveQuery]);
    if (normalizedFullQuery && normalizedFullQuery !== effectiveQuery) {
      candidateQueries.add(normalizedFullQuery);
    }

    // Run Fuse on core-stripped query first (high precision) and normalized full query if needed
    const primaryResults = fuse
      .search(effectiveQuery)
      .filter((res) => (res.score ?? 1) <= MAX_FUSE_SCORE);

    const secondaryResults =
      primaryResults.length === 0 &&
      normalizedFullQuery &&
      normalizedFullQuery !== effectiveQuery
        ? fuse
            .search(normalizedFullQuery)
            .filter((res) => (res.score ?? 1) <= MAX_FUSE_SCORE)
        : [];

    // Deduplicate results by stable company id and preserve best score
    const mergedMap = new Map();
    for (const res of [...primaryResults, ...secondaryResults]) {
      const existing = mergedMap.get(res.item.id);
      if (!existing || (res.score ?? 1) < (existing.score ?? 1)) {
        mergedMap.set(res.item.id, res);
      }
    }

    const mergedFuse = Array.from(mergedMap.values()).sort((a, b) => {
      const rankDiff =
        getExactMatchRank(a.item, normalizedFullQuery) -
        getExactMatchRank(b.item, normalizedFullQuery);
      if (rankDiff !== 0) return rankDiff;
      return (a.score ?? 1) - (b.score ?? 1);
    });

    if (isCinLikeQuery(cleanQuery)) {
      const compact = compactCinQuery(cleanQuery);
      const seen = new Set();
      const prioritized = [];

      for (const company of companies) {
        if (!company.searchCin) continue;
        const matchStart = company.searchCin.indexOf(compact);
        if (matchStart !== -1) {
          seen.add(company.id);
          prioritized.push({
            item: company,
            matches: [
              {
                key: 'company_number',
                indices: [[matchStart, matchStart + compact.length - 1]],
              },
            ],
            score: 0,
          });
        }
      }

      // For exact full CIN or 6-digit registration number matches, return only exact hits
      const isCompleteCinOrReg = compact.length === 21 || /^\d{6}$/.test(compact);
      if (isCompleteCinOrReg && prioritized.length > 0) {
        return prioritized;
      }

      for (const result of mergedFuse) {
        if (!seen.has(result.item.id)) {
          seen.add(result.item.id);
          prioritized.push(result);
        }
      }
      return prioritized;
    }

    return mergedFuse;
  }, [companies, cleanQuery, isQueryTooShort, isSymbolOnlyQuery, fuse]);

  const filteredEntries = useMemo(() => {
    const filtered = searchedEntries.filter(({ item }) => {
      if (selectedState !== 'ALL' && item.state !== selectedState) return false;
      if (selectedStatus !== 'ALL' && item.status !== selectedStatus) return false;
      if (entityType !== 'ALL' && item.ownershipCode !== entityType) return false;
      if (onlyWithOldName && !item.hasOldName) return false;
      return true;
    });

    const effectiveSort =
      !cleanQuery && sortBy === 'relevance' ? 'name_asc' : sortBy;

    return sortEntries(filtered, effectiveSort);
  }, [
    searchedEntries,
    selectedState,
    selectedStatus,
    entityType,
    onlyWithOldName,
    sortBy,
    cleanQuery,
  ]);

  const filterCounts = useMemo(() => {
    const statusCounts = {};
    const stateCounts = {};
    let totalMatchingStatusScope = 0;
    let withOldNameCount = 0;

    for (const { item } of searchedEntries) {
      const matchesNonStatus =
        (selectedState === 'ALL' || item.state === selectedState) &&
        (entityType === 'ALL' || item.ownershipCode === entityType) &&
        (!onlyWithOldName || item.hasOldName);

      if (matchesNonStatus) {
        totalMatchingStatusScope += 1;
        if (item.status) {
          statusCounts[item.status] = (statusCounts[item.status] || 0) + 1;
        }
      }

      const matchesNonState =
        (selectedStatus === 'ALL' || item.status === selectedStatus) &&
        (entityType === 'ALL' || item.ownershipCode === entityType) &&
        (!onlyWithOldName || item.hasOldName);

      if (matchesNonState && item.state) {
        stateCounts[item.state] = (stateCounts[item.state] || 0) + 1;
      }

      const matchesNonOldName =
        (selectedState === 'ALL' || item.state === selectedState) &&
        (selectedStatus === 'ALL' || item.status === selectedStatus) &&
        (entityType === 'ALL' || item.ownershipCode === entityType);

      if (matchesNonOldName && item.hasOldName) {
        withOldNameCount += 1;
      }
    }

    return {
      statusCounts,
      stateCounts,
      totalMatchingStatusScope,
      withOldNameCount,
    };
  }, [searchedEntries, selectedState, selectedStatus, entityType, onlyWithOldName]);

  const totalResults = filteredEntries.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedEntries = useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredEntries.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredEntries, safePage]);

  const updateQuery = (nextQuery) => {
    setRawQuery(nextQuery);
    setCurrentPage(1);
  };

  const updateState = (nextState) => {
    setSelectedState(nextState);
    setCurrentPage(1);
  };

  const updateStatus = (nextStatus) => {
    setSelectedStatus(nextStatus);
    setCurrentPage(1);
  };

  const updateEntityType = (nextType) => {
    setEntityType(nextType);
    setCurrentPage(1);
  };

  const toggleOnlyWithOldName = () => {
    setOnlyWithOldName((prev) => !prev);
    setCurrentPage(1);
  };

  const updateSortBy = (nextSort) => {
    setSortBy(nextSort);
    setCurrentPage(1);
  };

  const clearFiltersOnly = () => {
    setSelectedState('ALL');
    setSelectedStatus('ALL');
    setEntityType('ALL');
    setOnlyWithOldName(false);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setRawQuery('');
    setSelectedState('ALL');
    setSelectedStatus('ALL');
    setEntityType('ALL');
    setOnlyWithOldName(false);
    setSortBy('relevance');
    setCurrentPage(1);
  };

  const hasFiltersOnly =
    selectedState !== 'ALL' ||
    selectedStatus !== 'ALL' ||
    entityType !== 'ALL' ||
    onlyWithOldName;

  const hasActiveFilters = Boolean(cleanQuery) || hasFiltersOnly;
  const preFilterCount = searchedEntries.length;

  return {
    rawQuery,
    debouncedQuery: cleanQuery,
    isQueryTooShort,
    isSymbolOnlyQuery,
    selectedState,
    selectedStatus,
    entityType,
    onlyWithOldName,
    sortBy,
    currentPage: safePage,
    totalPages,
    totalResults,
    preFilterCount,
    paginatedEntries,
    filterCounts,
    hasFiltersOnly,
    hasActiveFilters,
    setQuery: updateQuery,
    setSelectedState: updateState,
    setSelectedStatus: updateStatus,
    setEntityType: updateEntityType,
    toggleOnlyWithOldName,
    setSortBy: updateSortBy,
    setCurrentPage,
    clearFiltersOnly,
    clearAllFilters,
  };
}
