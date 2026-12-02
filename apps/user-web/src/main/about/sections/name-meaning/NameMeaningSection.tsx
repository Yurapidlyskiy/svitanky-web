import { useTranslations } from 'next-intl';

import { Reveal, Section } from '@/shared/ui';

/** The story's ending: where the name comes from, its key phrases picked out in navy. */
export function NameMeaningSection() {
  const t = useTranslations('about.nameMeaning');

  return (
    <Section aria-label={t('label')} className="pb-8 lg:pb-12" contained id="name-meaning">
      <Reveal className="rounded-[28px] bg-brand-sky-mist p-7 sm:p-10 lg:px-16 lg:py-14">
        <p className="text-lg leading-relaxed text-slate-700 sm:text-xl sm:leading-relaxed">
          {t.rich('text', {
            hl: (chunks) => <strong className="font-semibold text-brand-navy">{chunks}</strong>,
          })}
        </p>
      </Reveal>
    </Section>
  );
}
