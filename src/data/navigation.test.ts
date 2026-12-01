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
});
