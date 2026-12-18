import { CampsPage } from '@/main/camps';
import { ROUTES } from '@/shared/config/routes';
import { pageMetadata } from '@/shared/i18n/pageMetadata';
import { setRouteLocale } from '@/shared/i18n/routeLocale';

export const generateMetadata = pageMetadata('camps', ROUTES.camps);

export default async function Route({ params }: PageProps<'/[locale]/activities/camps'>) {
  await setRouteLocale(params);

  return <CampsPage />;
}
