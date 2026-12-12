import { useTranslations } from 'next-intl';

import { Link } from '@/shared/i18n/navigation';
import { Section } from '@/shared/ui';

import { LOCATION_CTA_HREF } from './content';
import { LocationMapCard } from './LocationMapCard';

export function LocationSection() {
  const t = useTranslations('home.location');

  return (
    <Section aria-labelledby="location-title" className="mt-6 sm:mt-10" contained id="location">
      {/* Mirrors the about section above: two equal columns, the map card as wide as the
          copy above it and as tall as the copy beside it (360px at the least). A little
          more room than the page gap above, so the two sections read apart. */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12">
        <LocationMapCard />

        <div className="min-w-0 lg:self-center">
          {/* Set like the about section's closing line, not as a capitalised section title. */}
          <h2 className="text-base font-extrabold text-sky-800 sm:text-lg" id="location-title">
            {t('title')}
          </h2>

          <div className="mt-5 space-y-5 text-base leading-relaxed text-brand-navy sm:text-lg">
            <p>{t('p1')}</p>
            <p>{t('p2')}</p>
          </div>

          <Link
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-brand-amber px-7 py-3.5 font-semibold text-brand-navy shadow-sm transition-[background-color,box-shadow,transform] duration-200 ease-out hover:bg-brand-amber-strong hover:shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-amber-strong"
            href={LOCATION_CTA_HREF}
          >
            {t('cta')}
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </div>
    </Section>
  );
}
