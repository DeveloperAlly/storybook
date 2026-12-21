import { useLayoutEffect, useRef } from 'react';
import { applyCssVars } from './applyTokens';

/**
 * Ref callback target that receives data-driven CSS variables without an inline style prop.
 * Variables that become undefined, or disappear from the set, are removed from the element,
 * so a reused element never keeps a stale override.
 */
export const useCssVars = <E extends HTMLElement>(vars: Readonly<Record<string, string | undefined>>) => {
  const ref = useRef<E>(null);
  const applied = useRef<ReadonlySet<string>>(new Set());
  // Encode undefined as null so a removal changes the key (JSON.stringify drops undefined values).
  const key = JSON.stringify(Object.entries(vars).map(([name, value]) => [name, value ?? null]));
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const next = Object.fromEntries((JSON.parse(key) as [string, string | null][]).map(([name, value]) => [name, value ?? undefined]));
    const removals = Object.fromEntries([...applied.current].filter((name) => !(name in next)).map((name) => [name, undefined]));
    applyCssVars(element, { ...removals, ...next });
    applied.current = new Set(Object.entries(next).filter(([, value]) => value !== undefined).map(([name]) => name));
  }, [key]);
  return ref;
};
