import { describe, expect, test } from "bun:test";

import type { Activity, NewsArticle } from "@/content/types";
import {
  getPublishedActivities,
  getPublishedNews,
  getPublishedNewsSlugs,
  toNewsSummary,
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

  test("returns static slugs for published news only", () => {
    const result = getPublishedNewsSlugs([
      article({ slug: "publik" }),
      article({ slug: "draf", published: false }),
    ]);
    expect(result).toEqual(["publik"]);
  });

  test("strips body from a news summary", () => {
    const summary = toNewsSummary(article());

    expect("body" in summary).toBe(false);
    expect(summary.slug).toBe("judul");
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
});
