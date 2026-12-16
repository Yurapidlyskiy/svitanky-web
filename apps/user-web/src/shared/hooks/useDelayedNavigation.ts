'use client';

import { type MouseEvent, useEffect, useRef, useState } from 'react';

import { useRouter } from '@/shared/i18n/navigation';

import { inPageTarget, PRESS_DELAY_MS, shouldAnimateClick } from '@/shared/lib/delayedNavigation';

/**
 * Lets a link play its press animation before it navigates: a plain click is held for
 * `PRESS_DELAY_MS`, then pushed through the locale-aware router — or, for an in-page link
 * (`#story`), the page scrolls smoothly to its target. The link keeps its real `href`, so
 * prefetch, new-tab clicks and reduced motion (an instant jump, see globals.css) behave as
 * for any link. Repeat clicks while the animation plays are ignored.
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
    timer.current = window.setTimeout(() => go(href), PRESS_DELAY_MS);
  }

  function go(target: string) {
    const id = inPageTarget(target);
    if (id === null) {
      router.push(target);
      return;
    }

    // The link stays on the page, so it can be pressed again.
    timer.current = null;
    setPressed(false);
    window.history.pushState(null, '', target);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return { onClick, pressed };
}
