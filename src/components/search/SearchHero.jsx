import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { SEARCH_SUGGESTIONS } from '../../utils/constants';
import { MAX_QUERY_LENGTH } from '../../utils/searchConfig';

export function SearchHero({
  query,
  onQueryChange,
  onSelectSuggestion,
  onSubmitSearch,
  totalCount,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSubmitSearch) {
      onSubmitSearch();
    }
  };

  return (
    <section className="border-b border-[#E6EAE5] bg-[#173F35] text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-medium tracking-wider text-[#C5A46D] uppercase">
            Indian Corporate Information
            {totalCount > 0 ? ` · ${totalCount} Registered Entities` : ''}
          </p>

          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-[2.15rem]">
            Find the company you&apos;re looking for.
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#DCE9E0] sm:text-[15px]">
            Verify registered Indian corporate records by legal name, 21-digit CIN, or former
            company name with typo-tolerant lookup.
          </p>

          {/* Search Interface */}
          <form onSubmit={handleSubmit} className="mt-6">
            <label htmlFor="company-search-input" className="sr-only">
              Search by company name, CIN or previous name
            </label>
            <div className="flex items-center rounded-lg border border-[#E6EAE5] bg-white p-1.5 shadow-sm transition-shadow focus-within:border-[#C5A46D] focus-within:ring-2 focus-within:ring-[#C5A46D]/35">
              <Search
                className="pointer-events-none ml-2.5 h-4 w-4 shrink-0 text-[#737D76] sm:ml-3 sm:h-5 sm:w-5"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="company-search-input"
                type="text"
                value={query}
                maxLength={200}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search by company name, CIN or previous name..."
                autoComplete="off"
                spellCheck="false"
                className="w-full min-w-0 bg-transparent px-2.5 py-2 text-sm text-[#202923] placeholder:text-[#737D76] focus:outline-none sm:px-3 sm:py-2.5 sm:text-[15px]"
              />

              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    onQueryChange('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#737D76] transition-colors hover:bg-[#F7F8F5] hover:text-[#202923]"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="mr-2 hidden shrink-0 rounded border border-[#E6EAE5] bg-[#F7F8F5] px-1.5 py-0.5 font-mono text-[11px] text-[#737D76] sm:inline-block">
                  /
                </kbd>
              )}

              <button
                type="submit"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-[#173F35] px-3.5 text-sm font-medium text-white transition-colors hover:bg-[#285B4B] sm:h-10 sm:px-4"
              >
                <Search className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>

            {query.length > MAX_QUERY_LENGTH && (
              <p className="mt-2 text-xs text-[#DCE9E0]">
                Long search input detected — matching uses the first {MAX_QUERY_LENGTH}{' '}
                characters.
              </p>
            )}
          </form>

          {/* Example Search Suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#DCE9E0]">Examples:</span>
            {SEARCH_SUGGESTIONS.map((suggestion) => {
              const isActive =
                query.trim().toLowerCase() === suggestion.query.toLowerCase();
              return (
                <button
                  key={suggestion.query}
                  type="button"
                  onClick={() => onSelectSuggestion(suggestion.query)}
                  className={`inline-flex max-w-full items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition-colors ${
                    isActive
                      ? 'border-[#C5A46D] bg-[#285B4B] text-white'
                      : 'border-[#285B4B] bg-[#1E4A3E] text-[#DCE9E0] hover:border-[#C5A46D]/70 hover:text-white'
                  }`}
                >
                  <span className="truncate font-medium">{suggestion.label}</span>
                  <span className="shrink-0 text-[10px] text-[#C5A46D]">
                    {suggestion.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
