# Project Planning & Architecture

Initial project brief, inspection of the 600-company CSV dataset, data structure and inconsistency audit, scalable folder layout, and setup plan.

- **Source Conversation ID:** `4f4e978a-a697-4dd9-a6d3-e482f5ac0d42`
- **Environment:** Google Antigravity (local desktop coding agent; no public web share URL exists)
- **Included Turns:** 2

---

## Turn 1 — User
*Timestamp: 2026-12-30T05:57:41Z*

I want to build a professional company search web application
for FileSure as part of a developer internship take-home
assignment.

Project name: FileSure Company Search

Create a React + Vite application using JavaScript.

Technology stack:
- React
- Vite
- Tailwind CSS
- Lucide React icons
- Fuse.js for fuzzy searching
- PapaParse for CSV parsing

The application must search through 600 fictional Indian
companies using the original CSV dataset.

First, inspect the existing project folder and CSV file.

Before coding:
1. Inspect the CSV headers and sample records.
2. Understand the data structure.
3. Identify company name, CIN/company number, old names,
   state and company status fields.
4. Identify missing or inconsistent values.
5. Propose a clean component architecture.

Create a scalable project structure with separate components,
pages, utilities, hooks and data handling.

Do not invent company records or CSV field names.

Do not start implementing the complete application yet.
First show me the architecture and setup plan.

After approval, initialize the project and install dependencies.

*[Attachment included: text/csv]*

---

## Turn 2 — Assistant (Antigravity)
*Timestamp: 2026-12-30T05:57:48Z*

### 1. Workspace & CSV Inspection

* **Workspace status:** `c:\Users\user5\Desktop\FileSure-Company-Search` is currently empty (verified via directory listing; no `package.json` or `.csv` file exists on disk yet). The 600-record dataset was provided inline in your prompt, so during setup we will save that exact unmodified CSV into the project.
* **Record count:** 1 header row + **600 company rows** (`company_number` sequence runs from `100000` to `182063` in steps of `137`).
* **CSV Headers:**
  ```csv
  company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
  ```
* **Sample Records (verbatim):**
  ```csv
  U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
  U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
  U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
  U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
  U17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgamated,34000000
  ```

---

### 2. Data Structure & Field Mapping

| CSV Header | Role / Meaning | Format & Observed Values |
| :--- | :--- | :--- |
| `company_number` | **CIN / Company Number** (unique primary key) | 21-character CIN-style ID, e.g. `U63241UP2023PTC100000` (`U` + 5 digits + 2-letter state code + 4-digit year + `PTC`/`PLC` + 6-digit number). |
| `name` | **Company Name** | String ending in `Private Limited` (for `PTC`) or `Limited` (for `PLC`). |
| `old_name` | **Previous / Old Name** | Optional string; empty for most records, populated when the company had a prior name. |
| `state` | **Registered State / UT** | 10 observed values: `Delhi`, `Gujarat`, `Karnataka`, `Kerala`, `Maharashtra`, `Rajasthan`, `Tamil Nadu`, `Telangana`, `Uttar Pradesh`, `West Bengal`. |
| `incorporated` | **Incorporation Date** | ISO date string `YYYY-MM-DD` (spanning 1985–2024; matches the year embedded in `company_number`). |
| `status` | **Company Status** | 4 observed values: `Active`, `Strike Off`, `Amalgamated`, `Under Liquidation`. |
| `paid_up_capital_inr` | **Paid-up Capital (INR)** | Raw integer string in rupees (e.g., `200000` to `49900000`, in multiples of `100000`). |

---

### 3. Missing or Inconsistent Values Identified

1. **Missing `old_name` values:** Most records have an empty `old_name` (`,,`). The UI and Fuse.js search configuration must treat empty `old_name` values safely without rendering blank badges or skewing search scores.
2. **Inconsistent legal suffixes in `old_name`:** While `name` consistently spells out `Private Limited` or `Limited`, `old_name` mixes abbreviated and full forms—e.g. `Everline Foods Pvt Ltd` vs. `Harbourly Electricals Private Limited`. Search/highlighting should handle both `Pvt Ltd` and `Private Limited` gracefully.
3. **Inconsistent `(India)` formatting in `name`:** Some names use parentheses (`Girnar Infra (India) Limited`, `Indrayani Packaging (India) Private Limited`) while others omit them (`Bluepeak Infra India Limited`).
4. **Duplicate company names across distinct CINs:** Multiple records share identical `name` values across different states/years (e.g., `Manthan Logistics Private Limited` appears in `TG`, `KA`, `MH`, and `RJ`). Therefore, **`company_number` must be used as the unique React key and identifier**, never `name`.
5. **Geographic & historical quirks:** `Delhi` (an NCT/Union Territory) appears under `state`, and some `Telangana` records carry pre-2014 incorporation dates (e.g., `U16488TG1997PTC100685`, `1997-10-23`). Filtering should treat `state` strictly as the raw CSV category without assuming pre/post-2014 state rules.
6. **Raw string types from CSV:** `paid_up_capital_inr` and `incorporated` parse as strings from CSV and need parsing/formatting utilities (INR Lakhs/Crores formatting, readable date formatting, and numeric sorting).

---

### 4. Proposed Scalable Project Structure

```text
FileSure-Company-Search/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── data/
│       └── companies.csv              # Exact original 600-record CSV dataset
└── src/
    ├── main.jsx
    ├── App.jsx                        # App shell & top-level routing/state
    ├── index.css                      # Tailwind CSS entry & theme tokens
    ├── data/
    │   └── companyService.js          # Fetches & parses CSV via PapaParse + normalizes fields
    ├── utils/
    │   ├── formatters.js              # INR (Lakhs/Crores) formatting, date formatting, CIN breakdown
    │   ├── searchConfig.js            # Fuse.js keys, weights, threshold & search query helpers
    │   └── constants.js               # Status badge styles, sort options, page sizes
    ├── hooks/
    │   ├── useCompanies.js            # Loads CSV dataset once, manages loading/error & derived facets
    │   ├── useCompanySearch.js        # Debounced Fuse.js fuzzy search + filters + sorting + pagination
    │   └── useDebounce.js             # Reusable debounce hook for smooth typing
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx             # FileSure branding, dataset count badge
    │   │   └── Footer.jsx             # Minimal footer / attribution
    │   ├── search/
    │   │   ├── SearchBar.jsx          # Fuzzy search input (name, CIN, old_name, state) + clear + shortcut
    │   │   ├── FilterBar.jsx          # State dropdown, Status pills, Company Type (PTC/PLC), Sort control
    │   │   └── ActiveFilters.jsx      # Removable filter chips + "Clear all"
    │   ├── companies/
    │   │   ├── ResultsSummary.jsx     # Match count, status breakdown KPIs, active query feedback
    │   │   ├── CompanyCard.jsx        # Clean card with name, CIN copy button, status badge, old_name tag, state, capital, date
    │   │   ├── CompanyGrid.jsx        # Responsive grid/list view with pagination
    │   │   ├── CompanyDetailModal.jsx # Slide-over/modal showing full company details & parsed CIN structure
    │   │   └── HighlightMatch.jsx     # Highlights matched substrings from Fuse.js indices
    │   └── common/
    │       ├── StatusBadge.jsx        # Color-coded status pill (Active, Strike Off, Amalgamated, Under Liquidation)
    │       ├── Pagination.jsx         # Accessible page controls
    │       └── StateFeedback.jsx      # Loading skeleton, CSV error retry, and empty-results state
    └── pages/
        └── CompanySearchPage.jsx      # Composes search, filters, summary, results, and detail modal
```

---

### 5. Component & Data Flow Architecture

1. **Data Ingestion (`companyService.js` + `useCompanies`):**
   * Loads `/data/companies.csv` using `Papa.parse` (`header: true`, `skipEmptyLines: true`, `transformHeader` trimming).
   * Preserves all original CSV fields verbatim and derives clean display/filter helpers (e.g., numeric `paidUpCapital`, `incorporationYear`, entity classification `Private` vs `Public` from `PTC`/`PLC` in `company_number`, and unique sorted `states` & `statuses`).
2. **Search & Filtering (`useCompanySearch` + `searchConfig.js`):**
   * **Fuse.js** indexes `name` (highest weight), `company_number`, `old_name`, and `state` with `includeMatches: true` so matched text can be highlighted in results.
   * **Exact/substring CIN boost:** Queries matching CIN prefixes (e.g. `U63241` or `100000`) surface reliably alongside fuzzy company-name matches (including typos like `Chndika` or `Sahaidriya`).
   * **Faceted filtering & sorting:** Filters by `status`, `state`, and "Has Old Name" / entity type (`PTC` vs `PLC`), and sorts by Relevance, Name (A–Z), Paid-up Capital (High–Low / Low–High), or Incorporation Date (Newest / Oldest).
3. **Presentation (`CompanySearchPage` + UI Components):**
   * Responsive single-page dashboard with KPI summary strip (total companies, active count, filtered count), search & filter toolbar, paginated card/table toggle or clean card grid, one-click CIN copy, and a detail modal inspecting full metadata + decoded CIN segments.

---

### 6. Setup Plan (Upon Your Approval)

1. Initialize a Vite + React (JavaScript) project in `c:\Users\user5\Desktop\FileSure-Company-Search`.
2. Install dependencies: `lucide-react`, `fuse.js`, `papaparse`, and Tailwind CSS (`tailwindcss`, `@tailwindcss/vite`).
3. Save the original 600-record CSV dataset into `public/data/companies.csv` without altering any records or headers.
4. Scaffold the modular folder structure (`data/`, `utils/`, `hooks/`, `components/`, `pages/`) and verify build + live search functionality.

Please confirm if you approve this architecture and setup plan (or let me know if you want any adjustments such as table vs. card view or specific filters), and I will initialize the project and install dependencies.

---
