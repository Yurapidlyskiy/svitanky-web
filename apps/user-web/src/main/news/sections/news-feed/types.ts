import type { NewsCategory } from '@/shared/posts/types';

/**
 * The feed's tabs. Projects have no tab here: they live on the support page, under the
 * donation form. Their posts still show in "all" as ordinary cards.
 */
export type NewsFilter = 'all' | Exclude<NewsCategory, 'projects'>;

export const NEWS_FILTERS: NewsFilter[] = ['all', 'news', 'announcements', 'camps', 'reports'];

// Tab labels (plural) are in `news.feed.filters`, card badges (singular) in `news.feed.badges`.
