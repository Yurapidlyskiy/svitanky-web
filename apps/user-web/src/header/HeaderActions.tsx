import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';

import { LanguageMenu } from './LanguageMenu';
import type { HeaderVariant } from './useHeaderVariant';
import { HEADER_CLASSES } from './variants';

export function HeaderActions({ variant }: { variant: HeaderVariant }) {
  const t = useTranslations('header.actions');

  return (
    <div className={HEADER_CLASSES.actions[variant]}>
      <Link className={HEADER_CLASSES.support[variant]} href={ROUTES.support}>
        {t('support')}
      </Link>
      <LanguageMenu variant={variant} />
    </div>
  );
}
