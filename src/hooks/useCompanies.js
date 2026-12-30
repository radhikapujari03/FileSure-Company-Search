import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCompanies } from '../data/companyService';

export function useCompanies() {
  const [companies, setCompanies] = useState([]);
  const [datasetMeta, setDatasetMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDataset = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { companies: records, meta } = await fetchCompanies();
      setCompanies(records);
      setDatasetMeta(meta);
    } catch (err) {
      setCompanies([]);
      setDatasetMeta(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load the company registry dataset.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDataset();
  }, [loadDataset]);

  const facets = useMemo(() => {
    const stateCounts = {};
    const statusCounts = {};
    const entityTypeMap = new Map();
    let withOldNameCount = 0;

    for (const company of companies) {
      if (company.state) {
        stateCounts[company.state] = (stateCounts[company.state] || 0) + 1;
      }
      if (company.status) {
        statusCounts[company.status] = (statusCounts[company.status] || 0) + 1;
      }
      if (company.ownershipCode) {
        if (!entityTypeMap.has(company.ownershipCode)) {
          entityTypeMap.set(company.ownershipCode, {
            code: company.ownershipCode,
            label: company.entityClass || company.ownershipCode,
            count: 0,
          });
        }
        entityTypeMap.get(company.ownershipCode).count += 1;
      }
      if (company.hasOldName) withOldNameCount += 1;
    }

    const states = Object.keys(stateCounts).sort((a, b) => a.localeCompare(b));
    const statuses = Object.keys(statusCounts).sort((a, b) => {
      if (a === 'Active') return -1;
      if (b === 'Active') return 1;
      return statusCounts[b] - statusCounts[a] || a.localeCompare(b);
    });
    const entityTypes = Array.from(entityTypeMap.values()).sort((a, b) =>
      a.label.localeCompare(b.label)
    );

    return {
      states,
      stateCounts,
      statuses,
      statusCounts,
      entityTypes,
      withOldNameCount,
      totalCount: companies.length,
    };
  }, [companies]);

  return {
    companies,
    datasetMeta,
    facets,
    isLoading,
    error,
    reload: loadDataset,
  };
}
