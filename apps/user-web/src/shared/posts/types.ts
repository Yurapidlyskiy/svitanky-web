/** Mirrors the `posts.category` check constraint (and admin-web's PostCategory). */
export type NewsCategory = 'news' | 'announcements' | 'reports' | 'camps' | 'projects';

/** A post as a news card: the news feed lists every post this way, projects included. */
export type NewsItem = {
  id: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  /** ISO date (YYYY-MM-DD) — the source of truth for sorting and display. */
  publishedAt: string;
  image: { src: string; alt: string };
  href: string;
};

/** Mirrors the `posts.project_status` check constraint (and admin-web's ProjectStatus). */
export type ProjectStatus = 'active' | 'planned' | 'completed';

/** A project post as the support page's project card shows it. */
export type Project = {
  description: string;
  goal: number;
  href: string;
  id: string;
  image: { alt: string; src: string };
  /** Amount raised so far, in UAH — will come from the bank account balance once that's wired up. */
  raised: number;
  /** Its label is in `support.projects.status.<status>`. */
  status: ProjectStatus;
  title: string;
};
