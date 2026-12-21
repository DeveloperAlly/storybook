import { Ajv2020 } from 'ajv/dist/2020.js';
import addFormatsModule from 'ajv-formats';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { bookThemes } from '../theme/themes';
import { themes } from './fixtures/themes';
import { SAMPLE_BOOK_SLUG, sampleBook } from './fixtures/sampleBook';
import { createMockFetch } from './transport';
import { mockRoutes } from './routes';

interface Spec {
  paths: Record<string, Record<string, { responses: Record<string, { content?: Record<string, { schema: { $ref?: string } }> }> }>>;
}

const spec = parse(readFileSync(join(process.cwd(), 'openapi/storybook.yaml'), 'utf8')) as Spec;
const ajv = new Ajv2020({ strict: false, allErrors: true });
// ajv-formats is CommonJS; under Vite its plugin function sits on .default.
const addFormats = (addFormatsModule as unknown as { default: (instance: Ajv2020) => Ajv2020 }).default;
addFormats(ajv);
ajv.addSchema(spec, 'spec');

/** Path parameter values that hit the fixtures. */
const sampleParams: Record<string, string> = { slug: SAMPLE_BOOK_SLUG, editionId: sampleBook.edition };

const fill = (path: string) => path.replace(/\{([^}]+)\}/g, (_m, key: string) => sampleParams[key] ?? 'x');
const mockFetch = createMockFetch({ baseUrl: 'http://localhost/v1' });

describe('mock fixtures match the OpenAPI spec', () => {
  it.each(mockRoutes.map((route) => [route.method.toUpperCase(), route.path] as const))('%s %s', async (method, path) => {
    const response = await mockFetch(new Request(`http://localhost/v1${fill(path)}`, { method }));
    const status = String(response.status);
    const schema = spec.paths[path]?.[method.toLowerCase()]?.responses[status]?.content?.['application/json']?.schema;
    expect(schema, `spec has no JSON schema for ${method} ${path} ${status}`).toBeDefined();
    const validate = ajv.compile({ $ref: `spec${schema?.$ref ?? ''}` });
    const body: unknown = await response.json();
    expect(validate(body) ? [] : validate.errors).toEqual([]);
  });

  it('answers operations without a handler with 501 not_mocked in the shared error shape', async () => {
    const response = await mockFetch(new Request('http://localhost/v1/characters', { method: 'POST', body: '{}' }));
    expect(response.status).toBe(501);
    expect(await response.json()).toMatchObject({ code: 'not_mocked' });
  });

  it('every theme in the registry fixture has a book theme file', () => {
    const files = new Set(bookThemes.map((theme) => theme.id));
    expect(themes.map((theme) => theme.id).filter((id) => !files.has(id))).toEqual([]);
  });
});
