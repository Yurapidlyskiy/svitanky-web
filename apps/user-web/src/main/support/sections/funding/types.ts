/** The badge colours on the circles: brand only, no green. */
export type FundingAccent = 'amber' | 'navy' | 'sky';

export type FundingIconName = 'book' | 'chat' | 'home-heart' | 'people' | 'tent';

/** A direction with its texts resolved from `support.funding.items.<id>`. */
export type FundingItem = {
  accent: FundingAccent;
  description: string;
  icon: FundingIconName;
  /** A photo in /public; without one the circle shows a soft gradient and the icon. */
  image?: string;
  title: string;
};
