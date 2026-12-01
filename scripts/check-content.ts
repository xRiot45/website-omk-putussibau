import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "../src/content/activities";
import { NEWS_ARTICLES } from "../src/content/news";
import {
  validateActivities,
  validateNewsArticles,
} from "../src/content/validate";

const coverExists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

const errors = [
  ...validateNewsArticles(NEWS_ARTICLES, { coverExists }),
  ...validateActivities(ACTIVITIES, { coverExists }),
];

if (errors.length > 0) {
  console.error("Konten tidak valid:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Konten valid: ${NEWS_ARTICLES.length} berita, ${ACTIVITIES.length} kegiatan.`,
);
