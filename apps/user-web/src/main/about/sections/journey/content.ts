// Texts live in the messages under `about.journey.milestones.<id>`: year, title, summary,
// imageAlt and optional story.p1…pN (the narrative behind the year).
// `isCurrent` marks the milestone drawn as the filled navy card.
// 2018 and 2019–2021 borrow photos from later years until photos from those years arrive.
export const JOURNEY_MILESTONES = [
  {
    id: 'start',
    storyParagraphs: 2,
    image: '/assets/images/activities/weekends-activity.JPG',
  },
  {
    id: 'growth',
    storyParagraphs: 0,
    image: '/assets/images/shared/poster-3.jpg',
  },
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
