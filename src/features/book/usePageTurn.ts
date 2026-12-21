import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

/** Horizontal travel, in CSS pixels, that counts as a swipe. */
const SWIPE_THRESHOLD = 40;

/** Manual page-turn state: buttons, Left / Right arrow keys and swipe. */
export const usePageTurn = (total: number) => {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const goTo = useCallback((next: number) => {
    setIndex(Math.min(Math.max(next, 0), Math.max(total - 1, 0)));
  }, [total]);
  const next = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);
  const prev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') next();
    if (event.key === 'ArrowLeft') prev();
  };
  const onPointerDown = (event: PointerEvent) => {
    startX.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const travel = event.clientX - startX.current;
    startX.current = null;
    if (travel <= -SWIPE_THRESHOLD) next();
    if (travel >= SWIPE_THRESHOLD) prev();
  };

  return {
    index,
    goTo,
    next,
    prev,
    canPrev: index > 0,
    canNext: index < total - 1,
    handlers: { onKeyDown, onPointerDown, onPointerUp },
  };
};
