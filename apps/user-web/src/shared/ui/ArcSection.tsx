import { cn } from '@project/common-ui';
import type { ComponentProps } from 'react';

import { Section } from './Section';

/**
 * `--arc-h`, the arc's height: set it on the page that holds the hero and the arc section,
 * so both read the same value. The hero adds it below itself (`pb-(--arc-h)`).
 */
export const ARC_HEIGHT = '[--arc-h:48px] min-[600px]:[--arc-h:72px] min-[900px]:[--arc-h:120px]';

// The section opens with a cream arc over the hero's ground, below the first screen: it
// pulls itself up by `--arc-h` (plus the page's `--section-gap`, if the page has one), so
// the arc's top meets the hero's content box. The arc is a `::before` wider than the
// screen, cropped by the section's own `overflow-x-clip`; flatter on phones. No shadow.
const ARC =
  'isolate overflow-x-clip bg-transparent mt-[calc(-1*(var(--arc-h)+var(--section-gap,0px)))] pt-[calc(var(--arc-h)+30px)] ' +
  'before:absolute before:top-0 before:left-[-20%] before:-z-1 before:h-full before:w-[140%] before:rounded-[50%_50%_0_0/var(--arc-h)_var(--arc-h)_0_0] before:bg-canvas ' +
  'max-[599px]:before:left-[-40%] max-[599px]:before:w-[180%]';

/**
 * The first section under a hero: it rises over the hero's bottom on a cream arc — the
 * "horizon". The home page and the about page share it. Needs `position: relative` from
 * its parent's layout or the caller (`relative`), so the arc is placed against it.
 */
export function ArcSection({ className, ...props }: ComponentProps<typeof Section>) {
  return <Section className={cn('relative', ARC, className)} {...props} />;
}
