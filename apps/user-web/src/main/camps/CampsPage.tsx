import { montserrat } from '@/shared/fonts/montserrat';

import { AwaitsSection } from './sections/awaits';
import { FaqSection } from './sections/faq';
import { HeroSection } from './sections/hero';
import { IntroSection } from './sections/intro';
import { VideoSection } from './sections/video';

// The cream arc's height, by the hero's layouts: phones, tablets, desktop.
const ARC = '[--arc-h:56px] min-[640px]:[--arc-h:80px] min-[1100px]:[--arc-h:120px]';

/**
 * The camps page: the polaroids-on-a-rope hero, then the content rising over its bottom
 * on the cream arc (`--arc-h`), like the about page.
 */
export function CampsPage() {
  return (
    <div className={`${montserrat.variable} font-montserrat ${ARC} bg-canvas`}>
      <HeroSection />
      <IntroSection />
      <AwaitsSection />
      <VideoSection />
      <FaqSection />
    </div>
  );
}
