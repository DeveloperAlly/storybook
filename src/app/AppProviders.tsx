import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { ApiProvider, type ApiClient } from '../api';
import { AppThemeProvider } from '../theme';

interface AppProvidersProps {
  client: ApiClient;
  queryClient: QueryClient;
  themeId?: string;
  children: ReactNode;
}

/** Every app-wide provider, shared by the app, tests and the component catalogue. */
export const AppProviders = ({ client, queryClient, themeId, children }: AppProvidersProps) => (
  <ApiProvider client={client}>
    <QueryClientProvider client={queryClient}>
      <AppThemeProvider initialThemeId={themeId}>{children}</AppThemeProvider>
    </QueryClientProvider>
  </ApiProvider>
);
