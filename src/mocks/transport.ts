import type { FetchLike } from '@/api';
import { matchRoute, type MockResult, type MockRoute } from './router';
import { mockRoutes } from './routes';

export interface MockFetchOptions {
  /** Path prefix the client sends, e.g. /v1. */
  baseUrl?: string;
  routes?: readonly MockRoute[];
  /** Simulated network latency, so loading states can be seen. */
  latencyMs?: number;
}

const jsonResponse = (status: number, body: unknown): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const toResponse = (result: MockResult<unknown>): Response => {
  if (result.status === 204) return new Response(null, { status: 204 });
  if ('error' in result) return jsonResponse(result.status, { field: null, ...result.error });
  return jsonResponse(result.status, result.body);
};

const readBody = async (request: Request): Promise<unknown> => {
  const text = await request.text();
  return text ? (JSON.parse(text) as unknown) : undefined;
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * An in-process fetch that answers API requests from typed fixtures.
 * Not a service worker: previews run in sandboxed frames that block service workers.
 */
export const createMockFetch = ({ baseUrl = '/v1', routes = mockRoutes, latencyMs = 0 }: MockFetchOptions = {}): FetchLike =>
  async (request) => {
    const url = new URL(request.url, 'http://mock.local');
    const prefix = new URL(baseUrl, 'http://mock.local').pathname.replace(/\/$/, '');
    const pathname = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : url.pathname;
    if (latencyMs > 0) await wait(latencyMs);
    const matched = matchRoute(routes, request.method, pathname);
    if (!matched) {
      return toResponse({ status: 501, error: { code: 'not_mocked', message: `${request.method} ${pathname} has no mock handler yet` } });
    }
    return toResponse(matched.route.handle({ params: matched.params, query: url.searchParams, body: await readBody(request) }));
  };
