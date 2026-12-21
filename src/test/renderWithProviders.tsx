import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { AppProviders } from '../app/AppProviders';
import { createApiClient } from '../api';
import { createMockFetch } from '../mocks';
import { createQueryClient } from '../app/queryClient';

/** Renders with the real providers and the in-process mock transport. */
export const renderWithProviders = (ui: ReactElement) => {
  const client = createApiClient({ baseUrl: '/v1', fetch: createMockFetch({ baseUrl: '/v1' }) });
  return render(
    <AppProviders client={client} queryClient={createQueryClient()}>
      {ui}
    </AppProviders>,
  );
};
