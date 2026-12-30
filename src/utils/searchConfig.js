export const SEARCH_DEBOUNCE_MS = 200;
export const MIN_QUERY_LENGTH = 2;
export const MAX_QUERY_LENGTH = 150;
export const MAX_FUSE_SCORE = 0.65;

export const FUSE_OPTIONS = {
  keys: [
    { name: 'coreName', weight: 0.42 },
    { name: 'name', weight: 0.16 },
    { name: 'company_number', weight: 0.22 },
    { name: 'coreOldName', weight: 0.12 },
    { name: 'old_name', weight: 0.05 },
    { name: 'state', weight: 0.03 },
  ],
  threshold: 0.30,
  ignoreLocation: true,
  minMatchCharLength: 2,
  includeScore: true,
  includeMatches: true,
};

/**
 * Normalizes a user search string by collapsing repeated whitespace
 * and capping extreme lengths safely.
 */
export function normalizeQuery(rawQuery) {
  if (typeof rawQuery !== 'string') return '';
  return rawQuery.trim().replace(/\s+/g, ' ').slice(0, MAX_QUERY_LENGTH);
}

/**
 * Checks whether a query contains at least one alphanumeric character.
 */
export function hasSearchableContent(query) {
  return /[a-zA-Z0-9]/.test(String(query || ''));
}

/**
 * Formats a query string safely for UI display without overflowing layouts.
 */
export function formatQueryPreview(query, maxLength = 48) {
  const clean = normalizeQuery(query);
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength)}…`;
}

/**
 * Removes spaces and hyphens for resilient CIN comparison.
 */
export function compactCinQuery(query) {
  return String(query || '').replace(/[\s-]+/g, '').toUpperCase();
}

/**
 * Checks whether a query looks like a CIN, ROC code fragment, or registration number.
 */
export function isCinLikeQuery(query) {
  const compact = compactCinQuery(query);
  return (
    /^[UL]\d{2,}/.test(compact) ||
    /^[A-Z]{2}\d{4}(PTC|PLC)?/.test(compact) ||
    /^(PTC|PLC)\d{2,}/.test(compact) ||
    /^\d{5,6}$/.test(compact)
  );
}
