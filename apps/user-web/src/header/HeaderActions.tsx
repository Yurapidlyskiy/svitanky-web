'use client';

import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Link, usePathname } from '@/shared/i18n/navigation';

import { LanguageMenu } from './LanguageMenu';
import { isActiveNavigationItem } from './navigation';
import { HEADER_CLASSES } from './variants';

export function HeaderActions() {
  const t = useTranslations('header.actions');
  const isSupportPage = isActiveNavigationItem(usePathname(), ROUTES.support);

  return (
    <div className={HEADER_CLASSES.actions}>
      <Link
        aria-current={isSupportPage ? 'page' : undefined}
        className={HEADER_CLASSES.support}
        href={ROUTES.support}
      >
        {t('support')}
      </Link>
      <LanguageMenu />
    </div>
  );
}
