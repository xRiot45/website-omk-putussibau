# M6 - Hardening SEO, Aksesibilitas, dan Performa Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menyelesaikan metadata SEO, canonical, Open Graph, sitemap, robots, 404, structured data, audit aksesibilitas, dan performa statis sebelum peluncuran.

**Architecture:** Metadata halaman dibentuk oleh helper bertipe yang memakai `getSiteUrl()` dan `metadataBase`. Sitemap dan robots memakai metadata route Next dengan `force-static` agar kompatibel dengan static export. Structured data dibatasi pada fakta terverifikasi: Organization, WebSite, dan BreadcrumbList. Aset OG dan hero dipra-optimasi, lalu Lighthouse diuji dengan static server yang mendukung kompresi dan keep-alive.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, Bun 1.4.0, Biome 2.4.2, sharp 0.35.6, Lighthouse via bunx, xvfb.

**Spec:** `docs/ROADMAP.md` M6, `docs/PRD.md` §8.3, §8.4, AC-001 sampai AC-006, `docs/DESIGN.md` §11, §14, §15.

## Design Read

Reading this as: community website hardening pass, for OMK members and general visitors, in a Modern Catholic Editorial language, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- Metadata tidak mengubah tampilan; ia membuat halaman terbaca benar di mesin pencari dan preview sosial.
- OG image memakai foto Jembatan Kapuas berlisensi dengan kredit, bukan foto komunitas rekaan.
- 404 adalah halaman editorial yang jelas, bukan layar error default berbahasa Inggris.
- Structured data hanya menyebut fakta yang sudah ada di `organization.ts`.
- Performa dijaga dengan aset pra-optimasi dan pengukuran yang jujur, bukan klaim skor.
- Tidak ada search, pagination, artikel rekaan, atau foto komunitas rekaan.

## Global Constraints

- Static export tetap: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Tidak ada backend, database, CMS, API route, server action, search, atau pagination.
- Tidak ada dependensi runtime baru. `sharp` dan `lighthouse` dipakai sebagai tool build/QA, bukan dependency aplikasi.
- Domain resmi belum diputuskan (`TBD-001`). Canonical memakai `getSiteUrl()`: `NEXT_PUBLIC_SITE_URL`, lalu host Vercel, lalu `http://localhost:3000`.
- Build verifikasi SEO memakai `NEXT_PUBLIC_SITE_URL=https://omk.example.org`.
- OG default memakai foto Jembatan Kapuas berlisensi CC BY-SA 3.0, crop 1200x630, dengan kredit Lookmie di gambar dan footer.
- Structured data hanya Organization, WebSite, dan BreadcrumbList. Tidak ada Article atau NewsArticle untuk pengumuman status website.
- `sitemap.ts` dan `robots.ts` wajib memakai `export const dynamic = "force-static";` agar build export tidak gagal.
- Lighthouse memakai `bunx serve out`, bukan Python `http.server`, dan dijalankan dengan `xvfb-run` serta `--user-data-dir` di `/tmp/opencode/`.
- Target Lighthouse Performance minimal 90 pada mobile homepage. Baseline saat ini 96 dengan `serve`.
- Audit responsif pada 320, 360, 390, 768, 1024, 1280, 1440px.
- Jangan memakai em dash di copy UI. Jangan memakai ALL CAPS untuk label.
- Target sentuh minimal 44px. Fokus terlihat. Tidak ada overflow horizontal.
- Pencarian tidak boleh tampil karena belum diimplementasikan.
- Gate: `bun run lint`, `bun run typecheck`, `bun run check:content`, `bun test`, `bun run build`.
- Antislop during aktif. Delivery Gate wajib PASS.

## Review Focus

- Canonical, OG URL, dan sitemap harus absolut dan konsisten dengan `NEXT_PUBLIC_SITE_URL`; build lokal boleh localhost, build verifikasi harus example.org. Verifikasi di Task 2, Task 3, dan Task 8.
- `sitemap.xml` dan `robots.txt` harus benar-benar ada di `out/`; tanpa `force-static` build export gagal. Verifikasi di Task 3 dan Task 8.
- 404 harus mengembalikan status 404, memakai copy Indonesia, memiliki satu H1, dan noindex. Verifikasi di Task 4 dan Task 8.
- JSON-LD hanya boleh memuat Organization, WebSite, dan BreadcrumbList yang faktual; tidak boleh ada Article untuk pengumuman meta. Verifikasi di Task 5 dan Task 8.
- OG image harus 1200x630, memuat kredit, dan direferensikan oleh metadata setiap halaman. Verifikasi di Task 6 dan Task 8.
- Lighthouse harus >=90 dengan `serve`; Python `http.server` memberi skor palsu lebih rendah karena HTTP/1.0 tanpa kompresi. Verifikasi di Task 8.
- Audit aksesibilitas harus menemukan satu H1, heading tanpa lonjakan, alt, fokus, target 44px, reduced motion, dan tidak ada search. Verifikasi di Task 7 dan Task 8.
- Refactor metadata dan aset tidak boleh merusak Berita, detail berita, Galeri, Spiritualitas, lightbox, atau share. Verifikasi di Task 7 dan Task 8.

## File Structure

| File                                          | Tanggung jawab                                      |
| --------------------------------------------- | --------------------------------------------------- |
| `src/lib/metadata.ts`                         | Helper metadata halaman, canonical, OG, Twitter     |
| `src/lib/metadata.test.ts`                    | Test helper metadata                                |
| `src/lib/sitemap.ts`                          | Builder sitemap dan robots                          |
| `src/lib/sitemap.test.ts`                     | Test sitemap dan robots                             |
| `src/lib/structured-data.ts`                  | Builder JSON-LD Organization, WebSite, Breadcrumb   |
| `src/lib/structured-data.test.ts`             | Test JSON-LD                                        |
| `src/components/seo/json-ld.tsx`              | Script JSON-LD yang aman                            |
| `src/app/sitemap.ts`                          | Metadata route sitemap statis                       |
| `src/app/robots.ts`                           | Metadata route robots statis                        |
| `src/app/not-found.tsx`                       | Halaman 404                                         |
| `src/app/layout.tsx`                          | metadataBase, default metadata, JSON-LD             |
| `src/app/page.tsx`                            | Metadata homepage                                   |
| `src/app/tentang-kami/page.tsx`               | Metadata Tentang Kami                               |
| `src/app/kegiatan/page.tsx`                   | Metadata Kegiatan                                   |
| `src/app/berita/page.tsx`                     | Metadata Berita                                     |
| `src/app/berita/[slug]/page.tsx`              | Metadata artikel dan BreadcrumbList                 |
| `src/app/galeri/page.tsx`                     | Metadata Galeri                                     |
| `src/app/spiritualitas/page.tsx`              | Metadata Spiritualitas                              |
| `src/app/kontak/page.tsx`                     | Metadata Kontak                                     |
| `src/data/home.ts`                            | Path hero WebP                                      |
| `public/assets/og-default.jpg`                | OG image 1200x630                                   |
| `public/assets/hero-kapuas-bridge.webp`       | Hero WebP                                           |
| `docs/assets/logo.png`                        | Logo sumber yang tidak lagi dipublikasikan          |
| `docs/DESIGN.md`                              | Aturan OG, canonical, JSON-LD                       |
| `docs/ROADMAP.md`                             | Keputusan dan gate M6                               |

---

### Task 1: Sinkronisasi Dokumen M6

**Files:**
- Modify: `docs/DESIGN.md`
- Modify: `docs/ROADMAP.md`

**Interfaces:**
- Consumes: tidak ada.
- Produces: keputusan OG, canonical, structured data, sitemap, Lighthouse.

- [ ] **Step 1: Tambahkan aturan SEO ke DESIGN.md §14**

Setelah daftar "Setiap halaman harus memiliki", tambahkan:

```markdown
- OG image default: `/assets/og-default.jpg`, 1200x630, foto Jembatan Kapuas berlisensi CC BY-SA 3.0, dengan kredit Lookmie di gambar dan footer.
- Canonical memakai `getSiteUrl()`; build lokal boleh localhost, produksi memakai domain atau host Vercel.
- JSON-LD hanya Organization, WebSite, dan BreadcrumbList. Tidak ada Article untuk pengumuman status website.
- Structured data tidak boleh memuat alamat jalan, statistik, atau klaim yang belum terverifikasi.
```

- [ ] **Step 2: Tambahkan keputusan ROADMAP**

Tambahkan setelah `RM-036`:

```markdown
| RM-037 | OG default memakai foto Jembatan Kapuas berlisensi CC BY-SA 3.0, crop 1200x630, dengan kredit Lookmie | Diskusi |
| RM-038 | Canonical memakai `getSiteUrl()`; build lokal boleh localhost, produksi memakai env atau host Vercel | Diskusi |
| RM-039 | JSON-LD M6 hanya Organization, WebSite, dan BreadcrumbList; tanpa Article untuk pengumuman meta | Diskusi |
| RM-040 | Lighthouse M6 diukur dengan `serve` dan xvfb; target mobile homepage minimal 90 | Teknis |
| RM-041 | Hero memakai WebP pra-optimasi; JPG asli dipertahankan untuk OG; `logo.png` dipindah ke `docs/assets/` | Teknis |
| RM-042 | `sitemap.ts` dan `robots.ts` memakai `export const dynamic = "force-static"` untuk static export | Teknis |
```

Ganti bullet pekerjaan M6 menjadi:

```markdown
- Metadata unik per halaman, canonical, Open Graph 1200x630, dan Twitter card.
- `sitemap.ts` dan `robots.ts` dengan `force-static`; hasilnya ada di `out/`.
- Halaman 404 berbahasa Indonesia dengan noindex.
- Structured data Organization, WebSite, dan BreadcrumbList saja.
- Audit heading, alt text, kontras, focus-visible, target sentuh, reduced motion, dan tautan.
- Optimasi hero ke WebP, dimensi eksplisit, lazy loading, prioritas LCP.
- Uji Lighthouse mobile homepage minimal 90 dengan `serve` dan xvfb.
- Uji responsif 320, 360, 390, 768, 1024, 1280, 1440px.
- Pastikan pencarian tidak tampil karena belum diimplementasikan.
```

Ganti gate M6 menjadi:

```markdown
- AC-001 sampai AC-006 terpenuhi dengan bukti pengujian.
- Sitemap dan `robots.txt` benar di hasil build.
- 404 mengembalikan status 404 dan noindex.
- OG image 1200x630 dengan kredit.
- Lighthouse Performance mobile homepage minimal 90.
- Tidak ada error konsol yang menghalangi penggunaan.
- Tidak ada overflow horizontal atau elemen utama terpotong.
```

Ubah versi menjadi `1.8` dan tambahkan change log:

```markdown
| 1.8   | 2026-12-01 | M6: metadata, canonical, OG, sitemap, robots, 404, JSON-LD, audit aksesibilitas dan performa |
```

- [ ] **Step 3: Verifikasi dan commit**

Run:

```bash
grep -q "RM-037" docs/ROADMAP.md
grep -q "og-default.jpg" docs/DESIGN.md
grep -q 'version: "1.8"' docs/ROADMAP.md
bun run lint
git add docs/DESIGN.md docs/ROADMAP.md
git commit -m "docs: define M6 SEO accessibility and performance scope"
```

Expected: PASS.

---

### Task 2: Helper Metadata dan Metadata Setiap Halaman

**Files:**
- Create: `src/lib/metadata.ts`
- Create: `src/lib/metadata.test.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/tentang-kami/page.tsx`
- Modify: `src/app/kegiatan/page.tsx`
- Modify: `src/app/berita/page.tsx`
- Modify: `src/app/galeri/page.tsx`
- Modify: `src/app/spiritualitas/page.tsx`
- Modify: `src/app/kontak/page.tsx`
- Modify: `src/app/berita/[slug]/page.tsx`

**Interfaces:**
- Consumes: `ORGANIZATION`, `getSiteUrl()`.
- Produces: `DEFAULT_OG_IMAGE`, `absoluteUrl()`, `createPageMetadata()`.

- [ ] **Step 1: Tulis test metadata yang gagal**

Create `src/lib/metadata.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import { absoluteUrl, createPageMetadata } from "@/lib/metadata";

const siteUrl = "https://omk.example.org";

describe("absoluteUrl", () => {
  test("resolves a path against the site URL", () => {
    expect(absoluteUrl("/berita/", siteUrl)).toBe(
      "https://omk.example.org/berita/",
    );
  });
});

describe("createPageMetadata", () => {
  test("builds canonical, Open Graph, and Twitter metadata", () => {
    const metadata = createPageMetadata(
      {
        title: "Berita",
        description: "Kabar komunitas.",
        path: "/berita/",
      },
      siteUrl,
    );

    expect(metadata.alternates?.canonical).toBe(
      "https://omk.example.org/berita/",
    );
    expect(metadata.openGraph).toMatchObject({
      title: "Berita | OMK Santo Yohanes Berchmans",
      type: "website",
      images: [
        {
          url: "https://omk.example.org/assets/og-default.jpg",
          width: 1200,
          height: 630,
        },
      ],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
    });
  });

  test("builds article metadata with published time and authors", () => {
    const metadata = createPageMetadata(
      {
        title: "Judul",
        description: "Ringkasan",
        path: "/berita/judul/",
        type: "article",
        publishedTime: "2026-12-01",
        authors: ["Penulis"],
      },
      siteUrl,
    );

    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-12-01",
      authors: ["Penulis"],
    });
  });

  test("supports an absolute home title", () => {
    const metadata = createPageMetadata(
      {
        title: "OMK Santo Yohanes Berchmans Putussibau",
        description: "Website komunitas.",
        path: "/",
        absoluteTitle: true,
      },
      siteUrl,
    );

    expect(metadata.title).toEqual({
      absolute: "OMK Santo Yohanes Berchmans Putussibau",
    });
    expect(metadata.openGraph).toMatchObject({
      title: "OMK Santo Yohanes Berchmans Putussibau",
    });
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/metadata.test.ts
```

Expected: FAIL karena `@/lib/metadata` belum ada.

- [ ] **Step 3: Implementasikan helper metadata**

Create `src/lib/metadata.ts`:

```ts
import type { Metadata } from "next";

import { ORGANIZATION } from "@/data/organization";
import { getSiteUrl } from "@/lib/site";

export const DEFAULT_OG_IMAGE = {
  path: "/assets/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Jembatan Kapuas di Putussibau dengan nama OMK Santo Yohanes Berchmans",
} as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: readonly string[];
};

export function absoluteUrl(path: string, siteUrl: string): string {
  return new URL(path, siteUrl).toString();
}

export function createPageMetadata(
  input: PageMetadataInput,
  siteUrl: string = getSiteUrl(),
): Metadata {
  const url = absoluteUrl(input.path, siteUrl);
  const imageUrl = absoluteUrl(DEFAULT_OG_IMAGE.path, siteUrl);
  const fullTitle = input.absoluteTitle
    ? input.title
    : `${input.title} | ${ORGANIZATION.name}`;
  const image = {
    url: imageUrl,
    width: DEFAULT_OG_IMAGE.width,
    height: DEFAULT_OG_IMAGE.height,
    alt: DEFAULT_OG_IMAGE.alt,
  };

  const baseOpenGraph = {
    title: fullTitle,
    description: input.description,
    url,
    siteName: ORGANIZATION.name,
    locale: "id_ID",
    images: [image],
  };

  const openGraph: Metadata["openGraph"] =
    input.type === "article"
      ? {
          ...baseOpenGraph,
          type: "article",
          publishedTime: input.publishedTime,
          authors: input.authors ? [...input.authors] : undefined,
        }
      : {
          ...baseOpenGraph,
          type: "website",
        };

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: url,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [imageUrl],
    },
  };
}
```

- [ ] **Step 4: Jalankan test metadata**

Run:

```bash
bun test src/lib/metadata.test.ts
bun run typecheck
```

Expected: PASS.

- [ ] **Step 5: Tambahkan metadata homepage dan layout default**

Di `src/app/page.tsx`, tambahkan:

```tsx
import type { Metadata } from "next";

import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "OMK Santo Yohanes Berchmans Putussibau",
  description:
    "Website komunitas OMK Santo Yohanes Berchmans, Putussibau, Kapuas Hulu.",
  path: "/",
  absoluteTitle: true,
});
```

Di `src/app/layout.tsx`, pertahankan `metadataBase`, title template, dan description default. Jangan menambahkan canonical di layout agar 404 tidak mewarisi canonical homepage.

- [ ] **Step 6: Tambahkan metadata setiap halaman**

Gunakan tabel ini. Setiap halaman mengekspor `metadata` dengan `createPageMetadata`.

| File | Title | Description | Path |
| ---- | ----- | ----------- | ---- |
| `tentang-kami/page.tsx` | `Tentang Kami` | `Identitas, lokasi, dan kanal resmi OMK Santo Yohanes Berchmans Putussibau.` | `/tentang-kami/` |
| `kegiatan/page.tsx` | `Kegiatan` | `Informasi kegiatan OMK Santo Yohanes Berchmans Putussibau.` | `/kegiatan/` |
| `berita/page.tsx` | `Berita` | `Kabar dan cerita kegiatan OMK Santo Yohanes Berchmans Putussibau.` | `/berita/` |
| `galeri/page.tsx` | `Galeri` | `Dokumentasi kegiatan OMK Santo Yohanes Berchmans Putussibau.` | `/galeri/` |
| `spiritualitas/page.tsx` | `Spiritualitas` | `Renungan, refleksi, dan inspirasi iman untuk orang muda Katolik.` | `/spiritualitas/` |
| `kontak/page.tsx` | `Kontak` | `Kanal Instagram resmi dan lokasi OMK Santo Yohanes Berchmans Putussibau.` | `/kontak/` |

Contoh untuk Berita:

```tsx
import type { Metadata } from "next";

import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Berita",
  description:
    "Kabar dan cerita kegiatan OMK Santo Yohanes Berchmans Putussibau.",
  path: "/berita/",
});
```

- [ ] **Step 7: Tambahkan metadata artikel**

Di `src/app/berita/[slug]/page.tsx`, ganti `generateMetadata` yang sekarang dengan:

```tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedNews(NEWS_ARTICLES).find(
    (item) => item.slug === slug,
  );

  if (!article) return {};

  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/berita/${article.slug}/`,
    type: "article",
    publishedTime: article.date,
    authors: [article.author],
  });
}
```

Tambahkan import `createPageMetadata`.

- [ ] **Step 8: Build verifikasi dan cek canonical**

Run:

```bash
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
grep -q 'rel="canonical" href="https://omk.example.org/"' out/index.html
grep -q 'rel="canonical" href="https://omk.example.org/berita/"' out/berita/index.html
grep -q 'rel="canonical" href="https://omk.example.org/berita/website-komunitas-sedang-disiapkan/"' out/berita/website-komunitas-sedang-disiapkan/index.html
grep -q 'property="og:image" content="https://omk.example.org/assets/og-default.jpg"' out/berita/index.html
grep -q 'property="og:type" content="article"' out/berita/website-komunitas-sedang-disiapkan/index.html
```

Expected: PASS.

- [ ] **Step 9: Commit**

```bash
git add src/lib/metadata.ts src/lib/metadata.test.ts src/app/layout.tsx src/app/page.tsx src/app/tentang-kami/page.tsx src/app/kegiatan/page.tsx src/app/berita/page.tsx src/app/galeri/page.tsx src/app/spiritualitas/page.tsx src/app/kontak/page.tsx "src/app/berita/[slug]/page.tsx"
git commit -m "feat: add per-page SEO metadata and canonical URLs"
```

---

### Task 3: Sitemap dan Robots untuk Static Export

**Files:**
- Create: `src/lib/sitemap.ts`
- Create: `src/lib/sitemap.test.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`

**Interfaces:**
- Consumes: `NEWS_ARTICLES`, `getPublishedNews()`, `getSiteUrl()`.
- Produces: `STATIC_PATHS`, `buildSitemap()`, `buildRobots()`.

- [ ] **Step 1: Tulis test sitemap dan robots yang gagal**

Create `src/lib/sitemap.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import { buildRobots, buildSitemap, STATIC_PATHS } from "@/lib/sitemap";

const siteUrl = "https://omk.example.org";

describe("buildSitemap", () => {
  test("includes static routes and published news", () => {
    const sitemap = buildSitemap(siteUrl);
    const urls = sitemap.map((entry) => entry.url);

    expect(sitemap.length).toBeGreaterThanOrEqual(STATIC_PATHS.length);
    expect(urls).toContain(`${siteUrl}/`);
    expect(urls).toContain(`${siteUrl}/berita/`);
    expect(urls).toContain(
      `${siteUrl}/berita/website-komunitas-sedang-disiapkan/`,
    );
  });

  test("does not include drafts or the 404 page", () => {
    const urls = buildSitemap(siteUrl).map((entry) => entry.url);

    expect(urls.some((url) => url.includes("draf"))).toBe(false);
    expect(urls.some((url) => url.includes("404"))).toBe(false);
  });
});

describe("buildRobots", () => {
  test("allows crawling and points to the sitemap", () => {
    expect(buildRobots(siteUrl)).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${siteUrl}/sitemap.xml`,
    });
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/sitemap.test.ts
```

Expected: FAIL karena `@/lib/sitemap` belum ada.

- [ ] **Step 3: Implementasikan builder sitemap dan robots**

Create `src/lib/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";

import { NEWS_ARTICLES } from "@/content/news";
import { getPublishedNews } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export const STATIC_PATHS = [
  "/",
  "/tentang-kami/",
  "/kegiatan/",
  "/berita/",
  "/galeri/",
  "/spiritualitas/",
  "/kontak/",
] as const;

export function buildSitemap(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));

  const articleEntries: MetadataRoute.Sitemap = getPublishedNews(
    NEWS_ARTICLES,
  ).map((article) => ({
    url: new URL(`/berita/${article.slug}/`, siteUrl).toString(),
    lastModified: article.date,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...articleEntries];
}

export function buildRobots(
  siteUrl: string = getSiteUrl(),
): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
```

- [ ] **Step 4: Buat metadata route dengan force-static**

Create `src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";

import { buildSitemap } from "@/lib/sitemap";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemap();
}
```

Create `src/app/robots.ts`:

```ts
import type { MetadataRoute } from "next";

import { buildRobots } from "@/lib/sitemap";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}
```

Catatan: tanpa `export const dynamic = "force-static"`, build `output: "export"` gagal dengan pesan `export const dynamic = "force-static"/export const revalidate not configured on route "/sitemap.xml"`.

- [ ] **Step 5: Jalankan test, build, dan verifikasi output**

Run:

```bash
bun test src/lib/sitemap.test.ts
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
test -f out/sitemap.xml
test -f out/robots.txt
grep -q "https://omk.example.org/berita/website-komunitas-sedang-disiapkan/" out/sitemap.xml
if grep -q "/404" out/sitemap.xml; then exit 1; fi
grep -q "Sitemap: https://omk.example.org/sitemap.xml" out/robots.txt
grep -q "Allow: /" out/robots.txt
if grep -q "Disallow: /" out/robots.txt; then exit 1; fi
```

Expected: PASS. `sitemap.xml` berisi 8 URL, `robots.txt` mengizinkan crawl.

- [ ] **Step 6: Commit**

```bash
git add src/lib/sitemap.ts src/lib/sitemap.test.ts src/app/sitemap.ts src/app/robots.ts
git commit -m "feat: add static sitemap and robots"
```

---

### Task 4: Halaman 404

**Files:**
- Create: `src/app/not-found.tsx`

**Interfaces:**
- Consumes: `PagePlaceholder`.
- Produces: halaman 404 Indonesia dengan noindex.

- [ ] **Step 1: Buat halaman 404**

Create `src/app/not-found.tsx`:

```tsx
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <PagePlaceholder
      title="Halaman tidak ditemukan"
      message="Halaman yang Anda cari tidak tersedia atau sudah dipindahkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
```

- [ ] **Step 2: Build dan verifikasi 404**

Run:

```bash
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
grep -q "Halaman tidak ditemukan" out/404.html
grep -q 'name="robots" content="noindex"' out/404.html
grep -q "Kembali ke Beranda" out/404.html
bunx serve out -l 4174 & SERVER_PID=$!
sleep 1
test "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4174/tidak-ada/)" = "404"
curl -s http://127.0.0.1:4174/tidak-ada/ | grep -q "Halaman tidak ditemukan"
kill "$SERVER_PID"
```

Expected: PASS. Gunakan `serve`, bukan Python `http.server`, karena Python tidak menyajikan `out/404.html`.

- [ ] **Step 3: Commit**

```bash
git add src/app/not-found.tsx
git commit -m "feat: add branded 404 page"
```

---

### Task 5: Structured Data Organization, WebSite, dan Breadcrumb

**Files:**
- Create: `src/lib/structured-data.ts`
- Create: `src/lib/structured-data.test.ts`
- Create: `src/components/seo/json-ld.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/berita/[slug]/page.tsx`

**Interfaces:**
- Consumes: `ORGANIZATION`, `getSiteUrl()`.
- Produces: `buildOrganizationJsonLd()`, `buildBreadcrumbJsonLd()`, `JsonLd`.

- [ ] **Step 1: Tulis test JSON-LD yang gagal**

Create `src/lib/structured-data.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/structured-data";

const siteUrl = "https://omk.example.org";

describe("buildOrganizationJsonLd", () => {
  test("describes the organization and website with verified facts", () => {
    const data = buildOrganizationJsonLd(siteUrl);
    const graph = data["@graph"] as Array<Record<string, unknown>>;
    const organization = graph[0] as Record<string, unknown>;
    const address = organization.address as Record<string, unknown>;

    expect(graph.map((item) => item["@type"])).toEqual([
      "Organization",
      "WebSite",
    ]);
    expect(organization.name).toBe("OMK Santo Yohanes Berchmans");
    expect(organization.logo).toBe(
      "https://omk.example.org/assets/logo-128.png",
    );
    expect(organization.sameAs).toEqual([
      "https://www.instagram.com/omkputussibau/",
    ]);
    expect(address.addressLocality).toBe("Putussibau");
    expect(address.addressRegion).toBe("Kalimantan Barat");
    expect(address.addressCountry).toBe("ID");
    expect(JSON.stringify(data)).not.toContain("Article");
  });
});

describe("buildBreadcrumbJsonLd", () => {
  test("emits absolute breadcrumb URLs with positions", () => {
    const data = buildBreadcrumbJsonLd(
      [
        { name: "Beranda", path: "/" },
        { name: "Berita", path: "/berita/" },
        {
          name: "Website komunitas sedang disiapkan",
          path: "/berita/website-komunitas-sedang-disiapkan/",
        },
      ],
      siteUrl,
    );
    const items = data.itemListElement as Array<Record<string, unknown>>;

    expect(items[0]?.position).toBe(1);
    expect(items[1]?.item).toBe("https://omk.example.org/berita/");
    expect(items[2]?.name).toBe("Website komunitas sedang disiapkan");
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/structured-data.test.ts
```

Expected: FAIL karena modul belum ada.

- [ ] **Step 3: Implementasikan builder JSON-LD**

Create `src/lib/structured-data.ts`:

```ts
import { ORGANIZATION } from "@/data/organization";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildOrganizationJsonLd(
  siteUrl: string,
): Record<string, unknown> {
  const url = new URL("/", siteUrl).toString();
  const organizationId = new URL("/#organization", siteUrl).toString();
  const websiteId = new URL("/#website", siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: ORGANIZATION.name,
        url,
        description: ORGANIZATION.description,
        logo: new URL("/assets/logo-128.png", siteUrl).toString(),
        sameAs: [ORGANIZATION.instagram.url],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Putussibau",
          addressRegion: "Kalimantan Barat",
          addressCountry: "ID",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url,
        name: `${ORGANIZATION.name} Putussibau`,
        inLanguage: "id",
        publisher: {
          "@id": organizationId,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
  siteUrl: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}
```

- [ ] **Step 4: Buat komponen `JsonLd`**

Create `src/components/seo/json-ld.tsx`:

```tsx
type JsonLdProps = {
  data: Record<string, unknown>;
};

export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
```

- [ ] **Step 5: Pasang JSON-LD di layout dan detail berita**

Di `src/app/layout.tsx`, tambahkan import dan render:

```tsx
import { JsonLd } from "@/components/seo/json-ld";
import { buildOrganizationJsonLd } from "@/lib/structured-data";
```

```tsx
<JsonLd data={buildOrganizationJsonLd(getSiteUrl())} />
```

Letakkan setelah `<main>` dan sebelum `<SiteFooter />`.

Di `src/app/berita/[slug]/page.tsx`, tambahkan import dan render BreadcrumbList di dalam `<article>`:

```tsx
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd } from "@/lib/structured-data";
```

```tsx
<JsonLd
  data={buildBreadcrumbJsonLd(
    [
      { name: "Beranda", path: "/" },
      { name: "Berita", path: "/berita/" },
      { name: article.title, path: `/berita/${article.slug}/` },
    ],
    getSiteUrl(),
  )}
/>
```

- [ ] **Step 6: Jalankan test, build, dan parse JSON-LD**

Run:

```bash
bun test src/lib/structured-data.test.ts
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
node - <<'EOF'
const fs = require("node:fs");
const html = fs.readFileSync("out/index.html", "utf8");
const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
const types = scripts.flatMap((item) => (item["@graph"] ?? [item]).map((node) => node["@type"]));
console.log(types);
if (!types.includes("Organization") || !types.includes("WebSite")) process.exit(1);
if (types.includes("Article")) process.exit(1);
EOF
node - <<'EOF'
const fs = require("node:fs");
const html = fs.readFileSync("out/berita/website-komunitas-sedang-disiapkan/index.html", "utf8");
const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
const breadcrumb = scripts.find((item) => item["@type"] === "BreadcrumbList");
if (!breadcrumb || breadcrumb.itemListElement.length !== 3) process.exit(1);
console.log("breadcrumb ok");
EOF
```

Expected: PASS. Tidak ada Article.

- [ ] **Step 7: Commit**

```bash
git add src/lib/structured-data.ts src/lib/structured-data.test.ts src/components/seo/json-ld.tsx src/app/layout.tsx "src/app/berita/[slug]/page.tsx"
git commit -m "feat: add verified organization and breadcrumb JSON-LD"
```

---

### Task 6: OG Image, Hero WebP, dan Pembersihan Aset

**Files:**
- Create: `public/assets/og-default.jpg`
- Create: `public/assets/hero-kapuas-bridge.webp`
- Modify: `src/data/home.ts`
- Move: `public/assets/logo.png` ke `docs/assets/logo.png`

**Interfaces:**
- Consumes: `hero-kapuas-bridge.jpg`, `sharp`.
- Produces: OG 1200x630, hero WebP, public assets bersih.

- [ ] **Step 1: Buat hero WebP**

Run:

```bash
bun -e 'import sharp from "sharp"; await sharp("public/assets/hero-kapuas-bridge.jpg").webp({ quality: 80 }).toFile("public/assets/hero-kapuas-bridge.webp");'
```

Expected: `hero-kapuas-bridge.webp` sekitar 30-40KB.

- [ ] **Step 2: Buat OG card 1200x630**

Run:

```bash
bun - <<'EOF'
import sharp from "sharp";

const overlay = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="410" width="1200" height="220" fill="#123d19"/>
  <rect x="0" y="410" width="1200" height="8" fill="#ffe901"/>
  <text x="72" y="488" font-family="Georgia, 'Times New Roman', serif" font-size="56" fill="#ffffff">OMK Santo Yohanes Berchmans</text>
  <text x="72" y="538" font-family="Arial, sans-serif" font-size="28" fill="#eaf1e8">Putussibau, Kapuas Hulu</text>
  <text x="72" y="590" font-family="Arial, sans-serif" font-size="20" fill="#eaf1e8">Foto: Lookmie, CC BY-SA 3.0</text>
</svg>
`;

await sharp("public/assets/hero-kapuas-bridge.jpg")
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile("public/assets/og-default.jpg");
EOF
```

Run:

```bash
bun -e 'import sharp from "sharp"; const m = await sharp("public/assets/og-default.jpg").metadata(); console.log(m.width, m.height, m.format); if (m.width !== 1200 || m.height !== 630 || m.format !== "jpeg") process.exit(1);'
test "$(stat -c%s public/assets/og-default.jpg)" -lt 250000
```

Expected: 1200x630 JPEG di bawah 250KB.

Buka `public/assets/og-default.jpg` dan periksa secara visual: judul, lokasi, dan kredit terbaca, tidak terpotong, dan foto tetap menjadi fokus. Jika teks terpotong, kecilkan font atau naikkan panel bawah.

- [ ] **Step 3: Ganti hero ke WebP**

Di `src/data/home.ts`, ubah:

```ts
image: {
  src: "/assets/hero-kapuas-bridge.webp",
  alt: "Jembatan di atas Sungai Kapuas di Putussibau.",
  width: 700,
  height: 475,
},
```

- [ ] **Step 4: Pindahkan logo sumber yang tidak dipakai**

Run:

```bash
grep -R "logo.png" src docs || true
mkdir -p docs/assets
git mv public/assets/logo.png docs/assets/logo.png
```

Expected: tidak ada referensi `logo.png` di `src` atau `docs` sebelum dipindah. Jika ada referensi docs, perbarui path-nya.

- [ ] **Step 5: Build dan verifikasi aset**

Run:

```bash
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
grep -q "/assets/hero-kapuas-bridge.webp" out/index.html
test -f out/assets/hero-kapuas-bridge.webp
test -f out/assets/og-default.jpg
if test -f out/assets/logo.png; then exit 1; fi
test -f out/assets/logo-128.png
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add public/assets/og-default.jpg public/assets/hero-kapuas-bridge.webp src/data/home.ts docs/assets/logo.png
git commit -m "perf: add OG image and optimized hero asset"
```

---

### Task 7: Audit Aksesibilitas dan Regresi

**Files:**
- Tidak ada file baru. Perbaiki file terkait jika audit menemukan FAIL.

**Interfaces:**
- Consumes: seluruh M6 Task 1-6.
- Produces: bukti aksesibilitas dan regresi.

- [ ] **Step 1: Jalankan static server**

Run:

```bash
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
bunx serve out -l 4174 & SERVER_PID=$!
```

Biarkan server berjalan selama audit. Setelah audit selesai, jalankan `kill "$SERVER_PID"`.

- [ ] **Step 2: Audit heading, alt, dan search**

Untuk `/`, `/tentang-kami/`, `/kegiatan/`, `/berita/`, `/berita/website-komunitas-sedang-disiapkan/`, `/galeri/`, `/spiritualitas/`, `/kontak/`, dan `/tidak-ada/`:

- Tepat satu `h1` yang terlihat.
- Nama komunitas, logo, dan tautan navigasi konsisten; tidak ada fakta baru.
- Heading tidak melonjak level, misalnya `h1` ke `h3` tanpa `h2`.
- Semua gambar informatif punya alt. Logo dekoratif boleh `alt=""` karena link punya `aria-label`.
- Tidak ada `input[type="search"]`, tombol search, atau teks "Cari" yang menjadi kontrol.
- 404 memakai copy Indonesia dan satu `h1`.
- Berita menampilkan satu pengumuman; detail berita menampilkan tombol "Bagikan artikel".
- Kegiatan, Galeri, dan Spiritualitas menampilkan empty state jujur.
- Tidak ada teks "Uji" atau konten draf di HTML.
- Semua tautan internal di nav, footer, kartu, dan empty state mengembalikan 200. Tautan eksternal tidak memakai `target="_blank"` tanpa `rel`.

Expected: PASS.

- [ ] **Step 3: Audit keyboard dan fokus**

- Tab mencapai skip link, brand, nav, konten utama, share, dan footer.
- Skip link memindahkan fokus ke `#main-content`.
- Menu mobile bisa dibuka, ditutup dengan Escape, dan fokus kembali ke trigger.
- Lightbox tidak dirender di produksi karena galeri kosong; komponen sudah diuji di M5.
- Setiap fokus terlihat dengan outline minimal 2px.
- Tombol share dan tautan utama minimal 44px.

Expected: PASS.

- [ ] **Step 4: Audit target sentuh dan responsif**

Uji 320, 360, 390, 768, 1024, 1280, 1440px untuk semua route di Step 2:

- Tidak ada overflow horizontal.
- Tidak ada elemen utama terpotong.
- Semua target sentuh minimal 44px.
- Tidak ada console error.
- Grid dan footer tidak bertabrakan.

Expected: PASS.

- [ ] **Step 5: Audit reduced motion dan kontras**

Emulasikan `prefers-reduced-motion: reduce`; menu, share, dan navigasi tetap berfungsi. Jalankan:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#6B756B" "#FCFCF8"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#263426" "#F2F4ED"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#016C0B" "#FCFCF8"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFFFFF" "#123D19"
```

Expected: muted 4.66; foreground 11.82; green 6.48; white on deep green 12.30.

- [ ] **Step 6: Perbaiki jika ada FAIL dan commit**

Perbaiki file yang gagal, ulangi audit, lalu:

```bash
git add <file-yang-berubah>
git commit -m "fix: pass M6 accessibility audit"
```

Jika tidak ada FAIL, lewati commit ini.

---

### Task 8: Final QA, Lighthouse, dan Delivery Gate

**Files:**
- Tidak ada file baru. Perbaiki file terkait jika gate menemukan FAIL.

**Interfaces:**
- Consumes: seluruh M6.
- Produces: bukti SEO, aksesibilitas, performa, dan Delivery Gate PASS.

- [ ] **Step 1: Jalankan gate teknis**

Run:

```bash
bun run lint
bun run typecheck
bun run check:content
bun test
rm -rf .next out
NEXT_PUBLIC_SITE_URL=https://omk.example.org bun run build
```

Expected: semua PASS; `out/sitemap.xml`, `out/robots.txt`, dan `out/404.html` ada.

- [ ] **Step 2: Verifikasi SEO di output**

Run:

```bash
test -f out/sitemap.xml
test -f out/robots.txt
test -f out/404.html
grep -q "https://omk.example.org/" out/sitemap.xml
grep -q "Sitemap: https://omk.example.org/sitemap.xml" out/robots.txt
grep -q "Halaman tidak ditemukan" out/404.html
grep -q 'rel="canonical" href="https://omk.example.org/berita/"' out/berita/index.html
grep -q 'property="og:image" content="https://omk.example.org/assets/og-default.jpg"' out/berita/index.html
grep -q 'property="og:type" content="article"' out/berita/website-komunitas-sedang-disiapkan/index.html
grep -q 'name="robots" content="noindex"' out/404.html
```

Expected: PASS.

- [ ] **Step 3: Parse JSON-LD di output**

Run:

```bash
node - <<'EOF'
const fs = require("node:fs");
const pages = ["out/index.html", "out/berita/website-komunitas-sedang-disiapkan/index.html"];
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  if (scripts.length === 0) process.exit(1);
  console.log(page, scripts.map((item) => item["@type"] ?? item["@graph"]?.map((node) => node["@type"])));
}
EOF
```

Expected: homepage memuat Organization dan WebSite; detail memuat BreadcrumbList; tidak ada Article.

- [ ] **Step 4: Jalankan Lighthouse mobile dengan serve dan xvfb**

Jalankan static server:

```bash
bunx serve out -l 4174
```

Di terminal lain, buat direktori report dan jalankan tiga kali:

```bash
mkdir -p /tmp/opencode/lighthouse-m6
for i in 1 2 3; do
  xvfb-run -a env CHROME_PATH=/usr/bin/google-chrome bunx lighthouse http://127.0.0.1:4174/ \
    --quiet \
    --chrome-flags="--no-sandbox --disable-dev-shm-usage --user-data-dir=/tmp/opencode/lighthouse-m6/profile-$i" \
    --only-categories=performance,accessibility,seo,best-practices \
    --output=json \
    --output-path=/tmp/opencode/lighthouse-m6/run-$i.json
done
```

Catatan: `--user-data-dir` wajib di luar repo. Tanpa itu Lighthouse dapat membuat folder profile dengan path Windows di root repo dan membuat Turbopack gagal. Jika itu terjadi, hapus folder tersebut dan ulangi dengan flag ini.

Parse median:

```bash
node - <<'EOF'
const fs = require("node:fs");
const runs = [1, 2, 3].map((i) => JSON.parse(fs.readFileSync(`/tmp/opencode/lighthouse-m6/run-${i}.json`, "utf8")));
for (const [i, run] of runs.entries()) {
  console.log(i + 1, Object.fromEntries(Object.entries(run.categories).map(([key, value]) => [key, value.score])));
}
const performance = runs.map((run) => run.categories.performance.score).sort((a, b) => a - b);
console.log("median performance", performance[1]);
if (performance[1] < 0.9) process.exit(1);
EOF
```

Expected: median Performance minimal 0.90. Baseline sebelum M6 adalah 0.96 dengan `serve`.

- [ ] **Step 5: Uji 404 dan sitemap lewat server**

Run:

```bash
test "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:4174/tidak-ada/)" = "404"
curl -s http://127.0.0.1:4174/sitemap.xml | grep -q "<urlset"
curl -s http://127.0.0.1:4174/robots.txt | grep -q "Sitemap:"
```

Expected: PASS.

- [ ] **Step 6: Jalankan detector**

Run:

```bash
/home/riot/.agents/skills/impeccable/scripts/impeccable detect --json src/app src/components
```

Expected: `[]` atau Minor yang dicatat.

- [ ] **Step 7: Susun laporan Antislop Delivery Gate M6**

```text
Antislop Delivery Gate M6
R-02 PASS: tidak ada em dash di copy UI.
R-03 PASS: 320-1440 tanpa overflow; target 44px.
R-17/R-18/R-36 PASS: tanpa statistik, testimoni, atau klaim rekaan.
R-23/R-38 PASS: OG memakai foto berlisensi dengan kredit; tanpa foto komunitas rekaan.
R-24 PASS: semua tautan internal menuju route nyata; 404 tersedia.
R-25 PASS: muted 4.66; foreground 11.82; green 6.48; white on deep green 12.30.
R-26 PASS: nav, menu, share, lightbox, dan tautan 404 berfungsi.
R-27 PASS: empty state dan 404 jelas; tidak ada kontrol inert.
R-32 PASS: skip link, keyboard, focus-visible, Escape.
R-33 PASS: tidak ada patch script.
R-34 N/A: tidak ada theme toggle.
R-35 PASS: build, sitemap, robots, 404, JSON-LD, Lighthouse, dan responsif diuji.
R-39 PASS: heading, alt, label, native controls, noindex 404.
R-40 PASS: hero punya dimensi dan prioritas LCP; OG 1200x630; tanpa script pihak ketiga.
Purpose-Gate PASS: tanpa gradient, glass, glow, shadow dekoratif, pill, ikon dekoratif.
Liveliness PASS: dial ENERGY 2 / RHYTHM 2 / MOTION 1.
```

Jika FAIL, perbaiki, ulangi gate.

- [ ] **Step 8: Commit perbaikan jika ada**

```bash
git add <file-yang-berubah>
git commit -m "fix: pass M6 delivery gate"
```

## Execution Handoff

Plan M6 disimpan di `docs/implementation-plans/2026-12-01-m6-hardening-seo-aksesibilitas-performa.md`.

Rekomendasi eksekusi: **native** karena metadata, sitemap, structured data, aset, audit aksesibilitas, dan Lighthouse berbagi satu sesi build dan browser. Tunggu arahan sebelum implementasi.
