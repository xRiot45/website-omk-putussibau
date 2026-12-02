import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import {
  ChurchInteriorArt,
  IhsMark,
} from "@/components/landing/join-illustration";

describe("join illustration", () => {
  test("renders a decorative IHS mark", () => {
    const html = renderToStaticMarkup(<IhsMark />);

    expect(html).toContain("<svg");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("IHS");
  });

  test("renders the nave as a decorative inline SVG", () => {
    const html = renderToStaticMarkup(<ChurchInteriorArt />);

    expect(html).toContain('viewBox="0 0 640 260"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('pathLength="1"');
    expect(html).toContain("art-path");
    expect(html).toContain("art-figure");
  });
});
