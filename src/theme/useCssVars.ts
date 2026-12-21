import { useLayoutEffect, useRef } from 'react';
import { applyCssVars } from './applyTokens';

/** Ref callback target that receives data-driven CSS variables without an inline style prop. */
export const useCssVars = <E extends HTMLElement>(vars: Readonly<Record<string, string | undefined>>) => {
  const ref = useRef<E>(null);
  const key = JSON.stringify(vars);
  useLayoutEffect(() => {
    if (ref.current) applyCssVars(ref.current, JSON.parse(key) as Record<string, string | undefined>);
  }, [key]);
  return ref;
};
