import { describe, expect, test } from "bun:test";

import { buildPreviewRobots } from "@/lib/robots";

describe("buildPreviewRobots", () => {
  test("disallows every crawler and exposes no sitemap", () => {
    expect(buildPreviewRobots()).toEqual({
      rules: { userAgent: "*", disallow: "/" },
    });
  });
});
