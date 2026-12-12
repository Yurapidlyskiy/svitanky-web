import Image from 'next/image';

import { HERO_STAGE, HERO_TILE, HERO_TILES } from './content';

/**
 * The decorative photo frame: a 1440×760 stage centred on the hero, cropped at the sides
 * on narrower screens and never scaled.
 *
 * Every tile is in the first screen, so they load eagerly — but without a preload: the
 * 18 tiles share 7 files (same src, same sizes → same URL), the heading is the LCP
 * element, and 7 preload links would compete with the font and the CSS. Quality stays at
 * the default 75: next.config allows no other value.
 */
export function HeroCollage() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-0 left-1/2 -translate-x-1/2"
      style={{ height: HERO_STAGE.height, width: HERO_STAGE.width }}
    >
      {HERO_TILES.map((tile) => (
        <Image
          alt=""
          className="absolute rounded-[14px] bg-pill-ring object-cover"
          height={HERO_TILE.height}
          key={tile.id}
          loading="eager"
          sizes={`${HERO_TILE.width}px`}
          src={tile.src}
          // Explicit box: preflight's `height: auto` would let a portrait photo grow.
          style={{
            height: HERO_TILE.height,
            left: tile.left,
            objectPosition: tile.position,
            top: tile.top,
            width: HERO_TILE.width,
          }}
          width={HERO_TILE.width}
        />
      ))}
    </div>
  );
}
