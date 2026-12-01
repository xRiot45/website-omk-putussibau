import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/content/article-body";
import { ArticleCard } from "@/components/content/article-card";
import { ArticleShare } from "@/components/content/article-share";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { NEWS_ARTICLES } from "@/content/news";
import {
  getPublishedNews,
  getPublishedNewsSlugs,
  getRelatedNews,
  toNewsSummary,
} from "@/lib/content";
import { formatDate } from "@/lib/date";
import { createPageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";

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

  const related = getRelatedNews(article, NEWS_ARTICLES);

  return (
    <article>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Beranda", path: "/" },
            { name: "Berita", path: "/berita/" },
            { name: article.title, path: `/berita/${article.slug}/` },
          ],
          getSiteUrl(),
        )}
      />
      <Container>
        <div className="py-8 sm:py-12">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Berita", href: "/berita/" },
              { label: article.title },
            ]}
          />

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-x-3 text-body-sm">
              <span className="font-medium text-omk-green">
                {article.category}
              </span>
              <time dateTime={article.date} className="text-muted">
                {formatDate(article.date)}
              </time>
              <span className="text-muted">Oleh {article.author}</span>
            </div>
            <h1 className="mt-3 font-display text-display-lg text-foreground">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-muted">
              {article.excerpt}
            </p>
          </header>

          {article.cover ? (
            <figure className="mt-8 max-w-3xl">
              <Image
                src={article.cover.src}
                alt={article.cover.alt}
                width={article.cover.width}
                height={article.cover.height}
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-lg border border-border"
              />
              {article.cover.credit ? (
                <figcaption className="mt-2 text-body-sm text-muted">
                  {article.cover.credit}
                </figcaption>
              ) : null}
            </figure>
          ) : null}

          <div className="mt-10 max-w-[68ch]">
            <ArticleBody blocks={article.body} />
            <div className="mt-10">
              <ArticleShare title={article.title} />
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/berita/"
              className="inline-flex min-h-11 items-center text-body-sm font-medium text-omk-green underline underline-offset-4 hover:text-omk-green-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
            >
              Kembali ke Berita
            </Link>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <section className="border-t border-border py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-heading-lg text-foreground">
              Artikel terkait
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard
                  key={item.slug}
                  article={toNewsSummary(item)}
                  href={`/berita/${item.slug}/`}
                  headingLevel={3}
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
