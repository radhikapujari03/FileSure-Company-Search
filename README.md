# FileSure Company Search

A modern Indian corporate registry search web application built with React, Vite, Tailwind CSS, Fuse.js, and PapaParse. Designed for Chartered Accountants, company secretaries, legal counsel, and finance teams to verify company records, CIN numbers, statuses, and historical company names across 600 fictional Indian corporate entities.

---

## Features

- **Fuzzy & Exact Company Search (Fuse.js):** Supports exact legal names, partial names, misspelt company names (e.g., `Chndika`, `Sahaidriya`, `Vasundra`), case-insensitive queries, extra whitespace, and punctuation differences (`Girnar Infra (India) Limited` vs. `Girnar Infra India`).
- **Former Name Lookup:** Searching a previous company name (`old_name`) returns the current registered entity and highlights the former name (`Formerly: ...`).
- **CIN & Registration Number Search:** Supports full 21-character CINs, spaced/lowercase CIN inputs, ROC/year segments (e.g., `UP2023PTC`), and 6-digit registration numbers with exact-match prioritization and one-click CIN copy.
- **Dynamic CSV Integration (PapaParse):** Dynamically fetches and parses `public/data/companies.csv` at runtime, normalizing headers and search text without altering original display values.
- **Dynamic Faceted Filtering & Sorting:** Filters by Company Status, State/Jurisdiction, Company Type (`PTC`/`PLC`), and Former Name availability—generated dynamically from the CSV dataset with live contextual counts—plus sorting by Relevance, Name, Paid-up Capital, and Incorporation Date.
- **Dual Views & Detail Modal:** Switch between responsive Company Cards and a Registry Table, or open any record for a full detail view including formatted INR capital and decoded 21-character CIN segments.
- **Resilient Edge-Case States:** Dedicated loading skeletons, retryable CSV error handling, filter-empty vs. zero-match states with actionable suggestions, short-query and symbol-only input handling, and a React `ErrorBoundary`.

---

## Technology Stack

- **Framework:** React 19 + Vite 8 (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React (`lucide-react`)
- **Fuzzy Search:** Fuse.js (`fuse.js`)
- **CSV Parsing:** PapaParse (`papaparse`)

---

## Project Folder Structure

```text
FileSure-Company-Search/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── .gitignore
├── README.md
├── public/
│   └── data/
│       └── companies.csv                  # Original 600-company CSV dataset
└── src/
    ├── main.jsx
    ├── App.jsx                            # Root shell, ErrorBoundary, page navigation
    ├── index.css                          # Tailwind CSS entry & Sage/Forest theme base
    ├── data/
    │   └── companyService.js              # Fetches public/data/companies.csv & handles errors
    ├── hooks/
    │   ├── useCompanies.js                # Loads CSV once & computes dynamic facets
    │   ├── useCompanySearch.js            # Debounced Fuse.js search, filters, sort & pagination
    │   └── useDebounce.js                 # Reusable input debounce hook
    ├── pages/
    │   ├── CompanySearchPage.jsx          # Main search, filters, results & detail modal page
    │   └── AboutPage.jsx                  # Registry overview & CSV schema documentation
    ├── utils/
    │   ├── constants.js                   # Status badge styles, sort options & example queries
    │   ├── csvParser.js                   # Header normalization, search text normalization & PapaParse
    │   ├── formatters.js                  # INR Crores/Lakhs formatting, dates & CIN decoder
    │   └── searchConfig.js                # Fuse.js weights, thresholds, min/max lengths & CIN check
    └── components/
        ├── common/
        │   ├── ErrorBoundary.jsx
        │   ├── Pagination.jsx
        │   ├── StateFeedback.jsx
        │   └── StatusBadge.jsx
        ├── companies/
        │   ├── CompanyCard.jsx
        │   ├── CompanyDetailModal.jsx
        │   ├── CompanyGrid.jsx
        │   ├── HighlightMatch.jsx
        │   └── ResultsSummary.jsx
        ├── layout/
        │   ├── Footer.jsx
        │   └── Header.jsx
        └── search/
            ├── ActiveFilters.jsx
            ├── FilterBar.jsx
            └── SearchHero.jsx
```

---

## Installation

Prerequisites: Node.js (v18+ recommended) and npm.

```bash
git clone <your-repository-url>
cd FileSure-Company-Search
npm install
```

---

## Local Development

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (by default `http://localhost:5173/`).

---

## Production Build

Build the optimized static bundle into `dist/`:

```bash
npm run build
```

Preview the production build locally before deploying:

```bash
npm run preview
```

Verify that both `/` and `/data/companies.csv` are present in `dist/` and return HTTP `200`.

---

## Deployment (Vercel & Static Hosting)

The repository includes [vercel.json](./vercel.json) configured for Vite:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Static Asset & CSV Compatibility:**
  - `public/data/companies.csv` is copied to `dist/data/companies.csv` and fetched via `${import.meta.env.BASE_URL}data/companies.csv`.
  - `vercel.json` serves `/data/*.csv` with `Content-Type: text/csv; charset=utf-8` and excludes `/data/` and `/assets/` from SPA fallback rewrites so the CSV is never intercepted by `index.html`.

To deploy on Vercel:
1. Push the repository to GitHub (or import the project in the Vercel dashboard).
2. Keep the default Vite settings (`npm run build` / `dist`), which are automatically picked up from `vercel.json`.
3. Deploy.

---

## Search Architecture

1. **Dynamic CSV Parsing (`src/utils/csvParser.js` & `src/data/companyService.js`):**
   - Fetches `/data/companies.csv`, rejects empty or HTML-fallback responses, normalizes CSV headers (handling BOM, spaces, and inconsistent casing), and maps rows safely even if optional fields are blank.
   - Generates search-only fields (`searchName`, `searchOldName`, `coreName`, `coreOldName`, `searchCin`, `searchState`) by expanding abbreviations (`Pvt Ltd` → `private limited`), stripping punctuation, and stripping generic corporate suffixes (`Private`, `Limited`, `Pvt`, `Ltd`)—while keeping original CSV values untouched for display.

2. **Debounced Weighted Search (`src/utils/searchConfig.js` & `src/hooks/useCompanySearch.js`):**
   - Queries are debounced (`200ms`), clamped (`150` chars max), validated (`2` chars minimum, requires alphanumeric characters), and matched with Fuse.js (`threshold: 0.30`, `MAX_FUSE_SCORE: 0.65`) weighted across `coreName` (`0.42`), `company_number` (`0.22`), `name` (`0.16`), `coreOldName` (`0.12`), `old_name` (`0.05`), and `state` (`0.03`).
   - Exact legal name, exact former name, and CIN substring matches are ranked ahead of fuzzy matches and deduplicated by record ID.

---

## Dataset Information

Source file: `public/data/companies.csv` (600 fictional Indian company records, 601 lines including header).

| CSV Column | Description |
| :--- | :--- |
| `company_number` | Unique 21-character CIN-style identifier (`U` + 5 digits + 2-letter state code + 4-digit year + `PTC`/`PLC` + 6-digit sequence) |
| `name` | Current registered company name |
| `old_name` | Previous company name (optional; empty when the entity has not renamed) |
| `state` | Registered state / union territory (`Delhi`, `Gujarat`, `Karnataka`, `Kerala`, `Maharashtra`, `Rajasthan`, `Tamil Nadu`, `Telangana`, `Uttar Pradesh`, `West Bengal`) |
| `incorporated` | Incorporation date in `YYYY-MM-DD` format |
| `status` | Company status (`Active`, `Strike Off`, `Amalgamated`, `Under Liquidation`) |
| `paid_up_capital_inr` | Paid-up share capital in Indian Rupees (INR) |

---

## Known Limitations

- **Client-Side Dataset:** All 600 records are loaded and indexed in the browser; scaling to hundreds of thousands of real MCA records would require server-side search/pagination.
- **Visual-Only Sign In:** The header **Sign in** button is a UI placeholder with no backend authentication.
- **Fictional Data:** All company names, CINs, dates, and paid-up capital figures are synthetic test data (including pre-2014 incorporation dates for Telangana records).
