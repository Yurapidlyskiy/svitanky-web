import { useTranslations } from 'next-intl';

import { Horizon } from '@/shared/ui';

// A warm sunrise behind the donation card: it lights up from under the card's top half.
const SUNRISE =
  'pointer-events-none absolute top-[calc(var(--site-header-height)+356px)] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_193_72/0.42),rgb(255_193_72/0.14)_62%,rgb(255_193_72/0))] min-[640px]:size-[700px]';

/**
 * The support page's head: eyebrow, title and lede on the page ground. Like the home and
 * about heroes it slides up under the transparent header, so both share one ground. It runs on for
 * `--overlap` (plus 56–96px of air under the lede) below the copy, where the donation card
 * sits — `BecomeRaySection` pulls itself up by `--overlap`; the cream arc closes the hero
 * at the bottom, behind the card's middle.
 */
export function HeroSection() {
  const t = useTranslations('support.hero');

  return (
    <section
      aria-labelledby="support-hero-title"
      className="relative isolate -mt-(--site-header-height) overflow-hidden bg-page-hero px-4 pt-[calc(var(--site-header-height)+56px)] pb-[calc(var(--overlap)+56px)] min-[640px]:px-8 min-[640px]:pb-[calc(var(--overlap)+72px)] lg:pb-[calc(var(--overlap)+96px)]"
    >
      <div aria-hidden="true" className={SUNRISE} />

      <div className="relative mx-auto flex max-w-[720px] flex-col items-center gap-5 text-center">
        <p className="text-base font-bold text-brand-gold">{t('eyebrow')}</p>
        <h1
          className="text-[clamp(30px,4vw,46px)] leading-[1.12] font-extrabold tracking-[0.5px] text-brand-blue"
          id="support-hero-title"
        >
          {t('title')}
        </h1>
        <p className="max-w-[520px] text-[17px] leading-[1.6] text-ink min-[640px]:text-xl">
          {t('subtitle')}
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-(--arc-h)">
        <Horizon />
      </div>
    </section>
  );
}
