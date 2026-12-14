'use client';

import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { useRouter } from '@/shared/i18n/navigation';

import { PRESS_DELAY_MS, shouldAnimateClick } from '@/shared/lib/delayedNavigation';

/**
 * Lets a link play its press animation before it navigates: a plain click is held for
 * `PRESS_DELAY_MS`, then pushed through the locale-aware router. The link keeps its real
 * `href`, so prefetch, new-tab clicks and reduced motion behave as for any link. Repeat
 * clicks while the animation plays are ignored.
 */
export function useDelayedNavigation({ href }: { href: string }) {
  const router = useRouter();
  const timer = useRef<number | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    []
  );

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (event.defaultPrevented || !shouldAnimateClick(event, reducedMotion)) return;

    event.preventDefault();
    if (timer.current !== null) return;

    setPressed(true);
    timer.current = window.setTimeout(() => router.push(href), PRESS_DELAY_MS);
  }

  return { onClick, pressed };
}
