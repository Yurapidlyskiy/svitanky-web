import Image from 'next/image';
import type { CSSProperties } from 'react';

import { HERO_PHOTO_SIZES } from '@/shared/config/heroPhotos';

import { HERO_CIRCLES } from './content';
import { HouseFrame } from './HouseFrame';

// Each circle floats at its own pace, from its own phase (globals.css `.hero-float`).
const FLOAT: Record<string, { delay: string; duration: string }> = {
  campfire: { delay: '-3s', duration: '7s' },
  candles: { delay: '-1.4s', duration: '5.2s' },
  hug: { delay: '0s', duration: '6.5s' },
  mountains: { delay: '-2.2s', duration: '5.8s' },
};

const RING = {
  thick: 'border-8 max-[599px]:border-4',
  thin: 'border-6 max-[599px]:border-4',
};

/**
 * The decorative picture beside the copy: a warm glow, the house, four round photos. A
 * 600 × 560 box whose layers are all placed in %, so the whole picture scales with the
 * column. The glow reaches above the box, behind the copy on narrow screens. The circles
 * and the house float out of step; the glow stays still.
 */
export function HeroComposition() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-[600/560] w-full max-w-[520px] min-[900px]:max-w-none max-[599px]:max-w-none"
    >
      <div className="absolute top-[-10.71%] left-[20%] aspect-square w-[66.67%] rounded-full bg-[radial-gradient(closest-side,rgb(255_193_72/0.34),rgb(255_193_72/0.12)_60%,rgb(255_193_72/0))]" />

      <HouseFrame />

      {HERO_CIRCLES.map((circle) => (
        <Image
          alt=""
          className={`hero-float absolute top-(--top) left-(--left) aspect-square h-auto w-(--width) rounded-full border-canvas object-cover shadow-[0_22px_40px_-26px_rgb(27_93_141/0.6)] ${RING[circle.ring]}`}
          key={circle.id}
          loading="eager"
          sizes={HERO_PHOTO_SIZES}
          src={circle.src}
          style={
            {
              '--float-delay': FLOAT[circle.id]?.delay,
              '--float-duration': FLOAT[circle.id]?.duration,
              '--left': circle.left,
              '--top': circle.top,
              '--width': circle.width,
              objectPosition: circle.position,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
