import { ARC_HEIGHT, TeamSection } from '@/shared/ui';

import { HeroSection } from './sections/hero';
import { JourneySection } from './sections/journey';
import { NameMeaningSection } from './sections/name-meaning';
import { PrologueSection } from './sections/prologue';

/**
 * The page reads as one story: prologue → the years → the name → the people behind it.
 * Like the home page, the first screen is the hero; the prologue rises over its bottom on
 * the cream arc (`--arc-h`), where the story begins.
 */
export function AboutPage() {
  return (
    <div className={`${ARC_HEIGHT} bg-canvas`}>
      <HeroSection />
      <PrologueSection />
      <JourneySection />
      <NameMeaningSection />
      <TeamSection className="pb-24 pt-20 lg:pb-28 lg:pt-24" />
    </div>
  );
}
