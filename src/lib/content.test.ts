import { describe, expect, test } from "bun:test";

import type { Activity, NewsArticle } from "@/content/types";
import {
  getActivityCategories,
  getFeaturedNews,
  getNewsCategories,
  getPublishedActivities,
  getPublishedNews,
  getPublishedNewsSlugs,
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

function activity(overrides: Partial<Activity> = {}): Activity {
  return {
    title: "Kegiatan",
    category: "Spiritualitas",
    excerpt: "Ringkasan",
    published: true,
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

  test("ignores a draft featured article before the published featured", () => {
    const result = getFeaturedNews([
      article({ slug: "draf-unggulan", featured: true, published: false }),
      article({ slug: "publik-unggulan", featured: true }),
    ]);
    expect(result?.slug).toBe("publik-unggulan");
  });

  test("excludes categories that only exist on drafts", () => {
    const result = getNewsCategories([
      article({ category: "Pengumuman" }),
      article({ slug: "draf", category: "Spiritualitas", published: false }),
    ]);
    expect(result).toEqual(["Pengumuman"]);
  });

  test("returns static slugs for published news only", () => {
    const result = getPublishedNewsSlugs([
      article({ slug: "publik" }),
      article({ slug: "draf", published: false }),
    ]);
    expect(result).toEqual(["publik"]);
  });
});

describe("activity queries", () => {
  test("filters drafts and sorts newest first", () => {
    const result = getPublishedActivities([
      activity({ title: "Lama", date: "2026-11-01" }),
      activity({ title: "Draf", date: "2026-12-02", published: false }),
      activity({ title: "Baru", date: "2026-12-03" }),
    ]);
    expect(result.map((item) => item.title)).toEqual(["Baru", "Lama"]);
  });

  test("excludes categories that only exist on drafts", () => {
    const result = getActivityCategories([
      activity({ category: "Spiritualitas" }),
      activity({ category: "Persaudaraan", published: false }),
    ]);
    expect(result).toEqual(["Spiritualitas"]);
  });
});
