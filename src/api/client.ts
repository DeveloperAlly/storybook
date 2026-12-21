import createClient from 'openapi-fetch';
import type { paths } from './generated/schema';

export type FetchLike = (request: Request) => Promise<Response>;

export interface CreateApiClientOptions {
  baseUrl: string;
  /** Injectable transport. The app passes the mock fetch in mock mode; omit it to use the browser fetch. */
  fetch?: FetchLike;
}

/** Resolves a relative base (e.g. /v1) against the document, so Request objects always get an absolute URL. */
const absolute = (baseUrl: string): string =>
  typeof document === 'undefined' ? baseUrl : new URL(baseUrl, document.baseURI).href;

/** The one place the typed API client is created. */
export const createApiClient = ({ baseUrl, fetch: transport }: CreateApiClientOptions) =>
  createClient<paths>({ baseUrl: absolute(baseUrl), fetch: transport ?? ((request: Request) => fetch(request)) });

export type ApiClient = ReturnType<typeof createApiClient>;
