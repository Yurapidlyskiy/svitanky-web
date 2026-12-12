import type { StaticImageData } from 'next/image';

import campfire from '../../../../../public/assets/images/home/hero/campfire.jpg';
import candles from '../../../../../public/assets/images/home/hero/candles.jpg';
import church from '../../../../../public/assets/images/home/hero/church.jpg';
import hug from '../../../../../public/assets/images/home/hero/hug.jpg';
import lineup from '../../../../../public/assets/images/home/hero/lineup.jpg';
import mountains from '../../../../../public/assets/images/home/hero/mountains.jpg';
import selfie from '../../../../../public/assets/images/home/hero/selfie.jpg';

type Photo = { src: StaticImageData; position?: string };

const PHOTOS = {
  campfire: { src: campfire },
  candles: { src: candles },
  church: { src: church },
  // Portrait: keep the faces in the landscape crop.
  hug: { position: '50% 25%', src: hug },
  lineup: { src: lineup },
  mountains: { src: mountains },
  selfie: { src: selfie },
} satisfies Record<string, Photo>;

type PhotoName = keyof typeof PHOTOS;

/** A tile's intrinsic size at `--s: 1` (CSS scales it); the stage is 1440×760. */
export const HERO_TILE = { height: 180, width: 240 };

/**
 * One `sizes` for every photo in the section — the largest tile, 240·1.25. The browser
 * picks a srcset entry from `sizes` and the pixel ratio, not from the rendered box, so the
 * collage and the strips resolve to the same URL and each photo downloads once.
 */
export const HERO_PHOTO_SIZES = '300px';

/**
 * Six columns framing the empty centre where the text sits; the outer two run off the
 * stage on purpose. Each column is `left` plus its tiles as [photo, top], in stage px.
 */
const COLUMNS: { left: number; tiles: [PhotoName, number][] }[] = [
  { left: -90, tiles: [['church', 151], ['candles', 367], ['lineup', 585]] },
  { left: 186, tiles: [['mountains', 39], ['hug', 257], ['campfire', 475], ['selfie', 693]] },
  { left: 462, tiles: [['lineup', 3], ['church', 658]] },
  { left: 738, tiles: [['selfie', 3], ['mountains', 658]] },
  { left: 1014, tiles: [['campfire', 39], ['lineup', 257], ['hug', 475], ['candles', 693]] },
  { left: 1290, tiles: [['mountains', 151], ['selfie', 367], ['church', 585]] },
];

export type HeroTile = Photo & { id: string; left: number; top: number };

export const HERO_TILES: HeroTile[] = COLUMNS.flatMap(({ left, tiles }) =>
  tiles.map(([name, top]) => ({ ...PHOTOS[name], id: `${name}-${left}-${top}`, left, top }))
);

export type HeroStripPhoto = Photo & { id: string };

function strip(rows: PhotoName[][]): HeroStripPhoto[][] {
  return rows.map((row, r) => row.map((name, i) => ({ ...PHOTOS[name], id: `${name}-${r}-${i}` })));
}

/**
 * Below 900px the frame does not fit: rows of photos above and below the copy instead.
 * Neighbouring rows hold 4 and 3 photos, so centring them offsets them like bricks.
 */
export const HERO_STRIPS = {
  bottom: strip([
    ['selfie', 'candles', 'church'],
    ['hug', 'lineup', 'mountains', 'campfire'],
  ]),
  top: strip([
    ['mountains', 'campfire', 'lineup', 'selfie'],
    ['hug', 'church', 'candles'],
  ]),
};
