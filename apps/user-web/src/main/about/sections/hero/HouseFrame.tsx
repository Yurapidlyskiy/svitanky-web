import Image from 'next/image';

import { HERO_PHOTO_SIZES } from '@/shared/config/heroPhotos';

import { HERO_HOUSE_PHOTO, HERO_SUN, HOUSE_PATH } from './content';

/**
 * The white house: its outline, a photo of the church in the wall and the logo's sun on
 * the roof, under the ridge. Placed in % of the 600 × 560 composition; everything inside
 * in % of the house's own 440 × 400 box.
 *
 * The wall photo is the hero's largest image, in the first screen: preloaded. Same
 * `sizes` as in the home hero, so it is the same URL.
 */
export function HouseFrame() {
  return (
    // Floats the slowest and the least of all (globals.css `.hero-float`).
    <div className="hero-float absolute top-[16.07%] left-[16.67%] aspect-[440/400] w-[73.33%] drop-shadow-[0_26px_24px_rgb(27_93_141/0.24)] [--float-amp:-5px] [--float-delay:-0.6s] [--float-duration:8s]">
      <svg className="absolute inset-0 size-full fill-white" viewBox="0 0 440 400">
        <path d={HOUSE_PATH} />
      </svg>

      <div className="absolute top-[44%] left-[10%] h-[50%] w-[80%] overflow-hidden rounded-xl after:absolute after:inset-0 after:rounded-xl after:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]">
        <Image
          alt=""
          className="object-cover"
          fill
          preload
          sizes={HERO_PHOTO_SIZES}
          src={HERO_HOUSE_PHOTO.src}
          style={{ objectPosition: HERO_HOUSE_PHOTO.position }}
        />
      </div>

      <Image
        alt=""
        className="absolute top-[11.25%] left-[40.23%] h-auto w-[19.55%]"
        loading="eager"
        src={HERO_SUN}
      />
    </div>
  );
}
