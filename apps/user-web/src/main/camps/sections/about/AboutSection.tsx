import { useTranslations } from 'next-intl';

import { ROUTES } from '@/shared/config/routes';
import { Link } from '@/shared/i18n/navigation';
import { ArcSection } from '@/shared/ui';

/**
 * The first section under the hero, on the cream arc — the hero's "More" scrolls here
 * (`#about`). For now the direction's short description; the camp's story comes later.
 */
export function AboutSection() {
  const t = useTranslations('camps.about');

  return (
    <ArcSection aria-labelledby="camps-about-title" className="pb-16 lg:pb-24" contained id="about">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <h2
          className="text-[26px] leading-[1.2] font-black tracking-[1px] text-brand-blue min-[600px]:text-[32px]"
          id="camps-about-title"
        >
          {t('title')}
        </h2>
        <p className="text-[17px] leading-[1.65] text-ink-muted">{t('description')}</p>
        <Link
          className="self-start font-bold text-brand-blue underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
          href={ROUTES.activities}
        >
          {t('allDirections')}
        </Link>
      </div>
    </ArcSection>
  );
}
