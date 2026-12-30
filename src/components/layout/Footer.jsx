import { ShieldCheck } from 'lucide-react';

export function Footer({ totalCount, onNavigate }) {
  return (
    <footer className="mt-14 border-t border-[#E6EAE5] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-7 text-sm sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#173F35] text-white">
            <ShieldCheck className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#202923]">FileSure</p>
            <p className="text-xs text-[#737D76]">
              © 2026 FileSure.{' '}
              {totalCount > 0
                ? `Corporate registry lookup across ${totalCount} fictional Indian companies.`
                : 'Indian corporate information platform.'}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex items-center gap-5 text-xs font-medium text-[#737D76]">
          <button
            type="button"
            onClick={() => onNavigate('companies')}
            className="transition-colors hover:text-[#173F35]"
          >
            Companies
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="transition-colors hover:text-[#173F35]"
          >
            About
          </button>
        </nav>
      </div>
    </footer>
  );
}
