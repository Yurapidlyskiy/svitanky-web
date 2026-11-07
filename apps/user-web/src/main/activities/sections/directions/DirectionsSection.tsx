import { useTranslations } from 'next-intl';

import { DirectionList, Section, SectionHeading } from '@/shared/ui';

export function DirectionsSection() {
  const t = useTranslations('activities.directions');

  return (
    <Section aria-labelledby="activity-directions-title" className="pb-20 pt-4" width="wide">
      <SectionHeading
        className="lg:text-5xl"
        id="activity-directions-title"
        size="md"
        tone="navy-muted"
      >
        {t('title')}
      </SectionHeading>

      <DirectionList className="mx-auto mt-12 max-w-6xl sm:mt-14" priorityFirst />
    </Section>
  );
}
