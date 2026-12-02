import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

describe("activities layout gate", () => {
  test("pins only on tall desktop viewports", () => {
    expect(css).toMatch(
      /@media\s+\(min-width:\s*1024px\)\s+and\s+\(min-height:\s*760px\)\s+and\s+\(\s*prefers-reduced-motion:\s*no-preference\s*\)/,
    );
  });

  test("clears the fixed header without the preview bar", () => {
    expect(css).toContain("scroll-margin-top: 6rem;");
  });
});
