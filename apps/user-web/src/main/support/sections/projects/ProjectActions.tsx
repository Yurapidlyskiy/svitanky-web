import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { Link } from '@/shared/i18n/navigation';
import type { Project } from '@/shared/posts/types';

const FOCUS =
  'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue';

const BUTTON = `inline-flex min-h-12 items-center gap-3 rounded-full py-0 pr-1.5 pl-[22px] text-[15px] text-brand-blue transition-transform duration-200 motion-safe:hover:-translate-y-px ${FOCUS}`;

const TONE = {
  primary: 'bg-brand-yellow font-extrabold shadow-[0_12px_24px_-16px_rgb(230_160_30/0.95)]',
  secondary:
    'bg-white font-bold shadow-[0_0_0_1px_var(--color-pill-ring),0_8px_22px_-12px_rgb(27_93_141/0.35)]',
};

// The circle has its own class (`btn-ic`), so its look never reaches the label.
const CIRCLE = {
  primary: 'btn-ic flex size-9 flex-none items-center justify-center rounded-full bg-white',
  secondary:
    'btn-ic flex size-9 flex-none items-center justify-center rounded-full bg-brand-sky-wash',
};

function Arrow() {
  return (
    <svg aria-hidden="true" className="size-3.5" fill="none" viewBox="0 0 14 14">
      <path
        d="M3 7h8M7.5 3.5 11 7l-3.5 3.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

function Label({ children, tone }: { children: ReactNode; tone: keyof typeof TONE }) {
  return (
    <>
      <span>{children}</span>
      <span className={CIRCLE[tone]}>
        <Arrow />
      </span>
    </>
  );
}

type ProjectActionsProps = {
  project: Project;
};

/**
 * An active project asks for support (up to the donation card on this page) and offers
 * its details; a planned or completed one only leads to its page.
 */
export function ProjectActions({ project }: ProjectActionsProps) {
  const t = useTranslations('support.projects');

  return (
    <div className="flex flex-wrap gap-3">
      {project.status === 'active' ? (
        <>
          <a className={`${BUTTON} ${TONE.primary}`} href="#become-ray">
            <Label tone="primary">{t('support')}</Label>
          </a>
          <Link className={`${BUTTON} ${TONE.secondary}`} href={project.href}>
            <Label tone="secondary">{t('details')}</Label>
          </Link>
        </>
      ) : (
        <Link className={`${BUTTON} ${TONE.secondary}`} href={project.href}>
          <Label tone="secondary">{t('more')}</Label>
        </Link>
      )}
    </div>
  );
}
