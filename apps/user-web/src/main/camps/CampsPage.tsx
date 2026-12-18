import { AboutSection } from './sections/about';
import { HeroSection } from './sections/hero';

// The cream arc's height, by the hero's layouts: phones, tablets, desktop.
const ARC = '[--arc-h:56px] min-[640px]:[--arc-h:80px] min-[1100px]:[--arc-h:120px]';

/**
 * The camps page: the polaroids-on-a-rope hero, then the content rising over its bottom
 * on the cream arc (`--arc-h`), like the about page.
 */
export function CampsPage() {
  return (
    <div className={`${ARC} bg-canvas`}>
      <HeroSection />
      <AboutSection />
    </div>
  );
}
