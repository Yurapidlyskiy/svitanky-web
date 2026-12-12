import Image from 'next/image';

import { HERO_PHOTO_SIZES, type HeroStripPhoto } from './content';

type HeroStripProps = {
  rows: HeroStripPhoto[][];
  className?: string;
};

/**
 * Rows of photos above or below the copy, below 900px only. A row is wider than the
 * screen and centred without `safe`, so it overflows both edges equally; the section's
 * `overflow: hidden` crops it. Same `sizes` as the collage, so no photo downloads twice.
 */
export function HeroStrip({ rows, className = '' }: HeroStripProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex flex-col gap-5 max-[600px]:gap-3.5 min-[900px]:hidden ${className}`}
    >
      {rows.map((row) => (
        <div
          className="flex justify-center gap-5 max-[600px]:gap-3.5"
          key={row.map((photo) => photo.id).join()}
        >
          {row.map((photo) => (
            <Image
              alt=""
              className="h-[150px] w-[200px] flex-none rounded-[14px] bg-pill-ring object-cover max-[600px]:h-[112px] max-[600px]:w-[150px] max-[600px]:rounded-[12px]"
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
