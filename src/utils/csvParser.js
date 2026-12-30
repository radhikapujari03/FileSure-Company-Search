import Papa from 'papaparse';
import { parseCIN } from './formatters.js';

export const EXPECTED_CSV_COLUMNS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
];

const HEADER_ALIASES = {
  company_number: 'company_number',
  companynumber: 'company_number',
  cin: 'company_number',
  cin_number: 'company_number',
  name: 'name',
  company_name: 'name',
  old_name: 'old_name',
  oldname: 'old_name',
  previous_name: 'old_name',
  former_name: 'old_name',
  state: 'state',
  incorporated: 'incorporated',
  incorporation_date: 'incorporated',
  status: 'status',
  company_status: 'status',
  paid_up_capital_inr: 'paid_up_capital_inr',
  paid_up_capital: 'paid_up_capital_inr',
};

/**
 * Normalizes a CSV column header by stripping BOM, trimming spaces,
 * converting to snake_case, and mapping known aliases.
 */
export function normalizeCsvHeader(rawHeader) {
  const cleaned = String(rawHeader || '')
    .replace(/^\uFEFF/, '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');

  return HEADER_ALIASES[cleaned] || cleaned;
}

/**
 * Normalizes text exclusively for search indexing/matching without altering
 * original display values.
 */
export function normalizeSearchText(value) {
  if (!value) return '';

  return String(value)
    .toLowerCase()
    .replace(/\bpvt\.?\s*ltd\.?\b/g, 'private limited')
    .replace(/\bltd\.?\b/g, 'limited')
    .replace(/[().,/\\_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strips generic corporate legal suffixes for higher-precision core-name matching.
 */
export function stripLegalTokens(value) {
  const normalized = normalizeSearchText(value);
  if (!normalized) return '';

  return normalized
    .replace(/\b(private|limited|pvt|ltd)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Safely reads a trimmed string field from a parsed CSV row.
 */
function readField(row, key) {
  const raw = row?.[key];
  if (raw === null || raw === undefined) return '';
  return String(raw).trim();
}

/**
 * Maps a raw CSV row to a normalized company record while preserving
 * exact original values for display.
 */
export function mapCsvRowToCompany(rawRow, rowIndex) {
  const company_number = readField(rawRow, 'company_number');
  const name = readField(rawRow, 'name');
  const old_name = readField(rawRow, 'old_name');
  const state = readField(rawRow, 'state');
  const incorporated = readField(rawRow, 'incorporated');
  const status = readField(rawRow, 'status');
  const paid_up_capital_inr = readField(rawRow, 'paid_up_capital_inr');

  // Skip completely empty rows
  if (
    !company_number &&
    !name &&
    !old_name &&
    !state &&
    !incorporated &&
    !status &&
    !paid_up_capital_inr
  ) {
    return null;
  }

  const sanitizedCapital = paid_up_capital_inr.replace(/,/g, '');
  const parsedCapital = Number.parseInt(sanitizedCapital, 10);
  const cinParts = parseCIN(company_number);

  return {
    id: company_number || `row-${rowIndex + 1}`,
    company_number,
    name,
    old_name,
    state,
    incorporated,
    status,
    paid_up_capital_inr,
    paidUpCapital: Number.isFinite(parsedCapital) && parsedCapital >= 0 ? parsedCapital : 0,
    incorporationYear: incorporated.length >= 4 ? incorporated.slice(0, 4) : '',
    entityClass: cinParts?.companyClass || 'Corporate Entity',
    ownershipCode: cinParts?.ownershipCode || '',
    hasOldName: Boolean(old_name),
    // Search-only normalized fields (display fields above remain unmodified)
    searchName: normalizeSearchText(name),
    searchOldName: normalizeSearchText(old_name),
    coreName: stripLegalTokens(name),
    coreOldName: stripLegalTokens(old_name),
    searchCin: company_number.toUpperCase(),
    searchState: normalizeSearchText(state),
  };
}

/**
 * Parses CSV text using PapaParse, validates expected columns, and returns
 * normalized records along with dataset verification metadata.
 */
export function parseCompanyCsv(csvText) {
  if (!csvText || !csvText.trim()) {
    throw new Error('The company registry CSV file is empty.');
  }

  // Guard against SPA HTML fallback responses when a static asset is missing
  if (/^\s*<!doctype\s+html/i.test(csvText) || /^\s*<html/i.test(csvText)) {
    throw new Error(
      'The company dataset at public/data/companies.csv could not be found (received HTML instead of CSV).'
    );
  }

  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: normalizeCsvHeader,
      complete: (results) => {
        const fields = (results.meta?.fields || []).filter(Boolean);
        const hasCoreColumns =
          fields.includes('company_number') && fields.includes('name');

        if (!hasCoreColumns) {
          reject(
            new Error(
              'The CSV header format does not match the expected company registry columns (company_number, name).'
            )
          );
          return;
        }

        if (results.errors?.length > 0 && (!results.data || results.data.length === 0)) {
          reject(
            new Error(
              'The company registry CSV could not be parsed. Please verify the file formatting.'
            )
          );
          return;
        }

        const companies = (results.data || [])
          .map((row, idx) => mapCsvRowToCompany(row, idx))
          .filter(Boolean);

        if (companies.length === 0) {
          reject(new Error('No valid company records were found in the CSV dataset.'));
          return;
        }

        const missingColumns = EXPECTED_CSV_COLUMNS.filter(
          (col) => !fields.includes(col)
        );

        resolve({
          companies,
          meta: {
            recordCount: companies.length,
            detectedColumns: fields,
            missingColumns,
            verified: missingColumns.length === 0 && companies.length > 0,
          },
        });
      },
      error: () => {
        reject(new Error('Unable to parse the company registry CSV file.'));
      },
    });
  });
}
