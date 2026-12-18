import { useTranslations } from 'next-intl';

import { ArcSection } from '@/shared/ui';

// One narrow column, centred on the page, its text left-aligned for reading.
const TITLE =
  'mb-1 text-2xl leading-[1.2] font-black text-balance text-brand-blue min-[640px]:text-[28px] min-[1100px]:text-[32px]';
const TEXT =
  'text-[17px] leading-[1.7] min-[640px]:text-lg min-[640px]:leading-[1.75] min-[1100px]:text-[19px] min-[1100px]:leading-[1.8]';

/**
 * What the summer camps are, in two paragraphs: the first section, on the cream arc
 * right under the hero. A soft yellow marker under "rest with depth" (it wraps as one
 * marker per line), "since 2018" in blue; the second paragraph a little quieter.
 */
export function IntroSection() {
  const t = useTranslations('camps.intro');

  return (
    <ArcSection
      aria-labelledby="camps-intro-title"
      className="px-5 pt-[calc(var(--arc-h)+16px)] pb-[30px] min-[640px]:px-8 min-[640px]:pb-7 min-[1100px]:pb-9"
      id="intro"
    >
      <div className="mx-auto flex max-w-[720px] flex-col gap-[18px] min-[640px]:gap-[22px] min-[1100px]:gap-6">
        <h2 className={TITLE} id="camps-intro-title">
          {t('title')}
        </h2>
        <p className={`${TEXT} text-ink`}>
          {t.rich('lede', {
            accent: (chunks) => (
              <strong className="font-bold whitespace-nowrap text-brand-blue">{chunks}</strong>
            ),
            mark: (chunks) => (
              <strong className="bg-[linear-gradient(transparent_62%,#ffe3a3_62%)] font-bold text-ink [box-decoration-break:clone]">
                {chunks}
              </strong>
            ),
          })}
        </p>
        <p className={`${TEXT} text-ink-muted`}>{t('days')}</p>
      </div>
    </ArcSection>
  );
}
