import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditorialArticle } from "@/components/content/editorial-article";
import { REFLECTIONS } from "@/content/reflections";
import { createPageMetadata } from "@/lib/metadata";
import {
  getPublishedReflectionSlugs,
  getPublishedReflections,
} from "@/lib/reflections";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedReflectionSlugs(REFLECTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const reflection = getPublishedReflections(REFLECTIONS).find(
    (item) => item.slug === slug,
  );

  if (!reflection) return {};

  return createPageMetadata({
    title: reflection.title,
    description: reflection.excerpt,
    path: `/spiritualitas/${reflection.slug}/`,
    type: "article",
    publishedTime: reflection.date,
    authors: [reflection.author],
  });
}

export default async function RenunganDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const reflection = getPublishedReflections(REFLECTIONS).find(
    (item) => item.slug === slug,
  );

  if (!reflection) notFound();

  const related = getPublishedReflections(REFLECTIONS)
    .filter((item) => item.slug !== reflection.slug)
    .slice(0, 2)
    .map((item) => ({
      title: item.title,
      href: `/spiritualitas/${item.slug}/`,
      category: item.category,
      date: item.date,
      cover: item.cover,
    }));

  return (
    <EditorialArticle
      kind="Renungan"
      title={reflection.title}
      excerpt={reflection.excerpt}
      category={reflection.category}
      date={reflection.date}
      author={reflection.author}
      cover={reflection.cover}
      body={reflection.body}
      backHref="/#renungan"
      backLabel="Kembali ke Renungan"
      relatedTitle="Renungan lain"
      related={related}
    />
  );
}
