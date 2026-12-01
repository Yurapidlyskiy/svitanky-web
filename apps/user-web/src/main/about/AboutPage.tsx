import { HeroSection } from './sections/hero';
import { JourneySection } from './sections/journey';
import { NameMeaningSection } from './sections/name-meaning';
import { PrologueSection } from './sections/prologue';
import { TeamSection } from './sections/team';

/** The page reads as one story: prologue → the years → the name → the people behind it. */
export function AboutPage() {
  return (
    <>
      <HeroSection />
      <PrologueSection />
      <JourneySection />
      <NameMeaningSection />
      <TeamSection />
    </>
  );
}
