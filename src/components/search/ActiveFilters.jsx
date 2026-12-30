import { X } from 'lucide-react';

export function ActiveFilters({
  query,
  selectedState,
  selectedStatus,
  entityType,
  entityTypes = [],
  onlyWithOldName,
  onClearQuery,
  onClearState,
  onClearStatus,
  onClearEntityType,
  onClearOldName,
  onClearAll,
}) {
  const chips = [];

  if (query) {
    chips.push({
      key: 'query',
      label: `Search: "${query}"`,
      onRemove: onClearQuery,
    });
  }
  if (selectedStatus !== 'ALL') {
    chips.push({
      key: 'status',
      label: `Status: ${selectedStatus}`,
      onRemove: onClearStatus,
    });
  }
  if (selectedState !== 'ALL') {
    chips.push({
      key: 'state',
      label: `State: ${selectedState}`,
      onRemove: onClearState,
    });
  }
  if (entityType !== 'ALL') {
    const matchedType = entityTypes.find((t) => t.code === entityType);
    chips.push({
      key: 'entity',
      label: `Type: ${matchedType ? matchedType.label : entityType}`,
      onRemove: onClearEntityType,
    });
  }
  if (onlyWithOldName) {
    chips.push({
      key: 'oldName',
      label: 'Has former name',
      onRemove: onClearOldName,
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-[#737D76]">Active:</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#C4DACB] bg-[#DCE9E0]/60 px-2.5 py-1 text-xs font-medium text-[#173F35] transition-colors hover:bg-[#DCE9E0]"
        >
          <span className="max-w-[200px] truncate">{chip.label}</span>
          <X className="h-3 w-3 shrink-0" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 text-xs font-medium text-[#737D76] underline decoration-[#E6EAE5] underline-offset-4 transition-colors hover:text-[#173F35]"
      >
        Clear all
      </button>
    </div>
  );
}
