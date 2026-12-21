import { useQuery } from '@tanstack/react-query';
import { useApiClient } from '../ApiProvider';
import { unwrap } from '../errors';
import { queryKeys } from './queryKeys';

/** The theme registry (read-only). */
export const useThemes = () => {
  const api = useApiClient();
  return useQuery({
    queryKey: queryKeys.themes(),
    queryFn: async () => unwrap(await api.GET('/themes')).items,
    staleTime: Infinity,
  });
};
