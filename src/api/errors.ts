import type { Schema } from './types';

/** Thrown by query hooks when the API answers with the shared error shape. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly field: string | null;

  constructor(status: number, body: Schema<'Error'>) {
    super(body.message);
    this.name = 'ApiError';
    this.status = status;
    this.code = body.code;
    this.field = body.field ?? null;
  }
}

const isErrorBody = (value: unknown): value is Schema<'Error'> =>
  typeof value === 'object' && value !== null && 'code' in value && 'message' in value;

interface FetchResult<T> {
  data?: T;
  error?: unknown;
  response: Response;
}

/** Returns the data of an openapi-fetch result or throws an ApiError. */
export const unwrap = <T>({ data, error, response }: FetchResult<T>): T => {
  if (data !== undefined) return data;
  const body = isErrorBody(error) ? error : { code: 'unknown', message: response.statusText || 'Request failed' };
  throw new ApiError(response.status, body);
};
