import { useTranslations } from 'next-intl';

import { DirectionList, Section, SectionHeading } from '@/shared/ui';

export function RaisingFundsSection() {
  const t = useTranslations('home.raisingFunds');

  return (
    <Section aria-label={t('title')} contained id="raising-funds">
      <SectionHeading lede={t('lede')}>{t('title')}</SectionHeading>
      <DirectionList className="mt-14" />
    </Section>
  );
}
