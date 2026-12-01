# M5 - Galeri dan Spiritualitas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun arsip galeri dengan lightbox native dan daftar renungan dengan model tervalidasi, siap menerima C3, dengan empty state jujur sampai foto berizin dan renungan tertinjau tersedia.

**Architecture:** Model galeri dan renungan ditambahkan ke `src/content` dan divalidasi sebelum build. Halaman Galeri memakai filter album, grid foto, dan lightbox `dialog` native. Halaman Spiritualitas memakai kartu artikel yang sama dengan berita dan filter kategori. Detail renungan tidak dibuat pada M5 karena static export gagal bila `generateStaticParams` kosong dan belum ada renungan terbit yang ditinjau. Detail renungan disiapkan sebagai appendix yang dieksekusi setelah C3.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, Bun 1.4.0, Biome 2.4.2.

**Spec:** `docs/ROADMAP.md` M5, `docs/PRD.md` §6.6 dan §6.7, `docs/DESIGN.md` §8.5, §8.6, §9.6, §9.7.

## Design Read

Reading this as: community photo archive and faith reading list, for OMK members and general visitors, in a Modern Catholic Editorial language, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- Galeri adalah grid foto tenang dengan bingkai tipis, bukan mosaic atau kartu dekoratif.
- Lightbox adalah satu-satunya modal: latar hijau gelap, foto sebagai fokus, tanpa glass atau glow.
- Spiritualitas adalah daftar baca editorial dengan garis tipis, bukan kotak kartu seragam.
- Tanpa foto atau renungan rekaan. Empty state menyebut alasan dan langkah berikutnya.
- Filter album berupa teks dengan garis aktif, bukan pill.
- Tidak ada search, pagination, route detail foto, atau animasi masuk.
- Detail renungan memakai ulang breadcrumb, body, share, dan related dari M4 setelah C3.

### Wireframe Galeri Kosong

```text
+--------------------------------------------------------------------------+
| [logo] ...                       Beranda  Tentang  Kegiatan  Berita ...  |
+--------------------------------------------------------------------------+
| Galeri                                                                   |
| Dokumentasi kegiatan OMK Santo Yohanes Berchmans.                        |
+--------------------------------------------------------------------------+
| Belum ada foto                                                           |
| Dokumentasi komunitas akan tampil di sini setelah foto dan izin          |
| publikasinya disiapkan.                                                  |
| Kembali ke Beranda                                                       |
+--------------------------------------------------------------------------+
```

### Wireframe Galeri Berisi Foto

```text
+--------------------------------------------------------------------------+
| Galeri                                                                   |
| Dokumentasi kegiatan OMK Santo Yohanes Berchmans.                        |
+--------------------------------------------------------------------------+
| Semua   Album A   Album B                                                |
+--------------------------------------------------------------------------+
| [foto 4:3] [foto 4:3] [foto 4:3] [foto 4:3]                             |
| [Buka foto] [Buka foto] [Buka foto] [Buka foto]                          |
+--------------------------------------------------------------------------+
```

### Wireframe Lightbox

```text
+--------------------------------------------------------------+
| Album A                                              [Tutup] |
|                                                              |
|                    [foto besar 4:3]                          |
|                                                              |
| [Sebelumnya] [Berikutnya]                    1 dari 6        |
| Caption foto                                                  |
| Foto: Kredit                                                  |
+--------------------------------------------------------------+
```

### Wireframe Spiritualitas Kosong

```text
+--------------------------------------------------------------------------+
| Spiritualitas                                                            |
| Renungan, refleksi, dan inspirasi iman untuk orang muda Katolik.         |
+--------------------------------------------------------------------------+
| Belum ada renungan                                                       |
| Renungan dan refleksi akan tampil di sini setelah ditinjau dan           |
| disiapkan.                                                               |
| Kembali ke Beranda                                                       |
+--------------------------------------------------------------------------+
```

## Global Constraints

- Static export tetap: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Tidak ada backend, database, CMS, API route, server action, search, pagination, atau route detail foto.
- Tidak ada dependensi baru.
- C3 belum tersedia. `GALLERY_ALBUMS` dan `REFLECTIONS` tetap kosong. Jangan membuat foto, album, renungan, penulis, peninjau, atau tanggal rekaan.
- Foto hanya dirender bila `consent: true`. Tidak ada foto stok atau placeholder palsu.
- Album terbit wajib punya minimal satu foto `consent: true`.
- Renungan terbit wajib punya `reviewedBy` dan `reviewedAt` yang valid. Draf boleh belum ditinjau.
- Kategori album memakai daftar kegiatan PRD: Spiritualitas, Persaudaraan, Pelayanan, Sosial kemasyarakatan, Kegiatan paroki.
- Kategori renungan memakai daftar jenis konten PRD: Renungan, Refleksi iman, Inspirasi Kitab Suci, Doa orang muda, Pengenalan Santo Yohanes Berchmans.
- Filter galeri hanya album. Tahun dan kategori album menjadi metadata.
- Filter hanya menampilkan kategori atau album yang punya data. Satu album atau satu kategori tidak menampilkan filter.
- Lightbox memakai `dialog` native: nama aksesibel, tutup, sebelumnya/berikutnya, Escape, panah kiri/kanan, scroll terkunci, fokus dikembalikan.
- Route `src/app/spiritualitas/[slug]/page.tsx` tidak dibuat pada plan ini. Appendix A menunggu C3.
- Jangan memakai em dash di copy UI.
- Jangan memakai ALL CAPS untuk label.
- Target sentuh minimal 44px. Fokus terlihat. Tidak ada overflow pada 320, 360, 390, 768, 1024, 1280, 1440px.
- `check:content` memvalidasi berita, kegiatan, album, dan renungan sebelum `next build`.
- Gate: `bun run lint`, `bun run typecheck`, `bun run check:content`, `bun test`, `bun run build`.
- Antislop during aktif. Delivery Gate wajib PASS.

## Review Focus

- Galeri dan Spiritualitas kosong harus menampilkan empty state tanpa filter, lightbox, foto, atau kartu rekaan, dan build tetap lolos. Verifikasi di Task 4, Task 5, dan Task 6.
- Foto `consent: false` tidak boleh pernah dirender, dan album terbit tanpa satu pun foto berizin harus ditolak validator. Unit test di Task 2 dan Task 3, verifikasi build di Task 6.
- Renungan terbit tanpa `reviewedBy` atau `reviewedAt` harus ditolak, sedangkan draf tanpa metadata tinjauan boleh. Unit test di Task 2 dan Task 3.
- Lightbox harus bisa dibuka, dinavigasi dengan panah, ditutup dengan Escape, mengembalikan fokus ke tile asal, dan mengunci scroll. Verifikasi browser di Task 6.
- Tidak adanya detail route sekarang tidak boleh membuat static export gagal. Verifikasi build di Task 5 dan Task 6, dan pastikan Appendix A tidak dieksekusi sebelum C3.
- Filter album hanya boleh menampilkan album terbit yang punya foto berizin, dan satu album harus menyembunyikan filter. Unit test di Task 3, browser di Task 6.
- Refactor `NewsCard` menjadi `ArticleCard` tidak boleh mengubah halaman Berita atau detail berita. Build dan browser regression di Task 5 dan Task 6.

## File Structure

| File                                              | Tanggung jawab                                             |
| ------------------------------------------------- | ---------------------------------------------------------- |
| `src/content/types.ts`                            | Tipe galeri, renungan, kategori, summary                   |
| `src/content/gallery/index.ts`                    | Koleksi album kosong                                       |
| `src/content/reflections/index.ts`                | Koleksi renungan kosong                                    |
| `src/content/validate.ts`                         | Validator album, foto, dan renungan                        |
| `src/content/validate.test.ts`                    | Test validator galeri dan renungan                         |
| `scripts/check-content.ts`                        | Gate konten sebelum build                                  |
| `src/lib/gallery.ts`                              | Filter album terbit dan foto berizin                       |
| `src/lib/gallery.test.ts`                         | Test query galeri                                          |
| `src/lib/reflections.ts`                          | Filter renungan, kategori, related, slug, summary          |
| `src/lib/reflections.test.ts`                     | Test query renungan                                        |
| `src/components/gallery/gallery-lightbox.tsx`     | Dialog lightbox native                                     |
| `src/components/gallery/gallery-archive.tsx`      | Filter album, grid foto, state lightbox                    |
| `src/components/content/article-card.tsx`         | Kartu artikel bersama untuk berita dan renungan            |
| `src/components/content/news-archive.tsx`         | Daftar berita memakai `ArticleCard`                        |
| `src/components/spiritualitas/reflection-archive.tsx` | Daftar renungan dan filter kategori                    |
| `src/app/galeri/page.tsx`                         | Halaman Galeri                                             |
| `src/app/spiritualitas/page.tsx`                  | Halaman Spiritualitas                                      |
| `src/app/berita/[slug]/page.tsx`                  | Related berita memakai `ArticleCard`                       |
| `docs/DESIGN.md`                                  | Aturan galeri, lightbox, dan spiritualitas                 |
| `docs/ROADMAP.md`                                 | Keputusan dan gate M5                                      |

File yang dihapus: `src/components/content/news-card.tsx`, digantikan `article-card.tsx`.

---

### Task 1: Sinkronisasi Dokumen M5

**Files:**
- Modify: `docs/DESIGN.md`
- Modify: `docs/ROADMAP.md`

**Interfaces:**
- Consumes: tidak ada.
- Produces: keputusan M5 dan aturan galeri/lightbox/spiritualitas.

- [ ] **Step 1: Tambahkan aturan foto dan tile ke DESIGN.md §8.5**

Setelah daftar Gallery Tile, tambahkan:

```markdown
- Foto hanya tampil jika `consent: true`. Jangan memakai foto stok atau placeholder palsu.
- Setiap tile adalah `button` native dengan label "Buka foto" dan nama aksesibel yang menyebut alt foto.
- Jika belum ada foto berizin, halaman menampilkan empty state.
```

- [ ] **Step 2: Tambahkan §8.8 Lightbox Galeri**

Setelah §8.7 Search, sebelum Bagian 9, tambahkan:

```markdown
### 8.8 Lightbox Galeri

- Memakai elemen `dialog` native.
- Memiliki nama aksesibel, tombol tutup, tombol sebelumnya dan berikutnya, Escape, serta panah kiri dan kanan.
- Fokus dikembalikan ke tile asal setelah dialog ditutup.
- Scroll halaman dikunci selama dialog terbuka.
- Caption dan kredit tampil di dalam dialog, bukan di tile.
- Tombol kontrol memenuhi target sentuh 44px dan fokus terlihat.
```

- [ ] **Step 3: Tambahkan aturan Galeri dan Spiritualitas ke DESIGN.md**

Di §9.6 setelah daftar aturan, tambahkan:

```markdown
- Filter memakai album saja; tahun dan kategori album menjadi metadata.
- Satu album tidak menampilkan filter.
- Tanpa foto berizin, halaman menampilkan empty state dan tidak merender lightbox.
- Tidak ada route detail foto.
```

Di §9.7 setelah daftar aturan, tambahkan:

```markdown
- Daftar renungan memakai kartu artikel yang sama dengan berita.
- Detail renungan memakai breadcrumb, body, share, dan related yang sama.
- `reviewedBy` dan `reviewedAt` wajib untuk renungan terbit dan tampil di halaman detail.
- Tanpa renungan tertinjau, halaman menampilkan empty state dan route detail belum dibuat.
- Jangan memakai ornamen religius berlebihan.
```

- [ ] **Step 4: Tambahkan keputusan ROADMAP**

Tambahkan setelah `RM-029`:

```markdown
| RM-030 | M5 memakai filter album saja; tahun dan kategori album menjadi metadata; kategori album memakai daftar kegiatan PRD | Diskusi |
| RM-031 | Foto hanya dirender bila `consent: true`; album terbit wajib punya minimal satu foto berizin | Diskusi |
| RM-032 | Detail renungan ditunda sampai ada renungan terbit yang sudah ditinjau, karena static export menolak `generateStaticParams` kosong | Diskusi |
| RM-033 | Kategori renungan memakai jenis konten PRD: Renungan, Refleksi iman, Inspirasi Kitab Suci, Doa orang muda, Pengenalan Santo Yohanes Berchmans | Diskusi |
| RM-034 | Tanpa C3, Galeri dan Spiritualitas menampilkan empty state; tidak ada placeholder foto atau renungan | Diskusi |
| RM-035 | Lightbox galeri memakai `dialog` native tanpa dependensi baru | Teknis |
| RM-036 | Setiap foto galeri punya `id` unik per album untuk key stabil dan posisi lightbox | Teknis |
```

Ganti bullet pekerjaan M5 menjadi:

```markdown
- Model galeri: album, tahun, kategori, foto dengan `src`, `alt`, `width`, `height`, `caption?`, `credit?`, `consent`.
- Halaman Galeri: intro, filter album, grid 2/3/4 kolom, empty state sampai C3.
- Lightbox memakai `dialog` native: nama aksesibel, tutup, sebelumnya/berikutnya, Escape, panah kiri/kanan, scroll terkunci, fokus dikembalikan.
- Foto dengan `consent: false` tidak dirender; album terbit wajib punya minimal satu foto berizin.
- Model renungan: `title`, `slug`, `date`, `category`, `excerpt`, `cover?`, `author`, `reviewedBy`, `reviewedAt`, `published`, `body`.
- Halaman Spiritualitas: intro, daftar renungan, filter kategori bila data cukup, empty state sampai C3.
- Detail renungan memakai layout artikel berita; route statis ditunda sampai ada renungan terbit yang sudah ditinjau.
- Review konten dicatat di metadata.
```

Ganti gate M5 menjadi:

```markdown
- Lightbox dapat digunakan sepenuhnya dengan keyboard, diuji dengan fixture sementara.
- Tidak ada foto tanpa consent atau tanpa alt text.
- Renungan terbit wajib punya `reviewedBy` dan `reviewedAt`.
- Galeri dan Spiritualitas kosong menampilkan empty state.
- Detail renungan statis dan metadata benar setelah C3 tersedia.
```

Ubah versi menjadi `1.7` dan tambahkan change log:

```markdown
| 1.7   | 2026-12-01 | M5: model galeri dan renungan tervalidasi, lightbox native, empty state sampai C3, detail renungan ditunda |
```

- [ ] **Step 5: Verifikasi dan commit**

Run:

```bash
grep -q "RM-030" docs/ROADMAP.md
grep -q "Lightbox Galeri" docs/DESIGN.md
grep -q "consent: true" docs/DESIGN.md
bun run lint
git add docs/DESIGN.md docs/ROADMAP.md
git commit -m "docs: define M5 gallery and reflection scope"
```

Expected: PASS.

---

### Task 2: Model Galeri, Renungan, Validator, dan Gate Build

**Files:**
- Modify: `src/content/types.ts`
- Create: `src/content/gallery/index.ts`
- Create: `src/content/reflections/index.ts`
- Modify: `src/content/validate.ts`
- Modify: `src/content/validate.test.ts`
- Modify: `scripts/check-content.ts`

**Interfaces:**
- Consumes: `ValidationOptions`, `validateCover`, `validateBlocks` dari `src/content/validate.ts`.
- Produces: `GalleryPhoto`, `GalleryAlbum`, `Reflection`, `ReflectionSummary`, `REFLECTION_CATEGORIES`, `GALLERY_ALBUMS`, `REFLECTIONS`, `validateGallery()`, `validateReflections()`.

- [ ] **Step 1: Tulis test validator yang gagal**

Tambahkan import dan helper berikut ke `src/content/validate.test.ts`:

```ts
import type {
  Activity,
  GalleryAlbum,
  GalleryPhoto,
  NewsArticle,
  Reflection,
} from "@/content/types";
import {
  validateActivities,
  validateGallery,
  validateNewsArticles,
  validateReflections,
} from "@/content/validate";

function photo(overrides: Partial<GalleryPhoto> = {}): GalleryPhoto {
  return {
    id: "foto-1",
    src: "/assets/hero-kapuas-bridge.jpg",
    alt: "Foto",
    width: 700,
    height: 475,
    consent: true,
    ...overrides,
  };
}

function album(overrides: Partial<GalleryAlbum> = {}): GalleryAlbum {
  return {
    title: "Album",
    slug: "album",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [photo()],
    ...overrides,
  };
}

function reflection(overrides: Partial<Reflection> = {}): Reflection {
  return {
    title: "Renungan",
    slug: "renungan",
    date: "2026-12-01",
    category: "Renungan",
    excerpt: "Ringkasan",
    author: "Penulis",
    reviewedBy: "Peninjau",
    reviewedAt: "2026-12-01",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}
```

Tambahkan describe:

```ts
describe("validateGallery", () => {
  test("accepts a valid published album", () => {
    expect(validateGallery([album()])).toEqual([]);
  });

  test("rejects duplicate album slug", () => {
    const errors = validateGallery([
      album(),
      album({ title: "Album kedua" }),
    ]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects duplicate album title", () => {
    const errors = validateGallery([
      album(),
      album({ slug: "album-kedua" }),
    ]);
    expect(errors.some((error) => error.includes("judul"))).toBe(true);
  });

  test("rejects invalid year", () => {
    const errors = validateGallery([album({ year: 1700 })]);
    expect(errors.some((error) => error.includes("tahun"))).toBe(true);
  });

  test("rejects unknown category", () => {
    const errors = validateGallery([
      album({ category: "Lain" as GalleryAlbum["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects duplicate photo id within an album", () => {
    const errors = validateGallery([
      album({
        photos: [photo(), photo({ id: "foto-1", alt: "Foto kedua" })],
      }),
    ]);
    expect(errors.some((error) => error.includes("id"))).toBe(true);
  });

  test("rejects photo without alt text", () => {
    const errors = validateGallery([
      album({ photos: [photo({ alt: "  " })] }),
    ]);
    expect(errors.some((error) => error.includes("alt"))).toBe(true);
  });

  test("rejects missing photo file", () => {
    const errors = validateGallery([album()], { assetExists: () => false });
    expect(errors.some((error) => error.includes("foto"))).toBe(true);
  });

  test("rejects published album without approved photos", () => {
    const errors = validateGallery([
      album({ photos: [photo({ consent: false })] }),
    ]);
    expect(errors.some((error) => error.includes("izin"))).toBe(true);
  });

  test("allows pending photos beside one approved photo", () => {
    const errors = validateGallery([
      album({
        photos: [
          photo(),
          photo({ id: "foto-2", alt: "Foto pending", consent: false }),
        ],
      }),
    ]);
    expect(errors).toEqual([]);
  });
});

describe("validateReflections", () => {
  test("accepts a valid published reflection", () => {
    expect(validateReflections([reflection()])).toEqual([]);
  });

  test("rejects published reflection without reviewer", () => {
    const errors = validateReflections([
      reflection({ reviewedBy: undefined }),
    ]);
    expect(errors.some((error) => error.includes("reviewedBy"))).toBe(true);
  });

  test("rejects published reflection without review date", () => {
    const errors = validateReflections([
      reflection({ reviewedAt: undefined }),
    ]);
    expect(errors.some((error) => error.includes("reviewedAt"))).toBe(true);
  });

  test("rejects invalid review date", () => {
    const errors = validateReflections([
      reflection({ reviewedAt: "2026-13-01" }),
    ]);
    expect(errors.some((error) => error.includes("reviewedAt"))).toBe(true);
  });

  test("allows a draft without review metadata", () => {
    const errors = validateReflections([
      reflection({
        published: false,
        reviewedBy: undefined,
        reviewedAt: undefined,
      }),
    ]);
    expect(errors).toEqual([]);
  });

  test("rejects duplicate reflection slug", () => {
    const errors = validateReflections([
      reflection(),
      reflection({ title: "Renungan kedua" }),
    ]);
    expect(errors.some((error) => error.includes("slug"))).toBe(true);
  });

  test("rejects unknown reflection category", () => {
    const errors = validateReflections([
      reflection({ category: "Lain" as Reflection["category"] }),
    ]);
    expect(errors.some((error) => error.includes("kategori"))).toBe(true);
  });

  test("rejects missing cover file", () => {
    const errors = validateReflections(
      [
        reflection({
          cover: {
            src: "/images/tidak-ada.jpg",
            alt: "Foto",
            width: 100,
            height: 100,
          },
        }),
      ],
      { assetExists: () => false },
    );
    expect(errors.some((error) => error.includes("cover"))).toBe(true);
  });

  test("rejects empty body", () => {
    const errors = validateReflections([reflection({ body: [] })]);
    expect(errors.some((error) => error.includes("body"))).toBe(true);
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/content/validate.test.ts
```

Expected: FAIL karena `validateGallery` dan `validateReflections` belum ada.

- [ ] **Step 3: Tambahkan tipe dan koleksi kosong**

Tambahkan ke `src/content/types.ts` setelah `Activity`:

```ts
export const REFLECTION_CATEGORIES = [
  "Renungan",
  "Refleksi iman",
  "Inspirasi Kitab Suci",
  "Doa orang muda",
  "Pengenalan Santo Yohanes Berchmans",
] as const;

export type ReflectionCategory = (typeof REFLECTION_CATEGORIES)[number];

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  consent: boolean;
};

export type GalleryAlbum = {
  title: string;
  slug: string;
  year: number;
  category: ActivityCategory;
  published: boolean;
  photos: readonly GalleryPhoto[];
};

export type Reflection = {
  title: string;
  slug: string;
  date: string;
  category: ReflectionCategory;
  excerpt: string;
  author: string;
  reviewedBy?: string;
  reviewedAt?: string;
  published: boolean;
  cover?: CoverImage;
  body: readonly ContentBlock[];
};

export type ReflectionSummary = Omit<Reflection, "body">;
```

Create `src/content/gallery/index.ts`:

```ts
import type { GalleryAlbum } from "@/content/types";

export const GALLERY_ALBUMS: readonly GalleryAlbum[] = [];
```

Create `src/content/reflections/index.ts`:

```ts
import type { Reflection } from "@/content/types";

export const REFLECTIONS: readonly Reflection[] = [];
```

- [ ] **Step 4: Implementasikan validator galeri dan renungan**

Tambahkan import berikut ke `src/content/validate.ts`:

```ts
import {
  ACTIVITY_CATEGORIES,
  NEWS_CATEGORIES,
  REFLECTION_CATEGORIES,
  type Activity,
  type ContentBlock,
  type CoverImage,
  type GalleryAlbum,
  type NewsArticle,
  type Reflection,
} from "@/content/types";
```

Tambahkan fungsi berikut setelah `validateActivities`:

```ts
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
        if (!(options.assetExists ?? (() => true))(photo.src)) {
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
      errors.push(`${label}: album terbit harus punya minimal satu foto berizin`);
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
```

- [ ] **Step 5: Jalankan test dan typecheck**

Run:

```bash
bun test src/content/validate.test.ts
bun run typecheck
```

Expected: semua test PASS.

- [ ] **Step 6: Hubungkan validator ke gate konten**

Ubah `scripts/check-content.ts`:

```ts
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

const assetExists = (src: string) =>
  existsSync(join(process.cwd(), "public", src.replace(/^\//, "")));

const errors = [
  ...validateNewsArticles(NEWS_ARTICLES, { assetExists }),
  ...validateActivities(ACTIVITIES, { assetExists }),
  ...validateGallery(GALLERY_ALBUMS, { assetExists }),
  ...validateReflections(REFLECTIONS, { assetExists }),
];

if (errors.length > 0) {
  console.error("Konten tidak valid:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Konten valid: ${NEWS_ARTICLES.length} berita, ${ACTIVITIES.length} kegiatan, ${GALLERY_ALBUMS.length} album, ${REFLECTIONS.length} renungan.`,
);
```

- [ ] **Step 7: Jalankan gate dan build**

Run:

```bash
bun run check:content
bun run build
```

Expected: `Konten valid: 1 berita, 0 kegiatan, 0 album, 0 renungan.` lalu build PASS.

- [ ] **Step 8: Commit**

```bash
git add src/content scripts/check-content.ts
git commit -m "feat: add validated gallery and reflection content model"
```

---

### Task 3: Query Galeri dan Renungan

**Files:**
- Create: `src/lib/gallery.ts`
- Create: `src/lib/gallery.test.ts`
- Create: `src/lib/reflections.ts`
- Create: `src/lib/reflections.test.ts`

**Interfaces:**
- Consumes: `GalleryAlbum`, `GalleryPhoto`, `Reflection`, `ReflectionCategory`, `ReflectionSummary`, `REFLECTION_CATEGORIES`.
- Produces: `getPublishedAlbums()`, `getPublishedReflections()`, `getReflectionCategories()`, `getPublishedReflectionSlugs()`, `getRelatedReflections()`, `toReflectionSummary()`.

- [ ] **Step 1: Tulis test query yang gagal**

Create `src/lib/gallery.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import type { GalleryAlbum, GalleryPhoto } from "@/content/types";
import { getPublishedAlbums } from "@/lib/gallery";

function photo(overrides: Partial<GalleryPhoto> = {}): GalleryPhoto {
  return {
    id: "foto-1",
    src: "/assets/hero-kapuas-bridge.jpg",
    alt: "Foto",
    width: 700,
    height: 475,
    consent: true,
    ...overrides,
  };
}

function album(overrides: Partial<GalleryAlbum> = {}): GalleryAlbum {
  return {
    title: "Album",
    slug: "album",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [photo()],
    ...overrides,
  };
}

describe("gallery queries", () => {
  test("hides drafts and pending photos", () => {
    const result = getPublishedAlbums([
      album({ title: "Draf", published: false }),
      album({
        title: "Terbit",
        photos: [
          photo(),
          photo({ id: "foto-2", alt: "Pending", consent: false }),
        ],
      }),
    ]);

    expect(result.map((item) => item.title)).toEqual(["Terbit"]);
    expect(result[0]?.photos).toHaveLength(1);
  });

  test("hides a published album with no approved photos", () => {
    const result = getPublishedAlbums([
      album({ photos: [photo({ consent: false })] }),
    ]);

    expect(result).toEqual([]);
  });

  test("sorts newest year first, then title", () => {
    const result = getPublishedAlbums([
      album({ title: "B", slug: "b", year: 2025 }),
      album({ title: "A", slug: "a", year: 2026 }),
      album({ title: "C", slug: "c", year: 2025 }),
    ]);

    expect(result.map((item) => item.title)).toEqual(["A", "B", "C"]);
  });
});
```

Create `src/lib/reflections.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import type { Reflection } from "@/content/types";
import {
  getPublishedReflectionSlugs,
  getPublishedReflections,
  getReflectionCategories,
  getRelatedReflections,
  toReflectionSummary,
} from "@/lib/reflections";

function reflection(overrides: Partial<Reflection> = {}): Reflection {
  return {
    title: "Renungan",
    slug: "renungan",
    date: "2026-12-01",
    category: "Renungan",
    excerpt: "Ringkasan",
    author: "Penulis",
    reviewedBy: "Peninjau",
    reviewedAt: "2026-12-01",
    published: true,
    body: [{ type: "paragraph", text: "Isi." }],
    ...overrides,
  };
}

describe("reflection queries", () => {
  test("filters drafts and sorts newest first", () => {
    const result = getPublishedReflections([
      reflection({ slug: "lama", date: "2026-11-01" }),
      reflection({ slug: "draf", date: "2026-12-02", published: false }),
      reflection({ slug: "baru", date: "2026-12-03" }),
    ]);

    expect(result.map((item) => item.slug)).toEqual(["baru", "lama"]);
  });

  test("returns only categories present in published data, in PRD order", () => {
    const result = getReflectionCategories([
      reflection({ category: "Doa orang muda" }),
      reflection({ slug: "dua", category: "Renungan" }),
      reflection({
        slug: "draf",
        category: "Inspirasi Kitab Suci",
        published: false,
      }),
    ]);

    expect(result).toEqual(["Renungan", "Doa orang muda"]);
  });

  test("returns static slugs for published reflections only", () => {
    const result = getPublishedReflectionSlugs([
      reflection({ slug: "publik" }),
      reflection({ slug: "draf", published: false }),
    ]);

    expect(result).toEqual(["publik"]);
  });

  test("returns related published reflections excluding current", () => {
    const current = reflection({ slug: "current" });
    const result = getRelatedReflections(current, [
      current,
      reflection({ slug: "related", category: "Renungan" }),
      reflection({ slug: "draft", published: false }),
      reflection({ slug: "other", category: "Doa orang muda" }),
    ]);

    expect(result.map((item) => item.slug)).toEqual(["related"]);
  });

  test("strips body from a summary", () => {
    const summary = toReflectionSummary(reflection());

    expect("body" in summary).toBe(false);
    expect(summary.slug).toBe("renungan");
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/gallery.test.ts src/lib/reflections.test.ts
```

Expected: FAIL karena modul belum ada.

- [ ] **Step 3: Implementasikan query galeri**

Create `src/lib/gallery.ts`:

```ts
import type { GalleryAlbum } from "@/content/types";

function newestAlbumFirst(a: GalleryAlbum, b: GalleryAlbum): number {
  return b.year - a.year || a.title.localeCompare(b.title);
}

export function getPublishedAlbums(
  albums: readonly GalleryAlbum[],
): GalleryAlbum[] {
  return albums
    .filter((album) => album.published)
    .map((album) => ({
      ...album,
      photos: album.photos.filter((photo) => photo.consent),
    }))
    .filter((album) => album.photos.length > 0)
    .sort(newestAlbumFirst);
}
```

- [ ] **Step 4: Implementasikan query renungan**

Create `src/lib/reflections.ts`:

```ts
import {
  REFLECTION_CATEGORIES,
  type Reflection,
  type ReflectionCategory,
  type ReflectionSummary,
} from "@/content/types";

function newestFirst(a: { date: string }, b: { date: string }): number {
  return b.date.localeCompare(a.date);
}

export function getPublishedReflections(
  reflections: readonly Reflection[],
): Reflection[] {
  return reflections
    .filter((reflection) => reflection.published)
    .sort(newestFirst);
}

export function getReflectionCategories(
  reflections: readonly Reflection[],
): ReflectionCategory[] {
  const available = new Set(
    reflections
      .filter((reflection) => reflection.published)
      .map((reflection) => reflection.category),
  );

  return REFLECTION_CATEGORIES.filter((category) => available.has(category));
}

export function getPublishedReflectionSlugs(
  reflections: readonly Reflection[],
): string[] {
  return getPublishedReflections(reflections).map(
    (reflection) => reflection.slug,
  );
}

export function getRelatedReflections(
  current: Reflection,
  reflections: readonly Reflection[],
  limit = 3,
): Reflection[] {
  return getPublishedReflections(reflections)
    .filter(
      (reflection) =>
        reflection.slug !== current.slug &&
        reflection.category === current.category,
    )
    .slice(0, limit);
}

export function toReflectionSummary(
  reflection: Reflection,
): ReflectionSummary {
  const { body: _body, ...summary } = reflection;
  return summary;
}
```

- [ ] **Step 5: Jalankan test, typecheck, dan commit**

Run:

```bash
bun test src/lib/gallery.test.ts src/lib/reflections.test.ts
bun run typecheck
bun run lint
git add src/lib/gallery.ts src/lib/gallery.test.ts src/lib/reflections.ts src/lib/reflections.test.ts
git commit -m "feat: add gallery and reflection queries"
```

Expected: PASS.

---

### Task 4: Halaman Galeri, Filter Album, dan Lightbox

**Files:**
- Create: `src/components/gallery/gallery-lightbox.tsx`
- Create: `src/components/gallery/gallery-archive.tsx`
- Modify: `src/app/galeri/page.tsx`

**Interfaces:**
- Consumes: `GalleryAlbum`, `GalleryPhoto`, `getPublishedAlbums()`, `CategoryFilter`, `EmptyState`, `PageIntro`.
- Produces: halaman Galeri dengan empty state, filter album, grid 2/3/4, dan lightbox native.

- [ ] **Step 1: Buat `GalleryLightbox`**

Create `src/components/gallery/gallery-lightbox.tsx`:

```tsx
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import type { GalleryPhoto } from "@/content/types";

export type GalleryPhotoView = GalleryPhoto & {
  albumTitle: string;
};

type GalleryLightboxProps = {
  photos: readonly GalleryPhotoView[];
  index: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function GalleryLightbox({
  photos,
  index,
  onClose,
  onPrevious,
  onNext,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onPrevious, onNext]);

  if (!photo) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Lihat foto galeri"
      onClose={onClose}
      className="m-auto max-h-[92dvh] w-[min(96vw,72rem)] max-w-5xl overflow-y-auto rounded-lg border border-white/20 bg-omk-green-deep p-4 text-white backdrop:bg-omk-green-deep/80 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 text-body-sm font-medium text-surface-green">
          {photo.albumTitle}
        </p>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
        >
          Tutup
        </button>
      </div>

      <div className="mt-4">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          className="mx-auto max-h-[60vh] w-auto max-w-full rounded-md object-contain"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl">
          {photo.caption ? (
            <p className="text-body-md text-white">{photo.caption}</p>
          ) : null}
          {photo.credit ? (
            <p className="mt-1 text-body-sm text-surface-green">
              Foto: {photo.credit}
            </p>
          ) : null}
        </div>
        <p className="text-body-sm text-surface-green" aria-live="polite">
          {index + 1} dari {photos.length}
        </p>
      </div>

      {photos.length > 1 ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onPrevious}
            className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
          >
            Berikutnya
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
```

- [ ] **Step 2: Buat `GalleryArchive`**

Create `src/components/gallery/gallery-archive.tsx`:

```tsx
"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { CategoryFilter } from "@/components/content/category-filter";
import {
  GalleryLightbox,
  type GalleryPhotoView,
} from "@/components/gallery/gallery-lightbox";
import type { GalleryAlbum } from "@/content/types";

type GalleryArchiveProps = {
  albums: readonly GalleryAlbum[];
};

export function GalleryArchive({ albums }: GalleryArchiveProps) {
  const [active, setActive] = useState("Semua");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleAlbums =
    active === "Semua"
      ? albums
      : albums.filter((album) => album.title === active);
  const photos: GalleryPhotoView[] = visibleAlbums.flatMap((album) =>
    album.photos.map((photo) => ({ ...photo, albumTitle: album.title })),
  );
  const showFilter = albums.length >= 2;

  function closeLightbox() {
    const index = openIndex;
    setOpenIndex(null);

    if (index !== null) {
      requestAnimationFrame(() => triggerRefs.current[index]?.focus());
    }
  }

  return (
    <div>
      <CategoryFilter
        categories={albums.map((album) => album.title)}
        active={active}
        onChange={setActive}
        label="Filter album galeri"
      />
      <p className="sr-only" aria-live="polite">
        {photos.length} foto ditampilkan.
      </p>
      <div
        className={`${showFilter ? "mt-8 " : ""}grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4`}
      >
        {photos.map((photo, index) => (
          <button
            key={`${photo.albumTitle}-${photo.id}`}
            ref={(element) => {
              triggerRefs.current[index] = element;
            }}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Buka foto: ${photo.alt}`}
            onClick={() => setOpenIndex(index)}
            className="group relative min-w-0 aspect-[4/3] overflow-hidden rounded-md border border-border bg-surface-soft transition-[border-color,transform] duration-150 ease-out hover:border-omk-green active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green"
          >
            <Image
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-omk-green-deep px-3 py-2 text-left text-body-sm font-medium text-white transition-colors duration-150 ease-out group-hover:bg-omk-green">
              Buka foto
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && photos[openIndex] ? (
        <GalleryLightbox
          photos={photos}
          index={openIndex}
          onClose={closeLightbox}
          onPrevious={() =>
            setOpenIndex((current) =>
              current === null
                ? null
                : (current - 1 + photos.length) % photos.length,
            )
          }
          onNext={() =>
            setOpenIndex((current) =>
              current === null ? null : (current + 1) % photos.length,
            )
          }
        />
      ) : null}
    </div>
  );
}
```

Catatan aksesibilitas: gambar di tile memakai `alt=""` karena alt sudah menjadi `aria-label` tombol. Gambar di lightbox memakai alt penuh dari data.

- [ ] **Step 3: Bangun halaman Galeri**

Ganti `src/app/galeri/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { GalleryArchive } from "@/components/gallery/gallery-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { getPublishedAlbums } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Galeri",
};

export default function GaleriPage() {
  const albums = getPublishedAlbums(GALLERY_ALBUMS);

  return (
    <>
      <PageIntro
        eyebrow="OMK Santo Yohanes Berchmans"
        title="Galeri"
        lead="Dokumentasi kegiatan OMK Santo Yohanes Berchmans."
      />
      {albums.length === 0 ? (
        <EmptyState
          title="Belum ada foto"
          message="Dokumentasi komunitas akan tampil di sini setelah foto dan izin publikasinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="pb-12 sm:pb-16">
          <Container>
            <GalleryArchive albums={albums} />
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
bun run lint
bun run typecheck
bun run build
grep -q "Belum ada foto" out/galeri/index.html
if grep -q "Buka foto" out/galeri/index.html; then exit 1; fi
```

Expected: PASS, halaman Galeri kosong tanpa grid atau lightbox.

- [ ] **Step 5: Commit**

```bash
git add src/components/gallery src/app/galeri/page.tsx
git commit -m "feat: add gallery page and native lightbox"
```

---

### Task 5: Halaman Spiritualitas dan Kartu Artikel Bersama

**Files:**
- Create: `src/components/content/article-card.tsx`
- Delete: `src/components/content/news-card.tsx`
- Modify: `src/components/content/news-archive.tsx`
- Modify: `src/app/berita/[slug]/page.tsx`
- Create: `src/components/spiritualitas/reflection-archive.tsx`
- Modify: `src/app/spiritualitas/page.tsx`

**Interfaces:**
- Consumes: `NewsSummary`, `ReflectionSummary`, `CoverImage`, `getPublishedReflections()`, `getReflectionCategories()`, `toReflectionSummary()`, `CategoryFilter`, `EmptyState`, `PageIntro`, `formatDate()`.
- Produces: `ArticleCard`, halaman Spiritualitas dengan empty state dan daftar renungan siap C3.

- [ ] **Step 1: Buat `ArticleCard` dari `NewsCard`**

Create `src/components/content/article-card.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";

import type { CoverImage } from "@/content/types";
import { formatDate } from "@/lib/date";

type ArticleCardData = {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  cover?: CoverImage;
};

type ArticleCardProps = {
  article: ArticleCardData;
  href: string;
  featured?: boolean;
  headingLevel?: 2 | 3;
};

export function ArticleCard({
  article,
  href,
  featured = false,
  headingLevel = 2,
}: ArticleCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <article
      className={`border-t border-border pt-5 ${featured ? "md:col-span-2 lg:col-span-3" : ""}`}
    >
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
        <time dateTime={article.date} className="text-muted">
          {formatDate(article.date)}
        </time>
      </div>
      <Heading
        className={`mt-2 font-display text-foreground ${featured ? "text-heading-lg" : "text-heading-md"}`}
      >
        <Link
          href={href}
          className="inline-flex min-h-11 items-center hover:text-omk-green hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 max-w-2xl text-body-md text-muted">
        {article.excerpt}
      </p>
    </article>
  );
}
```

- [ ] **Step 2: Ganti pemakaian `NewsCard`**

Di `src/components/content/news-archive.tsx`, ganti import dan render:

```tsx
import { ArticleCard } from "@/components/content/article-card";
```

```tsx
{featured ? (
  <ArticleCard
    article={featured}
    href={`/berita/${featured.slug}/`}
    featured
  />
) : null}
{rest.map((article) => (
  <ArticleCard
    key={article.slug}
    article={article}
    href={`/berita/${article.slug}/`}
  />
))}
```

Di `src/app/berita/[slug]/page.tsx`, ganti import `NewsCard` menjadi `ArticleCard` dan render related:

```tsx
<ArticleCard
  key={item.slug}
  article={toNewsSummary(item)}
  href={`/berita/${item.slug}/`}
  headingLevel={3}
/>
```

Hapus `src/components/content/news-card.tsx`:

```bash
git rm src/components/content/news-card.tsx
```

- [ ] **Step 3: Buat `ReflectionArchive`**

Create `src/components/spiritualitas/reflection-archive.tsx`:

```tsx
"use client";

import { useState } from "react";

import { ArticleCard } from "@/components/content/article-card";
import { CategoryFilter } from "@/components/content/category-filter";
import type { ReflectionCategory, ReflectionSummary } from "@/content/types";

type ReflectionArchiveProps = {
  reflections: readonly ReflectionSummary[];
  categories: readonly ReflectionCategory[];
};

export function ReflectionArchive({
  reflections,
  categories,
}: ReflectionArchiveProps) {
  const [active, setActive] = useState("Semua");
  const filtered =
    active === "Semua"
      ? reflections
      : reflections.filter((item) => item.category === active);
  const showFilter = categories.length >= 2;

  return (
    <div>
      <CategoryFilter
        categories={categories}
        active={active}
        onChange={setActive}
        label="Filter kategori renungan"
      />
      <p className="sr-only" aria-live="polite">
        {filtered.length} renungan ditampilkan.
      </p>
      <div
        className={`${showFilter ? "mt-8 " : ""}grid gap-8 md:grid-cols-2 lg:grid-cols-3`}
      >
        {filtered.map((reflection) => (
          <ArticleCard
            key={reflection.slug}
            article={reflection}
            href={`/spiritualitas/${reflection.slug}/`}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Bangun halaman Spiritualitas**

Ganti `src/app/spiritualitas/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { ReflectionArchive } from "@/components/spiritualitas/reflection-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { REFLECTIONS } from "@/content/reflections";
import {
  getPublishedReflections,
  getReflectionCategories,
  toReflectionSummary,
} from "@/lib/reflections";

export const metadata: Metadata = {
  title: "Spiritualitas",
};

export default function SpiritualitasPage() {
  const reflections = getPublishedReflections(REFLECTIONS);
  const categories = getReflectionCategories(reflections);
  const summaries = reflections.map(toReflectionSummary);

  return (
    <>
      <PageIntro
        eyebrow="OMK Santo Yohanes Berchmans"
        title="Spiritualitas"
        lead="Renungan, refleksi, dan inspirasi iman untuk orang muda Katolik."
      />
      {reflections.length === 0 ? (
        <EmptyState
          title="Belum ada renungan"
          message="Renungan dan refleksi akan tampil di sini setelah ditinjau dan disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="pb-12 sm:pb-16">
          <Container>
            <ReflectionArchive
              reflections={summaries}
              categories={categories}
            />
          </Container>
        </section>
      )}
    </>
  );
}
```

- [ ] **Step 5: Build dan verifikasi empty state serta regresi berita**

Run:

```bash
bun run lint
bun run typecheck
bun run build
grep -q "Belum ada renungan" out/spiritualitas/index.html
if grep -q "Uji daftar" out/spiritualitas/index.html; then exit 1; fi
grep -q "Website komunitas sedang disiapkan" out/berita/index.html
grep -q "Bagikan artikel" out/berita/website-komunitas-sedang-disiapkan/index.html
if test -d out/spiritualitas/uji-daftar-renungan; then exit 1; fi
```

Expected: PASS. Halaman Berita dan detail berita tetap sama setelah refactor kartu.

- [ ] **Step 6: Commit**

```bash
git add src/components/content/article-card.tsx src/components/content/news-archive.tsx "src/app/berita/[slug]/page.tsx" src/components/spiritualitas/reflection-archive.tsx src/app/spiritualitas/page.tsx
git commit -m "feat: add reflections list and shared article card"
```

---

### Task 6: QA, Fixture Sementara, Antislop Delivery Gate

**Files:**
- Tidak ada file permanen baru. Fixture sementara hanya di `src/content/gallery/index.ts` dan `src/content/reflections/index.ts`, lalu dikembalikan.
- Perbaiki file terkait jika gate menemukan FAIL.

**Interfaces:**
- Consumes: seluruh M5 Task 1-5.
- Produces: bukti QA, lightbox tervalidasi, empty state final, Delivery Gate PASS.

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

Expected: validator `Konten valid: 1 berita, 0 kegiatan, 0 album, 0 renungan.`; semua test PASS; build PASS.

- [ ] **Step 2: Uji empty state dan regresi berita**

Untuk `/galeri/`, `/spiritualitas/`, `/berita/`, dan `/berita/website-komunitas-sedang-disiapkan/`:

- Tidak ada overflow pada 320, 360, 390, 768, 1024, 1280, 1440px.
- Galeri menampilkan "Belum ada foto", tanpa "Buka foto", tanpa filter, tanpa lightbox.
- Spiritualitas menampilkan "Belum ada renungan", tanpa kartu, tanpa filter.
- Berita tetap menampilkan satu pengumuman dan detail tetap punya "Bagikan artikel".
- Semua target sentuh minimal 44px.

Expected: PASS.

- [ ] **Step 3: Uji lightbox dan filter galeri dengan fixture sementara**

Ganti sementara isi `src/content/gallery/index.ts`:

```ts
import type { GalleryAlbum } from "@/content/types";

export const GALLERY_ALBUMS: readonly GalleryAlbum[] = [
  {
    title: "Uji album satu",
    slug: "uji-album-satu",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [
      {
        id: "uji-1",
        src: "/assets/hero-kapuas-bridge.jpg",
        alt: "Uji foto satu",
        width: 700,
        height: 475,
        caption: "Caption uji satu",
        credit: "Lookmie, CC BY-SA 3.0",
        consent: true,
      },
      {
        id: "uji-2",
        src: "/assets/hero-kapuas-bridge.jpg",
        alt: "Uji foto dua",
        width: 700,
        height: 475,
        caption: "Caption uji dua",
        credit: "Lookmie, CC BY-SA 3.0",
        consent: true,
      },
    ],
  },
  {
    title: "Uji album dua",
    slug: "uji-album-dua",
    year: 2025,
    category: "Persaudaraan",
    published: true,
    photos: [
      {
        id: "uji-3",
        src: "/assets/hero-kapuas-bridge.jpg",
        alt: "Uji foto tiga",
        width: 700,
        height: 475,
        consent: true,
      },
    ],
  },
];
```

Run:

```bash
bun run build
```

Uji di browser:

- Filter menampilkan "Semua", "Uji album satu", "Uji album dua".
- Klik "Uji album dua": satu foto, `aria-pressed` berpindah.
- Klik "Semua": tiga foto.
- Fokus ke tile pertama, tekan Enter: dialog terbuka, counter "1 dari 3".
- Tab berputar di dalam dialog, tidak mencapai halaman belakang.
- ArrowRight: counter "2 dari 3"; ArrowLeft kembali.
- Escape: dialog tertutup, fokus kembali ke tile yang sedang dibuka.
- Scroll halaman terkunci selama dialog terbuka dan pulih setelah tutup.
- Tombol Tutup, Sebelumnya, dan Berikutnya minimal 44px.
- Grid tetap 2 kolom di 320px, 3 di 640px, 4 di 1024px.

Expected: PASS.

- [ ] **Step 4: Uji daftar dan filter Spiritualitas dengan fixture sementara**

Ganti sementara isi `src/content/reflections/index.ts`:

```ts
import type { Reflection } from "@/content/types";

export const REFLECTIONS: readonly Reflection[] = [
  {
    title: "Uji daftar renungan",
    slug: "uji-daftar-renungan",
    date: "2026-12-01",
    category: "Renungan",
    excerpt: "Konten uji daftar renungan.",
    author: "Pengelola Website",
    reviewedBy: "Uji internal",
    reviewedAt: "2026-12-01",
    published: true,
    body: [{ type: "paragraph", text: "Konten uji daftar renungan." }],
  },
  {
    title: "Uji doa orang muda",
    slug: "uji-doa-orang-muda",
    date: "2026-11-30",
    category: "Doa orang muda",
    excerpt: "Konten uji doa orang muda.",
    author: "Pengelola Website",
    reviewedBy: "Uji internal",
    reviewedAt: "2026-11-30",
    published: true,
    body: [{ type: "paragraph", text: "Konten uji doa orang muda." }],
  },
];
```

Run:

```bash
bun run build
```

Uji di browser:

- Filter menampilkan "Semua", "Renungan", "Doa orang muda".
- Klik "Doa orang muda": satu kartu, `aria-pressed` berpindah, hitungan live berubah.
- Kartu menampilkan kategori, tanggal, judul, ringkasan, dan tautan `/spiritualitas/uji-doa-orang-muda/`.
- Jangan klik tautan detail karena route detail belum ada.
- Tidak ada overflow di 320px.

Expected: PASS.

- [ ] **Step 5: Kembalikan data produksi dan build ulang**

Run:

```bash
git checkout -- src/content/gallery/index.ts src/content/reflections/index.ts
if grep -q "Uji album" src/content/gallery/index.ts; then exit 1; fi
if grep -q "Uji daftar" src/content/reflections/index.ts; then exit 1; fi
rm -rf .next out
bun run build
grep -q "Belum ada foto" out/galeri/index.html
grep -q "Belum ada renungan" out/spiritualitas/index.html
if grep -q "Uji album" out/galeri/index.html; then exit 1; fi
if grep -q "Uji daftar" out/spiritualitas/index.html; then exit 1; fi
```

Expected: PASS. Tidak ada fixture yang tersisa di source atau output.

- [ ] **Step 6: Kontras**

Run:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFFFFF" "#123D19"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#EAF1E8" "#123D19"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFE901" "#123D19"
```

Expected: white 12.30:1, surface-green 10.69:1, yellow 9.90:1, semua PASS.

- [ ] **Step 7: Jalankan Impeccable detector**

Run:

```bash
/home/riot/.agents/skills/impeccable/scripts/impeccable detect --json src/app src/components
```

Expected: `[]` atau Minor yang dicatat.

- [ ] **Step 8: Susun laporan Antislop Delivery Gate M5**

```text
Antislop Delivery Gate M5
R-02 PASS: tidak ada em dash di copy UI.
R-03 PASS: 320-1440 tanpa overflow; target 44px; lightbox 320px diuji.
R-17/R-18/R-36 PASS: tanpa statistik, testimoni, atau klaim rekaan.
R-23/R-38 PASS: tanpa foto, album, atau renungan rekaan; empty state jujur.
R-24 PASS: tautan nav dan kartu menuju route nyata; detail renungan belum ada dan tidak ditautkan di produksi.
R-25 PASS: white 12.30; surface-green 10.69; yellow 9.90.
R-26 PASS: filter album, filter kategori, lightbox, tutup, sebelumnya, berikutnya berfungsi.
R-27 PASS: empty state Galeri dan Spiritualitas tersedia; filter hanya memuat data yang ada.
R-32 PASS: filter native, tile button, dialog Escape, panah kiri/kanan, focus trap, fokus kembali.
R-33 PASS: tidak ada patch script.
R-34 N/A: tidak ada theme toggle.
R-35 PASS: build, empty state, fixture lightbox, filter, dan regresi berita diuji.
R-39 PASS: h1, heading, button native, dialog aria-label, output status; tile memakai aria-label dengan alt, gambar lightbox memakai alt penuh.
R-40 PASS: foto punya width/height dan sizes; tanpa script pihak ketiga.
Purpose-Gate PASS: tanpa gradient, glass, glow, shadow dekoratif, pill, ikon dekoratif.
Liveliness PASS: dial ENERGY 2 / RHYTHM 2 / MOTION 1; grid foto dan daftar editorial.
```

Jika FAIL, perbaiki, ulangi gate.

- [ ] **Step 9: Commit perbaikan jika ada**

```bash
git add <file-yang-berubah>
git commit -m "fix: pass m5 delivery gate"
```

---

## Appendix A: Detail Renungan (Blocked by C3)

**Jangan eksekusi bagian ini sampai C3 tersedia dan minimal satu renungan sudah ditinjau.**

**Prasyarat:**
- Minimal satu `Reflection` dengan `published: true`, `reviewedBy`, `reviewedAt`, dan body valid.
- Foto cover, jika ada, sudah berizin dan punya alt.
- `getPublishedReflectionSlugs(REFLECTIONS)` mengembalikan minimal satu slug.

**Files:**
- Create: `src/app/spiritualitas/[slug]/page.tsx`
- Modify: `src/app/spiritualitas/page.tsx` hanya jika perlu menambah tautan eksplisit ke detail. Kartu sudah menautkan.

**Langkah:**
- [ ] Buat route dengan `export const dynamicParams = false`.
- [ ] `generateStaticParams` memakai `getPublishedReflectionSlugs(REFLECTIONS).map((slug) => ({ slug }))`.
- [ ] `generateMetadata` memakai `getPublishedReflections(REFLECTIONS).find(...)` dan mengembalikan `title` serta `description`.
- [ ] Halaman memakai `Breadcrumb`, `ArticleBody`, `ArticleShare`, dan `ArticleCard` dari M4.
- [ ] Header menampilkan kategori, tanggal, author, dan baris `Ditinjau oleh {reviewedBy} pada {formatDate(reviewedAt)}`.
- [ ] Cover opsional memakai `next/image` dengan `loading="eager"` dan `fetchPriority="high"`.
- [ ] Body memakai `ArticleBody` dengan `max-w-[68ch]`.
- [ ] Share memakai `ArticleShare` dengan judul renungan.
- [ ] Related memakai `getRelatedReflections(reflection, REFLECTIONS)` dan `ArticleCard` `headingLevel={3}`.
- [ ] CTA kembali ke `/spiritualitas/`.
- [ ] Build dan verifikasi route statis, metadata, baris tinjauan, share, related, dan keyboard.
- [ ] Commit `feat: add static reflection detail`.

## Execution Handoff

Plan M5 disimpan di `docs/implementation-plans/2026-12-01-m5-galeri-spiritualitas.md`.

Task 1-6 dapat dieksekusi sekarang dan menghasilkan Galeri + Spiritualitas dengan empty state jujur, model/validator/query siap C3, dan lightbox tervalidasi dengan fixture sementara. Appendix A menunggu C3 dan tidak boleh dieksekusi sebelum ada renungan terbit yang ditinjau.

Rekomendasi eksekusi: **native** karena model, validator, dua halaman, refactor kartu, dan QA lightbox berbagi satu sesi build dan browser. Tunggu arahan sebelum implementasi.
