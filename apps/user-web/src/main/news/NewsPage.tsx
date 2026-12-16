import { getLocale } from 'next-intl/server';

import { redirect } from '@/shared/i18n/navigation';
import { loadPosts } from '@/shared/posts/posts';

import { CampFaqSection } from './sections/camp-faq';
import { CampProgramSection } from './sections/camp-program';
import { CampsHighlightSection } from './sections/camps-highlight';
import {
  filterNewsItems,
  parseNewsFilter,
  projectsTabRedirect,
} from './sections/news-feed/newsQuery';
import { NewsFeedSection } from './sections/news-feed';
import { HeroSection } from './sections/hero';

type NewsPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export async function NewsPage({ searchParams }: NewsPageProps) {
  // The projects tab moved to the support page; old links follow it there.
  const projectsHref = projectsTabRedirect(searchParams.category, searchParams.status);
  if (projectsHref) redirect({ href: projectsHref, locale: await getLocale() });

  const activeFilter = parseNewsFilter(searchParams.category);
  const posts = await loadPosts();

  const highlight =
    activeFilter === 'camps' ? (
      <div className="flex flex-col gap-14 lg:gap-16">
        <CampsHighlightSection />
        <CampProgramSection />
      </div>
    ) : null;

  return (
    <>
      <HeroSection />

      <NewsFeedSection
        activeFilter={activeFilter}
        highlight={highlight}
        items={filterNewsItems(posts.items, activeFilter)}
        loadFailed={posts.failed}
      />

      {activeFilter === 'camps' ? <CampFaqSection /> : null}
    </>
  );
}
