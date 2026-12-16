import { montserrat } from '@/shared/fonts/montserrat';

import { BecomeRaySection } from './sections/become-ray';
import { HeroSection } from './sections/hero';

// `--overlap`: how far the donation card reaches up into the hero; `--arc-h`: the height
// of the cream arc at the hero's bottom, behind the card's middle.
const PAGE_VARS =
  '[--arc-h:56px] [--overlap:220px] min-[640px]:[--arc-h:90px] min-[640px]:[--overlap:300px] lg:[--arc-h:120px] lg:[--overlap:380px]';

/** The hero, and the donation card sitting on the arc where the hero ends. */
export function SupportPage() {
  return (
    <div
      className={`${montserrat.variable} ${PAGE_VARS} overflow-x-clip bg-canvas font-montserrat`}
    >
      <HeroSection />
      <BecomeRaySection />
    </div>
  );
}
