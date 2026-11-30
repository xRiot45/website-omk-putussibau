import { describe, expect, test } from "bun:test";

import { NAV_ITEMS } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

describe("NAV_ITEMS", () => {
  test("lists seven unique destinations with trailing slashes", () => {
    expect(NAV_ITEMS).toHaveLength(7);
    expect(new Set(NAV_ITEMS.map((item) => item.href)).size).toBe(7);

    for (const item of NAV_ITEMS) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.href.endsWith("/")).toBe(true);
    }
  });
});

describe("isActivePath", () => {
  test("keeps Beranda active only at root", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/berita/", "/")).toBe(false);
  });

  test("matches exact section route with or without trailing slash", () => {
    expect(isActivePath("/tentang-kami/", "/tentang-kami/")).toBe(true);
    expect(isActivePath("/tentang-kami", "/tentang-kami/")).toBe(true);
  });

  test("keeps a section active on nested routes", () => {
    expect(isActivePath("/berita/2026/contoh/", "/berita/")).toBe(true);
  });

  test("does not match a different prefix", () => {
    expect(isActivePath("/berita-lain/", "/berita/")).toBe(false);
  });
});
