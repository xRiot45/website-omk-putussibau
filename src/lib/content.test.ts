import { describe, expect, test } from "bun:test";

import type { NewsArticle } from "@/content/types";
import {
  getFeaturedNews,
  getNewsCategories,
  getPublishedNews,
  getRelatedNews,
} from "@/lib/content";

function article(overrides: Partial<NewsArticle> = {}): NewsArticle {
  return {
    title: "Judul",
    slug: "judul",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt: "Ringkasan",
    author: "Penulis",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

describe("content queries", () => {
  test("filters drafts and sorts newest first", () => {
    const result = getPublishedNews([
      article({ slug: "lama", date: "2026-11-01" }),
      article({ slug: "draf", date: "2026-12-02", published: false }),
      article({ slug: "baru", date: "2026-12-03" }),
    ]);
    expect(result.map((item) => item.slug)).toEqual(["baru", "lama"]);
  });

  test("returns featured published article", () => {
    const result = getFeaturedNews([
      article({ featured: true }),
      article({ slug: "lain", featured: false }),
    ]);
    expect(result?.slug).toBe("judul");
  });

  test("returns only categories present in data, in PRD order", () => {
    const result = getNewsCategories([
      article({ category: "Spiritualitas" }),
      article({ slug: "dua", category: "Pengumuman" }),
    ]);
    expect(result).toEqual(["Spiritualitas", "Pengumuman"]);
  });

  test("returns related published articles excluding current", () => {
    const current = article({ slug: "current" });
    const result = getRelatedNews(current, [
      current,
      article({ slug: "related", category: "Pengumuman" }),
      article({ slug: "draft", category: "Pengumuman", published: false }),
      article({ slug: "other", category: "Spiritualitas" }),
    ]);
    expect(result.map((item) => item.slug)).toEqual(["related"]);
  });
});
