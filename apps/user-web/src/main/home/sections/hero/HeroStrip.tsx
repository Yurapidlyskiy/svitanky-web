import Image from 'next/image';

import { HERO_PHOTO_SIZES, type HeroStripPhoto } from './content';

type HeroStripProps = {
  /** Top: two whole rows under the menu. Bottom: the rest, overflowing past the hero. */
  position: 'bottom' | 'top';
  rows: HeroStripPhoto[][];
};

/**
 * A band of photo rows above or below the copy, shown while the hero is narrow or tall
 * (`hero-bands`). The top band takes its rows' height — one row, or none, when a short
 * hero would push the copy out of the first screen; the bottom band takes the rest and
 * lets its rows run on below it — the section crops them. A row is wider than the screen
 * and centred without `safe`, so it overflows both edges equally. Same `sizes` as the
 * collage, so no photo downloads twice.
 */
export function HeroStrip({ position, rows }: HeroStripProps) {
  return (
    <div
      aria-hidden="true"
      className={`hidden flex-col gap-5 hero-bands:flex hero-phone:gap-3.5 ${
        position === 'top' ? 'flex-none hero-shorter:hidden' : 'min-h-0 flex-1'
      }`}
    >
      {rows.map((row, index) => (
        <div
          className={`flex flex-none justify-center gap-5 hero-phone:gap-3.5 ${
            position === 'top' && index > 0 ? 'hero-short:hidden' : ''
          }`}
          key={row.map((photo) => photo.id).join()}
        >
          {row.map((photo) => (
            <Image
              alt=""
              className="h-[150px] w-[200px] flex-none rounded-[14px] bg-pill-ring object-cover hero-phone:h-[112px] hero-phone:w-[150px] hero-phone:rounded-[12px]"
              height={150}
              key={photo.id}
              loading="eager"
              sizes={HERO_PHOTO_SIZES}
              src={photo.src}
              style={{ objectPosition: photo.position }}
              width={200}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
