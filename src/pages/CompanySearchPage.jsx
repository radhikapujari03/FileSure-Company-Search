import { useRef, useState } from 'react';
import { PAGE_SIZE } from '../utils/constants';
import { useCompanySearch } from '../hooks/useCompanySearch';
import { SearchHero } from '../components/search/SearchHero';
import { FilterBar } from '../components/search/FilterBar';
import { ActiveFilters } from '../components/search/ActiveFilters';
import { ResultsSummary } from '../components/companies/ResultsSummary';
import { CompanyGrid } from '../components/companies/CompanyGrid';
import { CompanyDetailModal } from '../components/companies/CompanyDetailModal';
import { Pagination } from '../components/common/Pagination';
import {
  EmptyState,
  ErrorState,
  FilterEmptyState,
  InitialSearchBanner,
  InvalidQueryState,
  LoadingState,
  QueryTooShortState,
} from '../components/common/StateFeedback';

export function CompanySearchPage({
  companies,
  datasetMeta,
  facets,
  isLoading,
  error,
  reload,
}) {
  const [viewMode, setViewMode] = useState('cards');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const resultsRef = useRef(null);

  const {
    rawQuery,
    debouncedQuery,
    isQueryTooShort,
    isSymbolOnlyQuery,
    selectedState,
    selectedStatus,
    entityType,
    onlyWithOldName,
    sortBy,
    currentPage,
    totalPages,
    totalResults,
    preFilterCount,
    paginatedEntries,
    filterCounts,
    hasFiltersOnly,
    hasActiveFilters,
    setQuery,
    setSelectedState,
    setSelectedStatus,
    setEntityType,
    toggleOnlyWithOldName,
    setSortBy,
    setCurrentPage,
    clearFiltersOnly,
    clearAllFilters,
  } = useCompanySearch(companies);

  const handleSelectSuggestion = (suggestedQuery) => {
    clearFiltersOnly();
    setQuery(suggestedQuery);
  };

  const handleSubmitSearch = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div>
      <SearchHero
        query={rawQuery}
        onQueryChange={setQuery}
        onSelectSuggestion={handleSelectSuggestion}
        onSubmitSearch={handleSubmitSearch}
        totalCount={facets.totalCount}
      />

      <section
        ref={resultsRef}
        aria-label="Company directory and search results"
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
      >
        <div className="min-w-0 space-y-5">
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : (
            <>
              <FilterBar
                states={facets.states}
                statuses={facets.statuses}
                entityTypes={facets.entityTypes}
                selectedState={selectedState}
                selectedStatus={selectedStatus}
                entityType={entityType}
                onlyWithOldName={onlyWithOldName}
                sortBy={sortBy}
                filterCounts={filterCounts}
                hasActiveFilters={hasActiveFilters}
                onStateChange={setSelectedState}
                onStatusChange={setSelectedStatus}
                onEntityTypeChange={setEntityType}
                onToggleOldName={toggleOnlyWithOldName}
                onSortChange={setSortBy}
                onClearAll={clearAllFilters}
              />

              {hasActiveFilters && (
                <ActiveFilters
                  query={debouncedQuery}
                  selectedState={selectedState}
                  selectedStatus={selectedStatus}
                  entityType={entityType}
                  entityTypes={facets.entityTypes}
                  onlyWithOldName={onlyWithOldName}
                  onClearQuery={() => setQuery('')}
                  onClearState={() => setSelectedState('ALL')}
                  onClearStatus={() => setSelectedStatus('ALL')}
                  onClearEntityType={() => setEntityType('ALL')}
                  onClearOldName={toggleOnlyWithOldName}
                  onClearAll={clearAllFilters}
                />
              )}

              {!hasActiveFilters && facets.totalCount > 0 && (
                <InitialSearchBanner
                  totalCount={facets.totalCount}
                  onSelectSuggestion={handleSelectSuggestion}
                />
              )}

              {!isQueryTooShort && !isSymbolOnlyQuery && (
                <ResultsSummary
                  totalResults={totalResults}
                  totalCount={facets.totalCount}
                  debouncedQuery={debouncedQuery}
                  datasetMeta={datasetMeta}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />
              )}

              {isQueryTooShort ? (
                <QueryTooShortState onClear={() => setQuery('')} />
              ) : isSymbolOnlyQuery ? (
                <InvalidQueryState onClear={() => setQuery('')} />
              ) : totalResults === 0 ? (
                hasFiltersOnly && (!debouncedQuery || preFilterCount > 0) ? (
                  <FilterEmptyState
                    query={debouncedQuery}
                    preFilterCount={preFilterCount}
                    onClearFiltersOnly={clearFiltersOnly}
                    onClearAll={clearAllFilters}
                  />
                ) : (
                  <EmptyState
                    query={debouncedQuery}
                    hasFilters={hasFiltersOnly}
                    onClearFiltersOnly={clearFiltersOnly}
                    onClearAll={clearAllFilters}
                    onSelectSuggestion={handleSelectSuggestion}
                  />
                )
              ) : (
                <>
                  <CompanyGrid
                    entries={paginatedEntries}
                    viewMode={viewMode}
                    query={debouncedQuery}
                    onSelectCompany={setSelectedCompany}
                  />
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalResults={totalResults}
                    pageSize={PAGE_SIZE}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </>
          )}
        </div>
      </section>

      <CompanyDetailModal
        company={selectedCompany}
        onClose={() => setSelectedCompany(null)}
      />
    </div>
  );
}
