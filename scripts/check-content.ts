import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "../src/content/activities";
import { GALLERY_ALBUMS } from "../src/content/gallery";
import { validateActivities, validateGallery } from "../src/content/validate";
import { STOCK_IMAGES } from "../src/data/stock-images";

const assetExists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

const errors = [
  ...validateActivities(ACTIVITIES, { assetExists }),
  ...validateGallery(GALLERY_ALBUMS, { assetExists }),
];

for (const [key, image] of Object.entries(STOCK_IMAGES)) {
  if (!assetExists(image.src)) {
    errors.push(`Aset stok tidak ditemukan: ${key} (${image.src})`);
  }
}

if (errors.length > 0) {
  console.error("Konten tidak valid:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Konten valid: ${ACTIVITIES.length} kegiatan, ${GALLERY_ALBUMS.length} album.`,
);
