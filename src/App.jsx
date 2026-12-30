import { useState } from 'react';
import { useCompanies } from './hooks/useCompanies';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CompanySearchPage } from './pages/CompanySearchPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [activePage, setActivePage] = useState('companies');
  const { companies, datasetMeta, facets, isLoading, error, reload } = useCompanies();

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#F7F8F5] text-[#202923]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#173F35] focus:shadow-md"
        >
          Skip to main content
        </a>

        <Header
          activePage={activePage}
          onNavigate={handleNavigate}
          totalCount={facets.totalCount}
        />

        <main id="main-content" className="flex-1" tabIndex={-1}>
          {activePage === 'about' ? (
            <AboutPage
              facets={facets}
              onNavigateToSearch={() => handleNavigate('companies')}
            />
          ) : (
            <CompanySearchPage
              companies={companies}
              datasetMeta={datasetMeta}
              facets={facets}
              isLoading={isLoading}
              error={error}
              reload={reload}
            />
          )}
        </main>

        <Footer totalCount={facets.totalCount} onNavigate={handleNavigate} />
      </div>
    </ErrorBoundary>
  );
}
