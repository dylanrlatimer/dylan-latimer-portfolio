import { useCallback, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchContributions } from '../api/contributions';
import { YEAR_OPTIONS } from '../lib/contributions';
import type { Year } from '../lib/contributions';

const contributionQuery = (year: Year, formatFetchError: (status: number) => string) => ({
  queryKey: ['contributions', year],
  queryFn: () => fetchContributions(year, { formatFetchError }),
  staleTime: Infinity,
});

export function useContributions(year: Year) {
  const tErrors = useTranslations('Errors');
  const formatFetchError = useCallback(
    (status: number) => tErrors('githubContributionsFetchFailed', { status: String(status) }),
    [tErrors],
  );
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery(contributionQuery(year, formatFetchError));

  useEffect(() => {
    const id = setTimeout(() => {
      for (const { value } of YEAR_OPTIONS) queryClient.prefetchQuery(contributionQuery(value, formatFetchError));
    }, 0);
    return () => clearTimeout(id);
  }, [queryClient, formatFetchError]);

  return {
    data,
    loading: isLoading,
    error: error instanceof Error ? error.message : undefined,
  };
}
