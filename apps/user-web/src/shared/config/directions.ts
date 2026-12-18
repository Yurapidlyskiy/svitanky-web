import { ROUTES } from './routes';

export type DirectionFocalPoint = 'center' | 'upper';

export type DirectionId = 'camps' | 'home' | 'weekends';

/** The untranslated part of a direction — its texts are in `common.directions.items.<id>`. */
export type Direction = {
  /** Its own page, `/activities/<id>`. */
  href: string;
  id: DirectionId;
  image: string;
  imageFocalPoint?: DirectionFocalPoint;
};

/** The foundation's three directions, shown on the home page and on /activities. */
export const DIRECTIONS: Direction[] = [
  {
    href: `${ROUTES.activities}/weekends`,
    id: 'weekends',
    image: '/assets/images/activities/weekends-activity.JPG',
    imageFocalPoint: 'upper',
  },
  {
    // Its own page with its own route (app/[locale]/activities/camps), not the placeholder.
    href: ROUTES.camps,
    id: 'camps',
    image: '/assets/images/activities/camps-activity.JPG',
  },
  {
    href: `${ROUTES.activities}/home`,
    id: 'home',
    image: '/assets/images/shared/poster-3.jpg',
  },
];

/** The direction a route segment names, or `undefined` — the segment is untrusted input. */
export function findDirection(id: string): Direction | undefined {
  return DIRECTIONS.find((direction) => direction.id === id);
}
