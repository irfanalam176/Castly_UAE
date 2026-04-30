// hooks/useJobFilters.ts
import { useState, useMemo, useCallback } from 'react';
import { useDebounce } from 'use-debounce';
import { FilterParams } from '../components/home/actionSheets/FilterSheet';

// ─── Tab → API param map ──────────────────────────────────────────────────────

const getTabParams = (label: string) => {
  if (label.includes('Top Rated')) return { sortBy: 'highest_pay', sortOrder: 'desc' };
  if (label.includes('Urgent'))    return { urgent: true };
  if (label.includes('Nearby'))    return { sortBy: 'nearest' };
  return {};
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useJobFilters = () => {
  const [page, setPage]                   = useState(1);
  const [search, setSearch]               = useState('');
  const [selectedLabel, setSelectedLabel] = useState('All Jobs');
  const [activeFilters, setActiveFilters] = useState<FilterParams | null>(null);

  const [debouncedSearch] = useDebounce(search, 500);

  const tabParams = useMemo(
    () => getTabParams(selectedLabel),
    [selectedLabel],
  );

  const params = useMemo(() => ({
    page,
    pageSize: 10,
    query: debouncedSearch,
    ...tabParams,
    ...(activeFilters?.sortBy             && { sortBy: activeFilters.sortBy }),
    ...(activeFilters?.sortOrder          && { sortOrder: activeFilters.sortOrder }),
    ...(activeFilters?.minPay   != null   && { minPay: activeFilters.minPay }),
    ...(activeFilters?.maxPay   != null   && { maxPay: activeFilters.maxPay }),
    ...(activeFilters?.category?.length   && { category: activeFilters.category }),
    ...(activeFilters?.specialty?.length  && { specialty: activeFilters.specialty }),
    ...(activeFilters?.durationRanges?.length && { durationRanges: activeFilters.durationRanges }),
    ...(activeFilters?.urgent             && { urgent: activeFilters.urgent }),
    ...(activeFilters?.verifiedOnly       && { verifiedOnly: activeFilters.verifiedOnly }),
  }), [page, debouncedSearch, tabParams, activeFilters]);

  // ─── Handlers ───────────────────────────────────────────────────────────────

  const handleSelectTab = useCallback((label: string) => {
    setSelectedLabel(label);
    setPage(1);
  }, []);

  const handleFiltersApply = useCallback((filters: FilterParams) => {
    setActiveFilters(filters);
    setPage(1);
  }, []);

  const handleSearchChange = useCallback((text: string) => {
    setSearch(text);
    setPage(1);
  }, []);

  const handleLoadMore = useCallback((isFetchingMore: boolean, hasMore: boolean) => {
    if (!isFetchingMore && hasMore) {
      setPage(prev => prev + 1);
    }
  }, []);

  const resetAll = useCallback(() => {
    setPage(1);
    setSearch('');
    setSelectedLabel('All Jobs');
    setActiveFilters(null);
  }, []);

  return {
    // state
    page,
    search,
    selectedLabel,
    activeFilters,
    // derived
    params,
    // handlers
    handleSelectTab,
    handleFiltersApply,
    handleSearchChange,
    handleLoadMore,
    resetAll,
  };
};