import { useTranslations } from 'next-intl';

import { ArcSection } from '@/shared/ui';

import { AboutSlider } from './AboutSlider';

const PARAGRAPHS = ['p1', 'p2', 'p3', 'p4'] as const;

/** Who the community is, beside a photo slider. No visible title: the text opens it. */
export function AboutSection() {
  const t = useTranslations('home.about');

  return (
    <ArcSection aria-labelledby="about-title" contained id="about">
      <h2 className="sr-only" id="about-title">
        {t('title')}
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-12">
        <div className="space-y-6 self-center text-base font-medium leading-relaxed text-slate-800 sm:text-lg">
          {PARAGRAPHS.map((key) => (
            <p key={key}>{t(key)}</p>
          ))}
          <p className="font-extrabold text-sky-800">{t('motto')}</p>
        </div>
        <AboutSlider />
      </div>
    </ArcSection>
  );
}
