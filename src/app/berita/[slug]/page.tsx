import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditorialArticle } from "@/components/content/editorial-article";
import { NEWS_ARTICLES } from "@/content/news";
import { getPublishedNews, getPublishedNewsSlugs } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedNewsSlugs(NEWS_ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedNews(NEWS_ARTICLES).find(
    (item) => item.slug === slug,
  );

  if (!article) return {};

  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/berita/${article.slug}/`,
    type: "article",
    publishedTime: article.date,
    authors: [article.author],
  });
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedNews(NEWS_ARTICLES).find(
    (item) => item.slug === slug,
  );

  if (!article) notFound();

  const related = getPublishedNews(NEWS_ARTICLES)
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2)
    .map((item) => ({
      title: item.title,
      href: `/berita/${item.slug}/`,
      category: item.category,
      date: item.date,
      cover: item.cover,
    }));

  return (
    <EditorialArticle
      kind="Berita"
      title={article.title}
      excerpt={article.excerpt}
      category={article.category}
      date={article.date}
      author={article.author}
      cover={article.cover}
      body={article.body}
      backHref="/#cerita"
      backLabel="Kembali ke Cerita"
      relatedTitle="Cerita lain"
      related={related}
    />
  );
}
