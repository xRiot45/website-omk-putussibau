import { describe, expect, test } from "bun:test";

import { LANDING_NAV } from "@/data/navigation";

describe("LANDING_NAV", () => {
  test("has unique anchor hashes that match their section ids", () => {
    const hashes = LANDING_NAV.map((item) => item.hash);

    expect(new Set(hashes).size).toBe(hashes.length);
    for (const item of LANDING_NAV) {
      expect(item.hash).toBe(`#${item.id}`);
      expect(item.label.length).toBeGreaterThan(0);
    }
  });

  test("removes Cerita and Renungan anchors", () => {
    const ids = LANDING_NAV.map((item) => item.id);

    expect(ids).not.toContain("cerita");
    expect(ids).not.toContain("renungan");
  });

  test("places Santo between Tentang and Nilai", () => {
    expect(LANDING_NAV.map((item) => item.id)).toEqual([
      "tentang",
      "santo",
      "nilai",
      "kegiatan",
      "galeri",
      "gabung",
      "kontak",
    ]);
  });
});
