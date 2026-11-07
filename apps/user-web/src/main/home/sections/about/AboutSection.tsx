import { useTranslations } from 'next-intl';

import { Section, SectionHeading } from '@/shared/ui';

import { AboutSlider } from './AboutSlider';

export function AboutSection() {
  const t = useTranslations('home.about');

  return (
    <Section className="overflow-x-clip" contained id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-12">
        <div>
          <SectionHeading align="left">{t('title')}</SectionHeading>
          <div className="mt-7 space-y-7 text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
            <p>{t('p1')}</p>
            <p>{t('p2')}</p>
          </div>
        </div>
        <AboutSlider />
      </div>
    </Section>
  );
}
