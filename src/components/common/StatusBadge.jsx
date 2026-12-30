import { STATUS_STYLES } from '../../utils/constants';

export function StatusBadge({ status, size = 'sm' }) {
  const style = STATUS_STYLES[status] || {
    badge: 'bg-[#F1F3F0] text-[#4E5851] border-[#E6EAE5]',
    dot: 'bg-[#737D76]',
  };

  const sizeClasses =
    size === 'md'
      ? 'px-2.5 py-1 text-xs font-medium'
      : 'px-2 py-0.5 text-[11px] font-medium';

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded border ${style.badge} ${sizeClasses}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {status || 'Unknown'}
    </span>
  );
}
