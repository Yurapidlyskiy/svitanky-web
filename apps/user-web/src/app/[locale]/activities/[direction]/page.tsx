import { DirectionPage, directionMetadata } from '@/main/direction';
import { DIRECTIONS } from '@/shared/config/directions';
import { setRouteLocale } from '@/shared/i18n/routeLocale';

export { directionMetadata as generateMetadata };
export const dynamicParams = false;
// Camps has its own route beside this one (`activities/camps`).
export const generateStaticParams = () =>
  DIRECTIONS.filter(({ id }) => id !== 'camps').map(({ id }) => ({ direction: id }));

export default async function Route({ params }: PageProps<'/[locale]/activities/[direction]'>) {
  await setRouteLocale(params);

  return <DirectionPage slug={(await params).direction} />;
}
