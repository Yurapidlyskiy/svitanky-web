import type { StaticImageData } from 'next/image';

import type { PolaroidTape } from '@/shared/ui';

import lineup from '../../../../../public/assets/images/home/hero/lineup.jpg';
import selfie from '../../../../../public/assets/images/home/hero/selfie.jpg';

export type AwaitsItemId = 'games' | 'learning' | 'prayer' | 'rest';

/** The four cards, in order, with their tilt (desktop and tablet; phones get ±0.6°). */
export const AWAITS_ITEMS: { id: AwaitsItemId; tilt: number }[] = [
  { id: 'prayer', tilt: -1.2 },
  { id: 'learning', tilt: 1 },
  { id: 'games', tilt: 1.1 },
  { id: 'rest', tilt: -1 },
];

/** Where a photo lies on the collage, in its px: top-left, width, the photo's height. */
type Spot = { left: number; top: number; width: number; height: number };

export type CollagePhoto = {
  id: 'lineup' | 'selfie' | 'station';
  src: StaticImageData | string;
  position: string;
  tilt: number;
  tape: PolaroidTape;
  tapeAngle: number;
  /** On the 480 × 500 collage. */
  desktop: Spot;
  /** On the 340 × 380 phone collage; without it the photo is not on phones. */
  mobile?: Spot;
};

// Back to front: the selfie lies on top. The alt texts are in `camps.awaits.photos`.
export const COLLAGE_PHOTOS: CollagePhoto[] = [
  {
    desktop: { height: 240, left: 0, top: 40, width: 290 },
    id: 'lineup',
    mobile: { height: 180, left: 0, top: 20, width: 220 },
    position: '50% 45%',
    src: lineup,
    tape: 'yellow',
    tapeAngle: 8.4,
    tilt: -6,
  },
  {
    desktop: { height: 196, left: 220, top: 6, width: 240 },
    id: 'station',
    position: '50% 50%',
    src: '/assets/images/activities/camps-activity.JPG',
    tape: 'sky',
    tapeAngle: -9.8,
    tilt: 7,
  },
  {
    desktop: { height: 200, left: 120, top: 236, width: 250 },
    id: 'selfie',
    mobile: { height: 170, left: 120, top: 170, width: 210 },
    position: '50% 30%',
    src: selfie,
    tape: 'blue',
    tapeAngle: -4.2,
    tilt: 3,
  },
];
