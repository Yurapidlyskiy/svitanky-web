import { montserrat } from '@/shared/fonts/montserrat';

import { HeroCollage } from './HeroCollage';
import { HeroCopy } from './HeroCopy';

/**
 * The home first screen. It slides up under the transparent home header (which is
 * absolutely positioned), so header and hero share one ground with no seam between them.
 * It ends exactly at the hero's bottom edge: the lowest photos are cut by it.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`${montserrat.variable} font-montserrat bg-home-hero mt-[calc(var(--site-header-height)*-1)] overflow-hidden`}
    >
      <div className="h-(--home-header-height)" />

      <div className="relative h-[calc(760px*var(--s))]">
        <HeroCollage />
        <HeroCopy />
      </div>
    </section>
  );
}
