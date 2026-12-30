import { parseCompanyCsv } from '../utils/csvParser';

/**
 * Dynamically fetches and parses the CSV dataset from public/data/companies.csv.
 * Returns { companies, meta } or throws a user-friendly Error.
 */
export async function fetchCompanies() {
  const csvUrl = `${import.meta.env.BASE_URL}data/companies.csv`;
  let response;

  try {
    response = await fetch(csvUrl, {
      headers: { Accept: 'text/csv,text/plain,*/*' },
    });
  } catch {
    throw new Error(
      'Network error while loading the company registry CSV. Please check your connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(
      `Unable to load the company dataset from public/data/companies.csv (HTTP ${response.status}).`
    );
  }

  const csvText = await response.text();
  return parseCompanyCsv(csvText);
}
