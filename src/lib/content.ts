import {
  ACTIVITY_CATEGORIES,
  type Activity,
  type ActivityCategory,
  NEWS_CATEGORIES,
  type NewsArticle,
  type NewsCategory,
  type NewsSummary,
} from "@/content/types";

function newestFirst(a: { date: string }, b: { date: string }): number {
  return b.date.localeCompare(a.date);
}

export function getPublishedNews(
  articles: readonly NewsArticle[],
): NewsArticle[] {
  return articles.filter((article) => article.published).sort(newestFirst);
}

export function getPublishedNewsSlugs(
  articles: readonly NewsArticle[],
): string[] {
  return getPublishedNews(articles).map((article) => article.slug);
}

export function getFeaturedNews(
  articles: readonly NewsArticle[],
): NewsArticle | undefined {
  return articles.find((article) => article.published && article.featured);
}

export function getNewsCategories(
  articles: readonly NewsArticle[],
): NewsCategory[] {
  const available = new Set(
    articles
      .filter((article) => article.published)
      .map((article) => article.category),
  );
  return NEWS_CATEGORIES.filter((category) => available.has(category));
}

export function getRelatedNews(
  current: NewsArticle,
  articles: readonly NewsArticle[],
  limit = 3,
): NewsArticle[] {
  return getPublishedNews(articles)
    .filter(
      (article) =>
        article.slug !== current.slug && article.category === current.category,
    )
    .slice(0, limit);
}

export function toNewsSummary(article: NewsArticle): NewsSummary {
  const { body: _body, ...summary } = article;
  return summary;
}

export function getPublishedActivities(
  activities: readonly Activity[],
): Activity[] {
  return activities
    .filter((activity) => activity.published)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getActivityCategories(
  activities: readonly Activity[],
): ActivityCategory[] {
  const available = new Set(
    activities
      .filter((activity) => activity.published)
      .map((activity) => activity.category),
  );
  return ACTIVITY_CATEGORIES.filter((category) => available.has(category));
}
