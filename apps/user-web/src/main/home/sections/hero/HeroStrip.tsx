import Image from 'next/image';

import { HERO_PHOTO_SIZES } from '@/shared/config/heroPhotos';

import type { HeroStripPhoto } from './content';

type HeroStripProps = {
  /** Top: above the copy. Bottom: below it, running on into the arc zone. */
  position: 'bottom' | 'top';
  rows: HeroStripPhoto[][];
};

// The bands split the space the copy leaves evenly. The bottom one starts at `--arc-h`
// and pulls its outer size back by the same amount, so on the first screen it matches
// the top one and then runs on under the about section's arc; the section crops it.
// Rows hug the menu and the bottom edge; space the rows leave goes next to the copy
// (auto margins), the same on both sides. A band too short for its rows overflows
// instead: the top one crops its outer row at the top, the bottom one at the bottom.
const BAND = {
  bottom: 'mb-[calc(-1*var(--arc-h))] flex-[1_1_var(--arc-h)] justify-start',
  // `hero-strip-top`: clipped at its own top edge; while a photo is lifted on hover it
  // opens 12px higher, so the photo stays whole (globals.css).
  top: 'hero-strip-top flex-[1_1_0] justify-end [clip-path:inset(0_-100vw_0)]',
};

// `--tile-h` is set on each row, inside the band — a size container — so `cqh`/`cqw` are
// the band's, not the hero's. Half the band less the gap (the bottom band's arc zone does
// not count), so all four rows match; never so tall that the three photos of an inner
// row overflow the screen (24px / 16px margins); never under 112px / 84px for the height.
const TILE = {
  bottom:
    '[--tile-h:min(max(112px,calc((100cqh-var(--arc-h)-20px)/2)),calc((100cqw-88px)/4))] hero-phone:[--tile-h:min(max(84px,calc((100cqh-var(--arc-h)-14px)/2)),calc((100cqw-60px)/4))]',
  top: '[--tile-h:min(max(112px,calc((100cqh-20px)/2)),calc((100cqw-88px)/4))] hero-phone:[--tile-h:min(max(84px,calc((100cqh-14px)/2)),calc((100cqw-60px)/4))]',
};

// The inner row takes the auto margin; the bottom band's outer row runs `--arc-h` past
// the first screen, under the arc, where the section crops its photos.
const ROW = {
  bottom: ['mt-auto h-(--tile-h)', 'h-[calc(var(--tile-h)+var(--arc-h))]'],
  top: ['h-(--tile-h)', 'mb-auto h-(--tile-h)'],
};

/**
 * A band of two photo rows above or below the copy, shown while the hero is narrow or
 * portrait (`hero-bands`). Photos are `--tile-h` × 4/3 wide. Rows are centred without
 * `safe`, so a row wider than the screen overflows both edges equally. Same `sizes` as
 * the collage, so no photo downloads twice.
 */
export function HeroStrip({ position, rows }: HeroStripProps) {
  return (
    <div
      aria-hidden="true"
      className={`hidden min-h-0 flex-col gap-5 [container-type:size] hero-bands:flex hero-phone:gap-3.5 ${BAND[position]}`}
    >
      {rows.map((row, index) => (
        <div
          className={`flex flex-none justify-center gap-5 hero-phone:gap-3.5 ${TILE[position]} ${ROW[position][index]}`}
          key={row.map((photo) => photo.id).join()}
        >
          {row.map((photo) => (
            <Image
              alt=""
              className="hero-tile pointer-events-auto h-full w-[calc(var(--tile-h)*4/3)] flex-none rounded-[14px] bg-pill-ring object-cover hero-phone:rounded-[12px]"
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
