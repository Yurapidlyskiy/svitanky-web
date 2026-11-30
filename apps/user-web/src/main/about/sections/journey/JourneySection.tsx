import { useTranslations } from 'next-intl';

import { Section, SectionHeading } from '@/shared/ui';

import { JOURNEY_MILESTONES } from './content';
import { JourneyRow } from './JourneyRow';
import { JourneyTimeline } from './JourneyTimeline';

export function JourneySection() {
  const t = useTranslations('about.journey');

  return (
    <Section aria-label={t('title')} className="py-16 md:py-24 lg:py-28" id="journey">
      <SectionHeading lede={t('lede')} tone="navy">
        {t('title')}
      </SectionHeading>

      <JourneyTimeline>
        {JOURNEY_MILESTONES.map((milestone, index) => (
          <JourneyRow
            description={t(`milestones.${milestone.id}.description`)}
            isCurrent={'isCurrent' in milestone}
            key={milestone.id}
            side={index % 2 === 0 ? 'right' : 'left'}
            title={t(`milestones.${milestone.id}.title`)}
            year={t(`milestones.${milestone.id}.year`)}
          />
        ))}
      </JourneyTimeline>
    </Section>
  );
}
