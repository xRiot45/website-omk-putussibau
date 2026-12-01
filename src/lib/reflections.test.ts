import { describe, expect, test } from "bun:test";

import type { Reflection } from "@/content/types";
import {
  getPublishedReflectionSlugs,
  getPublishedReflections,
  getReflectionCategories,
  getRelatedReflections,
  toReflectionSummary,
} from "@/lib/reflections";

function reflection(overrides: Partial<Reflection> = {}): Reflection {
  return {
    title: "Renungan",
    slug: "renungan",
    date: "2026-12-01",
    category: "Renungan",
    excerpt: "Ringkasan",
    author: "Penulis",
    reviewedBy: "Peninjau",
    reviewedAt: "2026-12-01",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

describe("reflection queries", () => {
  test("filters drafts and sorts newest first", () => {
    const result = getPublishedReflections([
      reflection({ slug: "lama", date: "2026-11-01" }),
      reflection({ slug: "draf", date: "2026-12-02", published: false }),
      reflection({ slug: "baru", date: "2026-12-03" }),
    ]);

    expect(result.map((item) => item.slug)).toEqual(["baru", "lama"]);
  });

  test("returns only categories present in published data, in PRD order", () => {
    const result = getReflectionCategories([
      reflection({ category: "Doa orang muda" }),
      reflection({ slug: "dua", category: "Renungan" }),
      reflection({
        slug: "draf",
        category: "Inspirasi Kitab Suci",
        published: false,
      }),
    ]);

    expect(result).toEqual(["Renungan", "Doa orang muda"]);
  });

  test("returns static slugs for published reflections only", () => {
    const result = getPublishedReflectionSlugs([
      reflection({ slug: "publik" }),
      reflection({ slug: "draf", published: false }),
    ]);

    expect(result).toEqual(["publik"]);
  });

  test("returns related published reflections excluding current", () => {
    const current = reflection({ slug: "current" });
    const result = getRelatedReflections(current, [
      current,
      reflection({ slug: "related", category: "Renungan" }),
      reflection({ slug: "draft", published: false }),
      reflection({ slug: "other", category: "Doa orang muda" }),
    ]);

    expect(result.map((item) => item.slug)).toEqual(["related"]);
  });

  test("strips body from a summary", () => {
    const summary = toReflectionSummary(reflection());

    expect("body" in summary).toBe(false);
    expect(summary.slug).toBe("renungan");
  });
});
