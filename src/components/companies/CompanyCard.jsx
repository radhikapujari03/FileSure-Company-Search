import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  History,
  MapPin,
} from 'lucide-react';
import { formatCompactINR, formatIncorporationDate } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { HighlightMatch } from './HighlightMatch';

export function CompanyCard({ company, matches, query, onSelect }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCin = async (event) => {
    event.stopPropagation();
    if (!company.company_number) return;
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const displayName = company.name || 'Unnamed Company';
  const displayCin = company.company_number || 'CIN Unavailable';

  return (
    <article className="group relative flex h-full flex-col justify-between rounded-lg border border-[#E6EAE5] bg-white p-4 transition-colors hover:border-[#285B4B] sm:p-5">
      <div>
        {/* Primary Row: Company Name + Status Badge */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-[15px] font-semibold leading-snug tracking-tight text-[#202923]">
            <button
              type="button"
              onClick={() => onSelect(company)}
              aria-label={`View registry details for ${displayName} (${displayCin})`}
              className="text-left transition-colors group-hover:text-[#173F35] after:absolute after:inset-0 after:rounded-lg focus:outline-none"
            >
              {company.name ? (
                <HighlightMatch
                  text={company.name}
                  matches={matches}
                  fieldKey="name"
                  query={query}
                />
              ) : (
                <span className="italic text-[#737D76]">Unnamed Company</span>
              )}
            </button>
          </h3>

          <StatusBadge status={company.status} />
        </div>

        {/* Secondary Information Row: CIN + Copy + Entity Class */}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="inline-flex min-w-0 items-center rounded border border-[#E6EAE5] bg-[#F7F8F5] px-2 py-0.5 font-mono text-xs text-[#202923] break-all">
            {company.company_number ? (
              <HighlightMatch
                text={company.company_number}
                matches={matches}
                fieldKey="company_number"
                query={query}
              />
            ) : (
              <span className="text-[#737D76]">CIN Unavailable</span>
            )}
          </span>

          {company.company_number && (
            <button
              type="button"
              onClick={handleCopyCin}
              title="Copy CIN"
              aria-label={`Copy CIN ${company.company_number}`}
              className="relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[#E6EAE5] bg-white text-[#737D76] transition-colors hover:border-[#285B4B] hover:text-[#173F35]"
            >
              {copied ? (
                <Check className="h-3 w-3 text-[#173F35]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
            </button>
          )}

          <span className="ml-auto text-[11px] font-medium text-[#737D76]">
            {company.entityClass}
          </span>
        </div>

        {/* Previous Name displayed only when available */}
        {company.old_name && (
          <div className="mt-3 flex items-start gap-2 rounded-md border border-[#E3D3B3] bg-[#FBF8F1] px-2.5 py-1.5 text-xs text-[#202923]">
            <History className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A46D]" />
            <div className="min-w-0 break-words">
              <span className="font-medium text-[#737D76]">Formerly: </span>
              <span className="font-medium text-[#202923]">
                <HighlightMatch
                  text={company.old_name}
                  matches={matches}
                  fieldKey="old_name"
                  query={query}
                />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Divider & Metadata Row */}
      <div className="mt-4 border-t border-[#E6EAE5] pt-3">
        <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:grid-cols-3 sm:gap-2">
          <div className="min-w-0">
            <dt className="flex items-center gap-1 text-[11px] font-medium text-[#737D76]">
              <MapPin className="h-3 w-3 shrink-0" />
              State
            </dt>
            <dd className="mt-0.5 truncate font-medium text-[#202923]">
              {company.state ? (
                <HighlightMatch
                  text={company.state}
                  matches={matches}
                  fieldKey="state"
                  query={query}
                />
              ) : (
                '—'
              )}
            </dd>
          </div>

          <div className="min-w-0">
            <dt className="flex items-center gap-1 text-[11px] font-medium text-[#737D76]">
              <Calendar className="h-3 w-3 shrink-0" />
              Inc. Date
            </dt>
            <dd className="mt-0.5 truncate font-medium text-[#202923] tabular-nums">
              {formatIncorporationDate(company.incorporated)}
            </dd>
          </div>

          <div className="col-span-2 flex items-center justify-between border-t border-[#E6EAE5] pt-2 sm:col-span-1 sm:block sm:border-t-0 sm:pt-0 sm:text-right">
            <dt className="text-[11px] font-medium text-[#737D76]">Paid-up Cap.</dt>
            <dd className="flex items-center justify-end gap-1 font-semibold text-[#173F35] tabular-nums sm:mt-0.5">
              <span>{formatCompactINR(company.paidUpCapital)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#737D76] transition-colors group-hover:text-[#173F35]" />
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
