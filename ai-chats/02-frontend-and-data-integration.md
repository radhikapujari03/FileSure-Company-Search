# Frontend Development, CSV Integration, Search Engine & Filters

React + Vite + Tailwind CSS implementation, dynamic PapaParse CSV loading and normalization, weighted Fuse.js fuzzy search, dynamic CSV-derived filters, result cards, and search edge-case states.

- **Source Conversation ID:** `4f4e978a-a697-4dd9-a6d3-e482f5ac0d42`
- **Environment:** Google Antigravity (local desktop coding agent; no public web share URL exists)
- **Included Turns:** 10

---

## Turn 3 — User
*Timestamp: 2026-12-30T06:03:52Z*

Now design the frontend of FileSure Company Search.

Design inspiration:
Professional Indian corporate registry platform.
The interface should feel trustworthy, modern, minimal,
premium and suitable for Chartered Accountants, lawyers,
business owners and finance professionals.

Design requirements:

1. Brand:
   - FileSure logo text.
   - Professional typography.
   - Dark navy and white colour palette.
   - Subtle blue accent colour.
   - Clean icons.

2. Header:
   - FileSure logo.
   - Companies navigation.
   - About navigation.
   - Sign in button (visual only, no authentication).

3. Hero section:
   - Heading: Find any Indian company.
   - Supporting text explaining company search.
   - Large prominent search input.
   - Search icon.
   - Clear search button.
   - Search placeholder:
     "Search by company name, CIN or previous name..."

4. Search suggestions:
   - Display useful example searches.
   - Include misspelt company name examples.
   - Make the search experience intuitive.

5. Results section:
   - Company name.
   - CIN/company number.
   - Current company status.
   - State.
   - Previous company name when available.
   - Clear visual distinction between similar companies.

6. Responsive layout:
   - Desktop, tablet and mobile.
   - No horizontal overflow.
   - Comfortable spacing and readable text.

Use reusable React components.
Avoid unnecessary gradients, excessive animations and
unprofessional dashboard styling.

Make the interface look production-ready.

---

## Turn 4 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:11:12Z*

I have initialized the **FileSure Company Search** React + Vite (JavaScript) project, installed the required dependencies (`react`, `react-dom`, `lucide-react`, `fuse.js`, `papaparse`, `tailwindcss`, `@tailwindcss/vite`), saved the original 600-company CSV dataset, and built the frontend application.

### Implemented Structure & Key Files

* **Dataset & Ingestion**
  * [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv): Original 600 fictional Indian companies (601 lines including header).
  * [companyService.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/data/companyService.js): Fetches and parses `/data/companies.csv` with PapaParse (`header: true`, `skipEmptyLines: true`) and derives numeric capital, incorporation year, and `PTC`/`PLC` entity classification.
* **Hooks & Utilities**
  * [useCompanies.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanies.js), [useCompanySearch.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanySearch.js), [useDebounce.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useDebounce.js): Manages loading/error state, Fuse.js weighted fuzzy search, exact/prefix CIN prioritization, status/state/type/former-name filters, sorting, and pagination.
  * [searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js), [formatters.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/formatters.js), [constants.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/constants.js): Fuse.js weights (`name`, `company_number`, `old_name`, `state`), INR Lakhs/Crores formatting, date formatting, CIN segment decoder, and search suggestions.
* **Frontend Design & Reusable Components**
  * [Header.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/layout/Header.jsx) & [Footer.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/layout/Footer.jsx): Dark navy (`#0B192C`) header with the **FileSure** logo, **Companies** and **About** navigation, responsive mobile drawer, and visual-only **Sign in** button.
  * [SearchHero.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/SearchHero.jsx): Hero heading (`Find any Indian company.`), supporting registry copy, prominent search input with the placeholder `"Search by company name, CIN or previous name..."`, search icon, clear button, `/` focus shortcut, and clickable example suggestions including misspelt queries (`Chndika`, `Sahaidriya`, `Vasundra`), CIN (`U63241UP2023PTC100000`), old name (`Everline Foods`), and duplicate-name queries (`Manthan Logistics`).
  * [FilterBar.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/FilterBar.jsx) & [ActiveFilters.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/ActiveFilters.jsx): Status pills (`Active`, `Strike Off`, `Amalgamated`, `Under Liquidation`), State dropdown, Company Type (`PTC`/`PLC`), Sort dropdown, and `Has former name` toggle.
  * [CompanyGrid.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyGrid.jsx), [CompanyCard.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyCard.jsx), [HighlightMatch.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/HighlightMatch.jsx), & [CompanyDetailModal.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyDetailModal.jsx): Cards and Registry Table views displaying company name with match highlighting, monospace CIN with one-click copy, status badge, former name banner (`Formerly: ...`) when present, state, incorporation date, and paid-up capital to clearly distinguish identically named companies—plus a detail modal showing the decoded CIN breakdown.
  * [StatusBadge.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StatusBadge.jsx), [Pagination.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/Pagination.jsx), & [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx): Loading skeletons, error retry state, empty-results state, and accessible pagination.
  * [CompanySearchPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/CompanySearchPage.jsx), [AboutPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/AboutPage.jsx), & [App.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/App.jsx): Page composition and navigation.

### Verification Results

* `npm run build`: Passed (`vite v8.4.6` built `dist/` in `1.09s` with zero errors).
* PapaParse + Fuse.js check against [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv): Parsed `600` rows with all `7` expected fields (`company_number,name,old_name,state,incorporated,status,paid_up_capital_inr`) and verified fuzzy/exact matches for `Chndika` (20 matches), `Sahaidriya` (24 matches), `Vasundra` (37 matches), `U63241UP2023PTC100000` (1 match), `Everline Foods` (30 matches), and `Manthan Logistics` (36 matches).
* Production preview (`vite preview`): Verified HTTP `200` for `/` and `/data/companies.csv` (`601` lines).

To run locally in your browser:
```powershell
npm run dev
```

---

## Turn 5 — User
*Timestamp: 2026-12-30T06:12:35Z*

Now implement the real CSV dataset integration.

Dataset location:
public/data/companies.csv

Requirements:

1. Load the CSV file dynamically using PapaParse.
2. Inspect and correctly map the actual CSV column names.
3. Handle headers with spaces, inconsistent capitalization
   and optional empty values.
4. Normalize text for searching without modifying original
   display values.
5. Handle missing company names, CIN and other fields safely.
6. Do not use manually created dummy company records.
7. Show a loading state while the dataset loads.
8. Show a meaningful error if the CSV cannot be loaded.
9. Verify that the expected dataset is loaded successfully.

Create a clean data utility module.

Keep the original values available for displaying results.

Add console-free, user-friendly error handling.

Do not proceed with hardcoded search results.
All search results must come from the provided CSV.

---

## Turn 6 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:14:05Z*

The real CSV dataset integration for [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv) is implemented and verified.

### What Was Implemented

1. **Clean CSV Parsing & Normalization Utility ([csvParser.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/csvParser.js))**
   * **Header normalization (`normalizeCsvHeader`):** Strips UTF-8 BOM (`\uFEFF`), trims spaces, lowercases, converts spaces/hyphens to underscores, and maps known header aliases to the canonical schema (`company_number`, `name`, `old_name`, `state`, `incorporated`, `status`, `paid_up_capital_inr`).
   * **Search-only normalization (`normalizeSearchText`):** Generates `searchName`, `searchOldName`, `searchCin`, and `searchState` (expanding `Pvt Ltd` / `Ltd`, removing punctuation like `(India)`, and collapsing whitespace) while leaving original CSV display fields untouched.
   * **Safe missing-field handling (`mapCsvRowToCompany`):** Skips completely blank rows, safely parses optional/empty values, assigns a fallback `id` (`row-<index>`) when `company_number` is absent, and prevents invalid capital/date crashes.
   * **Dataset validation (`parseCompanyCsv`):** Uses PapaParse (`header: true`, `skipEmptyLines: 'greedy'`), rejects empty files, HTML fallback responses, or missing core headers, and returns verification metadata (`recordCount`, `detectedColumns`, `missingColumns`, `verified`).

2. **Console-Free Data Fetching & Search Integration**
   * [companyService.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/data/companyService.js): Dynamically fetches `public/data/companies.csv` with user-friendly network and HTTP error messages and zero `console.*` calls.
   * [useCompanies.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanies.js): Exposes `companies`, `datasetMeta`, `facets`, `isLoading`, `error`, and `reload`.
   * [searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js) & [useCompanySearch.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanySearch.js): Searches both original fields and normalized search fields with Fuse.js and safely prioritizes CIN substring matches.

3. **UI State & Safe Display Hardening**
   * [CompanySearchPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/CompanySearchPage.jsx) & [ResultsSummary.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/ResultsSummary.jsx): Shows a dedicated loading skeleton state while parsing, a retryable error state on failure, and a `CSV verified (600 records)` indicator once loaded.
   * [CompanyCard.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyCard.jsx), [CompanyGrid.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyGrid.jsx), & [CompanyDetailModal.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyDetailModal.jsx): Render safe fallbacks (`Unnamed Company`, `CIN Unavailable`, `—`) if any field is missing.

### Verification Results

* `Select-String` across `src/`: **0** `console.` calls found.
* `npm run build`: Succeeded in `1.04s` (`vite v8.4.6`).
* `parseCompanyCsv` verification against [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv):
  * `recordCount: 600`, `missingColumns: []`, `verified: true`
  * Verified header cleanup (BOM, spaces, mixed case), search-text normalization preserving original display values (`Girnar Infra (India) Limited` → `girnar infra india limited`, `Everline Foods Pvt Ltd` → `everline foods private limited`), missing CIN/name fallbacks, and user-friendly HTML-response rejection.

---

## Turn 7 — User
*Timestamp: 2026-12-30T06:15:33Z*

Implement a robust company search engine using Fuse.js.

The search must support:

1. Exact company name searches.
2. Partial company name searches.
3. Misspelt company names.
4. Previous/old company names.
5. CIN or company registration number searches.
6. Case-insensitive searching.
7. Extra spaces and punctuation differences.
8. Similar company names.

Search implementation:

- Use weighted Fuse.js fields based on the actual CSV schema.
- Give company name and CIN high priority.
- Include old company names where available.
- Configure fuzzy matching carefully.
- Use sensible thresholds and minimum query lengths.
- Avoid returning unrelated companies.
- Prioritize exact CIN matches.
- Avoid duplicate results.
- Highlight matching text where practical.

Important:
A search for an old company name must return its current
company record.

A misspelt company name should return the closest relevant
company when confidence is sufficient.

Do not show random results for unrelated searches.

Keep the original company name in the result card.

Add a debounce to avoid unnecessary repeated searches.

---

## Turn 8 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:17:56Z*

The Fuse.js company search engine has been refined and verified across exact, partial, misspelt, former-name, CIN, punctuation, and negative test cases.

### Search Engine Implementation

1. **Weighted Schema & Core-Token Normalization ([searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js), [csvParser.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/csvParser.js))**
   * `FUSE_OPTIONS` uses `threshold: 0.30`, `ignoreLocation: true`, `minMatchCharLength: 2`, and `MAX_FUSE_SCORE: 0.65`, weighted across `coreName` (`0.42`), `name` (`0.16`), `company_number` (`0.22`), `coreOldName` (`0.12`), `old_name` (`0.05`), and `state` (`0.03`).
   * `stripLegalTokens` strips generic suffixes (`Private`, `Limited`, `Pvt`, `Ltd`) and punctuation (`(India)` → `india`) into search-only fields (`coreName`, `coreOldName`, `searchName`, `searchOldName`), preventing queries like `"Chandika Textiles Private Limited"` from matching hundreds of unrelated `* Private Limited` entities while keeping the original `name` and `old_name` intact for display.

2. **Debouncing, Minimum Query Length, CIN Priority & Deduplication ([useCompanySearch.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanySearch.js))**
   * **Debounce:** `200ms` via `useDebounce`.
   * **Minimum query length:** Enforces `MIN_QUERY_LENGTH = 2`; 1-character inputs render `QueryTooShortState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx) instead of noisy single-letter matches.
   * **CIN priority:** `compactCinQuery` strips spaces/hyphens and uppercases CIN queries (handling inputs like `"u63241 up 2023 ptc 100000"` or `"100411"`), placing matching `company_number` records first and returning only exact hits when a complete 21-character CIN or 6-digit registration number matches.
   * **Exact/former-name ranking & deduplication:** Exact `searchName`, exact `searchOldName`, and prefix matches sort ahead of fuzzy matches, and results are deduplicated by `item.id`.

3. **Safe Match Highlighting ([HighlightMatch.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/HighlightMatch.jsx))**
   * Merges overlapping/unsorted Fuse.js match intervals cleanly (`mergeRanges`) and falls back to case-insensitive token highlighting (`findTokenRanges`) when normalized/core queries match punctuation or legal-suffix variations.

### Verification Results

* `npm run build`: Passed in `1.14s` (`vite v8.4.6`).
* Search verification against [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv) (600 records):
  * Exact name `"Chandika Textiles Private Limited"` → `20` results, #1 `Chandika Textiles Private Limited` (`U63241UP2023PTC100000`)
  * Case-insensitive `"chandika"` → `20` results, #1 `Chandika Logistics Limited`
  * Misspelt names: `"Chndika"` → `20` results (#1 `Chandika Logistics Limited`), `"Sahaidriya"` → `22` results (#1 `Sahyadriya Agro Limited`), `"Vasundra"` → `31` results (#1 `Vasundhra Packaging Limited`)
  * Former names: `"Everline Foods"` and `"Everline Foods Pvt Ltd"` → `8` results, #1 `Quillon Agro India Private Limited` (`old_name`: `Everline Foods Pvt Ltd`)
  * CIN / registration number: `"U63241UP2023PTC100000"` → `1` exact result; `"u63241 up 2023 ptc 100000"` → `1` exact result; `"100411"` → `1` exact result (`Quillon Agro India Private Limited`)
  * Extra spaces & punctuation: `"  girnar   infra india "` → `11` results, #1 `Girnar Infra (India) Limited`
  * Similar names: `"Manthan Logistics Private Limited"` → `14` results, #1 `Manthan Logistics Private Limited`
  * Short / unrelated queries: `"a"` → `0` (`QueryTooShortState`); `"zzzzzz"` and `"Microsoft Corporation"` → `0` results (no random matches)

---

## Turn 9 — User
*Timestamp: 2026-12-30T06:19:19Z*

Now implement company filters and professional result cards.

Filters:

1. State filter.
2. Company status filter.
3. Clear all filters option.

Important:
Generate filter options dynamically from the actual CSV data.
Do not hardcode states or statuses.

Company result cards should show:

- Company legal name.
- CIN/company number.
- State.
- Company status.
- Previous company name, if available.

Design requirements:

- Make company names prominent.
- Use clear status badges.
- Use consistent card spacing.
- Make similar company records easy to distinguish.
- Display the number of matching results.
- Support combined search and filter operations.
- Keep filters usable on mobile.

Ensure filtering and searching work together correctly.

---

## Turn 10 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:20:25Z*

Company filters and result cards have been updated so all filter options and counts are generated dynamically from [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv) with zero hardcoded states or statuses.

### What Was Implemented

1. **Dynamic CSV-Derived Filter Options & Contextual Counts**
   * [useCompanies.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanies.js) & [constants.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/constants.js): Removed hardcoded `STATUS_OPTIONS`; `facets.states`, `facets.statuses`, `facets.entityTypes`, and counts are now computed dynamically from the parsed CSV dataset.
   * [useCompanySearch.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanySearch.js): Computes live `filterCounts` (`statusCounts`, `stateCounts`, `totalMatchingStatusScope`, `withOldNameCount`) over the active Fuse.js search results so search and filters stay synchronized.

2. **Responsive Filter Controls & Clear All ([FilterBar.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/FilterBar.jsx), [ActiveFilters.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/ActiveFilters.jsx))**
   * **Company Status filter:** Wrapping status pills rendered from `facets.statuses` with live match counts.
   * **State filter:** Select dropdown populated from `facets.states` with contextual counts per state.
   * **Company Type, Sort & Former Name toggle:** Dynamic entity-type options, sorting, and `Has former name` toggle, with mobile-friendly `h-10` touch targets (`sm:h-9`) and single-column stacking on small screens.
   * **Clear all filters:** Available directly in `FilterBar` whenever `hasActiveFilters` is true, as well as via removable chips and `Clear all` in `ActiveFilters`.

3. **Result Cards & Match Summary ([CompanyCard.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/CompanyCard.jsx), [ResultsSummary.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/ResultsSummary.jsx))**
   * Displays prominent company legal name (`font-bold`), monospace CIN with one-click copy, semantic `StatusBadge`, state, former company name (`Formerly: ...`) when present, incorporation date, paid-up capital, and entity class so identically named companies remain clearly distinguishable.
   * Mobile card metadata uses a responsive 2-column-to-3-column layout (`grid-cols-2 sm:grid-cols-3`) to prevent cramped columns on narrow viewports.
   * `ResultsSummary` displays the live count of matching results out of `600`.

### Verification Results

* `npm run build`: Passed in `1.05s` (`vite v8.4.6`).
* Dynamic CSV facet & combined search check on [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv):
  * Extracted `10` states (`Delhi`, `Gujarat`, `Karnataka`, `Kerala`, `Maharashtra`, `Rajasthan`, `Tamil Nadu`, `Telangana`, `Uttar Pradesh`, `West Bengal`).
  * Extracted `4` statuses (`Active`: `339`, `Amalgamated`: `91`, `Strike Off`: `85`, `Under Liquidation`: `85`).
  * Combined query `"Chandika"` + State `"Karnataka"` + Status `"Active"` returned `2` matching records (`U41337KA2002PTC162609 Chandika Steels Private Limited` and `U48131KA2018PTC181652 Chandika Textiles Private Limited`).

---

## Turn 11 — User
*Timestamp: 2026-12-30T06:22:01Z*

Now improve all search states and edge cases.

Implement these scenarios:

1. Empty search input:
   Show a helpful initial state with example searches.

2. No matching company:
   Display:
   "No companies found"

   Explain that the search may not match the registered
   company name.

   Suggest:
   - Check spelling.
   - Try a shorter company name.
   - Search using CIN.
   - Try a previous company name.
   - Remove filters.

3. Very long input:
   Handle extremely long search queries gracefully.
   Do not allow the layout to break.

4. Special characters:
   Handle punctuation, symbols and unusual input safely.

5. CSV loading error:
   Display a useful error message and retry option.

6. No results after filtering:
   Clearly explain that no companies match the selected
   filters.

7. Loading:
   Show a professional loading indicator or skeleton.

8. Invalid input:
   Do not crash the application.

Ensure every state is visually polished and mobile-friendly.

---

## Turn 12 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:23:15Z*

All search states and edge cases have been implemented and verified.

### Implemented States & Edge-Case Handling

1. **Empty Search Input (`InitialSearchBanner` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx))**
   * When no search query or filters are active, displays a helpful banner above the directory showing the total count (`600` companies) and clickable example searches, alongside the hero suggestions.

2. **No Matching Company (`EmptyState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx))**
   * Displays the heading **"No companies found"**, explains that the query may not match a registered company name, CIN, or former name, and lists all five actionable suggestions (*Check spelling*, *Try a shorter company name*, *Search using CIN*, *Try a previous company name*, *Remove filters*), plus quick sample queries and reset buttons.

3. **Very Long Input ([SearchHero.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/SearchHero.jsx), [searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js), [ResultsSummary.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/ResultsSummary.jsx))**
   * Input is bounded (`maxLength={200}`), `normalizeQuery` safely caps search processing at `MAX_QUERY_LENGTH = 150` with a subtle notice in `SearchHero` when exceeded, and `formatQueryPreview` + `break-words` / `truncate` prevent unbroken strings from causing horizontal overflow in `ResultsSummary`, `ActiveFilters`, or `EmptyState`.

4. **Special Characters & Symbol-Only Queries (`InvalidQueryState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx), [useCompanySearch.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/hooks/useCompanySearch.js))**
   * `hasSearchableContent` checks for at least one alphanumeric character; symbol-only inputs (e.g., `!@#$%^&*()`) safely render `InvalidQueryState` (*"Enter letters or numbers to search"*) without running noisy symbol searches, and `HighlightMatch` uses `indexOf` rather than `RegExp` so metacharacters cannot throw.

5. **CSV Loading Error (`ErrorState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx), [companyService.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/data/companyService.js))**
   * Displays a clean, responsive error card with a **Retry loading dataset** button.

6. **No Results After Filtering (`FilterEmptyState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx), [CompanySearchPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/CompanySearchPage.jsx))**
   * Uses `preFilterCount` and `hasFiltersOnly` to distinguish filter-caused empty results from zero-match searches, clearly stating how many companies matched before filters were applied and offering **Remove filters** (keeping the query) or **Reset search & filters**.

7. **Loading (`LoadingState` in [StateFeedback.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/StateFeedback.jsx))**
   * Renders an accessible spinner (`aria-busy="true"`) and 9 responsive card skeletons while the CSV loads and parses.

8. **Invalid Input & Crash Protection ([ErrorBoundary.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/common/ErrorBoundary.jsx), [App.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/App.jsx))**
   * Non-string inputs (`null`, `undefined`, numbers) are safely coerced to `""` in `normalizeQuery` and `normalizeSearchText`, and `ErrorBoundary` wraps the root app shell to prevent blank-screen crashes.

### Verification Results

* `npm run build`: Passed in `1.08s` (`vite v8.4.6`).
* Edge-case utility verification:
  * Non-string inputs (`null`, `123`, `undefined`) → `""` without throwing.
  * 500-character unbroken query → clamped to `150` characters (`<= 150`) and preview truncated to `20` chars + `…`.
  * Symbol-only query `'!@#$%^&*()_+-=[]{}'` → `hasSearchableContent: false`; mixed query `'(Chandika)!'` → `hasSearchableContent: true`.

---
