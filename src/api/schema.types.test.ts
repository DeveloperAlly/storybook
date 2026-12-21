import { describe, expectTypeOf, it } from 'vitest';
import type { components } from './generated/schema';

type Schemas = components['schemas'];

/**
 * Type-level regression checks for the generated contract. openapi-typescript drops `required`
 * entries in an allOf branch unless the branch also lists those properties, so these tests fail
 * if a request or response type stops requiring a field the spec requires.
 */
describe('generated API types', () => {
  it('accepts a valid character create body and rejects an empty one', () => {
    expectTypeOf<{ name: string; role: Schemas['CharacterRole'] }>().toExtend<Schemas['CharacterCreate']>();
    expectTypeOf<Record<string, never>>().not.toExtend<Schemas['CharacterCreate']>();
  });

  it('keeps inherited required fields required on Page and Story responses', () => {
    expectTypeOf<Schemas['Page']>().toHaveProperty('words');
    expectTypeOf<Pick<Schemas['Page'], 'words' | 'textLayer' | 'background'>>().toEqualTypeOf<
      Required<Pick<Schemas['Page'], 'words' | 'textLayer' | 'background'>>
    >();
    expectTypeOf<Pick<Schemas['Story'], 'title' | 'pageOrder' | 'cover'>>().toEqualTypeOf<
      Required<Pick<Schemas['Story'], 'title' | 'pageOrder' | 'cover'>>
    >();
  });

  it('keeps patch bodies fully optional', () => {
    expectTypeOf<Record<string, never>>().toExtend<Schemas['CharacterPatch']>();
    expectTypeOf<Record<string, never>>().toExtend<Schemas['PagePatch']>();
  });
});
