import Image from 'next/image';

import { HERO_PHOTO_SIZES, type HeroStripPhoto } from './content';

type HeroStripProps = {
  /** Which side of the copy: rows cling to the copy, the far rows get cropped. */
  position: 'bottom' | 'top';
  rows: HeroStripPhoto[][];
};

/**
 * A band of photo rows above or below the copy, shown while the hero is narrow or tall
 * (`hero-bands`). The two bands share the height the copy leaves and show as many rows
 * as fit. A row is wider than the screen and centred without `safe`, so it overflows
 * both edges equally; the section crops it. Same `sizes` as the collage, so no photo
 * downloads twice.
 */
export function HeroStrip({ position, rows }: HeroStripProps) {
  return (
    <div
      aria-hidden="true"
      className={`hidden min-h-0 flex-1 basis-0 flex-col gap-5 overflow-hidden hero-bands:flex hero-phone:gap-3.5 ${
        position === 'top' ? 'justify-end' : 'justify-start'
      }`}
    >
      {rows.map((row) => (
        <div
          className="flex flex-none justify-center gap-5 hero-phone:gap-3.5"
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
