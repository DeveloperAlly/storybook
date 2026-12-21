/** The single switch between the in-process mock transport and a real API base URL. */
export type ApiMode = 'mock' | 'real';

export interface ApiConfig {
  mode: ApiMode;
  baseUrl: string;
}

const readMode = (value: unknown): ApiMode => (value === 'real' ? 'real' : 'mock');

export const apiConfig: ApiConfig = {
  mode: readMode(import.meta.env.VITE_API_MODE),
  baseUrl: typeof import.meta.env.VITE_API_BASE_URL === 'string' ? import.meta.env.VITE_API_BASE_URL : '/v1',
};
