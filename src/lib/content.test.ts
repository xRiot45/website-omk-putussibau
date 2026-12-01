import { describe, expect, test } from "bun:test";

import type { Activity } from "@/content/types";
import { getPublishedActivities } from "@/lib/content";

function activity(overrides: Partial<Activity> = {}): Activity {
  return {
    title: "Kegiatan",
    category: "Spiritualitas",
    excerpt: "Ringkasan",
    published: true,
    ...overrides,
  };
}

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
