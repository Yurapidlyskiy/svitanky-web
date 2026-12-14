import { useTranslations } from 'next-intl';

import { DirectionList, Section } from '@/shared/ui';

/** "Join our mission": a centred intro, then the three directions, each with its page. */
export function RaisingFundsSection() {
  const t = useTranslations('home.raisingFunds');

  return (
    <Section aria-labelledby="raising-funds-title" contained id="raising-funds">
      <div className="mx-auto max-w-[760px] text-center">
        <h2
          className="font-heading text-[30px] leading-[1.1] font-black tracking-[1.2px] text-brand-blue min-[600px]:text-[38px]"
          id="raising-funds-title"
        >
          {t('title')}
        </h2>
        <p className="mt-5 text-[19px] font-bold text-ink min-[600px]:text-[22px]">
          {t('subtitle')}
        </p>
        <p className="mt-3 text-[17px] leading-[1.65] font-medium text-ink-muted">{t('lede')}</p>
      </div>

      <DirectionList className="mt-14" />
    </Section>
  );
}
