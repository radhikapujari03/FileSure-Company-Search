import { useEffect, useRef, useState } from 'react';
import { Lock, Menu, ShieldCheck, X } from 'lucide-react';

export function Header({ activePage, onNavigate, totalCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSignInNotice, setShowSignInNotice] = useState(false);
  const signInContainerRef = useRef(null);

  useEffect(() => {
    if (!showSignInNotice) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowSignInNotice(false);
      }
    };

    const handleClickOutside = (event) => {
      if (
        signInContainerRef.current &&
        !signInContainerRef.current.contains(event.target)
      ) {
        setShowSignInNotice(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSignInNotice]);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E6EAE5] bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Minimal FileSure Branding */}
        <button
          type="button"
          onClick={() => handleNavClick('companies')}
          className="flex min-w-0 items-center gap-2.5 rounded-md py-1 pr-1 text-left transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#173F35] text-white">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-[#202923] sm:text-lg">
              FileSure
            </span>
            <span className="hidden text-xs font-medium text-[#737D76] sm:inline">
              Corporate Registry
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => handleNavClick('companies')}
            className={`relative inline-flex h-16 items-center gap-2 text-sm font-medium transition-colors ${
              activePage === 'companies'
                ? 'text-[#173F35]'
                : 'text-[#737D76] hover:text-[#202923]'
            }`}
          >
            <span>Companies</span>
            {totalCount > 0 && (
              <span className="rounded border border-[#E6EAE5] bg-[#F7F8F5] px-1.5 py-0.5 text-[11px] font-medium text-[#737D76] tabular-nums">
                {totalCount}
              </span>
            )}
            {activePage === 'companies' && (
              <span
                className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#173F35]"
                aria-hidden="true"
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className={`relative inline-flex h-16 items-center text-sm font-medium transition-colors ${
              activePage === 'about'
                ? 'text-[#173F35]'
                : 'text-[#737D76] hover:text-[#202923]'
            }`}
          >
            <span>About</span>
            {activePage === 'about' && (
              <span
                className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#173F35]"
                aria-hidden="true"
              />
            )}
          </button>
        </nav>

        {/* Desktop Sign in (visual only) */}
        <div className="hidden items-center md:flex">
          <div ref={signInContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setShowSignInNotice((prev) => !prev)}
              aria-expanded={showSignInNotice}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E6EAE5] bg-white px-3.5 text-sm font-medium text-[#202923] transition-colors hover:border-[#285B4B] hover:text-[#173F35]"
            >
              <Lock className="h-3.5 w-3.5 text-[#737D76]" />
              <span>Sign in</span>
            </button>

            {showSignInNotice && (
              <div
                role="status"
                className="absolute right-0 mt-2 w-64 rounded-lg border border-[#E6EAE5] bg-white p-3.5 text-xs text-[#737D76] shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="leading-relaxed">
                    <span className="font-semibold text-[#202923]">Public registry access:</span>{' '}
                    Sign in is visual-only—no login is required to search companies.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowSignInNotice(false)}
                    aria-label="Dismiss notice"
                    className="rounded p-0.5 text-[#737D76] hover:text-[#202923]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E6EAE5] text-[#202923] transition-colors hover:bg-[#F7F8F5] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E6EAE5] bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('companies')}
              className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${
                activePage === 'companies'
                  ? 'bg-[#DCE9E0]/60 text-[#173F35]'
                  : 'text-[#202923] hover:bg-[#F7F8F5]'
              }`}
            >
              <span>Companies</span>
              {totalCount > 0 && (
                <span className="rounded border border-[#E6EAE5] bg-white px-1.5 py-0.5 text-xs text-[#737D76] tabular-nums">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`flex items-center rounded-md px-3 py-2 text-sm font-medium ${
                activePage === 'about'
                  ? 'bg-[#DCE9E0]/60 text-[#173F35]'
                  : 'text-[#202923] hover:bg-[#F7F8F5]'
              }`}
            >
              About
            </button>

            <div className="mt-2 border-t border-[#E6EAE5] pt-3">
              <button
                type="button"
                onClick={() => setShowSignInNotice((prev) => !prev)}
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-md border border-[#E6EAE5] bg-white px-4 text-sm font-medium text-[#202923] hover:bg-[#F7F8F5]"
              >
                <Lock className="h-3.5 w-3.5 text-[#737D76]" />
                <span>Sign in</span>
              </button>
              {showSignInNotice && (
                <p className="mt-2 text-center text-xs text-[#737D76]">
                  Visual-only button — registry search is open without authentication.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
