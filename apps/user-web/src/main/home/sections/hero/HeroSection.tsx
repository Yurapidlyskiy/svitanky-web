import { montserrat } from '@/shared/fonts/montserrat';

import { HERO_STRIPS } from './content';
import { HeroCollage } from './HeroCollage';
import { HeroCopy } from './HeroCopy';
import { HeroStrip } from './HeroStrip';

/**
 * The home first screen. It slides up under the transparent home header (which is
 * absolutely positioned), so header and hero share one ground with no seam between them.
 * It ends exactly at the hero's bottom edge: the lowest photos are cut by it.
 *
 * From 900px: the collage frame, a fixed height scaled by `--s`, the copy in its centre.
 * Below: photo strips above and below the copy, all in the flow.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`${montserrat.variable} font-montserrat bg-home-hero mt-[calc(var(--site-header-height)*-1)] overflow-hidden`}
    >
      <div className="h-(--home-header-height)" />

      <div className="relative flex flex-col pt-6 max-[600px]:pt-4 min-[900px]:block min-[900px]:h-[calc(760px*var(--s))] min-[900px]:pt-0">
        <HeroCollage />
        <HeroStrip rows={HERO_STRIPS.top} />
        <HeroCopy />
        <HeroStrip className="-mb-10" rows={HERO_STRIPS.bottom} />
      </div>
    </section>
  );
}
