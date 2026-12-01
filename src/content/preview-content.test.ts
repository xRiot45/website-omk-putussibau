import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "@/content/activities";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { NEWS_ARTICLES } from "@/content/news";
import { REFLECTIONS } from "@/content/reflections";
import { STOCK_IMAGES } from "@/data/stock-images";

const exists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

describe("preview content", () => {
  test("has three news, two reflections, three activities, six photos", () => {
    expect(NEWS_ARTICLES.filter((item) => item.published)).toHaveLength(3);
    expect(REFLECTIONS.filter((item) => item.published)).toHaveLength(2);
    expect(ACTIVITIES.filter((item) => item.published)).toHaveLength(3);
    expect(GALLERY_ALBUMS.flatMap((album) => album.photos)).toHaveLength(6);
  });

  test("has every referenced content image on disk", () => {
    const sources = [
      ...NEWS_ARTICLES.flatMap((item) => (item.cover ? [item.cover.src] : [])),
      ...REFLECTIONS.flatMap((item) => (item.cover ? [item.cover.src] : [])),
      ...ACTIVITIES.flatMap((item) => (item.cover ? [item.cover.src] : [])),
      ...GALLERY_ALBUMS.flatMap((album) =>
        album.photos.map((photo) => photo.src),
      ),
    ];

    for (const src of sources) expect(exists(src)).toBe(true);
  });

  test("credits every stock image", () => {
    for (const image of Object.values(STOCK_IMAGES)) {
      expect(image.credit.length).toBeGreaterThan(0);
      expect(image.source.startsWith("https://")).toBe(true);
      expect(image.license.length).toBeGreaterThan(0);
    }
  });
});
