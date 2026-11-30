# M0 — Fondasi Teknis dan Validasi Static Export Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membuktikan Next.js 16.4.6 dapat menghasilkan website statis di `out/`, memasang token desain dan font, serta menayangkan preview Vercel tanpa server runtime.

**Architecture:** Static export murni. `cacheComponents` dan `partialPrefetching` dimatikan karena PPR tidak kompatibel dengan `output: "export"`. Vercel diperlakukan sebagai static host melalui `vercel.json` (`framework: null`, `outputDirectory: "out"`), bukan preset Next.js. Halaman root dijadikan halaman uji sementara sampai M2 menggantinya.

**Tech Stack:** Next.js 16.4.6 (App Router, Turbopack), React 19.3.0, TypeScript 5.9, Tailwind CSS 4.3.3, Bun 1.4.0, Biome 2.4.2, Vercel static hosting.

**Spec:** `docs/ROADMAP.md` §6 M0 dan §12; `docs/PRD.md` §10; `docs/DESIGN.md` §2, §3, §12.

**Status eksekusi:** Task 1–4 selesai pada 2026-11-30. Task 5 ditunda ke M7 atas keputusan pengguna (ROADMAP RM-015); M0 ditutup dengan verifikasi static server lokal.

## Global Constraints

- Framework: Next.js `16.4.6`, React `19.3.0`, TypeScript strict, Tailwind CSS `4.3.3` via Turbopack, Biome `2.4.2`, Bun `1.4.0`.
- Static export wajib: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- `cacheComponents` dan `partialPrefetching` harus dihapus dari `next.config.ts`. Build uji membuktikan keduanya menghasilkan `Error: Invariant: PPR cannot be enabled in export mode`.
- Dilarang menambah backend, database, CMS, autentikasi, API route, server action, middleware, atau UI component library.
- Dependensi runtime baru dilarang. Satu-satunya dependensi baru: `@types/bun@1.4.5` sebagai devDependency.
- Warna dan font harus persis mengikuti token DESIGN: `omk-green #016C0B`, `omk-yellow #FFE901`, `omk-red #D40000`, `omk-blue #0647CA`, `omk-brown #98500E`; DM Serif Display dan Inter.
- Jangan mengarang fakta komunitas. Halaman M0 hanya berisi label teknis dan nama resmi komunitas.
- Semua perintah dijalankan dari root repo. Gate: `bun run lint`, `bun run typecheck`, `bun test`, `bun run build`.
- `out/`, `.next/`, dan `.vercel/` tidak boleh di-commit.
- Dokumen dan copy memakai bahasa Indonesia.

## File Structure

| File | Tanggung jawab |
| ---- | -------------- |
| `next.config.ts` | Static export, trailing slash, image policy, Turbopack CSS |
| `vercel.json` | Static host Vercel: framework null, build `next build`, output `out` |
| `package.json` | Skrip `typecheck` dan `test`; hapus `start` yang tidak kompatibel dengan export |
| `bun.lock` | Lockfile untuk `@types/bun` |
| `src/lib/site.ts` | `getSiteUrl()` untuk metadata base |
| `src/lib/site.test.ts` | Unit test perilaku URL |
| `src/app/globals.css` | Token DESIGN via `@theme` |
| `src/app/layout.tsx` | Font, metadata, `lang="id"`, shell body |
| `src/app/page.tsx` | Halaman uji sementara: token, font, logo, static export |
| `docs/ROADMAP.md` | Sinkronisasi keputusan M0 |
| `docs/PRD.md` | Format konten TypeScript dan status TBD-008 |

Tidak membuat direktori kosong. `src/components`, `src/content`, dan `src/data` dibuat saat file pertamanya lahir di milestone berikutnya.

## Review Focus

- `NEXT_PUBLIC_SITE_URL` tidak diset di preview produksi: metadata harus memakai host produksi Vercel, bukan diam-diam memakai `localhost`. Test ada di Task 3.
- `NEXT_PUBLIC_SITE_URL` berisi URL tidak valid: build harus gagal di `new URL`, bukan menerbitkan canonical rusak. Verifikasi ada di Task 4.
- Google Fonts tidak dapat diunduh saat build: build harus gagal jelas, bukan menayangkan font fallback tanpa tanda. Verifikasi ada di Task 4.
- Preset Vercel salah (Next.js, bukan Other): build hijau tetapi semua route 404. Verifikasi HTTP ada di M7.
- `next/image` tanpa optimizer dengan path logo salah: gambar rusak meski build lulus. Verifikasi HTML dan aset ada di Task 4.

---

### Task 1: Sinkronisasi Dokumen Keputusan M0

**Files:**

- Modify: `docs/ROADMAP.md`
- Modify: `docs/PRD.md`

**Interfaces:**

- Consumes: keputusan diskusi — validator konten ditunda ke M4; font M0 DM Serif Display + Inter; Vercel via dashboard.
- Produces: dokumen yang konsisten sebelum kode diubah; tidak ada interface kode.

- [ ] **Step 1: Tambah keputusan RM-014 dan perbarui aturan gate di ROADMAP**

Di `docs/ROADMAP.md`, tambahkan baris setelah `RM-013`:

```markdown
| RM-014 | Validator konten `check:content` dibuat di M4, bukan M0                   | Diskusi |
```

Ubah prinsip nomor 5 menjadi:

```markdown
5. **Gate per milestone.** Milestone selesai hanya jika build, lint, typecheck, unit test, validasi konten bila relevan, dan review preview lulus.
```

- [ ] **Step 2: Perbarui pekerjaan, gate, dependensi, dan QA M0**

Ubah bullet pekerjaan M0 menjadi:

```markdown
- Tambah skrip `typecheck` dan `test`; validator konten `check:content` dibuat bersama model data di M4.
```

Ubah gate M0 menjadi:

```markdown
- `bun run lint`, `bun run typecheck`, `bun test`, dan `bun run build` lulus.
```

Ubah prasyarat teknis M4 dari `M1, M0 validator` menjadi `M1, M4 validator`.

Ubah definisi selesai nomor 2 menjadi:

```markdown
2. `bun run lint`, `bun run typecheck`, `bun test`, dan `bun run build` lulus.
```

Ubah baris QA Build menjadi:

```markdown
| Build         | Lint, typecheck, unit test, build export; validasi konten di M4 |
```

- [ ] **Step 3: Naikkan versi ROADMAP**

Ubah frontmatter menjadi `version: "1.1"`, lalu tambahkan baris change log:

```markdown
| 1.1   | 2026-11-30 | Validator konten dipindahkan ke M4; gate M0 memakai `bun test` |
```

- [ ] **Step 4: Perbarui PRD untuk format konten dan hosting**

Di `docs/PRD.md` §10.1, ubah baris:

```markdown
| Konten artikel  | MDX atau data TypeScript                          |
```

menjadi:

```markdown
| Konten artikel  | Data TypeScript terstruktur (ROADMAP RM-002)      |
```

Di §16, ubah tindak lanjut `TBD-008` menjadi:

```markdown
| TBD-008 | Hosting final                     | Diputuskan: Vercel dengan static export; periksa ketentuan paket sebelum peluncuran (ROADMAP M7) |
```

- [ ] **Step 5: Verifikasi tidak ada referensi usang di gate M0**

Run:

```bash
grep -n "check:content" docs/ROADMAP.md
grep -n "M0 validator" docs/ROADMAP.md
grep -n "MDX atau data TypeScript" docs/PRD.md
```

Expected: `check:content` hanya muncul di RM-014 dan milestone M4, tidak lagi di pekerjaan atau gate M0; `M0 validator` dan `MDX atau data TypeScript` tidak menghasilkan output.

- [ ] **Step 6: Commit**

```bash
git add docs/ROADMAP.md docs/PRD.md
git commit -m "docs: sync M0 decisions for export and content validation"
```

---

### Task 2: Konfigurasi Static Export dan Static Host Vercel

**Files:**

- Modify: `next.config.ts`
- Create: `vercel.json`

**Interfaces:**

- Consumes: tidak ada.
- Produces: kontrak build `out/index.html` dan `out/404.html`; `vercel.json` yang membuat Vercel menyajikan `out/` sebagai static site.

- [ ] **Step 1: Catat build baseline**

Run:

```bash
rm -rf .next out
bun run build
```

Expected: PASS tanpa folder `out/`; ini build server biasa.

- [ ] **Step 2: Tambahkan static export sambil mempertahankan `cacheComponents`**

Ubah `next.config.ts` menjadi:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

- [ ] **Step 3: Buktikan konflik PPR**

Run:

```bash
rm -rf .next out
bun run build
```

Expected: FAIL dengan `Error: Invariant: PPR cannot be enabled in export mode`.

- [ ] **Step 4: Hapus `cacheComponents` dan `partialPrefetching`**

Hapus dua baris tersebut dari `next.config.ts`. Konfigurasi final:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

- [ ] **Step 5: Build dan verifikasi hasil export**

Run:

```bash
rm -rf .next out
bun run build
test -f out/index.html
test -f out/404.html
test -f out/assets/logo.png
```

Expected: PASS. Build menampilkan `Route (app)` dengan `○ (Static)`, dan ketiga file ada.

- [ ] **Step 6: Buat `vercel.json`**

Create `vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "buildCommand": "next build",
  "outputDirectory": "out"
}
```

- [ ] **Step 7: Validasi JSON dan build ulang**

Run:

```bash
node -e "JSON.parse(require('fs').readFileSync('vercel.json','utf8')); console.log('vercel.json valid')"
rm -rf .next out
bun run build
```

Expected: `vercel.json valid`, lalu build PASS.

- [ ] **Step 8: Commit**

```bash
git add next.config.ts vercel.json
git commit -m "chore: configure static export for vercel"
```

---

### Task 3: Test Tooling dan `getSiteUrl()`

**Files:**

- Modify: `package.json`
- Modify: `bun.lock`
- Create: `src/lib/site.ts`
- Create: `src/lib/site.test.ts`

**Interfaces:**

- Consumes: tidak ada.
- Produces: `getSiteUrl(env?: Record<string, string | undefined>): string`; skrip `bun run typecheck` dan `bun test`.

- [ ] **Step 1: Pasang tipe Bun**

Run:

```bash
bun add -d @types/bun@1.4.5
```

Expected: `package.json` memuat `@types/bun`; `bun.lock` berubah.

- [ ] **Step 2: Tambah skrip dan hapus `start`**

Ubah `scripts` di `package.json` menjadi:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "lint": "biome check",
  "format": "biome format --write",
  "typecheck": "next typegen && tsc --noEmit",
  "test": "bun test"
}
```

`next start` dihapus karena tidak kompatibel dengan `output: "export"`.

- [ ] **Step 3: Tulis test yang gagal**

Create `src/lib/site.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import { getSiteUrl } from "./site";

describe("getSiteUrl", () => {
  test("uses NEXT_PUBLIC_SITE_URL and removes trailing slashes", () => {
    expect(
      getSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://omk.example.org/" }),
    ).toBe("https://omk.example.org");
  });

  test("trims whitespace around NEXT_PUBLIC_SITE_URL", () => {
    expect(
      getSiteUrl({ NEXT_PUBLIC_SITE_URL: "  https://omk.example.org  " }),
    ).toBe("https://omk.example.org");
  });

  test("uses Vercel production host when explicit URL is absent", () => {
    expect(
      getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "omk.vercel.app" }),
    ).toBe("https://omk.vercel.app");
  });

  test("falls back to localhost", () => {
    expect(getSiteUrl({})).toBe("http://localhost:3000");
  });
});
```

- [ ] **Step 4: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/site.test.ts
```

Expected: FAIL karena `src/lib/site.ts` belum ada atau `getSiteUrl` belum diekspor.

- [ ] **Step 5: Implementasikan `getSiteUrl`**

Create `src/lib/site.ts`:

```ts
const LOCAL_SITE_URL = "http://localhost:3000";

type SiteEnv = Record<string, string | undefined>;

export function getSiteUrl(env: SiteEnv = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelHost) {
    return `https://${vercelHost}`;
  }

  return LOCAL_SITE_URL;
}
```

- [ ] **Step 6: Jalankan test dan typecheck**

Run:

```bash
bun test src/lib/site.test.ts
bun run typecheck
```

Expected: 4 test PASS; typecheck PASS.

- [ ] **Step 7: Commit**

```bash
git add package.json bun.lock src/lib/site.ts src/lib/site.test.ts
git commit -m "test: add site url helper and bun test tooling"
```

---

### Task 4: Token Desain, Font, dan Halaman Uji Root

**Files:**

- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/page.tsx`
- Delete: `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`

**Interfaces:**

- Consumes: `getSiteUrl()` dari Task 3.
- Produces: `lang="id"`, metadata base, font variables `--font-inter` dan `--font-dm-serif`, token CSS Tailwind, halaman `/` sementara.

- [ ] **Step 1: Tulis token desain**

Replace `src/app/globals.css` dengan:

```css
@import "tailwindcss";

@theme {
  --color-omk-green: #016c0b;
  --color-omk-green-dark: #07500c;
  --color-omk-green-deep: #123d19;
  --color-omk-yellow: #ffe901;
  --color-omk-red: #d40000;
  --color-omk-blue: #0647ca;
  --color-omk-brown: #98500e;
  --color-background: #fcfcf8;
  --color-surface: #ffffff;
  --color-surface-soft: #f2f4ed;
  --color-surface-green: #eaf1e8;
  --color-foreground: #263426;
  --color-muted: #707a70;
  --color-border: #e2e8de;
  --color-border-strong: #c8d3c5;
  --color-white: #ffffff;
  --font-display: var(--font-dm-serif), Georgia, serif;
  --font-sans: var(--font-inter), Arial, sans-serif;
  --radius-card: 1rem;
  --radius-panel: 1.5rem;
}

body {
  background: var(--color-background);
  color: var(--color-foreground);
  font-family: var(--font-sans);
}
```

Tailwind CSS v4 sudah memakai skala spacing 0.25rem (4px) yang sama dengan DESIGN; tidak perlu token spacing kustom di M0.

- [ ] **Step 2: Pasang font dan metadata di root layout**

Replace `src/app/layout.tsx` dengan:

```tsx
import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";

import { getSiteUrl } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "OMK Santo Yohanes Berchmans Putussibau",
    template: "%s | OMK Santo Yohanes Berchmans",
  },
  description:
    "Website komunitas OMK Santo Yohanes Berchmans Putussibau, Kapuas Hulu, Kalimantan Barat.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${dmSerif.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Ganti halaman root dengan halaman uji**

Replace `src/app/page.tsx` dengan:

```tsx
import Image from "next/image";

const swatches = [
  { label: "Forest Green", className: "bg-omk-green" },
  { label: "Golden Yellow", className: "bg-omk-yellow" },
  { label: "Catholic Red", className: "bg-omk-red" },
  { label: "Royal Blue", className: "bg-omk-blue" },
  { label: "Cross Brown", className: "bg-omk-brown" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-8 p-5 sm:p-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Image
          src="/assets/logo.png"
          alt="Logo OMK Santo Yohanes Berchmans"
          width={96}
          height={96}
          priority
        />
        <div>
          <p className="text-xs font-semibold tracking-widest text-omk-green uppercase">
            M0 — Uji fondasi
          </p>
          <h1 className="font-display text-4xl text-foreground sm:text-5xl">
            OMK Santo Yohanes Berchmans
          </h1>
        </div>
      </header>

      <p className="max-w-prose text-base text-muted">
        Token warna, tipografi, gambar, dan static export berfungsi.
      </p>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {swatches.map((swatch) => (
          <li
            key={swatch.label}
            className="overflow-hidden rounded-card border border-border bg-surface"
          >
            <div className={`h-16 ${swatch.className}`} />
            <p className="p-3 text-sm text-foreground">{swatch.label}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

- [ ] **Step 4: Hapus aset scaffold**

Run:

```bash
rm public/file.svg public/globe.svg public/next.svg public/vercel.svg public/window.svg
```

`public/assets/logo.png` dan `src/app/favicon.ico` dipertahankan sampai aset logo resmi disiapkan di C0/M1.

- [ ] **Step 5: Build dan verifikasi HTML, CSS, font, gambar**

Run:

```bash
rm -rf .next out
bun run build
grep -q 'lang="id"' out/index.html
grep -q 'M0 — Uji fondasi' out/index.html
grep -q '/assets/logo.png' out/index.html
test -f out/assets/logo.png
test -n "$(find out/_next/static/media -name '*.woff2' -print -quit)"
grep -rq '#016c0b' out/_next/static
```

Expected: build PASS; semua `grep` dan `test` lulus; minimal satu file `woff2` tersedia.

- [ ] **Step 6: Buktikan build gagal pada URL metadata tidak valid**

Run:

```bash
NEXT_PUBLIC_SITE_URL='not a url' bun run build
```

Expected: FAIL pada `new URL(getSiteUrl())` dengan `ERR_INVALID_URL`, bukan build sukses dengan canonical rusak.

- [ ] **Step 7: Cek visual singkat**

Run `bun run dev`, buka `http://localhost:3000` pada lebar 360px dan 1440px. Expected: logo tampil, judul memakai DM Serif Display, paragraf memakai Inter, lima swatch warna tampil, tidak ada overflow horizontal.

- [ ] **Step 8: Jalankan gate penuh dan commit**

Run:

```bash
bun run lint
bun run typecheck
bun test
bun run build
git add src/app/globals.css src/app/layout.tsx src/app/page.tsx public
git commit -m "feat: add design tokens fonts and foundation page"
```

Expected: semua perintah PASS; commit dibuat.

---

### Task 5: Preview Vercel dan Gate M0 (ditunda ke M7)

**Status:** Ditunda ke M7. Langkah di bawah disimpan untuk peluncuran; M0 selesai dengan verifikasi static server lokal.

**Files:**

- Tidak ada file kode. Verifikasi manual oleh pemilik akun Vercel saat M7.

**Interfaces:**

- Consumes: `vercel.json` dari Task 2, halaman uji dari Task 4.
- Produces: URL preview Vercel yang membuktikan static export tersaji tanpa server runtime.

- [ ] **Step 1: Hubungkan repositori di dashboard Vercel**

Login ke Vercel, pilih **Add New → Project**, import repositori GitHub. Biarkan `vercel.json` menentukan `framework: null`, `buildCommand: next build`, dan `outputDirectory: out`. Jika dashboard meminta Framework Preset, pilih **Other**. Jangan mengisi Output Directory dengan `.next`.

- [ ] **Step 2: Aktifkan system environment variables dan set URL produksi**

Di **Settings → Environment Variables**, aktifkan **Enable access to System Environment Variables** agar `VERCEL_PROJECT_PRODUCTION_URL` tersedia saat build. Set `NEXT_PUBLIC_SITE_URL` untuk environment Production ke URL produksi yang dipakai (sementara `https://<project>.vercel.app`, nanti domain resmi). Preview boleh kosong karena kode memakai `VERCEL_PROJECT_PRODUCTION_URL`.

- [ ] **Step 3: Deploy preview dan periksa status HTTP**

Ganti `<preview>` dengan URL deployment. Run:

```bash
curl -sS -o /dev/null -w "%{http_code}\n" https://<preview>/
curl -sS -o /dev/null -w "%{http_code}\n" https://<preview>/assets/logo.png
curl -sS -o /dev/null -w "%{http_code}\n" https://<preview>/tidak-ada/
```

Expected: `200`, `200`, `404`.

- [ ] **Step 4: Periksa isi dan aset preview**

Run:

```bash
curl -sS https://<preview>/ | grep -o 'lang="id"'
curl -sS https://<preview>/ | grep -o 'M0 — Uji fondasi'
```

Expected: `lang="id"` dan label halaman uji tercetak.

- [ ] **Step 5: Periksa build log Vercel**

Di dashboard, buka deployment → Build Logs. Expected: build memakai `next build`, menghasilkan `out/`, tidak ada Vercel Function, dan tidak ada error PPR/export.

- [ ] **Step 6: Catat bukti gate M0 lokal**

Gate M0 selesai jika:

- [ ] `bun run lint` PASS.
- [ ] `bun run typecheck` PASS.
- [ ] `bun test` PASS.
- [ ] `bun run build` PASS dan `out/index.html` ada.
- [ ] Static server lokal: `/` 200, logo 200, route tidak ada 404.
- [ ] Tidak ada server runtime, API route, atau Vercel Function.

Preview Vercel tidak lagi menjadi gate M0; langkah Step 1–5 di atas dipakai saat M7.

## Execution Handoff

Plan M0 selesai dan tereksekusi. Task 1–4 selesai; Task 5 ditunda ke M7 sesuai RM-015. Langkah berikutnya adalah M1 — Design System dan Shell.
