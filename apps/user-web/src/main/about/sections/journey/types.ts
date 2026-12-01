export type JourneySide = 'left' | 'right';

export type JourneyMilestone = {
  image?: { alt: string; src: string };
  isCurrent: boolean;
  story: string[];
  summary: string;
  title: string;
  year: string;
};
