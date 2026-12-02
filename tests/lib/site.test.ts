import { describe, expect, test } from "bun:test";

import { getSiteUrl } from "@/lib/site";

describe("getSiteUrl", () => {
  test("uses NEXT_PUBLIC_SITE_URL and removes trailing slashes", () => {
    expect(
      getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://omk.example.org/" }),
    ).toBe("https://omk.example.org");
  });

  test("trims whitespace around NEXT_PUBLIC_SITE_URL", () => {
    expect(
      getSiteUrl({ NEXT_PUBLIC_SITE_URL: "  https://omk.example.org  " }),
    ).toBe("https://omk.example.org");
  });

  test("uses Vercel production host when explicit URL is absent", () => {
    expect(
      getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "omk.vercel.app" }),
    ).toBe("https://omk.vercel.app");
  });

  test("falls back to localhost", () => {
    expect(getSiteUrl({})).toBe("http://localhost:3000");
  });

  test("fails fast on Vercel when no site URL is available", () => {
    expect(() => getSiteUrl({ VERCEL: "1" })).toThrow(
      "NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL is required on Vercel",
    );
  });
});
