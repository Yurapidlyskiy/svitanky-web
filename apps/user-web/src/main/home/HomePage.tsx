import { AboutSection } from './sections/about';
import { CommunityLifeSection } from './sections/community-life';
import { GallerySection } from './sections/gallery';
import { HeroSection } from './sections/hero';
import { JoinCommunitySection } from './sections/join-community';
import { LocationSection } from './sections/location';
import { RaisingFundsSection } from './sections/raising-funds';
import { TeamSection } from './sections/team';
import { ValuesSection } from './sections/values';
import { VideoSection } from './sections/video';

// `--arc-h`: how far the about section's arc reaches up over the hero's photos, below
// the first screen. `--section-gap` is shared, so the about section can cancel it.
const PAGE_VARS =
  '[--arc-h:48px] min-[600px]:[--arc-h:72px] min-[900px]:[--arc-h:120px] [--section-gap:3.5rem] lg:[--section-gap:4rem]';

export function HomePage() {
  return (
    <div
      className={`${PAGE_VARS} flex flex-col gap-(--section-gap) bg-canvas [&>*]:relative [&>*]:z-0`}
    >
      <HeroSection />
      {/* <ValuesHighlightsSection /> */}
      <AboutSection />
      <LocationSection />
      <ValuesSection />
      <CommunityLifeSection />
      <GallerySection />
      <RaisingFundsSection />
      <JoinCommunitySection />
      <VideoSection />
      <TeamSection />
    </div>
  );
}
