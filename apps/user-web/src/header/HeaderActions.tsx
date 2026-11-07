import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';

import { LanguageMenu } from './LanguageMenu';

export function HeaderActions() {
  const t = useTranslations('header.actions');

  return (
    <div className="hidden items-center gap-2 lg:flex xl:gap-3">
      <Link
        className="flex h-11 items-center whitespace-nowrap rounded-full bg-amber-400 px-6 text-sm font-bold text-white xl:h-12 xl:px-8 shadow-sm transition-[background-color,box-shadow,transform] duration-200 ease-out hover:scale-105 hover:bg-amber-500 hover:shadow-md hover:shadow-amber-400/30 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        href={ROUTES.support}
      >
        {t('support')}
      </Link>
      <LanguageMenu />
    </div>
  );
}
