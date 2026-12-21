import { useQuery } from '@tanstack/react-query';
import { useApiClient } from '../ApiProvider';
import { unwrap } from '../errors';
import { queryKeys } from './queryKeys';

/** A published book.json, read by the public reader and the Home sample. */
export const useBook = (slug: string) => {
  const api = useApiClient();
  return useQuery({
    queryKey: queryKeys.book(slug),
    queryFn: async () => unwrap(await api.GET('/books/{slug}', { params: { path: { slug } } })),
  });
};
