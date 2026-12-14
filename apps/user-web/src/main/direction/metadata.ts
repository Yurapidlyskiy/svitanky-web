import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { findDirection } from '@/shared/config/directions';
import { localeAlternates } from '@/shared/i18n/alternates';
import { setRouteLocale } from '@/shared/i18n/routeLocale';

/** `generateMetadata` for `/activities/<direction>`: the direction's title and description. */
export async function directionMetadata({
  params,
}: {
  params: Promise<{ direction: string; locale: string }>;
}): Promise<Metadata> {
  const locale = await setRouteLocale(params);
  const direction = findDirection((await params).direction);
  if (!direction) notFound();

  const t = await getTranslations({ locale, namespace: 'common.directions' });

  return {
    alternates: localeAlternates(direction.href, locale),
    description: t(`items.${direction.id}.description`),
    title: t(`items.${direction.id}.title`),
  };
}
