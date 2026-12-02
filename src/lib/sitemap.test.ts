import { describe, expect, test } from "bun:test";

import { buildSitemap } from "@/lib/sitemap";

describe("buildSitemap", () => {
  test("contains only the landing page", () => {
    expect(buildSitemap("https://omk.example.org")).toEqual([
      {
        url: "https://omk.example.org/",
        changeFrequency: "monthly",
        priority: 1,
      },
    ]);
  });
});
