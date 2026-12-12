import { useTranslations } from 'next-intl';

import { HeroSupportLink } from './HeroSupportLink';

/** Heading, lede and call to action, centred in the empty middle of the collage. */
export function HeroCopy() {
  const t = useTranslations('home.hero');

  return (
    <div className="absolute top-[calc(460px*var(--s))] left-1/2 flex w-[calc(480px*var(--s))] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[calc(20px*var(--s))] text-center max-[600px]:w-[calc(100vw-40px)]">
      <h1
        className="text-[length:calc(46px*var(--s))] leading-[1.12] font-extrabold tracking-[-0.02em] text-ink max-[600px]:text-[34px]"
        id="hero-title"
      >
        {t.rich('title', {
          accent: (chunks) => <span className="text-brand-blue">{chunks}</span>,
          br: () => <br />,
        })}
      </h1>
      <p className="text-[length:max(14px,calc(15px*var(--s)))] leading-[1.65] font-medium text-ink-muted">
        {t('lede')}
      </p>
      <HeroSupportLink label={t('support')} />
    </div>
  );
}
