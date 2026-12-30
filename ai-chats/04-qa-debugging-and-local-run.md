# QA Audit, Debugging & Local Execution

17-scenario QA audit against companies.csv, bug identification and fixes (filter reset on suggestions, summary visibility, partial CIN detection, fallback counts), and running the local Vite dev server.

- **Source Conversation ID:** `4f4e978a-a697-4dd9-a6d3-e482f5ac0d42`
- **Environment:** Google Antigravity (local desktop coding agent; no public web share URL exists)
- **Included Turns:** 4

---

## Turn 16 — User
*Timestamp: 2026-12-30T06:26:07Z*

Act as a senior QA engineer.

Audit the entire FileSure Company Search application.

Test the following:

1. Exact company name.
2. Partial company name.
3. Misspelt company name.
4. Old company name.
5. Exact CIN.
6. Partial CIN.
7. Wrong company name.
8. Random unrelated text.
9. Empty input.
10. Very long input.
11. Special characters.
12. State filtering.
13. Status filtering.
14. Combined search and filters.
15. Clearing filters.
16. CSV loading failure.
17. Mobile responsiveness.

Use actual records from companies.csv.

Do not fabricate test results.

Identify bugs, explain their causes and fix them.

Check:
- No React console errors.
- No broken imports.
- No missing dependencies.
- No duplicate results.
- No incorrect company mappings.
- No layout overflow.
- No broken routes.

Run the production build and resolve all errors.

At the end, provide a QA report with:
- Tests performed.
- Passed tests.
- Failed tests.
- Fixes applied.
- Remaining limitations.

---

## Turn 17 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:27:54Z*

## FileSure Company Search — QA Audit Report

### 1. Tests Performed

* **Automated Search, Filter, & CSV Integration Suite** against [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv) (600 records) using [csvParser.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/csvParser.js), [searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js), and [formatters.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/formatters.js):
  * Dataset integrity (`600` unique CINs, `0` invalid dates, `0` invalid capitals, `0` missing expected columns).
  * Scenarios 1–16: exact company name, partial company name, misspelt company name (`Chndika`), old company name (`Everline Foods`), exact CIN (`U91543WB1991PTC100411`), partial CIN (`U63241`, `UP2023PTC`), wrong company name (`Tata Motors`), random unrelated text (`qwertyuiop`), empty input, very long input (`500` chars), special characters (`!@#$%^&*`), state filtering (`Kerala`), status filtering (`Under Liquidation`), combined search + filters (`Chandika` + `Karnataka` + `Active`), clearing filters, and CSV failure modes (empty file, HTML fallback response, invalid headers).
* **Build, Static & Serving Checks:**
  * `Select-String` across `src/` for `console.*` calls.
  * `npm run build` (`vite build`) verifying all imports, dependencies, JSX compilation, and Tailwind CSS bundling.
  * `vite preview` live HTTP check verifying `/` (`200`) and `/data/companies.csv` (`200`, `601` lines).
* **Mobile Responsiveness (Item 17):** Audited responsive Tailwind layout classes across all components; live Chrome rendering could not be executed (see Remaining Limitations).

---

### 2. Passed Tests

All **17 / 17** automated assertions in the post-fix QA suite passed with `0` duplicate results:

| # | Scenario | Observed Result |
| :--- | :--- | :--- |
| 1 | Exact company name (`Chandika Textiles Private Limited`) | `20` results, #1 `U63241UP2023PTC100000` |
| 2 | Partial company name (`Bluepeak`) | `25` results, #1 `U75012KL1992PLC179597` |
| 3 | Misspelt company name (`Chndika`) | `20` results, #1 `U74859KA2005PLC171240` (`Chandika Logistics Limited`) |
| 4 | Old company name (`Everline Foods`) | `8` results, #1 `U91543WB1991PTC100411` (`Quillon Agro India Private Limited`, `old_name`: `Everline Foods Pvt Ltd`) |
| 5 | Exact CIN (`U91543WB1991PTC100411`) | `1` result (`Quillon Agro India Private Limited`) |
| 6a | Partial CIN prefix (`U63241`) | `1` result (`U63241UP2023PTC100000`) |
| 6b | Partial CIN segment (`UP2023PTC`) | `12` results, #1 `U63241UP2023PTC100000` |
| 7 | Wrong company name (`Tata Motors`) | `0` results (triggers `EmptyState`) |
| 8 | Random unrelated text (`qwertyuiop`) | `0` results (triggers `EmptyState`) |
| 9 | Empty input (`""`) | `600` results |
| 10 | Very long input (`500` chars) | `0` results, clamped cleanly to `150` chars (`MAX_QUERY_LENGTH`) |
| 11 | Special characters (`!@#$%^&*`) | `0` results, `isSymbolOnlyQuery: true` (triggers `InvalidQueryState`) |
| 12 | State filtering (`Kerala`) | `52` results |
| 13 | Status filtering (`Under Liquidation`) | `85` results |
| 14 | Combined search + filters (`Chandika` + `Karnataka` + `Active`) | `2` results, #1 `U41337KA2002PTC162609` |
| 15 | Clearing filters | Restores `600` results |
| 16 | CSV failure modes (empty, HTML fallback, bad headers) | All 3 rejected with user-friendly messages |

* **Console calls in `src/`:** `0`
* **Production build (`npm run build`):** Passed in `1.13s` (`dist/index.html` `0.84 kB`, `dist/assets/index-BWhSfhAM.css` `39.36 kB`, `dist/assets/index-CaXlLQRG.js` `338.91 kB`)
* **Production preview:** HTTP `200` for `/` and `/data/companies.csv` (`601` lines)

---

### 3. Failed Tests

* **Automated functional & build tests:** `0` failures after fixes.
* **Live browser rendering (Item 17 — Mobile Responsiveness in Chrome):** Not executed via browser automation because Chrome remote debugging (`DevToolsActivePort`) was unavailable on the host environment.

---

### 4. Fixes Applied During QA

1. **Suggestion click did not reset `Has former name` toggle ([CompanySearchPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/CompanySearchPage.jsx)):**
   * *Cause:* `handleSelectSuggestion` reset `state`, `status`, and `entityType`, but omitted `onlyWithOldName`, which could leave `0` results when clicking a suggestion without a former name.
   * *Fix:* Updated `handleSelectSuggestion` to call `clearFiltersOnly()` before `setQuery(suggestedQuery)`.
2. **Contradictory summary & layout switcher during short/symbol-only queries ([CompanySearchPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/CompanySearchPage.jsx), [ResultsSummary.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/companies/ResultsSummary.jsx)):**
   * *Cause:* `ResultsSummary` rendered `"Found 0 matching companies..."` and the `Cards | Registry Table` toggle even when `isQueryTooShort`, `isSymbolOnlyQuery`, or `totalResults === 0`.
   * *Fix:* Hid `ResultsSummary` when `isQueryTooShort` or `isSymbolOnlyQuery` is active, and hid the layout switcher whenever `totalResults === 0`.
3. **Partial ROC/year/type CIN segments missed `isCinLikeQuery` priority ([searchConfig.js](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/utils/searchConfig.js)):**
   * *Cause:* `isCinLikeQuery` only matched `^[UL]\d{2,}` and `^\d{5,6}$`, missing fragments like `UP2023PTC` or `PTC100000`.
   * *Fix:* Extended `isCinLikeQuery` to also recognize `^[A-Z]{2}\d{4}(PTC|PLC)?` and `^(PTC|PLC)\d{2,}`.
4. **Hardcoded `|| 600` count fallbacks when dataset is unloaded or failed ([SearchHero.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/search/SearchHero.jsx), [Footer.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/components/layout/Footer.jsx), [AboutPage.jsx](file:///c:/Users/user5/Desktop/FileSure-Company-Search/src/pages/AboutPage.jsx)):**
   * *Cause:* Components fell back to `|| 600` before CSV load or during CSV error states.
   * *Fix:* Conditionally display numeric counts only when `totalCount > 0`.

---

### 5. Remaining Limitations

* **Live Browser / Visual Pixel Audit:** Chrome DevTools MCP could not connect (`C:\Users\user5\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` missing), so live visual rendering across `1440px`, `1024px`, `768px`, `390px`, and `320px` and live React DOM hook behavior (such as debounce timing and keyboard Tab traversal in a real browser) should be spot-checked manually via `npm run dev`.
* **Authentication ("Sign in"):** As specified in the frontend requirements, the **Sign in** button is visual-only (shows an informational notice rather than real authentication).
* **Dataset Scope:** Search, filters, and CIN breakdown operate strictly on the client-side 600-record dataset in [companies.csv](file:///c:/Users/user5/Desktop/FileSure-Company-Search/public/data/companies.csv).

---

## Turn 18 — User
*Timestamp: 2026-12-30T06:28:14Z*

run this project

---

## Turn 19 — Assistant (Antigravity)
*Timestamp: 2026-12-30T06:28:39Z*

The Vite development server is running outside the sandbox at **http://localhost:5173/**. You can open it directly in your browser.

---
