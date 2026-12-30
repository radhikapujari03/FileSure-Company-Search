import { CheckCircle2, LayoutGrid, List } from 'lucide-react';
import { formatQueryPreview } from '../../utils/searchConfig';

export function ResultsSummary({
  totalResults,
  totalCount,
  debouncedQuery,
  datasetMeta,
  viewMode,
  onViewModeChange,
}) {
  const queryPreview = formatQueryPreview(debouncedQuery, 48);

  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-base font-semibold text-[#202923]">
            {queryPreview ? 'Search Results' : 'Registered Companies'}
          </h2>
          {datasetMeta?.verified && (
            <span className="inline-flex items-center gap-1 rounded border border-[#C4DACB] bg-[#DCE9E0]/60 px-2 py-0.5 text-[11px] font-medium text-[#173F35]">
              <CheckCircle2 className="h-3 w-3" />
              CSV verified ({datasetMeta.recordCount})
            </span>
          )}
        </div>
        <p className="mt-0.5 text-sm text-[#737D76] tabular-nums break-words">
          {totalResults === totalCount ? (
            <>
              Showing all <span className="font-semibold text-[#202923]">{totalResults}</span>{' '}
              companies in the registry
            </>
          ) : (
            <>
              Found <span className="font-semibold text-[#202923]">{totalResults}</span> matching{' '}
              {totalResults === 1 ? 'company' : 'companies'} out of {totalCount}
              {queryPreview ? (
                <>
                  {' '}
                  for <span className="font-medium text-[#202923]">“{queryPreview}”</span>
                </>
              ) : null}
            </>
          )}
        </p>
      </div>

      {/* View Mode Switcher */}
      {totalResults > 0 && (
        <div
          role="group"
          aria-label="Results layout"
          className="inline-flex self-start rounded-md border border-[#E6EAE5] bg-white p-0.5 sm:self-auto"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('cards')}
            aria-pressed={viewMode === 'cards'}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
              viewMode === 'cards'
                ? 'bg-[#173F35] text-white'
                : 'text-[#737D76] hover:text-[#202923]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Cards
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('table')}
            aria-pressed={viewMode === 'table'}
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-[#173F35] text-white'
                : 'text-[#737D76] hover:text-[#202923]'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            Table
          </button>
        </div>
      )}
    </div>
  );
}
