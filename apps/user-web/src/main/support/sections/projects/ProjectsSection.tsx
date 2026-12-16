import { useTranslations } from 'next-intl';

import type { Project } from '@/shared/posts/types';

import { parseProjectFilter, selectProjects } from './lib';
import { ProjectCard } from './ProjectCard';
import { ProjectStatusFilter } from './ProjectStatusFilter';

type ProjectsSectionProps = {
  /** The raw `?status=` param — parsed and clamped here. */
  status: string | string[] | undefined;
  projects: Project[];
  /** The projects could not be fetched: says so instead of "nothing here yet". */
  loadFailed: boolean;
};

/**
 * The projects the donations go to, under the donation card: a centred head, the status
 * filter (`?status=`), then the cards two by two. The posts come from admin-web.
 */
export function ProjectsSection({
  status,
  projects: allProjects,
  loadFailed,
}: ProjectsSectionProps) {
  const t = useTranslations('support.projects');
  const activeFilter = parseProjectFilter(status);
  const projects = selectProjects(allProjects, activeFilter);

  return (
    <section aria-labelledby="projects-title" className="pt-12 pb-12 min-[600px]:pt-16 min-[600px]:pb-14" id="projects">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 px-5 min-[600px]:px-8">
        <div className="flex max-w-[720px] flex-col items-center gap-4 text-center">
          <h2
            className="text-[clamp(32px,4vw,44px)] leading-[1.1] font-black tracking-[1px] text-brand-blue"
            id="projects-title"
          >
            {t('title')}
          </h2>
          <p className="text-base leading-[1.65] text-ink-muted min-[600px]:text-lg">{t('lede')}</p>
          <p className="text-[15px] text-ink-muted">
            {/* {t.rich('reportsNote', {
              link: (chunks) => (
                <Link
                  className="font-bold text-brand-blue shadow-[inset_0_-2px_0_var(--color-brand-yellow)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand-blue"
                  href={REPORTS_HREF}
                  scroll={false}
                >
                  {chunks}
                </Link>
              ),
            })} */}
          </p>
        </div>

        <ProjectStatusFilter activeFilter={activeFilter} />

        {projects.length > 0 ? (
          <div className="grid w-full grid-cols-1 gap-5 min-[900px]:grid-cols-2 min-[900px]:gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="w-full rounded-[28px] bg-white p-12 text-center text-[17px] text-ink-muted shadow-[0_0_0_1px_var(--color-pill-ring)]">
            {t(loadFailed ? 'loadError' : 'empty')}
          </p>
        )}
      </div>
    </section>
  );
}
