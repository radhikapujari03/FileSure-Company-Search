import { History, RotateCcw } from 'lucide-react';
import { SORT_OPTIONS } from '../../utils/constants';

export function FilterBar({
  states,
  statuses,
  entityTypes,
  selectedState,
  selectedStatus,
  entityType,
  onlyWithOldName,
  sortBy,
  filterCounts,
  hasActiveFilters,
  onStateChange,
  onStatusChange,
  onEntityTypeChange,
  onToggleOldName,
  onSortChange,
  onClearAll,
}) {
  const {
    statusCounts = {},
    stateCounts = {},
    totalMatchingStatusScope = 0,
    withOldNameCount = 0,
  } = filterCounts || {};

  return (
    <div className="rounded-lg border border-[#E6EAE5] bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6EAE5]">
        <span className="text-xs font-semibold tracking-wide text-[#737D76] uppercase">
          Refine Results
        </span>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[#173F35] transition-colors hover:bg-[#DCE9E0]/60 hover:text-[#285B4B]"
          >
            <RotateCcw className="h-3 w-3" />
            Clear filters
          </button>
        )}
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Status Dropdown */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-status"
            className="text-xs font-medium text-[#737D76]"
          >
            Company Status
          </label>
          <select
            id="filter-status"
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="h-9 w-full rounded-md border border-[#E6EAE5] bg-white px-2.5 text-sm text-[#202923] transition-colors hover:border-[#737D76] focus:border-[#285B4B] focus:outline-none"
          >
            <option value="ALL">All Statuses ({totalMatchingStatusScope})</option>
            {statuses.map((statusName) => {
              const count = statusCounts[statusName] ?? 0;
              return (
                <option key={statusName} value={statusName}>
                  {statusName} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {/* State Dropdown */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-state"
            className="text-xs font-medium text-[#737D76]"
          >
            State / Jurisdiction
          </label>
          <select
            id="filter-state"
            value={selectedState}
            onChange={(e) => onStateChange(e.target.value)}
            className="h-9 w-full rounded-md border border-[#E6EAE5] bg-white px-2.5 text-sm text-[#202923] transition-colors hover:border-[#737D76] focus:border-[#285B4B] focus:outline-none"
          >
            <option value="ALL">All States ({states.length})</option>
            {states.map((stateName) => {
              const count = stateCounts[stateName] ?? 0;
              return (
                <option key={stateName} value={stateName}>
                  {stateName} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {/* Entity Type Dropdown */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-entity"
            className="text-xs font-medium text-[#737D76]"
          >
            Company Type
          </label>
          <select
            id="filter-entity"
            value={entityType}
            onChange={(e) => onEntityTypeChange(e.target.value)}
            className="h-9 w-full rounded-md border border-[#E6EAE5] bg-white px-2.5 text-sm text-[#202923] transition-colors hover:border-[#737D76] focus:border-[#285B4B] focus:outline-none"
          >
            <option value="ALL">All Types ({entityTypes.length})</option>
            {entityTypes.map((type) => (
              <option key={type.code} value={type.code}>
                {type.label} ({type.code})
              </option>
            ))}
          </select>
        </div>

        {/* Sort Order */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="sort-companies"
            className="text-xs font-medium text-[#737D76]"
          >
            Sort Order
          </label>
          <select
            id="sort-companies"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="h-9 w-full rounded-md border border-[#E6EAE5] bg-white px-2.5 text-sm text-[#202923] transition-colors hover:border-[#737D76] focus:border-[#285B4B] focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Former Name Filter */}
        <div className="flex flex-col justify-end">
          <button
            type="button"
            onClick={onToggleOldName}
            aria-pressed={onlyWithOldName}
            className={`flex h-9 w-full items-center justify-between gap-2 rounded-md border px-3 text-sm font-medium transition-colors ${
              onlyWithOldName
                ? 'border-[#173F35] bg-[#DCE9E0]/60 text-[#173F35]'
                : 'border-[#E6EAE5] bg-white text-[#202923] hover:border-[#737D76]'
            }`}
          >
            <span className="flex items-center gap-1.5 truncate">
              <History className="h-3.5 w-3.5 shrink-0 text-[#737D76]" />
              <span className="truncate">Former name</span>
            </span>
            <span className="shrink-0 rounded bg-[#F7F8F5] px-1.5 py-0.5 text-xs text-[#737D76] tabular-nums">
              {withOldNameCount}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
