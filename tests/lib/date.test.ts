import { describe, expect, test } from "bun:test";

import { formatDate } from "@/lib/date";

describe("formatDate", () => {
  test("formats date-only as Indonesian long date", () => {
    expect(formatDate("2026-12-01")).toBe("1 Desember 2026");
  });
});
