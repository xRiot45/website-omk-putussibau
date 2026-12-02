import { describe, expect, test } from "bun:test";

import { buildRobots } from "@/lib/robots";

describe("buildRobots", () => {
  test("allows every crawler and points to the sitemap", () => {
    expect(buildRobots("https://omk.example.org")).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://omk.example.org/sitemap.xml",
    });
  });
});
