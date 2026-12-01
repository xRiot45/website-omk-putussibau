"use client";

import { useState } from "react";

import { ArticleCard } from "@/components/content/article-card";
import { CategoryFilter } from "@/components/content/category-filter";
import type { NewsCategory, NewsSummary } from "@/content/types";

type NewsArchiveProps = {
  articles: readonly NewsSummary[];
  categories: readonly NewsCategory[];
  featuredSlug?: string;
};

export function NewsArchive({
  articles,
  categories,
  featuredSlug,
}: NewsArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered =
    active === "Semua"
      ? articles
      : articles.filter((item) => item.category === active);
  const featured =
    active === "Semua"
      ? filtered.find((item) => item.slug === featuredSlug)
      : undefined;
  const rest = featured
    ? filtered.filter((item) => item.slug !== featured.slug)
    : filtered;
  const showFilter = categories.length >= 2;

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={active}
        onChange={setActive}
        label="Filter kategori berita"
      />
      <p className="sr-only" aria-live="polite">
        {filtered.length} berita ditampilkan.
      </p>
      <div
        className={`${showFilter ? "mt-8 " : ""}grid gap-8 md:grid-cols-2 lg:grid-cols-3`}
      >
        {featured ? (
          <ArticleCard
            article={featured}
            href={`/berita/${featured.slug}/`}
            featured
          />
        ) : null}
        {rest.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            href={`/berita/${article.slug}/`}
          />
        ))}
      </div>
    </div>
  );
}
