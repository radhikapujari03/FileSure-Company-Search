import {
  AlertCircle,
  FilterX,
  Info,
  Loader2,
  RefreshCw,
  Search,
  SearchX,
} from 'lucide-react';
import { SEARCH_SUGGESTIONS } from '../../utils/constants';
import { formatQueryPreview } from '../../utils/searchConfig';

export function InitialSearchBanner({ totalCount, onSelectSuggestion }) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-lg border border-[#E6EAE5] bg-white px-4 py-3 sm:flex-row sm:items-center">
      <div className="flex items-start gap-2.5 sm:items-center">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35] sm:mt-0" />
        <p className="text-xs leading-relaxed text-[#737D76] sm:text-sm">
          Browsing all <span className="font-semibold text-[#202923]">{totalCount}</span>{' '}
          registered companies. Start typing above or try an example:
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {SEARCH_SUGGESTIONS.slice(0, 3).map((item) => (
          <button
            key={item.query}
            type="button"
            onClick={() => onSelectSuggestion(item.query)}
            className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] px-2.5 py-1 text-xs font-medium text-[#173F35] transition-colors hover:border-[#285B4B] hover:bg-[#DCE9E0]/60"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function LoadingState() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <div className="flex items-center gap-2 text-sm font-medium text-[#737D76]">
        <Loader2 className="h-4 w-4 animate-spin text-[#173F35]" />
        <span>Loading company registry dataset…</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-[#E6EAE5] bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="h-5 w-3/4 animate-pulse rounded bg-[#DCE9E0]/60" />
              <div className="h-5 w-16 animate-pulse rounded bg-[#F7F8F5]" />
            </div>
            <div className="mt-3 h-5 w-44 animate-pulse rounded bg-[#F7F8F5]" />
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E6EAE5] pt-3.5 sm:grid-cols-3">
              <div className="h-4 w-20 animate-pulse rounded bg-[#F7F8F5]" />
              <div className="h-4 w-20 animate-pulse rounded bg-[#F7F8F5]" />
              <div className="h-4 w-16 animate-pulse rounded bg-[#F7F8F5]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-lg rounded-lg border border-[#E7D0D0] bg-white p-6 text-center sm:p-8">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#E7D0D0] bg-[#F8EFEF] text-[#783434]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#202923]">
        Unable to load company registry
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#737D76] break-words">
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#173F35] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#285B4B]"
      >
        <RefreshCw className="h-4 w-4" />
        Retry loading dataset
      </button>
    </div>
  );
}

export function EmptyState({
  query,
  hasFilters,
  onClearFiltersOnly,
  onClearAll,
  onSelectSuggestion,
}) {
  const preview = formatQueryPreview(query, 48);

  return (
    <div className="rounded-lg border border-[#E6EAE5] bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#E6EAE5] bg-[#F7F8F5] text-[#737D76]">
        <SearchX className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-base font-semibold text-[#202923] sm:text-lg">
        No companies found
      </h3>

      <p className="mx-auto mt-1.5 max-w-lg text-sm leading-relaxed text-[#737D76] break-words">
        {preview ? (
          <>
            Your search for <span className="font-medium text-[#202923]">“{preview}”</span>{' '}
            may not match the registered company name, CIN, or former name.
          </>
        ) : (
          'Your search may not match the registered company name in the registry.'
        )}
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-4 text-left">
        <p className="text-xs font-semibold tracking-wide text-[#737D76] uppercase">
          Suggestions
        </p>
        <ul className="mt-2.5 space-y-1.5 text-xs text-[#202923] sm:text-sm">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#173F35]" />
            Check spelling.
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#173F35]" />
            Try a shorter company name.
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#173F35]" />
            Search using CIN.
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#173F35]" />
            Try a previous company name.
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#173F35]" />
            Remove filters.
          </li>
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        {hasFilters && (
          <button
            type="button"
            onClick={onClearFiltersOnly}
            className="rounded-md border border-[#E6EAE5] bg-white px-4 py-2 text-sm font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35]"
          >
            Remove filters
          </button>
        )}
        <button
          type="button"
          onClick={onClearAll}
          className="rounded-md bg-[#173F35] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#285B4B]"
        >
          Reset search & filters
        </button>
      </div>

      <div className="mt-7 border-t border-[#E6EAE5] pt-6">
        <p className="text-xs font-medium tracking-wide text-[#737D76] uppercase">
          Try a sample query
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {SEARCH_SUGGESTIONS.slice(0, 5).map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => onSelectSuggestion(item.query)}
              className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] px-3 py-1 text-xs font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:bg-[#DCE9E0]/60 hover:text-[#173F35]"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FilterEmptyState({
  query,
  preFilterCount,
  onClearFiltersOnly,
  onClearAll,
}) {
  const preview = formatQueryPreview(query, 48);

  return (
    <div className="rounded-lg border border-[#E6EAE5] bg-white px-5 py-10 text-center sm:px-8 sm:py-12">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#E3D3B3] bg-[#FBF8F1] text-[#C5A46D]">
        <FilterX className="h-5 w-5" />
      </div>

      <h3 className="mt-4 text-base font-semibold text-[#202923] sm:text-lg">
        No companies match the selected filters
      </h3>

      <p className="mx-auto mt-1.5 max-w-lg text-sm leading-relaxed text-[#737D76] break-words">
        {preview && preFilterCount > 0 ? (
          <>
            <span className="font-semibold text-[#202923]">{preFilterCount}</span>{' '}
            {preFilterCount === 1 ? 'company matched' : 'companies matched'}{' '}
            <span className="font-medium text-[#202923]">“{preview}”</span>, but none
            match your active status, state, type, or former-name filters.
          </>
        ) : (
          'No companies in the registry match the selected filters.'
        )}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onClearFiltersOnly}
          className="rounded-md bg-[#173F35] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#285B4B]"
        >
          Remove filters
        </button>
        {query && (
          <button
            type="button"
            onClick={onClearAll}
            className="rounded-md border border-[#E6EAE5] bg-white px-4 py-2 text-sm font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35]"
          >
            Reset search & filters
          </button>
        )}
      </div>
    </div>
  );
}

export function InvalidQueryState({ onClear }) {
  return (
    <div className="rounded-lg border border-[#E6EAE5] bg-white px-5 py-10 text-center sm:px-8">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#E6EAE5] bg-[#F7F8F5] text-[#737D76]">
        <Search className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-base font-semibold text-[#202923]">
        Enter letters or numbers to search
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-[#737D76]">
        Special characters and punctuation alone do not match corporate registry records.
        Try entering a company name, CIN, or former name.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-md bg-[#173F35] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#285B4B]"
      >
        Clear search
      </button>
    </div>
  );
}

export function QueryTooShortState({ onClear }) {
  return (
    <div className="rounded-lg border border-[#E6EAE5] bg-white px-5 py-10 text-center sm:px-8">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-[#C4DACB] bg-[#DCE9E0]/60 text-[#173F35]">
        <Search className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-base font-semibold text-[#202923]">
        Enter at least 2 characters to search
      </h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-[#737D76]">
        Keep typing a company name, 21-digit CIN, or previous company name to view matching
        registry records.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-md border border-[#E6EAE5] bg-white px-3.5 py-1.5 text-xs font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35]"
      >
        Show all companies
      </button>
    </div>
  );
}
