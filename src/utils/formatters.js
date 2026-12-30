/**
 * Formats an INR integer into readable Indian numbering shorthand (Crores / Lakhs).
 */
export function formatCompactINR(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) {
    return '—';
  }
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an INR integer using standard Indian comma grouping (e.g., ₹1,42,00,000).
 */
export function formatExactINR(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0) {
    return '—';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into a clean readable date (e.g., 22 Jul 2023).
 */
export function formatIncorporationDate(isoDate) {
  if (!isoDate) return '—';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

/**
 * Extracts structural segments from a 21-character Indian CIN-style company number.
 */
export function parseCIN(cin) {
  if (!cin || typeof cin !== 'string' || cin.length !== 21) {
    return null;
  }

  const listingFlag = cin.slice(0, 1);
  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const incorporationYear = cin.slice(8, 12);
  const ownershipCode = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  return {
    listingStatus: listingFlag === 'L' ? 'Listed' : 'Unlisted',
    industryCode,
    stateCode,
    incorporationYear,
    ownershipCode,
    companyClass:
      ownershipCode === 'PTC'
        ? 'Private Limited'
        : ownershipCode === 'PLC'
          ? 'Public Limited'
          : ownershipCode,
    registrationNumber,
  };
}
