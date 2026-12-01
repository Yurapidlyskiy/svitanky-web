import { useTranslations } from 'next-intl';

import { Reveal, Section, SunEmblem } from '@/shared/ui';

/** The story's ending: where the name comes from — the land where the sun rises first. */
export function NameMeaningSection() {
  const t = useTranslations('about.nameMeaning');

  return (
    <Section aria-label={t('label')} className="pb-8 lg:pb-12" id="name-meaning">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-brand-navy px-7 py-14 text-white sm:px-12 lg:px-20 lg:py-20">
        <SunEmblem className="pointer-events-none absolute top-1/2 right-10 hidden h-[22rem] w-[17rem] -translate-y-[40%] lg:block xl:right-16" />

        <div className="relative max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-amber">
            {t('label')}
          </p>

          <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">{t('intro')}</p>

          <blockquote className="mt-6 font-heading text-3xl font-black leading-tight text-brand-amber-strong sm:text-4xl lg:text-5xl">
            {t('quote')}
          </blockquote>

          <p className="mt-8 text-base leading-relaxed text-white/90 sm:text-lg">{t('body')}</p>

          <p className="mt-8 font-heading text-2xl font-black uppercase sm:text-3xl">
            {t('finale')}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
