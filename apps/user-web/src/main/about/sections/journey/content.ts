// Texts live in the messages under `about.journey.milestones.<id>`: year, title, summary,
// optional story.p1…pN (the narrative behind the year) and imageAlt (when there is a photo).
// `isCurrent` marks the milestone drawn as the filled navy card.
export const JOURNEY_MILESTONES = [
  { id: 'start', storyParagraphs: 2 },
  { id: 'growth', storyParagraphs: 0 },
  {
    id: 'war',
    storyParagraphs: 1,
    image: '/assets/images/activities/camps-activity.JPG',
  },
  {
    id: 'connection',
    storyParagraphs: 1,
    image: '/assets/images/shared/poster-3.jpg',
  },
  {
    id: 'today',
    storyParagraphs: 1,
    image: '/assets/images/activities/weekends-activity.JPG',
    isCurrent: true,
  },
] as const;
