import {
  ACTIVITY_CATEGORIES,
  type Activity,
  type ContentBlock,
  type CoverImage,
  type GalleryAlbum,
  NEWS_CATEGORIES,
  type NewsArticle,
  REFLECTION_CATEGORIES,
  type Reflection,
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

export function validateGallery(
  albums: readonly GalleryAlbum[],
  options: ValidationOptions = {},
): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const titles = new Set<string>();

  albums.forEach((album, index) => {
    const label = `Album ${index + 1} (${album.title || "tanpa judul"})`;

    if (!nonEmpty(album.title)) errors.push(`${label}: title wajib diisi`);
    if (titles.has(album.title)) {
      errors.push(`${label}: judul album duplikat (${album.title})`);
    }
    titles.add(album.title);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(album.slug)) {
      errors.push(`${label}: slug tidak valid`);
    }
    if (slugs.has(album.slug)) {
      errors.push(`${label}: slug duplikat (${album.slug})`);
    }
    slugs.add(album.slug);
    if (
      !Number.isInteger(album.year) ||
      album.year < 1900 ||
      album.year > 2100
    ) {
      errors.push(`${label}: tahun tidak valid`);
    }
    if (!(ACTIVITY_CATEGORIES as readonly string[]).includes(album.category)) {
      errors.push(`${label}: kategori tidak dikenal (${album.category})`);
    }
    if (typeof album.published !== "boolean") {
      errors.push(`${label}: published harus boolean`);
    }
    if (album.photos.length === 0) {
      errors.push(`${label}: minimal satu foto`);
    }

    let approved = 0;
    const photoIds = new Set<string>();

    album.photos.forEach((photo, photoIndex) => {
      const photoLabel = `${label} foto ${photo.id || photoIndex + 1}`;

      if (!nonEmpty(photo.id)) {
        errors.push(`${photoLabel}: id wajib diisi`);
      }
      if (photoIds.has(photo.id)) {
        errors.push(`${photoLabel}: id duplikat (${photo.id})`);
      }
      photoIds.add(photo.id);
      if (!nonEmpty(photo.src)) {
        errors.push(`${photoLabel}: src wajib diisi`);
      } else {
        if (!photo.src.startsWith("/")) {
          errors.push(`${photoLabel}: src harus diawali /`);
        }
        if (
          photo.consent &&
          !(options.assetExists ?? (() => true))(photo.src)
        ) {
          errors.push(`${photoLabel}: foto tidak ditemukan (${photo.src})`);
        }
      }
      if (!nonEmpty(photo.alt)) {
        errors.push(`${photoLabel}: alt wajib diisi`);
      }
      if (photo.width <= 0 || photo.height <= 0) {
        errors.push(`${photoLabel}: foto harus punya dimensi`);
      }
      if (typeof photo.consent !== "boolean") {
        errors.push(`${photoLabel}: consent harus boolean`);
      }
      if (photo.consent) approved += 1;
      if (photo.caption !== undefined && !nonEmpty(photo.caption)) {
        errors.push(`${photoLabel}: caption kosong`);
      }
      if (photo.credit !== undefined && !nonEmpty(photo.credit)) {
        errors.push(`${photoLabel}: credit kosong`);
      }
    });

    if (album.photos.length > 0 && album.published && approved === 0) {
      errors.push(
        `${label}: album terbit harus punya minimal satu foto berizin`,
      );
    }
  });

  return errors;
}

export function validateReflections(
  reflections: readonly Reflection[],
  options: ValidationOptions = {},
): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();

  reflections.forEach((reflection, index) => {
    const label = `Renungan ${index + 1} (${reflection.title || "tanpa judul"})`;

    if (!nonEmpty(reflection.title)) errors.push(`${label}: title wajib diisi`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(reflection.slug)) {
      errors.push(`${label}: slug tidak valid`);
    }
    if (slugs.has(reflection.slug)) {
      errors.push(`${label}: slug duplikat (${reflection.slug})`);
    }
    slugs.add(reflection.slug);
    if (!isDateOnly(reflection.date)) {
      errors.push(`${label}: tanggal tidak valid`);
    }
    if (
      !(REFLECTION_CATEGORIES as readonly string[]).includes(
        reflection.category,
      )
    ) {
      errors.push(`${label}: kategori tidak dikenal (${reflection.category})`);
    }
    if (!nonEmpty(reflection.excerpt)) {
      errors.push(`${label}: excerpt wajib diisi`);
    }
    if (!nonEmpty(reflection.author)) {
      errors.push(`${label}: author wajib diisi`);
    }
    if (typeof reflection.published !== "boolean") {
      errors.push(`${label}: published harus boolean`);
    }
    if (
      reflection.reviewedBy !== undefined &&
      !nonEmpty(reflection.reviewedBy)
    ) {
      errors.push(`${label}: reviewedBy kosong`);
    }
    if (
      reflection.reviewedAt !== undefined &&
      !isDateOnly(reflection.reviewedAt)
    ) {
      errors.push(`${label}: reviewedAt tidak valid`);
    }
    if (reflection.published) {
      if (
        reflection.reviewedBy === undefined ||
        !nonEmpty(reflection.reviewedBy)
      ) {
        errors.push(`${label}: reviewedBy wajib diisi untuk renungan terbit`);
      }
      if (
        reflection.reviewedAt === undefined ||
        !isDateOnly(reflection.reviewedAt)
      ) {
        errors.push(`${label}: reviewedAt wajib diisi untuk renungan terbit`);
      }
    }

    validateCover(reflection.cover, label, options, errors);
    validateBlocks(reflection.body, label, options, errors);
  });

  return errors;
}
