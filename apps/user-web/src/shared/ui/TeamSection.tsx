import { useTranslations } from 'next-intl';

import { TEAM_MEMBERS } from '@/shared/config/team';

import { Reveal } from './Reveal';
import { Section } from './Section';
import { TeamMemberOrb } from './TeamMemberOrb';

/** "Our team" — the home page and /about; each page sets the vertical room it needs. */
export function TeamSection({ className }: { className?: string }) {
  const t = useTranslations('common.team');

  return (
    <Section aria-labelledby="team-title" className={className} id="team">
      {/* Set like the home page's other section titles: sentence case, 30 / 38px. */}
      <h2
        className="text-center font-heading text-[30px] leading-[1.1] font-black tracking-[1.2px] text-balance text-brand-blue min-[600px]:text-[38px]"
        id="team-title"
      >
        {t('title')}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">{t('lede')}</p>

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
