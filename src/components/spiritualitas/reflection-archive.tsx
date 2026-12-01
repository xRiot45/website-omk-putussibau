"use client";

import { useState } from "react";

import { ArticleCard } from "@/components/content/article-card";
import { CategoryFilter } from "@/components/content/category-filter";
import type { ReflectionCategory, ReflectionSummary } from "@/content/types";

type ReflectionArchiveProps = {
  reflections: readonly ReflectionSummary[];
  categories: readonly ReflectionCategory[];
};

export function ReflectionArchive({
  reflections,
  categories,
}: ReflectionArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered =
    active === "Semua"
      ? reflections
      : reflections.filter((item) => item.category === active);
  const showFilter = categories.length >= 2;

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={active}
        onChange={setActive}
        label="Filter kategori renungan"
      />
      <p className="sr-only" aria-live="polite">
        {filtered.length} renungan ditampilkan.
      </p>
      <div
        className={`${showFilter ? "mt-8 " : ""}grid gap-8 md:grid-cols-2 lg:grid-cols-3`}
      >
        {filtered.map((reflection) => (
          <ArticleCard
            key={reflection.slug}
            article={reflection}
            href={`/spiritualitas/${reflection.slug}/`}
          />
        ))}
      </div>
    </div>
  );
}
