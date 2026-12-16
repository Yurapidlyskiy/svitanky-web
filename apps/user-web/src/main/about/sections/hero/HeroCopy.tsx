import { useTranslations } from 'next-intl';

import { SunriseLink } from '@/shared/ui';

const HEADING =
  'text-[34px] leading-[1.08] font-black tracking-[1.2px] text-brand-blue min-[600px]:text-[42px] min-[900px]:text-[48px] min-[1100px]:text-[60px]';

const LEDE = 'max-w-[520px] text-[17px] leading-[1.6] text-ink min-[600px]:text-xl';

/** Heading, lede and the link down to the story. Nothing above the heading. */
export function HeroCopy() {
  const t = useTranslations('about.hero');

  return (
    <div className="relative z-1 flex flex-col items-start gap-6">
      <h1 className={HEADING} id="about-hero-title">
        {t('title')}
      </h1>
      <p className={LEDE}>{t('lede')}</p>
      <SunriseLink className="mt-2" href="#story" icon="down" label={t('story')} />
    </div>
  );
}
