import type { paths } from '@/api/generated/schema';

export type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';
export type ApiPath = keyof paths;

type Operation<P extends ApiPath, M extends Method> = NonNullable<paths[P][M]>;
type Responses<P extends ApiPath, M extends Method> = Operation<P, M> extends { responses: infer R } ? R : never;
type JsonBody<R> = R extends { content: { 'application/json': infer B } } ? B : never;
type SuccessCode = 200 | 201 | 202;

/** The JSON body the spec says a successful response of this operation carries. */
export type SuccessBody<P extends ApiPath, M extends Method> = JsonBody<
  Responses<P, M>[keyof Responses<P, M> & SuccessCode]
>;

export interface MockRequest {
  params: Readonly<Record<string, string>>;
  query: URLSearchParams;
  body: unknown;
}

export type MockResult<B> =
  | { status: 200 | 201 | 202; body: B }
  | { status: 204 }
  | { status: 400 | 401 | 402 | 404 | 409 | 501; error: { code: string; message: string; field?: string | null } };

export interface MockRoute {
  method: Method;
  path: ApiPath;
  pattern: RegExp;
  keys: readonly string[];
  handle: (request: MockRequest) => MockResult<unknown>;
}

const compile = (path: string): { pattern: RegExp; keys: string[] } => {
  const keys: string[] = [];
  const source = path.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    keys.push(key);
    return '([^/]+)';
  });
  return { pattern: new RegExp(`^${source}$`), keys };
};

/** Declares a mock handler whose response body is checked against the spec at compile time. */
export const route = <P extends ApiPath, M extends Method>(
  method: M,
  path: P,
  handle: (request: MockRequest) => MockResult<SuccessBody<P, M>>,
): MockRoute => ({ method, path, ...compile(path), handle });

export const notFound = (message: string): MockResult<never> => ({ status: 404, error: { code: 'not_found', message } });

export const matchRoute = (routes: readonly MockRoute[], method: string, pathname: string) => {
  for (const candidate of routes) {
    if (candidate.method !== method.toLowerCase()) continue;
    const match = candidate.pattern.exec(pathname);
    if (!match) continue;
    const params: Record<string, string> = {};
    candidate.keys.forEach((key, index) => {
      params[key] = decodeURIComponent(match[index + 1] ?? '');
    });
    return { route: candidate, params };
  }
  return null;
};
