import { useEffect, type RefObject } from 'react';

import { dotFill } from './lib';

type UseTimelineDotsParams = {
  listRef: RefObject<HTMLElement | null>;
};

/**
 * Ties every `[data-timeline-dot]` inside the list to the scroll position: each frame it
 * writes the dot's `--dot-fill` (0 → idle grey, 1 → accent), so a dot lights up as it crosses
 * the middle of the viewport — where the sticky accent bar ends — and dims again on the way up.
 */
export function useTimelineDots({ listRef }: UseTimelineDotsParams) {
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const dots = Array.from(list.querySelectorAll<HTMLElement>('[data-timeline-dot]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;

      for (const dot of dots) {
        const { height, top } = dot.getBoundingClientRect();
        dot.style.setProperty('--dot-fill', String(dotFill({ height, top, viewportHeight })));
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [listRef]);
}
