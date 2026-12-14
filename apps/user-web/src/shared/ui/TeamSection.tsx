import { useTranslations } from 'next-intl';

import { TEAM_MEMBERS } from '@/shared/config/team';

import { Reveal } from './Reveal';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { TeamMemberOrb } from './TeamMemberOrb';

/** "Our team" — the home page and /about; each page sets the vertical room it needs. */
export function TeamSection({ className }: { className?: string }) {
  const t = useTranslations('common.team');

  return (
    <Section aria-label={t('title')} className={className} id="team">
      <SectionHeading lede={t('lede')} tone="navy">
        {t('title')}
      </SectionHeading>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:mt-16 lg:grid-cols-5">
        {TEAM_MEMBERS.map((id, index) => (
          <Reveal delayMs={(index % 5) * 90} key={id}>
            <TeamMemberOrb name={t(`members.${id}.name`)} role={t(`members.${id}.role`)} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
