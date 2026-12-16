import type { FundingAccent, FundingIconName } from './types';

// Titles and descriptions live in the messages under `support.funding.items.<id>`.
export const FUNDING_ITEMS: {
  accent: FundingAccent;
  icon: FundingIconName;
  id: 'camps' | 'community' | 'education' | 'home' | 'weekends';
  image?: string;
}[] = [
  {
    accent: 'amber',
    icon: 'people',
    id: 'weekends',
    image: '/assets/images/activities/weekends-activity.JPG',
  },
  {
    accent: 'navy',
    icon: 'tent',
    id: 'camps',
    image: '/assets/images/activities/camps-activity.JPG',
  },
  { accent: 'sky', icon: 'home-heart', id: 'home', image: '/assets/images/shared/poster-3.jpg' },
  { accent: 'navy', icon: 'book', id: 'education' },
  { accent: 'amber', icon: 'chat', id: 'community' },
];
