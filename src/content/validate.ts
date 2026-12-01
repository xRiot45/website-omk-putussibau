import {
  ACTIVITY_CATEGORIES,
  type Activity,
  type ContentBlock,
  type CoverImage,
  NEWS_CATEGORIES,
  type NewsArticle,
} from "@/content/types";

type ValidationOptions = {
  assetExists?: (src: string) => boolean;
};

function isDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}

function nonEmpty(value: string): boolean {
  return value.trim().length > 0;
}

function validateCover(
  cover: CoverImage | undefined,
  label: string,
  options: ValidationOptions,
  errors: string[],
) {
  if (!cover) return;

  if (!cover.src.startsWith("/")) {
    errors.push(`${label}: cover.src harus diawali /`);
  }
  if (!nonEmpty(cover.alt)) errors.push(`${label}: cover.alt wajib diisi`);
  if (cover.width <= 0 || cover.height <= 0) {
    errors.push(`${label}: cover harus punya dimensi`);
  }
  if (!(options.assetExists ?? (() => true))(cover.src)) {
    errors.push(`${label}: cover tidak ditemukan (${cover.src})`);
  }
}

function validateBlocks(
  blocks: readonly ContentBlock[],
  label: string,
  options: ValidationOptions,
  errors: string[],
) {
  if (blocks.length === 0) {
    errors.push(`${label}: body tidak boleh kosong`);
    return;
  }

  for (const block of blocks) {
    if (block.type === "paragraph" && !nonEmpty(block.text)) {
      errors.push(`${label}: paragraf kosong`);
    }
    if (block.type === "heading" && !nonEmpty(block.text)) {
      errors.push(`${label}: heading kosong`);
    }
    if (block.type === "quote" && !nonEmpty(block.text)) {
      errors.push(`${label}: kutipan kosong`);
    }
    if (block.type === "list") {
      if (block.items.length === 0) {
        errors.push(`${label}: daftar kosong`);
      }
      if (block.items.some((item) => !nonEmpty(item))) {
        errors.push(`${label}: item daftar kosong`);
      }
    }
    if (block.type === "image") {
      if (!nonEmpty(block.alt)) {
        errors.push(`${label}: alt gambar wajib diisi`);
      }
      if (!block.src.startsWith("/")) {
        errors.push(`${label}: gambar.src harus diawali /`);
      }
      if (block.width <= 0 || block.height <= 0) {
        errors.push(`${label}: gambar harus punya dimensi`);
      }
      if (!(options.assetExists ?? (() => true))(block.src)) {
        errors.push(`${label}: gambar tidak ditemukan (${block.src})`);
      }
    }
  }
}

export function validateNewsArticles(
  articles: readonly NewsArticle[],
  options: ValidationOptions = {},
): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  let featured = 0;

  articles.forEach((article, index) => {
    const label = `Berita ${index + 1} (${article.title || "tanpa judul"})`;

    if (!nonEmpty(article.title)) errors.push(`${label}: title wajib diisi`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
      errors.push(`${label}: slug tidak valid`);
    }
    if (slugs.has(article.slug)) {
      errors.push(`${label}: slug duplikat (${article.slug})`);
    }
    slugs.add(article.slug);
    if (!isDateOnly(article.date)) {
      errors.push(`${label}: tanggal tidak valid`);
    }
    if (!(NEWS_CATEGORIES as readonly string[]).includes(article.category)) {
      errors.push(`${label}: kategori tidak dikenal (${article.category})`);
    }
    if (!nonEmpty(article.excerpt)) {
      errors.push(`${label}: excerpt wajib diisi`);
    }
    if (!nonEmpty(article.author)) errors.push(`${label}: author wajib diisi`);
    if (typeof article.published !== "boolean") {
      errors.push(`${label}: published harus boolean`);
    }
    if (article.published && article.featured) featured += 1;
    validateCover(article.cover, label, options, errors);
    validateBlocks(article.body, label, options, errors);
  });

  if (featured > 1) errors.push("Hanya satu berita yang boleh featured");

  return errors;
}

export function validateActivities(
  activities: readonly Activity[],
  options: ValidationOptions = {},
): string[] {
  const errors: string[] = [];

  activities.forEach((activity, index) => {
    const label = `Kegiatan ${index + 1} (${activity.title || "tanpa judul"})`;

    if (!nonEmpty(activity.title)) errors.push(`${label}: title wajib diisi`);
    if (activity.date && !isDateOnly(activity.date)) {
      errors.push(`${label}: tanggal tidak valid`);
    }
    if (
      !(ACTIVITY_CATEGORIES as readonly string[]).includes(activity.category)
    ) {
      errors.push(`${label}: kategori tidak dikenal (${activity.category})`);
    }
    if (!nonEmpty(activity.excerpt)) {
      errors.push(`${label}: excerpt wajib diisi`);
    }
    if (typeof activity.published !== "boolean") {
      errors.push(`${label}: published harus boolean`);
    }
    validateCover(activity.cover, label, options, errors);

    if (activity.link && !/^(\/|https?:\/\/)/.test(activity.link.href)) {
      errors.push(`${label}: link harus relatif atau http(s)`);
    }
  });

  return errors;
}
