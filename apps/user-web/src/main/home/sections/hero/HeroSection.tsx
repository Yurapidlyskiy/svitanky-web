import { montserrat } from '@/shared/fonts/montserrat';

import { HERO_STRIPS } from './content';
import { HeroCollage } from './HeroCollage';
import { HeroCopy } from './HeroCopy';
import { HeroStrip } from './HeroStrip';

// `--u` is one stage unit. max(): the frame fills the hero's width and at least 800u of
// its height, so no background shows at the sides or the bottom; min(): the hero stays
// at least 640u tall, so the copy (centred at 460u) never runs off a wide, short screen.
// cqw/cqh are the hero's own box (a size container): no header height, no JavaScript,
// the layout is final straight from SSR.
const UNIT = '[--u:clamp(0.7px,min(max(100cqw/1440,100cqh/800),100cqh/640),1.35px)]';

/**
 * The home first screen: header + hero fill exactly one screen (560px at the least).
 * The section slides up under the transparent home header (absolutely positioned), so
 * both share one ground. Below the first screen it runs on for `--arc-h` more, where the
 * photos continue under the about section's arc; the section crops them there. The
 * gradient is on the first-screen box, so the taller section does not move it.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className={`${montserrat.variable} font-montserrat mt-[calc(var(--site-header-height)*-1)] overflow-hidden bg-brand-sky-wash pb-(--arc-h)`}
    >
      <div className="bg-home-hero flex h-first-screen min-h-[560px] flex-col">
        <div className="h-(--site-header-height) flex-none" />

        <div className="relative min-h-0 flex-1 [container:hero/size]">
          <div className={`absolute inset-0 ${UNIT}`}>
            <HeroCollage />

            {/* Lets the pointer through to the frame; the copy and the strip photos take it back. */}
            <div className="pointer-events-none absolute inset-0 flex flex-col pt-6 hero-phone:pt-4">
              <HeroStrip position="top" rows={HERO_STRIPS.top} />
              <HeroCopy />
              <HeroStrip position="bottom" rows={HERO_STRIPS.bottom} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
