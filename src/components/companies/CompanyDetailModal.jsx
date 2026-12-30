import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  Copy,
  History,
  IndianRupee,
  MapPin,
  X,
} from 'lucide-react';
import {
  formatCompactINR,
  formatExactINR,
  formatIncorporationDate,
  parseCIN,
} from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';

export function CompanyDetailModal({ company, onClose }) {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!company) return undefined;

    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive instanceof HTMLElement) {
        previousActive.focus();
      }
    };
  }, [company, onClose]);

  if (!company) return null;

  const cinParts = parseCIN(company.company_number);

  const handleCopy = async () => {
    if (!company.company_number) return;
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="company-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202923]/55 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E6EAE5] bg-white shadow-xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E6EAE5] bg-[#173F35] px-4 py-4 text-white sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={company.status} size="md" />
              <span className="rounded border border-[#285B4B] bg-[#1E4A3E] px-2 py-0.5 text-xs font-medium text-[#DCE9E0]">
                {company.entityClass}
              </span>
            </div>
            <h2
              id="company-modal-title"
              className="mt-3 text-lg font-semibold leading-snug text-white sm:text-xl"
            >
              {company.name || 'Unnamed Company'}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded border border-[#285B4B] bg-[#1E4A3E] px-2.5 py-1 font-mono text-xs text-[#DCE9E0] break-all">
                {company.company_number || 'CIN Unavailable'}
              </span>
              {company.company_number && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded border border-[#285B4B] bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#DCE9E0]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy CIN
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close company details"
            className="shrink-0 rounded-md p-1.5 text-[#DCE9E0] transition-colors hover:bg-[#285B4B] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
          {/* Former Name Banner */}
          {company.old_name && (
            <div className="flex items-start gap-3 rounded-md border border-[#E3D3B3] bg-[#FBF8F1] p-3.5">
              <History className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-[#737D76] uppercase">
                  Previous Company Name
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#202923]">
                  {company.old_name}
                </p>
              </div>
            </div>
          )}

          {/* Core Master Fields */}
          <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737D76]">
                <MapPin className="h-3.5 w-3.5 text-[#173F35]" />
                Registered State / UT
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#202923]">
                {company.state || '—'}
              </dd>
            </div>

            <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737D76]">
                <Calendar className="h-3.5 w-3.5 text-[#173F35]" />
                Date of Incorporation
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#202923] tabular-nums">
                {formatIncorporationDate(company.incorporated)}
                {company.incorporated ? (
                  <span className="ml-2 font-mono text-xs font-normal text-[#737D76]">
                    ({company.incorporated})
                  </span>
                ) : null}
              </dd>
            </div>

            <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737D76]">
                <IndianRupee className="h-3.5 w-3.5 text-[#173F35]" />
                Paid-up Capital
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#202923] tabular-nums">
                {formatCompactINR(company.paidUpCapital)}
                <span className="ml-2 text-xs font-normal text-[#737D76]">
                  ({formatExactINR(company.paidUpCapital)})
                </span>
              </dd>
            </div>

            <div className="rounded-md border border-[#E6EAE5] bg-[#F7F8F5] p-3.5">
              <dt className="flex items-center gap-1.5 text-xs font-medium text-[#737D76]">
                <Building2 className="h-3.5 w-3.5 text-[#173F35]" />
                Entity Classification
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#202923]">
                {company.entityClass}
              </dd>
            </div>
          </dl>

          {/* Decoded CIN Structure */}
          {cinParts && (
            <div className="rounded-md border border-[#E6EAE5] p-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#737D76] uppercase">
                CIN Structural Breakdown
              </h3>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-[#737D76]">Listing Status</dt>
                  <dd className="mt-0.5 font-semibold text-[#202923]">
                    {cinParts.listingStatus}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737D76]">Industry Code</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#202923]">
                    {cinParts.industryCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737D76]">ROC State Code</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#202923]">
                    {cinParts.stateCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737D76]">Inc. Year</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#202923]">
                    {cinParts.incorporationYear}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737D76]">Company Category</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#202923]">
                    {cinParts.ownershipCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#737D76]">Registration No.</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#202923]">
                    {cinParts.registrationNumber}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end border-t border-[#E6EAE5] bg-[#F7F8F5] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#173F35] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#285B4B]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
