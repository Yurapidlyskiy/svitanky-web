import { useTranslations } from 'next-intl';

import { Section } from '@/shared/ui';

import { CommunityLifeRow } from './CommunityLifeRow';
import { COMMUNITY_LIFE_ROWS } from './content';

export function CommunityLifeSection() {
  const t = useTranslations('home.communityLife');

  return (
    <Section aria-labelledby="community-life-title" contained id="community-life">
      {/* Set like the home page's other section titles: sentence case, 30 / 38px. */}
      <h2
        className="font-heading text-[30px] leading-[1.1] font-black tracking-[1.2px] text-balance text-brand-blue min-[600px]:text-[38px]"
        id="community-life-title"
      >
        {t('title')}
      </h2>
      <div className="mt-8 flex flex-col gap-6">
        {COMMUNITY_LIFE_ROWS.map(({ id, image }, index) => (
          <CommunityLifeRow
            image={{ alt: t(`rows.${id}.imageAlt`), src: image }}
            key={id}
            reverse={index % 2 === 1}
            text={t(`rows.${id}.text`)}
          />
        ))}
      </div>
    </Section>
  );
}
