import { ChevronLeft, ChevronRight } from 'lucide-react';

function getPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-start');
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < totalPages - 1) pages.push('ellipsis-end');

  pages.push(totalPages);
  return pages;
}

export function Pagination({ currentPage, totalPages, totalResults, pageSize, onPageChange }) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalResults);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E6EAE5] pt-6 sm:flex-row"
    >
      <p className="text-sm text-[#737D76] tabular-nums">
        Showing <span className="font-semibold text-[#202923]">{startItem}</span> to{' '}
        <span className="font-semibold text-[#202923]">{endItem}</span> of{' '}
        <span className="font-semibold text-[#202923]">{totalResults}</span> companies
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E6EAE5] bg-white px-3 py-1.5 text-sm font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {pageNumbers.map((entry) => {
          if (typeof entry === 'string') {
            return (
              <span key={entry} className="px-2 text-sm text-[#737D76]">
                …
              </span>
            );
          }

          const isActive = entry === currentPage;
          return (
            <button
              key={entry}
              type="button"
              onClick={() => onPageChange(entry)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[36px] min-w-[2.25rem] rounded-md px-2.5 py-1.5 text-sm font-medium tabular-nums transition-colors ${
                isActive
                  ? 'bg-[#173F35] text-white'
                  : 'border border-[#E6EAE5] bg-white text-[#202923] hover:border-[#285B4B] hover:text-[#173F35]'
              }`}
            >
              {entry}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E6EAE5] bg-white px-3 py-1.5 text-sm font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
