import { useLocale } from 'next-intl';
import { useTransition } from 'react';

import LOCALES from '@/shared/i18n/locales.json';
import { usePathname, useRouter } from '@/shared/i18n/navigation';
import { routing } from '@/shared/i18n/routing';

import { SITE_LANGUAGES } from './navigation';

/**
 * Every language the site is written or translated into, and a way to switch to one.
 * A language not yet in `enabled` is listed as `available: false` — shown, not clickable.
 */
export function useLanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const served: readonly string[] = routing.locales;
  const languages = [LOCALES.source, ...LOCALES.targets].map((code) => ({
    ...SITE_LANGUAGES[code],
    available: served.includes(code),
    locale: code,
  }));

  function switchTo(nextLocale: string) {
    if (nextLocale === locale || !served.includes(nextLocale)) return;

    startTransition(() => router.replace(pathname, { locale: nextLocale }));
  }

  return { current: SITE_LANGUAGES[locale], isPending, languages, locale, switchTo };
}
