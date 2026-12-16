import { cn } from '@project/common-ui';
import type { ComponentProps } from 'react';

import { Horizon } from './Horizon';
import { Section } from './Section';

/**
 * `--arc-h`, the arc's height: set it on the page that holds the hero and the arc section,
 * so both read the same value. The hero adds it below itself (`pb-(--arc-h)`).
 */
export const ARC_HEIGHT = '[--arc-h:48px] min-[600px]:[--arc-h:72px] min-[900px]:[--arc-h:120px]';

// The section pulls itself up by `--arc-h` (plus the page's `--section-gap`, if the page
// has one), so the arc's top meets the hero's content box.
const ARC =
  'relative isolate overflow-x-clip bg-transparent mt-[calc(-1*(var(--arc-h)+var(--section-gap,0px)))] pt-[calc(var(--arc-h)+30px)]';

/**
 * The first section under a hero: it rises over the hero's bottom on the cream arc
 * (`Horizon`, behind its content). The home page and the about page share it.
 */
export function ArcSection({
  children,
  className,
  contained = false,
  ...props
}: ComponentProps<typeof Section>) {
  return (
    <Section className={cn(ARC, className)} {...props}>
      <Horizon className="-z-1" />
      {contained ? <div className="mx-auto w-full max-w-7xl">{children}</div> : children}
    </Section>
  );
}
