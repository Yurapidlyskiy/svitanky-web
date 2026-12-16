import { useTranslations } from 'next-intl';

import { Section, SectionHeading } from '@/shared/ui';

import { FUNDING_ITEMS } from './content';
import { FundingCard } from './FundingCard';

/** What the donations pay for: the community's directions, as cards. Last on the page. */
export function FundingSection() {
  const t = useTranslations('support.funding');

  return (
    <Section aria-label={t('title')} className="pb-20 lg:pb-28" contained id="funding">
      <div className="flex flex-col gap-10">
        <SectionHeading size="md" tone="navy">
          {t('title')}
        </SectionHeading>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {FUNDING_ITEMS.map((item) => (
            <FundingCard
              item={{
                accent: item.accent,
                description: t(`items.${item.id}.description`),
                icon: item.icon,
                image:
                  'image' in item
                    ? { alt: t(`items.${item.id}.imageAlt`), src: item.image }
                    : undefined,
                title: t(`items.${item.id}.title`),
              }}
              key={item.id}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
