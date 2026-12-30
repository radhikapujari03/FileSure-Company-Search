import { ArrowRight, CheckCircle2, Database, FileSpreadsheet, Search, ShieldCheck } from 'lucide-react';

const DATASET_SCHEMA = [
  { field: 'company_number', description: 'Unique 21-character CIN-style corporate identifier' },
  { field: 'name', description: 'Registered legal name of the company (PTC / PLC)' },
  { field: 'old_name', description: 'Former legal name when a company has renamed' },
  { field: 'state', description: 'Registered Indian state or union territory jurisdiction' },
  { field: 'incorporated', description: 'Date of incorporation in ISO YYYY-MM-DD format' },
  { field: 'status', description: 'Current filing status (Active, Strike Off, Amalgamated, Under Liquidation)' },
  { field: 'paid_up_capital_inr', description: 'Paid-up share capital expressed in Indian Rupees (INR)' },
];

export function AboutPage({ facets, onNavigateToSearch }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="rounded-lg border border-[#E6EAE5] bg-white p-5 sm:p-9">
        <div className="inline-flex items-center gap-2 rounded border border-[#C4DACB] bg-[#DCE9E0]/60 px-2.5 py-1 text-xs font-medium text-[#173F35]">
          <ShieldCheck className="h-3.5 w-3.5" />
          About FileSure Company Search
        </div>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#202923] sm:text-3xl">
          Corporate registry lookup built for legal and financial due diligence.
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#737D76] sm:text-[15px]">
          FileSure Company Search provides Chartered Accountants, company secretaries, legal
          counsel, and business owners with fast, typo-tolerant access to Indian corporate master
          data—making it straightforward to verify entity status, distinguish similarly named
          companies across states, and trace historical names.
        </p>

        {/* Key Capabilities */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-5">
            <Search className="h-4 w-4 text-[#173F35]" />
            <h2 className="mt-3 text-sm font-semibold text-[#202923]">
              Fuzzy & CIN Search
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#737D76]">
              Powered by Fuse.js to handle spelling variations in company names alongside exact
              prefix matching on 21-digit CIN numbers and former names.
            </p>
          </div>

          <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-5">
            <FileSpreadsheet className="h-4 w-4 text-[#173F35]" />
            <h2 className="mt-3 text-sm font-semibold text-[#202923]">
              Original CSV Ingestion
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#737D76]">
              Parses{' '}
              {facets.totalCount > 0 ? `all ${facets.totalCount}` : 'the'} fictional Indian
              company records directly from the source CSV dataset using PapaParse at runtime.
            </p>
          </div>

          <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-5">
            <Database className="h-4 w-4 text-[#173F35]" />
            <h2 className="mt-3 text-sm font-semibold text-[#202923]">
              Entity Disambiguation
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#737D76]">
              Separates identically named entities across states using CIN, incorporation date,
              paid-up capital, and legal status indicators.
            </p>
          </div>
        </div>

        {/* Dataset Breakdown */}
        <div className="mt-9 border-t border-[#E6EAE5] pt-8">
          <h2 className="text-base font-semibold text-[#202923]">
            Registry Dataset Fields
          </h2>
          <p className="mt-1 text-sm text-[#737D76]">
            Every record in the directory reflects the 7 fields present in the source CSV file:
          </p>

          <div className="mt-4 overflow-x-auto rounded-md border border-[#E6EAE5]">
            <table className="min-w-full divide-y divide-[#E6EAE5] text-left text-sm">
              <thead className="bg-[#F7F8F5] text-xs font-semibold tracking-wide text-[#737D76] uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    CSV Column
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EAE5] bg-white">
                {DATASET_SCHEMA.map((row) => (
                  <tr key={row.field}>
                    <td className="px-4 py-3 font-mono text-xs font-medium text-[#173F35] whitespace-nowrap">
                      {row.field}
                    </td>
                    <td className="px-4 py-3 text-[#202923]">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 rounded-md border border-[#E6EAE5] bg-[#173F35] p-5 text-white sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#C5A46D] uppercase">
                <CheckCircle2 className="h-4 w-4" />
                Registry Ready
              </p>
              <p className="mt-1 text-base font-medium text-white">
                {facets.totalCount > 0
                  ? `Explore ${facets.totalCount} companies across ${facets.states.length} states and jurisdictions.`
                  : 'Explore registered Indian companies across states and jurisdictions.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToSearch}
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-[#173F35] transition-colors hover:bg-[#DCE9E0]"
            >
              Open Company Search
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
