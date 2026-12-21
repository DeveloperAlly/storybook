import type { GlobalProvider } from '@ladle/react';
import { useState } from 'react';
import { AppProviders } from '../src/app/AppProviders';
import { createQueryClient } from '../src/app/queryClient';
import { createApiClient } from '../src/api';
import { createMockFetch } from '../src/mocks';
import '../src/theme/global.css';

/** Every story renders inside the real providers, the light app theme and the mock API. */
export const Provider: GlobalProvider = ({ children }) => {
  const [client] = useState(() => createApiClient({ baseUrl: '/v1', fetch: createMockFetch() }));
  const [queryClient] = useState(createQueryClient);
  return (
    <AppProviders client={client} queryClient={queryClient}>
      {children}
    </AppProviders>
  );
};
