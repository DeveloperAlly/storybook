import { apiConfig, createApiClient, type ApiClient } from '../api';
import { createMockFetch } from '../mocks';

/** Composition root for the API: the env switch picks the mock transport or the real base URL. */
export const createAppApiClient = (): ApiClient =>
  apiConfig.mode === 'mock'
    ? createApiClient({ baseUrl: apiConfig.baseUrl, fetch: createMockFetch({ baseUrl: apiConfig.baseUrl, latencyMs: 250 }) })
    : createApiClient({ baseUrl: apiConfig.baseUrl });
