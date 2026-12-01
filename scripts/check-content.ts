import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "../src/content/activities";
import { GALLERY_ALBUMS } from "../src/content/gallery";
import { NEWS_ARTICLES } from "../src/content/news";
import { REFLECTIONS } from "../src/content/reflections";
import {
  validateActivities,
  validateGallery,
  validateNewsArticles,
  validateReflections,
} from "../src/content/validate";
import { STOCK_IMAGES } from "../src/data/stock-images";

const assetExists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

const errors = [
  ...validateNewsArticles(NEWS_ARTICLES, { assetExists }),
  ...validateActivities(ACTIVITIES, { assetExists }),
  ...validateGallery(GALLERY_ALBUMS, { assetExists }),
  ...validateReflections(REFLECTIONS, { assetExists }),
];

for (const [key, image] of Object.entries(STOCK_IMAGES)) {
  if (!assetExists(image.src)) {
    errors.push(`Aset stok tidak ditemukan: ${key} (${image.src})`);
  }
}

const reflectionDetailPage = join(
  process.cwd(),
  "src/app/spiritualitas/[slug]/page.tsx",
);

if (
  REFLECTIONS.some((reflection) => reflection.published) &&
  !existsSync(reflectionDetailPage)
) {
  errors.push(
    "Renungan terbit ada tetapi route detail /spiritualitas/[slug] belum dibuat.",
  );
}

if (errors.length > 0) {
  console.error("Konten tidak valid:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Konten valid: ${NEWS_ARTICLES.length} berita, ${ACTIVITIES.length} kegiatan, ${GALLERY_ALBUMS.length} album, ${REFLECTIONS.length} renungan.`,
);
