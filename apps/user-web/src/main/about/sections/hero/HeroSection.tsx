import { montserrat } from '@/shared/fonts/montserrat';

import { HeroComposition } from './HeroComposition';
import { HeroCopy } from './HeroCopy';

// 1240px column, copy left and the composition right from 900px (the picture gets the
// wider share); one column below it, the copy first.
const GRID =
  'mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-5 pt-8 pb-12 min-[600px]:px-8 ' +
  'min-[900px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] min-[1100px]:gap-14';

/**
 * The about first screen, built like the home one: the section slides up under the
 * transparent header, so both share one ground, and fills at least the screen, its
 * content centred. Below that it runs on for `--arc-h` more (`ARC_HEIGHT` on the page),
 * where the story section's cream arc rises over it.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="about-hero-title"
      className={`${montserrat.variable} font-montserrat isolate -mt-(--site-header-height) overflow-x-clip bg-page-hero pb-(--arc-h)`}
    >
      <div className="flex min-h-first-screen flex-col">
        <div className="h-(--site-header-height) flex-none" />

        <div className="flex flex-1 items-center">
          <div className={GRID}>
            <HeroCopy />
            <HeroComposition />
          </div>
        </div>
      </div>
    </section>
  );
}
