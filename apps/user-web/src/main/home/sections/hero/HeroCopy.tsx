import { useTranslations } from 'next-intl';

import { HeroSupportLink } from './HeroSupportLink';

// Below 900px the copy sits in the flow between the photo strips; from 900px it is
// centred in the empty middle of the collage, every size scaled by `--s`.
const LAYOUT =
  'mx-auto flex w-full max-w-[480px] flex-col items-center gap-5 px-5 py-6 text-center min-[600px]:px-6 min-[600px]:py-8 ' +
  'min-[900px]:absolute min-[900px]:top-[calc(460px*var(--s))] min-[900px]:left-1/2 min-[900px]:w-[calc(480px*var(--s))] min-[900px]:max-w-none min-[900px]:-translate-x-1/2 min-[900px]:-translate-y-1/2 min-[900px]:gap-[calc(20px*var(--s))] min-[900px]:p-0';

// Each line stays whole; `min()` keeps the phone size from overflowing a screen
// narrower than ~360px.
const HEADING =
  'text-[length:min(34px,9.4vw)] leading-[1.12] font-extrabold tracking-[-0.02em] whitespace-nowrap text-ink min-[600px]:text-[42px] min-[900px]:text-[length:calc(46px*var(--s))]';

const LEDE =
  'text-[15px] leading-[1.65] font-medium text-ink-muted min-[900px]:text-[length:max(14px,calc(15px*var(--s)))]';

/** Heading, lede and call to action. */
export function HeroCopy() {
  const t = useTranslations('home.hero');

  return (
    <div className={LAYOUT}>
      <h1 className={HEADING} id="hero-title">
        {t.rich('title', {
          accent: (chunks) => <span className="text-brand-blue">{chunks}</span>,
          br: () => <br />,
        })}
      </h1>
      <p className={LEDE}>{t('lede')}</p>
      <HeroSupportLink label={t('support')} />
    </div>
  );
}
