import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

describe("narrative SVG motion", () => {
  test("runs the line art once, not on a scroll timeline", () => {
    expect(css).toContain('[data-animate="play"] .art-path');
    expect(css).not.toContain("animation-timeline");
  });

  test("keeps figure strokes non-scaling at narrow widths", () => {
    expect(css).toContain(".join-art .art-figure > *");
  });
});
