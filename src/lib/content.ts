import type { Activity, NewsArticle, NewsSummary } from "@/content/types";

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

export function getPublishedActivities(
  activities: readonly Activity[],
): Activity[] {
  return activities
    .filter((activity) => activity.published)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function toNewsSummary(article: NewsArticle): NewsSummary {
  const { body: _body, ...summary } = article;
  return summary;
}
