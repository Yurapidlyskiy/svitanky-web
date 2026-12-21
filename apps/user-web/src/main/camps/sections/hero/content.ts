import type { StaticImageData } from 'next/image';

import type { PolaroidTape } from '@/shared/ui';

import campfire from '../../../../../public/assets/images/home/hero/campfire.jpg';
import lineup from '../../../../../public/assets/images/home/hero/lineup.jpg';
import mountains from '../../../../../public/assets/images/home/hero/mountains.jpg';

export type PolaroidId = 'campfire' | 'lineup' | 'mountains' | 'station';

/** A tilt and its tape's angle, in degrees. */
type Pose = { tilt: number; tape: number };

export type RopePhoto = {
  id: PolaroidId;
  /** A static import, or a path in /public (the `.JPG` files have no import typing). */
  src: StaticImageData | string;
  position: string;
  tape: PolaroidTape;
  /** ≥1100: its top-left on the 1440-wide stage, in stage px. */
  desktop: Pose & { left: number; top: number };
  /** 640–1099: its centre in % of the width, its top in px of a 768-wide stage. */
  tablet?: Pose & { x: number; top: number };
  /** <640: centred, its top at the rope's lowest point. Only one photo has it. */
  mobile?: Pose;
};

// Each top sits on the rope where it passes (tablet: y ≈ 110 at 19.5 % / 80.5 %, 128 in
// the middle). The alt texts live in the messages: `camps.hero.photos.<id>`.
export const POLAROIDS: RopePhoto[] = [
  {
    desktop: { left: 125, tape: 10, tilt: -7, top: 242 },
    id: 'mountains',
    mobile: { tape: 6, tilt: -4 },
    position: '50% 40%',
    src: mountains,
    tablet: { tape: 9, tilt: -6, top: 110, x: 19.5 },
    tape: 'yellow',
  },
  {
    desktop: { left: 445, tape: -0.6, tilt: 4, top: 264 },
    id: 'campfire',
    position: '50% 60%',
    src: campfire,
    tablet: { tape: -1, tilt: 3, top: 128, x: 50 },
    tape: 'blue',
  },
  {
    desktop: { left: 745, tape: 0, tilt: -3, top: 264 },
    id: 'lineup',
    position: '50% 45%',
    src: lineup,
    tape: 'yellow',
  },
  {
    desktop: { left: 1065, tape: -10.6, tilt: 8, top: 242 },
    id: 'station',
    position: '50% 50%',
    src: '/assets/images/activities/camps-activity.JPG',
    tablet: { tape: -9, tilt: 7, top: 110, x: 80.5 },
    tape: 'sky',
  },
];
