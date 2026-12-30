import { History } from 'lucide-react';
import { formatCompactINR, formatIncorporationDate } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { CompanyCard } from './CompanyCard';
import { HighlightMatch } from './HighlightMatch';

export function CompanyGrid({ entries, viewMode, query, onSelectCompany }) {
  if (viewMode === 'table') {
    return (
      <div className="w-full max-w-full overflow-hidden rounded-lg border border-[#E6EAE5] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E6EAE5] text-left text-sm">
            <thead className="bg-[#F7F8F5] text-xs font-semibold tracking-wide text-[#737D76] uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Company Name & Former Name
                </th>
                <th scope="col" className="px-4 py-3">
                  CIN
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
                <th scope="col" className="px-4 py-3">
                  State
                </th>
                <th scope="col" className="px-4 py-3">
                  Incorporated
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Paid-up Capital
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAE5] bg-white">
              {entries.map(({ item, matches }) => (
                <tr
                  key={item.id}
                  onClick={() => onSelectCompany(item)}
                  className="cursor-pointer transition-colors hover:bg-[#F7F8F5]"
                >
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-[#202923]">
                      {item.name ? (
                        <HighlightMatch
                          text={item.name}
                          matches={matches}
                          fieldKey="name"
                          query={query}
                        />
                      ) : (
                        <span className="italic text-[#737D76]">Unnamed Company</span>
                      )}
                    </div>
                    {item.old_name && (
                      <div className="mt-1 inline-flex items-center gap-1 text-xs text-[#737D76]">
                        <History className="h-3 w-3 shrink-0 text-[#C5A46D]" />
                        <span>
                          Formerly:{' '}
                          <HighlightMatch
                            text={item.old_name}
                            matches={matches}
                            fieldKey="old_name"
                            query={query}
                          />
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#202923] whitespace-nowrap">
                    {item.company_number ? (
                      <HighlightMatch
                        text={item.company_number}
                        matches={matches}
                        fieldKey="company_number"
                        query={query}
                      />
                    ) : (
                      <span className="text-[#737D76]">CIN Unavailable</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3.5 text-[#202923] whitespace-nowrap">
                    {item.state ? (
                      <HighlightMatch
                        text={item.state}
                        matches={matches}
                        fieldKey="state"
                        query={query}
                      />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-[#737D76] tabular-nums whitespace-nowrap">
                    {formatIncorporationDate(item.incorporated)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-[#173F35] tabular-nums whitespace-nowrap">
                    {formatCompactINR(item.paidUpCapital)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ item, matches }) => (
        <CompanyCard
          key={item.id}
          company={item}
          matches={matches}
          query={query}
          onSelect={onSelectCompany}
        />
      ))}
    </div>
  );
}
