import { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import { AppProviders } from './AppProviders';
import { AppRoutes } from './AppRoutes';
import { createAppApiClient } from './createClient';
import { createQueryClient } from './queryClient';

/** Hash routing so the static build works from any sub-path and inside a sandboxed frame. */
export const App = () => {
  const [client] = useState(createAppApiClient);
  const [queryClient] = useState(createQueryClient);
  return (
    <AppProviders client={client} queryClient={queryClient}>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProviders>
  );
};
