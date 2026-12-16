import { montserrat } from '@/shared/fonts/montserrat';
import { loadPosts } from '@/shared/posts/posts';

import { BecomeRaySection } from './sections/become-ray';
import { FundingSection } from './sections/funding';
import { HeroSection } from './sections/hero';
import { ProjectsSection } from './sections/projects';

// `--overlap`: how far the donation card reaches up into the hero; `--arc-h`: the height
// of the cream arc at the hero's bottom, behind the card's middle.
const PAGE_VARS =
  '[--arc-h:56px] [--overlap:220px] min-[640px]:[--arc-h:90px] min-[640px]:[--overlap:300px] lg:[--arc-h:120px] lg:[--overlap:380px]';

type SupportPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

/** The hero, the donation card on its arc, then what the money goes to. */
export async function SupportPage({ searchParams }: SupportPageProps) {
  const posts = await loadPosts();

  return (
    <div
      className={`${montserrat.variable} ${PAGE_VARS} overflow-x-clip bg-canvas font-montserrat`}
    >
      <HeroSection />
      <BecomeRaySection />
      <ProjectsSection
        loadFailed={posts.failed}
        projects={posts.projects}
        status={searchParams.status}
      />
      <FundingSection />
    </div>
  );
}
