# M4 - Kegiatan, Berita, dan Detail Berita Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun koleksi kegiatan dan berita dengan model data TypeScript tervalidasi, filter kategori, detail berita statis, berbagi artikel, dan satu pengumuman faktual sebagai pengisi awal.

**Architecture:** Konten disimpan sebagai data TypeScript di `src/content`. Validator berjalan sebelum build dan memblokir data tidak valid. Berita memakai satu pengumuman faktual agar static export memiliki minimal satu detail route. Kegiatan tetap kosong dengan empty state sampai C2 masuk. Tidak ada gambar kartu sampai foto komunitas disetujui.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, Bun 1.4.0, Biome 2.4.2.

**Spec:** `docs/ROADMAP.md` M4, `docs/PRD.md` §6.4 dan §6.5, `docs/DESIGN.md` §8.3, §8.4, §9.3, §9.4, §9.5.

## Design Read

Reading this as: community activity and news archive, for OMK members and general visitors, in a Modern Catholic Editorial language, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- Daftar konten berupa baris editorial dengan garis tipis, bukan kotak kartu seragam.
- Tanpa gambar sampai foto dokumentasi disetujui. Tidak ada placeholder palsu.
- Satu pengumuman awal, jelas dan faktual, bukan kegiatan rekaan.
- Filter kategori berupa teks dengan garis aktif, bukan pill.
- Detail berita memakai kolom baca sempit, breadcrumb, dan tombol berbagi yang berfungsi.
- Tidak ada search, pagination, activity detail, atau animasi masuk.

### Wireframe Berita

```text
+--------------------------------------------------------------------------+
| [logo] ...                       Beranda  Tentang  Kegiatan  Berita ...  |
+--------------------------------------------------------------------------+
| Berita                                                                   |
| Kabar dan cerita kegiatan OMK Santo Yohanes Berchmans.                   |
+--------------------------------------------------------------------------+
| Pengumuman                1 Desember 2026                                |
| Website komunitas sedang disiapkan                                       |
| Website komunitas OMK Santo Yohanes Berchmans sedang disiapkan...        |
+--------------------------------------------------------------------------+
| Semua   Pengumuman                                                       |
+--------------------------------------------------------------------------+
```

### Wireframe Detail Berita

```text
+--------------------------------------------------------------------------+
| Beranda / Berita / Website komunitas sedang disiapkan                    |
+--------------------------------------------------------------------------+
| Pengumuman  ·  1 Desember 2026  ·  Pengelola Website                     |
| Website komunitas sedang disiapkan                                       |
| Website komunitas OMK Santo Yohanes Berchmans sedang disiapkan...        |
|                                                                          |
| [isi artikel, lebar baca 68ch]                                           |
|                                                                          |
| [Bagikan artikel]                                                        |
+--------------------------------------------------------------------------+
| Artikel terkait                                                          |
| Kembali ke Berita                                                        |
+--------------------------------------------------------------------------+
```

### Wireframe Kegiatan

```text
+--------------------------------------------------------------------------+
| Kegiatan                                                                 |
| Informasi kegiatan OMK Santo Yohanes Berchmans.                          |
+--------------------------------------------------------------------------+
| Belum ada kegiatan                                                       |
| Kegiatan komunitas akan tampil di sini setelah materinya disiapkan.      |
| Kembali ke Beranda                                                       |
+--------------------------------------------------------------------------+
```

## Global Constraints

- Static export tetap: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Tidak ada backend, database, CMS, API route, server action, search, pagination, atau activity detail.
- Tidak ada dependensi baru.
- Hanya satu artikel awal: pengumuman website, author `Pengelola Website`, tanggal `2026-12-01`, kategori `Pengumuman`.
- Kegiatan tetap kosong. Jangan membuat kegiatan rekaan.
- Gambar kartu dan cover tidak dipakai di M4. Model mendukung `cover?`, tetapi tidak ada data gambar.
- Kategori berita dan kegiatan persis PRD.
- Artikel `published: false` tidak boleh tampil di halaman publik.
- Jangan memakai em dash di copy UI.
- Jangan memakai ALL CAPS untuk label.
- Target sentuh minimal 44px. Fokus terlihat. Tidak ada overflow pada 320, 360, 390, 768, 1024, 1280, 1440px.
- Validator konten harus berjalan sebelum `next build`.
- Gate: `bun run lint`, `bun run typecheck`, `bun test`, `bun run check:content`, `bun run build`.
- Antislop during aktif. Delivery Gate wajib PASS.

## Review Focus

- Static export dengan satu artikel harus menghasilkan detail route, dan kegiatan kosong tidak boleh membuat build gagal. Verifikasi di Task 6 dan Task 7.
- Artikel `published: false` harus tersaring dari daftar, detail, kategori, featured, dan related. Unit test di Task 3.
- Filter kategori harus keyboard-operable dan hanya menampilkan kategori yang punya data. Empty state berlaku di level halaman. Verifikasi di Task 5 dan Task 7.
- Berbagi artikel harus memakai Web Share API atau fallback salin URL; tidak boleh kontrol inert. Verifikasi di Task 6 dan Task 7.
- Validator harus menolak slug duplikat, tanggal tidak valid, kategori asing, cover hilang, dan body kosong. Unit test di Task 2.
- Copy pengumuman tidak boleh menyamar sebagai kegiatan komunitas atau memuat jadwal rekaan. Verifikasi di Task 2 dan Task 7.

## File Structure

| File                                          | Tanggung jawab                                     |
| --------------------------------------------- | -------------------------------------------------- |
| `src/content/types.ts`                        | Tipe artikel, kegiatan, cover, block, kategori     |
| `src/content/news/index.ts`                   | Koleksi berita awal                                |
| `src/content/activities/index.ts`             | Koleksi kegiatan kosong                            |
| `src/content/validate.ts`                     | Validator data konten                              |
| `src/content/validate.test.ts`                | Test validator                                     |
| `scripts/check-content.ts`                    | Gate konten sebelum build                          |
| `src/lib/content.ts`                          | Filter published, sort, featured, related, summary |
| `src/lib/content.test.ts`                     | Test query konten                                  |
| `src/lib/date.ts`                             | Format tanggal Indonesia                           |
| `src/lib/date.test.ts`                        | Test tanggal                                       |
| `src/components/ui/empty-state.tsx`           | Empty state daftar                                 |
| `src/components/content/category-filter.tsx`  | Filter kategori client                             |
| `src/components/content/news-card.tsx`        | Kartu berita                                       |
| `src/components/content/news-archive.tsx`     | Daftar berita + filter                             |
| `src/components/content/activity-card.tsx`    | Kartu kegiatan                                     |
| `src/components/content/activity-archive.tsx` | Daftar kegiatan + filter                           |
| `src/components/content/breadcrumb.tsx`       | Breadcrumb detail                                  |
| `src/components/content/article-body.tsx`     | Render blok artikel                                |
| `src/components/content/article-share.tsx`    | Web Share + fallback                               |
| `src/app/kegiatan/page.tsx`                   | Halaman kegiatan                                   |
| `src/app/berita/page.tsx`                     | Halaman berita                                     |
| `src/app/berita/[slug]/page.tsx`              | Detail berita                                      |
| `package.json`                                | Skrip `check:content` dan build berantai           |
| `vercel.json`                                 | Build command memakai `bun run build`              |
| `docs/DESIGN.md`                              | Aturan kartu tanpa gambar                          |
| `docs/ROADMAP.md`                             | Keputusan M4                                       |

---

### Task 1: Sinkronisasi Dokumen M4

**Files:**

- Modify: `docs/DESIGN.md`
- Modify: `docs/ROADMAP.md`

**Interfaces:**

- Consumes: tidak ada.
- Produces: keputusan M4 dan aturan kartu tanpa gambar.

- [ ] **Step 1: Tambahkan aturan kartu tanpa gambar ke DESIGN.md**

Di §8.3 setelah daftar News Card, tambahkan:

```markdown
Jika foto dokumentasi belum tersedia, kartu berita dan kegiatan tampil tanpa gambar. Jangan memakai foto stok atau placeholder palsu. Hierarki tetap dibentuk oleh kategori, judul, tanggal, dan ringkasan.
```

- [ ] **Step 2: Tambahkan keputusan ROADMAP**

Tambahkan setelah `RM-025`:

```markdown
| RM-026 | M4 memakai satu pengumuman faktual tentang status website agar detail route statis dapat dibangun | Diskusi |
| RM-027 | Kartu berita dan kegiatan tidak memakai gambar sampai foto dokumentasi disetujui | Diskusi |
| RM-028 | Kategori berita dan kegiatan memakai daftar persis dari PRD | Diskusi |
| RM-029 | Kegiatan tidak memiliki halaman detail; tautan opsional menuju berita, album, atau Instagram | Diskusi |
```

Ganti bullet pekerjaan M4 menjadi:

```markdown
- Model data TypeScript untuk berita dan kegiatan, dengan cover opsional.
- Validator konten: slug unik, tanggal valid, kategori dikenal, body valid, cover ada bila diisi, artikel draf tidak tampil.
- `check:content` berjalan sebelum `next build`.
- Halaman Kegiatan: intro, filter kategori, grid, empty state. Kegiatan awal kosong.
- Halaman Berita: artikel unggulan, filter kategori, grid.
- Satu pengumuman faktual tentang status website sebagai artikel awal.
- Detail berita: route statis, breadcrumb, metadata, body, berbagi, artikel terkait.
- Tanpa gambar kartu, search, pagination, atau detail kegiatan.
```

Ganti gate M4 menjadi:

```markdown
- Artikel draf tidak muncul di halaman publik.
- Halaman detail berita dihasilkan statis dari data.
- Filter bekerja dengan keyboard dan menampilkan empty state.
- Berbagi berfungsi atau fallback terlihat.
- Validator konten berjalan sebelum build dan menolak data tidak valid.
- Kegiatan kosong menampilkan empty state, bukan data rekaan.
```

Ubah versi menjadi `1.6` dan tambahkan change log:

```markdown
| 1.6   | 2026-12-01 | M4: model konten tervalidasi, satu pengumuman faktual, filter, detail berita statis |
```

- [ ] **Step 3: Verifikasi dan commit**

Run:

```bash
grep -q "RM-026" docs/ROADMAP.md
grep -q "kartu berita dan kegiatan tampil tanpa gambar" docs/DESIGN.md
bun run lint
git add docs/DESIGN.md docs/ROADMAP.md
git commit -m "docs: define M4 content and archive scope"
```

Expected: PASS.

---

### Task 2: Model Konten, Validator, dan Gate Build

**Files:**

- Create: `src/content/types.ts`
- Create: `src/content/news/index.ts`
- Create: `src/content/activities/index.ts`
- Create: `src/content/validate.ts`
- Create: `src/content/validate.test.ts`
- Create: `scripts/check-content.ts`
- Modify: `package.json`
- Modify: `vercel.json`

**Interfaces:**

- Consumes: tidak ada.
- Produces: `NEWS_ARTICLES`, `ACTIVITIES`, `NEWS_CATEGORIES`, `ACTIVITY_CATEGORIES`, `NewsArticle`, `Activity`, `validateNewsArticles()`, `validateActivities()`.

- [ ] **Step 1: Tulis tipe dan kategori**

Create `src/content/types.ts`:

```ts
export const NEWS_CATEGORIES = [
  "Kegiatan OMK",
  "Spiritualitas",
  "Pelayanan sosial",
  "Pengumuman",
  "Kegiatan paroki",
  "Kegiatan keuskupan",
] as const;

export const ACTIVITY_CATEGORIES = [
  "Spiritualitas",
  "Persaudaraan",
  "Pelayanan",
  "Sosial kemasyarakatan",
  "Kegiatan paroki",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export type CoverImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "quote"; text: string; cite?: string }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | { type: "list"; items: readonly string[]; ordered?: boolean };

export type NewsArticle = {
  title: string;
  slug: string;
  date: string;
  category: NewsCategory;
  excerpt: string;
  author: string;
  published: boolean;
  featured?: boolean;
  cover?: CoverImage;
  body: readonly ContentBlock[];
};

export type Activity = {
  title: string;
  date?: string;
  category: ActivityCategory;
  excerpt: string;
  published: boolean;
  cover?: CoverImage;
  link?: {
    label: string;
    href: string;
  };
};

export type NewsSummary = Omit<NewsArticle, "body">;
```

- [ ] **Step 2: Isi koleksi berita dan kegiatan**

Create `src/content/news/index.ts`:

```ts
import type { NewsArticle } from "@/content/types";

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    title: "Website komunitas sedang disiapkan",
    slug: "website-komunitas-sedang-disiapkan",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt:
      "Website komunitas OMK Santo Yohanes Berchmans sedang disiapkan. Beberapa halaman sudah dapat diakses.",
    author: "Pengelola Website",
    published: true,
    featured: true,
    body: [
      {
        type: "paragraph",
        text: "Website komunitas OMK Santo Yohanes Berchmans saat ini sedang disiapkan.",
      },
      {
        type: "paragraph",
        text: "Halaman Beranda, Tentang Kami, dan Kontak sudah tersedia. Informasi kegiatan, dokumentasi, dan konten spiritualitas akan ditambahkan setelah materinya disiapkan.",
      },
    ],
  },
];
```

Create `src/content/activities/index.ts`:

```ts
import type { Activity } from "@/content/types";

export const ACTIVITIES: readonly Activity[] = [];
```

- [ ] **Step 3: Tulis test validator yang gagal**

Create `src/content/validate.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import type { Activity, NewsArticle } from "@/content/types";
import { validateActivities, validateNewsArticles } from "@/content/validate";

function news(overrides: Partial<NewsArticle> = {}): NewsArticle {
  return {
    title: "Judul",
    slug: "judul",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt: "Ringkasan",
    author: "Penulis",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

function activity(overrides: Partial<Activity> = {}): Activity {
  return {
    title: "Kegiatan",
    category: "Spiritualitas",
    excerpt: "Ringkasan",
    published: true,
    ...overrides,
  };
}

describe("validateNewsArticles", () => {
  test("accepts valid published article", () => {
    expect(validateNewsArticles([news()])).toEqual([]);
  });

  test("rejects duplicate slug", () => {
    const errors = validateNewsArticles([news(), news({ title: "Lain" })]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects invalid calendar date", () => {
    const errors = validateNewsArticles([news({ date: "2026-02-30" })]);
    expect(errors.some((error) => error.includes("tanggal"))).toBe(true);
  });

  test("rejects unknown category", () => {
    const errors = validateNewsArticles([
      news({ category: "Lain" as NewsArticle["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects empty body", () => {
    const errors = validateNewsArticles([news({ body: [] })]);
    expect(errors.some((error) => error.includes("body"))).toBe(true);
  });

  test("rejects missing cover file", () => {
    const errors = validateNewsArticles(
      [
        news({
          cover: {
            src: "/images/tidak-ada.jpg",
            alt: "Foto",
            width: 100,
            height: 100,
          },
        }),
      ],
      { coverExists: () => false },
    );
    expect(errors.some((error) => error.includes("cover"))).toBe(true);
  });

  test("rejects more than one featured article", () => {
    const errors = validateNewsArticles([
      news({ featured: true }),
      news({ slug: "kedua", featured: true }),
    ]);
    expect(errors.some((error) => error.includes("featured"))).toBe(true);
  });
});

describe("validateActivities", () => {
  test("accepts valid activity", () => {
    expect(validateActivities([activity()])).toEqual([]);
  });

  test("rejects unknown category", () => {
    const errors = validateActivities([
      activity({ category: "Lain" as Activity["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects invalid optional date", () => {
    const errors = validateActivities([activity({ date: "2026-13-01" })]);
    expect(errors.some((error) => error.includes("tanggal"))).toBe(true);
  });
});
```

- [ ] **Step 4: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/content/validate.test.ts
```

Expected: FAIL karena modul validator belum ada.

- [ ] **Step 5: Implementasikan validator**

Create `src/content/validate.ts`:

```ts
import {
  ACTIVITY_CATEGORIES,
  NEWS_CATEGORIES,
  type Activity,
  type ContentBlock,
  type CoverImage,
  type NewsArticle,
} from "@/content/types";

type ValidationOptions = {
  coverExists?: (src: string) => boolean;
};

function isDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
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

  if (!cover.src.startsWith("/")) errors.push(`${label}: cover.src harus diawali /`);
  if (!nonEmpty(cover.alt)) errors.push(`${label}: cover.alt wajib diisi`);
  if (cover.width <= 0 || cover.height <= 0) errors.push(`${label}: cover harus punya dimensi`);
  if (!(options.coverExists ?? (() => true))(cover.src)) {
    errors.push(`${label}: cover tidak ditemukan (${cover.src})`);
  }
}

function validateBlocks(blocks: readonly ContentBlock[], label: string, errors: string[]) {
  if (blocks.length === 0) {
    errors.push(`${label}: body tidak boleh kosong`);
    return;
  }

  for (const block of blocks) {
    if (block.type === "paragraph" && !nonEmpty(block.text)) errors.push(`${label}: paragraf kosong`);
    if (block.type === "heading" && !nonEmpty(block.text)) errors.push(`${label}: heading kosong`);
    if (block.type === "quote" && !nonEmpty(block.text)) errors.push(`${label}: kutipan kosong`);
    if (block.type === "list" && block.items.length === 0) errors.push(`${label}: daftar kosong`);
    if (block.type === "image") {
      if (!nonEmpty(block.alt)) errors.push(`${label}: alt gambar wajib diisi`);
      if (block.width <= 0 || block.height <= 0) errors.push(`${label}: gambar harus punya dimensi`);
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
    if (slugs.has(article.slug)) errors.push(`${label}: slug duplikat (${article.slug})`);
    slugs.add(article.slug);
    if (!isDateOnly(article.date)) errors.push(`${label}: tanggal tidak valid`);
    if (!(NEWS_CATEGORIES as readonly string[]).includes(article.category)) {
      errors.push(`${label}: kategori tidak dikenal (${article.category})`);
    }
    if (!nonEmpty(article.excerpt)) errors.push(`${label}: excerpt wajib diisi`);
    if (!nonEmpty(article.author)) errors.push(`${label}: author wajib diisi`);
    if (typeof article.published !== "boolean") errors.push(`${label}: published harus boolean`);
    if (article.featured) featured += 1;
    validateCover(article.cover, label, options, errors);
    validateBlocks(article.body, label, errors);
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
    if (activity.date && !isDateOnly(activity.date)) errors.push(`${label}: tanggal tidak valid`);
    if (!(ACTIVITY_CATEGORIES as readonly string[]).includes(activity.category)) {
      errors.push(`${label}: kategori tidak dikenal (${activity.category})`);
    }
    if (!nonEmpty(activity.excerpt)) errors.push(`${label}: excerpt wajib diisi`);
    if (typeof activity.published !== "boolean") errors.push(`${label}: published harus boolean`);
    validateCover(activity.cover, label, options, errors);

    if (activity.link && !/^(\/|https?:\/\/)/.test(activity.link.href)) {
      errors.push(`${label}: link harus relatif atau http(s)`);
    }
  });

  return errors;
}
```

- [ ] **Step 6: Jalankan test dan typecheck**

Run:

```bash
bun test src/content/validate.test.ts
bun run typecheck
```

Expected: semua test PASS.

- [ ] **Step 7: Buat skrip gate konten**

Create `scripts/check-content.ts`:

```ts
import { existsSync } from "node:fs";
import { join } from "node:path";

import { ACTIVITIES } from "../src/content/activities";
import { NEWS_ARTICLES } from "../src/content/news";
import { validateActivities, validateNewsArticles } from "../src/content/validate";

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
```

- [ ] **Step 8: Jalankan gate dan build**

Run:

```bash
bun run check:content
bun run build
```

Expected: `Konten valid: 1 berita, 0 kegiatan.` lalu build PASS.

- [ ] **Step 9: Hubungkan gate ke build dan Vercel**

Di `package.json` ubah scripts menjadi:

```json
"build": "bun run check:content && next build",
"check:content": "bun scripts/check-content.ts"
```

Di `vercel.json` ubah `buildCommand` menjadi:

```json
"buildCommand": "bun run build"
```

Run:

```bash
bun run build
node -e "const c=JSON.parse(require('fs').readFileSync('vercel.json','utf8')); if(c.buildCommand!=='bun run build') process.exit(1)"
```

Expected: PASS.

- [ ] **Step 10: Commit**

```bash
git add src/content scripts/check-content.ts package.json vercel.json
git commit -m "feat: add validated news and activity content model"
```

---

### Task 3: Query Konten, Tanggal, dan UI Dasar Arsip

**Files:**

- Create: `src/lib/content.ts`
- Create: `src/lib/content.test.ts`
- Create: `src/lib/date.ts`
- Create: `src/lib/date.test.ts`
- Create: `src/components/ui/empty-state.tsx`
- Create: `src/components/content/category-filter.tsx`

**Interfaces:**

- Consumes: `NewsArticle`, `Activity`, `NewsCategory`, `ActivityCategory`.
- Produces: `getPublishedNews()`, `getFeaturedNews()`, `getNewsCategories()`, `getRelatedNews()`, `toNewsSummary()`, `getPublishedActivities()`, `getActivityCategories()`, `formatDate()`, `EmptyState`, `CategoryFilter`.

- [ ] **Step 1: Tulis test query dan tanggal**

Create `src/lib/content.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import type { NewsArticle } from "@/content/types";
import {
  getFeaturedNews,
  getNewsCategories,
  getPublishedNews,
  getRelatedNews,
} from "@/lib/content";

function article(overrides: Partial<NewsArticle> = {}): NewsArticle {
  return {
    title: "Judul",
    slug: "judul",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt: "Ringkasan",
    author: "Penulis",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

describe("content queries", () => {
  test("filters drafts and sorts newest first", () => {
    const result = getPublishedNews([
      article({ slug: "lama", date: "2026-11-01" }),
      article({ slug: "draf", date: "2026-12-02", published: false }),
      article({ slug: "baru", date: "2026-12-03" }),
    ]);
    expect(result.map((item) => item.slug)).toEqual(["baru", "lama"]);
  });

  test("returns featured published article", () => {
    const result = getFeaturedNews([
      article({ featured: true }),
      article({ slug: "lain", featured: false }),
    ]);
    expect(result?.slug).toBe("judul");
  });

  test("returns only categories present in data, in PRD order", () => {
    const result = getNewsCategories([
      article({ category: "Spiritualitas" }),
      article({ slug: "dua", category: "Pengumuman" }),
    ]);
    expect(result).toEqual(["Spiritualitas", "Pengumuman"]);
  });

  test("returns related published articles excluding current", () => {
    const current = article({ slug: "current" });
    const result = getRelatedNews(current, [
      current,
      article({ slug: "related", category: "Pengumuman" }),
      article({ slug: "draft", category: "Pengumuman", published: false }),
      article({ slug: "other", category: "Spiritualitas" }),
    ]);
    expect(result.map((item) => item.slug)).toEqual(["related"]);
  });
});
```

Create `src/lib/date.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import { formatDate } from "@/lib/date";

describe("formatDate", () => {
  test("formats date-only as Indonesian long date", () => {
    expect(formatDate("2026-12-01")).toBe("1 Desember 2026");
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/content.test.ts src/lib/date.test.ts
```

Expected: FAIL karena modul belum ada.

- [ ] **Step 3: Implementasikan query dan tanggal**

Create `src/lib/date.ts`:

```ts
const formatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(value: string): string {
  return formatter.format(new Date(`${value}T00:00:00Z`));
}
```

Create `src/lib/content.ts`:

```ts
import {
  ACTIVITY_CATEGORIES,
  NEWS_CATEGORIES,
  type Activity,
  type ActivityCategory,
  type NewsArticle,
  type NewsCategory,
  type NewsSummary,
} from "@/content/types";

function newestFirst(a: { date: string }, b: { date: string }): number {
  return b.date.localeCompare(a.date);
}

export function getPublishedNews(articles: readonly NewsArticle[]): NewsArticle[] {
  return articles.filter((article) => article.published).sort(newestFirst);
}

export function getFeaturedNews(articles: readonly NewsArticle[]): NewsArticle | undefined {
  return articles.find((article) => article.published && article.featured);
}

export function getNewsCategories(articles: readonly NewsArticle[]): NewsCategory[] {
  const available = new Set(articles.filter((article) => article.published).map((article) => article.category));
  return NEWS_CATEGORIES.filter((category) => available.has(category));
}

export function getRelatedNews(
  current: NewsArticle,
  articles: readonly NewsArticle[],
  limit = 3,
): NewsArticle[] {
  return getPublishedNews(articles)
    .filter((article) => article.slug !== current.slug && article.category === current.category)
    .slice(0, limit);
}

export function toNewsSummary(article: NewsArticle): NewsSummary {
  const { body: _body, ...summary } = article;
  return summary;
}

export function getPublishedActivities(activities: readonly Activity[]): Activity[] {
  return activities
    .filter((activity) => activity.published)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function getActivityCategories(activities: readonly Activity[]): ActivityCategory[] {
  const available = new Set(activities.filter((activity) => activity.published).map((activity) => activity.category));
  return ACTIVITY_CATEGORIES.filter((category) => available.has(category));
}
```

- [ ] **Step 4: Jalankan test dan typecheck**

Run:

```bash
bun test src/lib/content.test.ts src/lib/date.test.ts
bun run typecheck
```

Expected: PASS.

- [ ] **Step 5: Buat `EmptyState`**

Create `src/components/ui/empty-state.tsx`:

```tsx
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

type EmptyStateProps = {
  title: string;
  message: string;
  action?: { label: string; href: string };
};

export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <div className="max-w-2xl rounded-lg border border-border bg-surface-soft p-6 sm:p-8">
          <h2 className="font-display text-heading-md text-foreground">{title}</h2>
          <p className="mt-3 text-body-md text-foreground">{message}</p>
          {action ? (
            <p className="mt-4">
              <TextLink href={action.href} className="inline-flex min-h-11 items-center">
                {action.label}
              </TextLink>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 6: Buat `CategoryFilter`**

Create `src/components/content/category-filter.tsx`:

```tsx
"use client";

type CategoryFilterProps = {
  categories: readonly string[];
  active: string;
  onChange: (category: string) => void;
  label: string;
};

export function CategoryFilter({ categories, active, onChange, label }: CategoryFilterProps) {
  if (categories.length < 2) return null;

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-5 border-b border-border">
      {["Semua", ...categories].map((category) => {
        const selected = active === category;
        return (
          <button
            key={category}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(category)}
            className={`min-h-11 border-b-2 px-1 text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green ${
              selected
                ? "border-omk-green text-omk-green"
                : "border-transparent text-foreground hover:text-omk-green"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 7: Build dan commit**

Run:

```bash
bun run lint
bun run typecheck
bun test
git add src/lib/content.ts src/lib/content.test.ts src/lib/date.ts src/lib/date.test.ts src/components/ui/empty-state.tsx src/components/content/category-filter.tsx
git commit -m "feat: add content queries and archive ui"
```

Expected: PASS.

---

### Task 4: Halaman Kegiatan

**Files:**

- Create: `src/components/content/activity-card.tsx`
- Create: `src/components/content/activity-archive.tsx`
- Modify: `src/app/kegiatan/page.tsx`

**Interfaces:**

- Consumes: `Activity`, `getPublishedActivities()`, `getActivityCategories()`, `formatDate()`, `CategoryFilter`, `EmptyState`, `PageIntro`.
- Produces: halaman Kegiatan dengan daftar kosong dan filter siap data.

- [ ] **Step 1: Buat `ActivityCard`**

Create `src/components/content/activity-card.tsx`:

```tsx
import { TextLink } from "@/components/ui/text-link";
import type { Activity } from "@/content/types";
import { formatDate } from "@/lib/date";

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="border-t border-border pt-5">
      <div className="flex flex-wrap gap-x-3 text-body-sm">
        <span className="font-medium text-omk-green">{activity.category}</span>
        {activity.date ? (
          <time dateTime={activity.date} className="text-muted">
            {formatDate(activity.date)}
          </time>
        ) : null}
      </div>
      <h3 className="mt-2 font-display text-heading-md text-foreground">{activity.title}</h3>
      <p className="mt-2 max-w-2xl text-body-md text-muted">{activity.excerpt}</p>
      {activity.link ? (
        <p className="mt-3">
          <TextLink href={activity.link.href} className="inline-flex min-h-11 items-center">
            {activity.link.label}
          </TextLink>
        </p>
      ) : null}
    </article>
  );
}
```

- [ ] **Step 2: Buat `ActivityArchive`**

Create `src/components/content/activity-archive.tsx`:

```tsx
"use client";

import { useState } from "react";

import { ActivityCard } from "@/components/content/activity-card";
import { CategoryFilter } from "@/components/content/category-filter";
import type { Activity, ActivityCategory } from "@/content/types";

type ActivityArchiveProps = {
  activities: readonly Activity[];
  categories: readonly ActivityCategory[];
};

export function ActivityArchive({ activities, categories }: ActivityArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered = active === "Semua" ? activities : activities.filter((item) => item.category === active);

  return (
    <div>
      <CategoryFilter categories={categories} active={active} onChange={setActive} label="Filter kategori kegiatan" />
      <p className="sr-only" aria-live="polite">{filtered.length} kegiatan ditampilkan.</p>
      {filtered.length === 0 ? (
        <p className="mt-8 text-body-md text-foreground">Belum ada kegiatan di kategori ini.</p>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity) => (
            <ActivityCard key={`${activity.title}-${activity.date ?? ""}`} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Bangun halaman Kegiatan**

Ganti `src/app/kegiatan/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { ActivityArchive } from "@/components/content/activity-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { ACTIVITIES } from "@/content/activities";
import { getActivityCategories, getPublishedActivities } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kegiatan",
};

export default function KegiatanPage() {
  const activities = getPublishedActivities(ACTIVITIES);
  const categories = getActivityCategories(activities);

  return (
    <>
      <PageIntro
        eyebrow="Kegiatan"
        title="Kegiatan"
        lead="Informasi kegiatan OMK Santo Yohanes Berchmans."
      />
      {activities.length === 0 ? (
        <EmptyState
          title="Belum ada kegiatan"
          message="Kegiatan komunitas akan tampil di sini setelah materinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="border-t border-border py-12 sm:py-16">
          <Container>
            <ActivityArchive activities={activities} categories={categories} />
          </Container>
        </section>
      )}
    </>
  );
}
```

- [ ] **Step 4: Build dan verifikasi empty state**

Run:

```bash
bun run build
grep -q "Belum ada kegiatan" out/kegiatan/index.html
if grep -q "Kegiatan Contoh" out/kegiatan/index.html; then exit 1; fi
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/content/activity-card.tsx src/components/content/activity-archive.tsx src/app/kegiatan/page.tsx
git commit -m "feat: add activities page with empty state"
```

---

### Task 5: Halaman Berita dan Filter

**Files:**

- Create: `src/components/content/news-card.tsx`
- Create: `src/components/content/news-archive.tsx`
- Modify: `src/app/berita/page.tsx`

**Interfaces:**

- Consumes: `NewsSummary`, `getPublishedNews()`, `getFeaturedNews()`, `getNewsCategories()`, `toNewsSummary()`, `formatDate()`, `CategoryFilter`, `PageIntro`.
- Produces: halaman Berita dengan featured, filter, dan daftar.

- [ ] **Step 1: Buat `NewsCard`**

Create `src/components/content/news-card.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";

import type { NewsSummary } from "@/content/types";
import { formatDate } from "@/lib/date";

type NewsCardProps = {
  article: NewsSummary;
  featured?: boolean;
  headingLevel?: 2 | 3;
};

export function NewsCard({ article, featured = false, headingLevel = 2 }: NewsCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <article className={`border-t border-border pt-5 ${featured ? "md:col-span-2 lg:col-span-3" : ""}`}>
      {article.cover ? (
        <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            width={article.cover.width}
            height={article.cover.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap gap-x-3 text-body-sm">
        <span className="font-medium text-omk-green">{article.category}</span>
        <time dateTime={article.date} className="text-muted">{formatDate(article.date)}</time>
      </div>
      <Heading className={`mt-2 font-display text-foreground ${featured ? "text-heading-lg" : "text-heading-md"}`}>
        <Link
          href={`/berita/${article.slug}/`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 max-w-2xl text-body-md text-muted">{article.excerpt}</p>
    </article>
  );
}
```

Catatan: heading kartu memakai `h2` karena kartu berada di bawah H1 halaman. Di featured dan daftar, semua h2; tidak ada h3. Ini menjaga hierarki tanpa heading ganda.

- [ ] **Step 2: Buat `NewsArchive`**

Create `src/components/content/news-archive.tsx`:

```tsx
"use client";

import { useState } from "react";

import { CategoryFilter } from "@/components/content/category-filter";
import { NewsCard } from "@/components/content/news-card";
import type { NewsCategory, NewsSummary } from "@/content/types";

type NewsArchiveProps = {
  articles: readonly NewsSummary[];
  categories: readonly NewsCategory[];
  featuredSlug?: string;
};

export function NewsArchive({ articles, categories, featuredSlug }: NewsArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered = active === "Semua" ? articles : articles.filter((item) => item.category === active);
  const featured = active === "Semua" ? filtered.find((item) => item.slug === featuredSlug) : undefined;
  const rest = featured ? filtered.filter((item) => item.slug !== featured.slug) : filtered;

  return (
    <div>
      <CategoryFilter categories={categories} active={active} onChange={setActive} label="Filter kategori berita" />
      <p className="sr-only" aria-live="polite">{filtered.length} berita ditampilkan.</p>
      {filtered.length === 0 ? (
        <p className="mt-8 text-body-md text-foreground">Belum ada berita di kategori ini.</p>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured ? <NewsCard article={featured} featured /> : null}
          {rest.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Bangun halaman Berita**

Ganti `src/app/berita/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { NewsArchive } from "@/components/content/news-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { NEWS_ARTICLES } from "@/content/news";
import {
  getFeaturedNews,
  getNewsCategories,
  getPublishedNews,
  toNewsSummary,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Berita",
};

export default function BeritaPage() {
  const articles = getPublishedNews(NEWS_ARTICLES);
  const featured = getFeaturedNews(articles);
  const categories = getNewsCategories(articles);
  const summaries = articles.map(toNewsSummary);

  return (
    <>
      <PageIntro
        eyebrow="Berita"
        title="Berita"
        lead="Kabar dan cerita kegiatan OMK Santo Yohanes Berchmans."
      />
      {articles.length === 0 ? (
        <EmptyState
          title="Belum ada berita"
          message="Berita komunitas akan tampil di sini setelah materinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="border-t border-border py-12 sm:py-16">
          <Container>
            <NewsArchive
              articles={summaries}
              categories={categories}
              featuredSlug={featured?.slug}
            />
          </Container>
        </section>
      )}
    </>
  );
}
```

- [ ] **Step 4: Build dan verifikasi**

Run:

```bash
bun run build
grep -q "Website komunitas sedang disiapkan" out/berita/index.html
grep -q "Pengumuman" out/berita/index.html
grep -q "1 Desember 2026" out/berita/index.html
test -f out/berita/website-komunitas-sedang-disiapkan/index.html
```

Expected: PASS; satu artikel featured, kategori Pengumuman, tanggal benar.

- [ ] **Step 5: Commit**

```bash
git add src/components/content/news-card.tsx src/components/content/news-archive.tsx src/app/berita/page.tsx
git commit -m "feat: add news archive with featured article"
```

---

### Task 6: Detail Berita, Breadcrumb, Berbagi, dan Artikel Terkait

**Files:**

- Create: `src/components/content/breadcrumb.tsx`
- Create: `src/components/content/article-body.tsx`
- Create: `src/components/content/article-share.tsx`
- Create: `src/app/berita/[slug]/page.tsx`

**Interfaces:**

- Consumes: `NEWS_ARTICLES`, `getPublishedNews()`, `getRelatedNews()`, `NewsCard`, `formatDate()`, `PageIntro` tidak dipakai.
- Produces: detail route statis, metadata artikel, body, share, related.

- [ ] **Step 1: Buat `Breadcrumb`**

Create `src/components/content/breadcrumb.tsx`:

```tsx
import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-body-sm text-muted">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {current || !item.href ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:text-omk-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
```

- [ ] **Step 2: Buat `ArticleBody`**

Create `src/components/content/article-body.tsx`:

```tsx
import Image from "next/image";

import type { ContentBlock } from "@/content/types";

export function ArticleBody({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <div className="mt-10 space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return <p key={index} className="text-body-lg text-foreground">{block.text}</p>;
        }
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return <Tag key={index} className="pt-4 font-display text-heading-md text-foreground">{block.text}</Tag>;
        }
        if (block.type === "quote") {
          return (
            <blockquote key={index} className="border-l-2 border-omk-green pl-5 text-body-lg text-foreground italic">
              <p>{block.text}</p>
              {block.cite ? <footer className="mt-2 text-body-sm text-muted not-italic">{block.cite}</footer> : null}
            </blockquote>
          );
        }
        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List key={index} className={`ml-5 space-y-2 text-body-lg text-foreground ${block.ordered ? "list-decimal" : "list-disc"}`}>
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </List>
          );
        }
        return (
          <figure key={index}>
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              className="h-auto w-full rounded-lg border border-border"
            />
            {block.caption ? <figcaption className="mt-2 text-body-sm text-muted">{block.caption}</figcaption> : null}
          </figure>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 3: Buat `ArticleShare`**

Create `src/components/content/article-share.tsx`:

```tsx
"use client";

import { useState } from "react";

export function ArticleShare({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setStatus("Artikel dibagikan.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("Tautan artikel disalin.");
    } catch {
      setStatus("Tautan tidak dapat disalin otomatis. Salin dari alamat browser.");
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 items-center justify-center rounded-md border border-omk-green px-5 text-sm font-semibold text-omk-green transition-colors duration-150 ease-out hover:bg-surface-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green"
      >
        Bagikan artikel
      </button>
      <p className="mt-2 text-body-sm text-muted" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
```

- [ ] **Step 4: Bangun detail berita**

Create `src/app/berita/[slug]/page.tsx`:

```tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody } from "@/components/content/article-body";
import { ArticleShare } from "@/components/content/article-share";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { NewsCard } from "@/components/content/news-card";
import { Container } from "@/components/ui/container";
import { NEWS_ARTICLES } from "@/content/news";
import {
  getPublishedNews,
  getRelatedNews,
  toNewsSummary,
} from "@/lib/content";
import { formatDate } from "@/lib/date";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedNews(NEWS_ARTICLES).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedNews(NEWS_ARTICLES).find((item) => item.slug === slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedNews(NEWS_ARTICLES).find((item) => item.slug === slug);

  if (!article) notFound();

  const related = getRelatedNews(article, NEWS_ARTICLES);

  return (
    <article>
      <Container>
        <div className="py-8 sm:py-12">
          <Breadcrumb
            items={[
              { label: "Beranda", href: "/" },
              { label: "Berita", href: "/berita/" },
              { label: article.title },
            ]}
          />

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap gap-x-3 text-body-sm">
              <span className="font-medium text-omk-green">{article.category}</span>
              <time dateTime={article.date} className="text-muted">{formatDate(article.date)}</time>
              <span className="text-muted">Oleh {article.author}</span>
            </div>
            <h1 className="mt-3 font-display text-display-lg text-foreground">{article.title}</h1>
            <p className="mt-5 max-w-2xl text-body-lg text-muted">{article.excerpt}</p>
          </header>

          {article.cover ? (
            <figure className="mt-8 max-w-3xl">
              <Image
                src={article.cover.src}
                alt={article.cover.alt}
                width={article.cover.width}
                height={article.cover.height}
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-lg border border-border"
              />
              {article.cover.credit ? (
                <figcaption className="mt-2 text-body-sm text-muted">{article.cover.credit}</figcaption>
              ) : null}
            </figure>
          ) : null}

          <div className="mt-10 max-w-[68ch]">
            <ArticleBody blocks={article.body} />
            <div className="mt-10">
              <ArticleShare title={article.title} />
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/berita/"
              className="inline-flex min-h-11 items-center text-body-sm font-medium text-omk-green underline underline-offset-4 hover:text-omk-green-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
            >
              Kembali ke Berita
            </Link>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <section className="border-t border-border py-12 sm:py-16">
          <Container>
            <h2 className="font-display text-heading-lg text-foreground">Artikel terkait</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => <NewsCard key={item.slug} article={toNewsSummary(item)} headingLevel={3} />)}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
```

- [ ] **Step 5: Build dan verifikasi detail**

Run:

```bash
bun run build
test -f out/berita/website-komunitas-sedang-disiapkan/index.html
grep -q "Website komunitas sedang disiapkan" out/berita/website-komunitas-sedang-disiapkan/index.html
grep -q "Bagikan artikel" out/berita/website-komunitas-sedang-disiapkan/index.html
grep -q "Kembali ke Berita" out/berita/website-komunitas-sedang-disiapkan/index.html
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/content/breadcrumb.tsx src/components/content/article-body.tsx src/components/content/article-share.tsx src/app/berita/\[slug\]/page.tsx
git commit -m "feat: add static news detail with share"
```

---

### Task 7: QA, Antislop Delivery Gate, dan Detector

**Files:**

- Tidak ada file baru. Perbaiki file terkait jika gate menemukan FAIL.

**Interfaces:**

- Consumes: seluruh M4.
- Produces: bukti QA dan Delivery Gate PASS.

- [ ] **Step 1: Jalankan gate teknis**

Run:

```bash
bun run lint
bun run typecheck
bun run check:content
bun test
rm -rf .next out
bun run build
```

Expected: validator `Konten valid: 1 berita, 0 kegiatan.`; semua test PASS; build PASS; detail route ada.

- [ ] **Step 2: Uji matriks responsif**

Uji 320, 360, 390, 768, 1024, 1280, 1440px untuk `/kegiatan/`, `/berita/`, dan `/berita/website-komunitas-sedang-disiapkan/`:

- Tidak ada overflow horizontal.
- H1 dan body tidak terpotong.
- Kartu/daftar tidak bertabrakan.
- Filter tetap dapat digunakan bila muncul.
- Tombol bagikan 44px.

Expected: PASS.

- [ ] **Step 3: Uji filter, empty state, dan draft**

- Kegiatan kosong menampilkan "Belum ada kegiatan" dan tautan kembali.
- Berita menampilkan satu pengumuman featured.
- Filter hanya muncul jika kategori >= 2; dengan satu kategori filter tidak tampil.
- Tambahkan sementara artikel draf di data? Jangan commit; cukup unit test sudah membuktikan draft tersaring. Jangan mengubah data produksi.
- Pastikan tidak ada "Kegiatan Contoh" atau artikel rekaan lain di HTML.

Expected: PASS.

- [ ] **Step 4: Uji share dan keyboard**

- Tab mencapai skip link, nav, link berita, dan tombol "Bagikan artikel".
- Klik "Bagikan artikel"; Web Share atau status fallback muncul, tidak ada kontrol inert.
- Fokus terlihat pada background terang.
- Reduced motion tidak mengubah fungsi.

Expected: PASS.

- [ ] **Step 5: Kontras**

Run:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#6B756B" "#FCFCF8"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#263426" "#F2F4ED"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#016C0B" "#FCFCF8"
```

Expected: PASS.

- [ ] **Step 6: Jalankan Impeccable detector**

Run:

```bash
/home/riot/.agents/skills/impeccable/scripts/impeccable detect --json src/app src/components
```

Expected: `[]` atau Minor yang dicatat.

- [ ] **Step 7: Susun laporan Antislop Delivery Gate**

```text
Antislop Delivery Gate M4
R-02 PASS: tidak ada em dash di copy UI.
R-03 PASS: 320-1440 tanpa overflow; target 44px.
R-17/R-18/R-36 PASS: hanya satu pengumuman faktual, tanpa statistik/testimoni.
R-23/R-38 PASS: tidak ada gambar, kegiatan, atau berita rekaan.
R-24 PASS: tautan artikel dan breadcrumb menuju route nyata.
R-25 PASS: muted 4.66:1; foreground 11.82:1; hijau 6.48:1.
R-26 PASS: filter, share, dan tautan berfungsi.
R-27 PASS: empty state kegiatan tersedia; filter hanya memuat kategori yang punya data sehingga hasil filter tidak kosong.
R-32 PASS: filter keyboard, aria-pressed, fokus, skip link.
R-35 PASS: build, detail route, filter, share, responsif diuji.
R-39 PASS: heading, time, breadcrumb, native button, status live.
R-40 PASS: tanpa media baru atau script pihak ketiga.
Purpose-Gate PASS: tanpa gradient, glass, glow, shadow dekoratif, pill, ikon dekoratif.
Liveliness PASS: dial ENERGY 2 / RHYTHM 2 / MOTION 1; daftar editorial dan satu pengumuman.
```

Jika FAIL, perbaiki, ulangi gate.

- [ ] **Step 8: Commit perbaikan jika ada**

```bash
git add <file-yang-berubah>
git commit -m "fix: pass m4 delivery gate"
```

## Execution Handoff

Plan M4 disimpan di `docs/implementation-plans/2026-12-01-m4-kegiatan-berita.md`. Belum ada kode yang diubah. Review plan ini. Rekomendasi eksekusi **native** karena model konten, validator, dan tiga halaman berbagi data serta membutuhkan satu sesi verifikasi build dan browser. Tunggu arahan sebelum implementasi.
