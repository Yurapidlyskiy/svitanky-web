import { useTranslations } from 'next-intl';

import { montserrat } from '@/shared/fonts/montserrat';

import { HeroCollage } from './HeroCollage';
import { HeroSupportLink } from './HeroSupportLink';

/**
 * The home first screen. It slides up under the transparent home header (which is
 * absolutely positioned), so header and hero share one ground with no seam between them.
 */
export function HeroSection() {
  const t = useTranslations('home.hero');

  return (
    <section
      aria-labelledby="hero-title"
      className={`${montserrat.variable} font-montserrat bg-home-hero mt-[calc(var(--site-header-height)*-1)] flex min-h-svh flex-col`}
    >
      <div className="h-(--home-header-height) shrink-0" />

      <div className="relative h-[760px] shrink-0 overflow-hidden">
        <HeroCollage />

        <div className="absolute top-[420px] left-1/2 flex w-[480px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-5 text-center max-[600px]:w-[calc(100vw-40px)]">
          <h1
            className="text-[46px] leading-[1.12] font-extrabold tracking-[-0.02em] text-ink max-[600px]:text-[34px]"
            id="hero-title"
          >
            {t.rich('title', {
              accent: (chunks) => <span className="text-brand-blue">{chunks}</span>,
              br: () => <br />,
            })}
          </h1>
          <p className="text-[15px] leading-[1.65] font-medium text-ink-muted">{t('lede')}</p>
          <HeroSupportLink label={t('support')} />
        </div>
      </div>
    </section>
  );
}
