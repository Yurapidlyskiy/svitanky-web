import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';

import { LanguageMenu } from './LanguageMenu';
import { HEADER_CLASSES } from './variants';

export function HeaderActions() {
  const t = useTranslations('header.actions');

  return (
    <div className={HEADER_CLASSES.actions}>
      <Link className={HEADER_CLASSES.support} href={ROUTES.support}>
        {t('support')}
      </Link>
      <LanguageMenu />
    </div>
  );
}
