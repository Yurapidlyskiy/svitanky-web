'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/shared/i18n/navigation';

import { isActiveNavigationItem, primaryNavigation } from './navigation';
import { HEADER_CLASSES, navItemClassName } from './variants';

export function PrimaryNavigation() {
  const t = useTranslations('header.nav');
  const pathname = usePathname();

  return (
    <nav aria-label={t('label')}>
      <ul className={HEADER_CLASSES.navList}>
        {primaryNavigation.map((item) => {
          const isActive = isActiveNavigationItem(pathname, item.href);

          return (
            <li key={item.href}>
              <Link
                aria-current={isActive ? 'page' : undefined}
                className={navItemClassName(isActive)}
                href={item.href}
              >
                {t(item.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
