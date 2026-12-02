import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { auditExport, type ExportHtmlFile } from "../src/lib/export-audit";

const outDir = join(process.cwd(), "out");

function walk(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const html: ExportHtmlFile[] = walk(outDir)
  .filter((file) => file.endsWith(".html"))
  .map((file) => ({
    path: relative(outDir, file),
    content: readFileSync(file, "utf8"),
  }));

const robotsPath = join(outDir, "robots.txt");
const robots = existsSync(robotsPath) ? readFileSync(robotsPath, "utf8") : "";
const sitemapExists = existsSync(join(outDir, "sitemap.xml"));
const removedRouteDirs = ["berita", "spiritualitas"].filter((directory) =>
  existsSync(join(outDir, directory)),
);

const errors = auditExport({
  html,
  robots,
  sitemapExists,
  removedRouteDirs,
});

if (errors.length > 0) {
  console.error("Export audit gagal:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Export audit valid: ${html.length} file HTML, indexing aktif, sitemap ada.`,
);
