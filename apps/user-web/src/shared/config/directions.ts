import type { StatIconName } from '@/shared/ui';

import { ROUTES } from './routes';

export type DirectionAccent = 'amber' | 'navy' | 'green';
export type DirectionFocalPoint = 'center' | 'upper';

/** The untranslated part of a direction — its texts are in `common.directions.items.<id>`. */
export type Direction = {
  accent: DirectionAccent;
  href: string;
  icon: StatIconName;
  id: 'camps' | 'home' | 'weekends';
  image: string;
  imageFocalPoint?: DirectionFocalPoint;
  order: string;
};

/** The foundation's three directions, shown on the home page and on /activities. */
export const DIRECTIONS: Direction[] = [
  {
    accent: 'amber',
    href: `${ROUTES.activities}#weekends`,
    icon: 'people',
    id: 'weekends',
    image: '/assets/images/activities/weekends-activity.JPG',
    imageFocalPoint: 'upper',
    order: '01',
  },
  {
    accent: 'navy',
    href: `${ROUTES.activities}#camps`,
    icon: 'tent',
    id: 'camps',
    image: '/assets/images/activities/camps-activity.JPG',
    order: '02',
  },
  {
    accent: 'green',
    href: `${ROUTES.activities}#home`,
    icon: 'home-heart',
    id: 'home',
    image: '/assets/images/shared/poster-3.jpg',
    order: '03',
  },
];
