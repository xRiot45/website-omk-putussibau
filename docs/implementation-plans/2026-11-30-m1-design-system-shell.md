# M1 - Design System dan Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun shell website yang dapat dipakai semua halaman: header statis, navigasi desktop, dialog menu mobile, footer, route stub jujur, dan primitives yang benar-benar dipakai.

**Architecture:** Shell server-first di App Router. Hanya header dan dialog mobile yang Client Components karena membutuhkan `usePathname`, dialog, dan state. Tujuh route dibuat sebagai stub dengan empty state jujur agar seluruh tautan navigasi memiliki tujuan. Desain mengikuti DESIGN.md, bukan template landing page.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, Lucide React 1.84.0 untuk ikon fungsional, Bun 1.4.0, Biome 2.4.2.

**Spec:** `docs/ROADMAP.md` M1, `docs/PRD.md` §6 dan §7, `docs/DESIGN.md` §2, §3, §4, §7, §8, §11.

## Design Read

Reading this as: community organization site shell for OMK members, Catholics, and general visitors in Putussibau, in a Modern Catholic Editorial language, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- ENERGY 2: hangat dan muda, tetapi tidak eksperimental. Identitas berasal dari logo dan tipografi, bukan dekorasi.
- RHYTHM 2: header, isi stub, dan footer punya komposisi berbeda. Tidak ada section template berulang.
- MOTION 1: hanya hover, focus, dan press. Tidak ada scroll reveal, parallax, atau animasi masuk.
- Palet dari logo: hijau sebagai identitas, kuning sebagai satu aksen di batas footer, netral untuk keterbacaan.
- Tipografi: DM Serif Display untuk nama dan judul, Inter untuk navigasi dan teks. Alasan: karakter editorial hangat, teks UI tetap jelas.
- Motif identitas: garis tipis hijau pada state aktif dan batas header, serta satu garis kuning di atas footer.
- Tidak ada gradient, glassmorphism, glow, pill, shadow dekoratif, bento grid, testimonial, FAQ, atau angka rekaan.
- Tidak ada image generation di M1. Shell memakai logo resmi yang sudah ada dan tidak membutuhkan aset visual baru.

### Standar UI yang Diterapkan

- Antislop during: tujuan setiap teknik dicatat, tidak ada dekorasi tanpa alasan, Delivery Gate di Task 7.
- design-taste-frontend: equal left/right edges, tanpa caption di bawah gambar, hover/press pada kontrol, uji 390/768/1024/1440.
- impeccable: kontrol native, tidak ada kontrol mati, verify by looking, detector di Task 7.
- ui-taste: verifikasi visual pada hasil render nyata di beberapa ukuran. Image generation tidak dipakai karena tidak ada aset visual baru dan logo sudah disetujui.
- frontend-design: hindari default cream/terracotta, eyebrow pill, ALL CAPS, dan template card.
- emil-design-eng: transisi eksplisit pada transform/opacity, durasi 120-180ms, reduced motion, tanpa animasi keyboard.
- ui-ux-pro-max: navigasi mobile, target 44px, fokus, dan reflow.
- web-design-guidelines: landmark, skip link, alt, focus, dan larangan zoom lock. DESIGN.md menang atas konflik title case; copy memakai sentence case.

### Wireframe Desktop

```text
+--------------------------------------------------------------------------+
| [logo] OMK Santo Yohanes Berchmans      Beranda  Tentang  Kegiatan ...  |
+--------------------------------------------------------------------------+
|                                                                          |
|  Tentang Kami                                                            |
|  Materi halaman ini sedang disiapkan.                                    |
|  Kembali ke Beranda                                                      |
|                                                                          |
+==========================================================================+  <- garis kuning
| OMK Santo Yohanes Berchmans          Halaman            Instagram        |
| Putussibau, Kapuas Hulu              Beranda            OMK Putussibau   |
|                                      Tentang Kami                        |
| © 2026 OMK Santo Yohanes Berchmans                                       |
+--------------------------------------------------------------------------+
```

### Wireframe Mobile

```text
+--------------------------------+
| [logo] OMK Santo...     [Menu] |
+--------------------------------+
|                                |
|  Tentang Kami                  |
|  Materi halaman ini sedang     |
|  disiapkan.                    |
|  Kembali ke Beranda            |
|                                |
+================================+  <- garis kuning
| OMK Santo Yohanes Berchmans    |
| Putussibau, Kapuas Hulu        |
| Halaman                        |
| Beranda        Tentang Kami    |
| ...                            |
| Instagram OMK Putussibau       |
| © 2026 ...                     |
+--------------------------------+
```

Dialog menu mobile memakai layar penuh, dengan brand dan tombol tutup di baris atas, tujuh tautan besar, lalu tautan Instagram di bagian bawah.

## Global Constraints

- Static export tetap wajib: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Tidak ada backend, database, CMS, autentikasi, API route, server action, middleware, atau UI component library.
- Satu-satunya dependensi baru: `lucide-react@1.84.0`. Ikon hanya untuk Menu, X, dan Instagram. Tidak ada ikon di setiap item nav.
- Jangan mengarang sejarah, visi, misi, struktur, jadwal, kontak, statistik, testimoni, atau foto. Hanya nama resmi, lokasi yang telah dikonfirmasi PRD, dan Instagram resmi yang boleh tampil.
- Jangan memakai em dash di copy UI. Gunakan koma, titik, titik dua, atau tanda kurung.
- Jangan memakai ALL CAPS untuk label. Gunakan sentence case.
- Jangan memakai `outline: none` tanpa pengganti `:focus-visible`.
- Target sentuh minimal 44px. Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, atau 1440px.
- Header statis, tidak sticky. Tidak ada CTA tambahan di header. Instagram ada di footer dan dialog mobile.
- Menu mobile memakai `<dialog>` native layar penuh, label tombol "Menu", Escape, focus trap native, scroll lock, dan fokus kembali ke pemicu.
- Semua tautan navigasi harus menuju route yang ada. Tujuh route stub wajib dibuat di M1.
- Gate per task: `bun run lint`, `bun run typecheck`, `bun test`, `bun run build`.
- Antislop aktif dalam mode **during**. Delivery Gate wajib PASS sebelum M1 dinyatakan selesai.

## Review Focus

- Dialog mobile: fokus tidak boleh keluar, Escape harus menutup, scroll latar terkunci, dan fokus kembali ke tombol Menu. Verifikasi browser ada di Task 5 dan Task 7.
- Active navigation: `/berita/` harus aktif juga pada `/berita/2026/contoh/`, sedangkan `/berita-lain/` tidak boleh aktif. Unit test ada di Task 3.
- Lebar 320 dan 360: wordmark panjang, tujuh tautan, dan tombol Menu tidak boleh menyebabkan overflow atau tabrakan. Verifikasi browser ada di Task 7.
- Kontras: `muted` lama `#707A70` gagal AA pada 4.34:1. Token baru `#6B756B` harus terukur 4.66:1. Verifikasi ada di Task 1, Task 2, dan Task 6.
- Tautan mati: tujuh item nav harus menghasilkan halaman statis, bukan 404. Build check dan click-through ada di Task 4 dan Task 7.

## File Structure

| File | Tanggung jawab |
| ---- | -------------- |
| `src/app/globals.css` | Token tipografi, radius, easing, base interaction, reduced motion |
| `src/app/layout.tsx` | Skip link, header, main, footer |
| `src/app/page.tsx` | Beranda stub |
| `src/app/tentang-kami/page.tsx` | Stub Tentang Kami |
| `src/app/kegiatan/page.tsx` | Stub Kegiatan |
| `src/app/berita/page.tsx` | Stub Berita |
| `src/app/galeri/page.tsx` | Stub Galeri |
| `src/app/spiritualitas/page.tsx` | Stub Spiritualitas |
| `src/app/kontak/page.tsx` | Stub Kontak |
| `src/data/navigation.ts` | Tujuh item navigasi |
| `src/lib/navigation.ts` | `isActivePath()` |
| `src/lib/navigation.test.ts` | Test data nav dan active path |
| `src/components/ui/container.tsx` | Container 1280px dan padding responsif |
| `src/components/ui/text-link.tsx` | Tautan internal/eksternal dengan tone terang/gelap |
| `src/components/ui/page-placeholder.tsx` | H1, pesan, dan aksi untuk stub |
| `src/components/ui/skip-link.tsx` | Skip link ke `#main-content` |
| `src/components/ui/icon-button.tsx` | Tombol ikon 44px dengan accessible name |
| `src/components/layout/brand-mark.tsx` | Logo 128px dan wordmark |
| `src/components/layout/nav-links.tsx` | Daftar nav dengan active state |
| `src/components/layout/desktop-nav.tsx` | Landmark nav desktop |
| `src/components/layout/mobile-menu.tsx` | Tombol Menu dan dialog layar penuh |
| `src/components/layout/site-header.tsx` | Header statis |
| `src/components/layout/site-footer.tsx` | Footer hijau gelap |
| `public/assets/logo-128.png` | Logo turunan 128px, bukan logo asli yang diubah |
| `docs/DESIGN.md` | Token muted yang lolos AA |
| `docs/ROADMAP.md` | Keputusan M1 dan version 1.3 |

Tidak membuat komponen yang belum dipakai. `Button` dengan semua varian, `Badge`, `SectionHeading`, `Breadcrumb`, dan `EmptyState` untuk koleksi ditunda ke milestone yang memiliki konsumen nyata.

---

### Task 1: Sinkronisasi Dokumen dan Perbaikan Carry-Over M0

**Files:**
- Modify: `docs/ROADMAP.md`
- Modify: `docs/DESIGN.md`
- Modify: `vercel.json`
- Modify: `src/lib/site.ts`
- Modify: `src/lib/site.test.ts`
- Modify: `src/app/globals.css`
- Create: `public/assets/logo-128.png`

**Interfaces:**
- Consumes: `getSiteUrl()` dari M0.
- Produces: guard URL produksi, `trailingSlash` untuk Vercel, token `muted` yang lolos AA, dan logo 128px untuk header.

- [ ] **Step 1: Tulis test guard URL Vercel**

Tambahkan test ke `src/lib/site.test.ts`:

```ts
test("fails fast on Vercel when no site URL is available", () => {
  expect(() => getSiteUrl({ VERCEL: "1" })).toThrow(
    "NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL is required on Vercel",
  );
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/site.test.ts
```

Expected: FAIL karena `getSiteUrl({ VERCEL: "1" })` masih mengembalikan localhost.

- [ ] **Step 3: Tambahkan guard produksi di `getSiteUrl`**

Sisipkan sebelum return `LOCAL_SITE_URL`:

```ts
if (env.VERCEL === "1") {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL is required on Vercel",
  );
}
```

- [ ] **Step 4: Jalankan test dan pastikan lulus**

Run:

```bash
bun test src/lib/site.test.ts
bun run typecheck
```

Expected: 5 test PASS, typecheck PASS.

- [ ] **Step 5: Tambahkan `trailingSlash` ke `vercel.json`**

Ubah file menjadi:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": null,
  "buildCommand": "next build",
  "outputDirectory": "out",
  "trailingSlash": true
}
```

Verifikasi:

```bash
node -e "const c=JSON.parse(require('fs').readFileSync('vercel.json','utf8')); if(c.trailingSlash!==true) process.exit(1); console.log('vercel.json valid')"
```

Expected: `vercel.json valid`.

- [ ] **Step 6: Perbaiki kontras `muted`**

Ubah `--color-muted` di `src/app/globals.css` dan nilai pada tabel DESIGN.md dari `#707A70` menjadi:

```text
#6B756B
```

Verifikasi:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#6B756B" "#FCFCF8"
```

Expected: `normal text (4.5:1): PASS` dengan rasio sekitar 4.66:1.

- [ ] **Step 7: Buat logo header 128px**

Run:

```bash
ffmpeg -loglevel error -y -i public/assets/logo.png -vf "scale=128:128:flags=lanczos" -frames:v 1 public/assets/logo-128.png
file public/assets/logo-128.png
test "$(stat -c%s public/assets/logo-128.png)" -lt 30000
```

Expected: PNG 128 x 128, ukuran di bawah 30 KB. `public/assets/logo.png` tidak diubah.

- [ ] **Step 8: Perbarui keputusan ROADMAP**

Tambahkan baris setelah `RM-015`:

```markdown
| RM-016 | M1 memakai tujuh route stub agar seluruh tautan nav memiliki tujuan | Diskusi |
| RM-017 | M1 hanya membuat komponen yang dipakai; Button penuh, Badge, dan SectionHeading ditunda | Diskusi |
| RM-018 | Header statis tanpa CTA; menu mobile memakai dialog layar penuh | Diskusi |
| RM-019 | Token `muted` diubah ke `#6B756B` agar lolos WCAG AA | Teknis |
```

Ubah bullet komponen M1 menjadi:

```markdown
- Komponen yang dipakai shell: `Container`, `TextLink`, `PagePlaceholder`, `IconButton`, `SkipLink`; `Button` penuh, `Badge`, dan `SectionHeading` ditunda ke milestone yang memakainya.
```

Ubah gate M1 menjadi:

```markdown
- Tujuh route utama ada sebagai stub jujur dan seluruh tautan nav menuju halaman yang ada.
- Menu mobile dapat dibuka dan ditutup dengan keyboard, Escape, dan tombol tutup; fokus kembali ke pemicu.
- Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, dan 1440px.
- Logo tidak diubah proporsi atau warnanya.
- Semua kontrol memiliki accessible name.
```

Ubah versi menjadi `1.3` dan tambahkan change log:

```markdown
| 1.3   | 2026-11-30 | M1: route stub, header statis, dialog mobile, scope komponen, token muted AA |
```

- [ ] **Step 9: Jalankan gate dan commit**

Run:

```bash
bun run lint
bun run typecheck
bun test
bun run build
git add docs/ROADMAP.md docs/DESIGN.md vercel.json src/lib/site.ts src/lib/site.test.ts src/app/globals.css public/assets/logo-128.png
git commit -m "fix: close M0 carryover and prepare M1 tokens"
```

Expected: semua gate PASS; commit dibuat.

---

### Task 2: Token Tipografi dan Base Interaction

**Files:**
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: token warna dari M0 dan Task 1.
- Produces: utility `text-display-xl` sampai `text-label`, radius `rounded-sm` sampai `rounded-full`, easing `ease-out`, cursor pointer dasar, dan reduced motion.

- [ ] **Step 1: Tambahkan token tipografi, radius, dan easing**

Di dalam blok `@theme`, setelah token font, tambahkan:

```css
  --text-display-xl: clamp(2.75rem, 6vw, 4rem);
  --text-display-xl--line-height: 1.05;
  --text-display-lg: clamp(2.25rem, 4.5vw, 3.25rem);
  --text-display-lg--line-height: 1.1;
  --text-heading-xl: clamp(2rem, 4vw, 2.5rem);
  --text-heading-xl--line-height: 1.15;
  --text-heading-lg: clamp(1.5rem, 3vw, 2rem);
  --text-heading-lg--line-height: 1.2;
  --text-heading-md: clamp(1.25rem, 2.5vw, 1.5rem);
  --text-heading-md--line-height: 1.3;
  --text-heading-sm: 1.25rem;
  --text-heading-sm--line-height: 1.4;
  --text-body-lg: 1.125rem;
  --text-body-lg--line-height: 1.65;
  --text-body-md: 1rem;
  --text-body-md--line-height: 1.65;
  --text-body-sm: 0.875rem;
  --text-body-sm--line-height: 1.5;
  --text-label: 0.75rem;
  --text-label--line-height: 1.4;
  --radius-sm: 0.375rem;
  --radius-md: 0.625rem;
  --radius-lg: 1rem;
  --radius-xl: 1.5rem;
  --radius-full: 9999px;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
```

- [ ] **Step 2: Pindahkan base body dan tambahkan aturan interaksi**

Ganti blok `body` di luar `@theme` dengan:

```css
@layer base {
  body {
    background: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
  }

  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]),
  summary,
  label[for] {
    cursor: pointer;
  }

  button:disabled,
  [aria-disabled="true"] {
    cursor: not-allowed;
  }

  h1,
  h2,
  h3 {
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  ::before,
  ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 3: Build dan verifikasi token**

Run:

```bash
rm -rf .next out
bun run build
grep -rq '#6b756b' out/_next/static
grep -rq -- '--text-display-lg' out/_next/static
```

Expected: build PASS dan kedua grep lulus.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add m1 type scale and interaction base"
```

---

### Task 3: Navigation Model dan Active Path

**Files:**
- Create: `src/data/navigation.ts`
- Create: `src/lib/navigation.ts`
- Test: `src/lib/navigation.test.ts`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `NavItem`, `NAV_ITEMS`, dan `isActivePath(pathname: string, href: string): boolean`.

- [ ] **Step 1: Tulis test yang gagal**

Create `src/lib/navigation.test.ts`:

```ts
import { describe, expect, test } from "bun:test";

import { NAV_ITEMS } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

describe("NAV_ITEMS", () => {
  test("lists seven unique destinations with trailing slashes", () => {
    expect(NAV_ITEMS).toHaveLength(7);
    expect(new Set(NAV_ITEMS.map((item) => item.href)).size).toBe(7);

    for (const item of NAV_ITEMS) {
      expect(item.href.startsWith("/")).toBe(true);
      expect(item.href.endsWith("/")).toBe(true);
    }
  });
});

describe("isActivePath", () => {
  test("keeps Beranda active only at root", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/berita/", "/")).toBe(false);
  });

  test("matches exact section route with or without trailing slash", () => {
    expect(isActivePath("/tentang-kami/", "/tentang-kami/")).toBe(true);
    expect(isActivePath("/tentang-kami", "/tentang-kami/")).toBe(true);
  });

  test("keeps a section active on nested routes", () => {
    expect(isActivePath("/berita/2026/contoh/", "/berita/")).toBe(true);
  });

  test("does not match a different prefix", () => {
    expect(isActivePath("/berita-lain/", "/berita/")).toBe(false);
  });
});
```

- [ ] **Step 2: Jalankan test dan pastikan gagal**

Run:

```bash
bun test src/lib/navigation.test.ts
```

Expected: FAIL karena modul belum ada.

- [ ] **Step 3: Buat data navigasi**

Create `src/data/navigation.ts`:

```ts
export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami/" },
  { label: "Kegiatan", href: "/kegiatan/" },
  { label: "Berita", href: "/berita/" },
  { label: "Galeri", href: "/galeri/" },
  { label: "Spiritualitas", href: "/spiritualitas/" },
  { label: "Kontak", href: "/kontak/" },
] as const satisfies readonly NavItem[];
```

- [ ] **Step 4: Implementasikan `isActivePath`**

Create `src/lib/navigation.ts`:

```ts
function normalizePath(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function isActivePath(pathname: string, href: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(href);

  if (target === "/") {
    return current === "/";
  }

  return current === target || current.startsWith(target);
}
```

- [ ] **Step 5: Jalankan test dan typecheck**

Run:

```bash
bun test src/lib/navigation.test.ts
bun run typecheck
```

Expected: semua test PASS, typecheck PASS.

- [ ] **Step 6: Commit**

```bash
git add src/data/navigation.ts src/lib/navigation.ts src/lib/navigation.test.ts
git commit -m "feat: add navigation model and active path"
```

---

### Task 4: Route Stub dan Page Placeholder

**Files:**
- Create: `src/components/ui/container.tsx`
- Create: `src/components/ui/text-link.tsx`
- Create: `src/components/ui/page-placeholder.tsx`
- Create: `src/app/tentang-kami/page.tsx`
- Create: `src/app/kegiatan/page.tsx`
- Create: `src/app/berita/page.tsx`
- Create: `src/app/galeri/page.tsx`
- Create: `src/app/spiritualitas/page.tsx`
- Create: `src/app/kontak/page.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `Container`, `TextLink`, `PagePlaceholder`, tujuh route statis, dan `main#main-content`.

- [ ] **Step 1: Buat `Container`**

Create `src/components/ui/container.tsx`:

```tsx
import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Buat `TextLink`**

Create `src/components/ui/text-link.tsx`:

```tsx
import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "default" | "inverse";
  className?: string;
};

const base =
  "font-medium underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4";

const tones = {
  default:
    "text-omk-green decoration-omk-green/40 hover:text-omk-green-dark hover:decoration-omk-green-dark focus-visible:outline-omk-green",
  inverse:
    "text-surface-green decoration-white/40 hover:text-omk-yellow hover:decoration-omk-yellow focus-visible:outline-omk-yellow",
};

export function TextLink({
  href,
  children,
  tone = "default",
  className = "",
}: TextLinkProps) {
  const classes = `${base} ${tones[tone]} ${className}`.trim();

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
```

- [ ] **Step 3: Buat `PagePlaceholder`**

Create `src/components/ui/page-placeholder.tsx`:

```tsx
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

type PagePlaceholderProps = {
  title: string;
  message: string;
  action?: {
    label: string;
    href: string;
  };
};

export function PagePlaceholder({
  title,
  message,
  action,
}: PagePlaceholderProps) {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="max-w-2xl">
          <h1 className="font-display text-display-lg text-foreground">
            {title}
          </h1>
          <p className="mt-5 text-body-md text-muted">{message}</p>
          {action ? (
            <p className="mt-8">
              <TextLink href={action.href}>{action.label}</TextLink>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 4: Buat tujuh route stub**

Ganti `src/app/page.tsx` dengan:

```tsx
import { PagePlaceholder } from "@/components/ui/page-placeholder";

export default function Home() {
  return (
    <PagePlaceholder
      title="OMK Santo Yohanes Berchmans"
      message="Website komunitas sedang disiapkan. Sementara itu, ikuti kabar kegiatan di Instagram OMK Putussibau."
      action={{
        label: "Buka Instagram OMK Putussibau",
        href: "https://www.instagram.com/omkputussibau/",
      }}
    />
  );
}
```

Buat enam halaman dengan pola yang sama. Contoh `src/app/tentang-kami/page.tsx`:

```tsx
import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Tentang Kami",
};

export default function TentangKamiPage() {
  return (
    <PagePlaceholder
      title="Tentang Kami"
      message="Materi halaman ini sedang disiapkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
```

Ulangi untuk:

| File | `title` metadata dan `title` halaman |
| ---- | ------------------------------------ |
| `src/app/kegiatan/page.tsx` | `Kegiatan` |
| `src/app/berita/page.tsx` | `Berita` |
| `src/app/galeri/page.tsx` | `Galeri` |
| `src/app/spiritualitas/page.tsx` | `Spiritualitas` |
| `src/app/kontak/page.tsx` | `Kontak` |

Gunakan nama komponen `KegiatanPage`, `BeritaPage`, `GaleriPage`, `SpiritualitasPage`, dan `KontakPage`.

- [ ] **Step 5: Siapkan main target di layout**

Ubah `src/app/layout.tsx` pada bagian body menjadi:

```tsx
<body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
  <main
    id="main-content"
    tabIndex={-1}
    className="flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
  >
    {children}
  </main>
</body>
```

Header, skip link, dan footer ditambahkan pada Task 5 dan Task 6.

- [ ] **Step 6: Build dan verifikasi tujuh route**

Run:

```bash
rm -rf .next out
bun run build
test -f out/index.html
for route in tentang-kami kegiatan berita galeri spiritualitas kontak; do test -f "out/$route/index.html"; done
grep -q "Materi halaman ini sedang disiapkan." out/tentang-kami/index.html
```

Expected: build PASS dan semua file route ada.

- [ ] **Step 7: Commit**

```bash
git add src/app src/components/ui/container.tsx src/components/ui/text-link.tsx src/components/ui/page-placeholder.tsx
git commit -m "feat: add seven route stubs and page placeholder"
```

---

### Task 5: Header, Navigasi Desktop, dan Dialog Mobile

**Files:**
- Modify: `package.json`
- Modify: `bun.lock`
- Create: `src/components/ui/skip-link.tsx`
- Create: `src/components/ui/icon-button.tsx`
- Create: `src/components/layout/brand-mark.tsx`
- Create: `src/components/layout/nav-links.tsx`
- Create: `src/components/layout/desktop-nav.tsx`
- Create: `src/components/layout/mobile-menu.tsx`
- Create: `src/components/layout/site-header.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `isActivePath()`, `Container`, `TextLink`.
- Produces: header statis, nav desktop, dialog mobile, skip link, dan fokus awal keyboard.

- [ ] **Step 1: Pasang Lucide React**

Run:

```bash
bun add lucide-react@1.84.0
```

Expected: `package.json` dan `bun.lock` berubah.

- [ ] **Step 2: Buat `SkipLink`**

Create `src/components/ui/skip-link.tsx`:

```tsx
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-omk-yellow focus:px-4 focus:py-3 focus:text-body-sm focus:font-semibold focus:text-omk-green-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green-deep"
    >
      Lewati ke konten utama
    </a>
  );
}
```

- [ ] **Step 3: Buat `IconButton`**

Create `src/components/ui/icon-button.tsx`:

```tsx
import type { ReactNode } from "react";

type IconButtonProps = {
  label: string;
  onClick: () => void;
  children: ReactNode;
};

export function IconButton({ label, onClick, children }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex size-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-soft active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green"
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 4: Buat `BrandMark`**

Create `src/components/layout/brand-mark.tsx`:

```tsx
import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  onNavigate?: () => void;
};

export function BrandMark({ onNavigate }: BrandMarkProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="OMK Santo Yohanes Berchmans, Beranda"
      className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
    >
      <Image
        src="/assets/logo-128.png"
        alt=""
        width={56}
        height={56}
        priority
        className="size-12 shrink-0 lg:size-14"
      />
      <span className="min-w-0 text-sm leading-tight font-semibold text-foreground sm:text-[0.9375rem]">
        OMK Santo Yohanes Berchmans
      </span>
    </Link>
  );
}
```

- [ ] **Step 5: Buat `NavLinks`**

Create `src/components/layout/nav-links.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

type NavLinksProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function NavLinks({ variant, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const isDesktop = variant === "desktop";

  return (
    <ul className={isDesktop ? "flex items-center gap-5 xl:gap-7" : "flex flex-col"}>
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={
                isDesktop
                  ? `relative py-2 text-sm font-medium transition-colors duration-150 ease-out hover:text-omk-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-omk-green after:transition-opacity after:duration-150 ${
                      active
                        ? "text-omk-green after:opacity-100"
                        : "text-foreground after:opacity-0 hover:after:opacity-100"
                    }`
                  : `flex min-h-14 items-center border-b border-border text-lg font-medium transition-colors duration-150 ease-out hover:text-omk-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green ${
                      active
                        ? "text-omk-green shadow-[inset_0_-2px_0_var(--color-omk-green)]"
                        : "text-foreground"
                    }`
              }
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
```

- [ ] **Step 6: Buat `DesktopNav`**

Create `src/components/layout/desktop-nav.tsx`:

```tsx
import { NavLinks } from "@/components/layout/nav-links";

export function DesktopNav() {
  return (
    <nav aria-label="Navigasi utama" className="hidden lg:block">
      <NavLinks variant="desktop" />
    </nav>
  );
}
```

- [ ] **Step 7: Buat `MobileMenu`**

Create `src/components/layout/mobile-menu.tsx`:

```tsx
"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/layout/brand-mark";
import { NavLinks } from "@/components/layout/nav-links";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { TextLink } from "@/components/ui/text-link";

const TRIGGER_ID = "mobile-menu-trigger";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const handleClose = () => {
      setOpen(false);
      document.getElementById(TRIGGER_ID)?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktop = () => {
      if (desktop.matches) {
        dialogRef.current?.close();
      }
    };

    desktop.addEventListener("change", handleDesktop);
    return () => desktop.removeEventListener("change", handleDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        id={TRIGGER_ID}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={openMenu}
        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm font-semibold text-foreground transition-[transform,background-color] duration-150 ease-out hover:bg-surface-soft active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green lg:hidden"
      >
        Menu
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-background p-0 text-foreground backdrop:bg-omk-green-deep/50 lg:hidden"
      >
        <div className="flex min-h-dvh flex-col">
          <div className="border-b border-border bg-surface">
            <Container>
              <div className="flex min-h-16 items-center justify-between gap-4 py-3">
                <BrandMark onNavigate={closeMenu} />
                <IconButton label="Tutup menu" onClick={closeMenu}>
                  <X aria-hidden="true" className="size-5" />
                </IconButton>
              </div>
            </Container>
          </div>

          <Container>
            <div className="py-6">
              <h2 id="mobile-menu-title" className="sr-only">
                Menu
              </h2>
              <NavLinks variant="mobile" onNavigate={closeMenu} />
            </div>
          </Container>

          <div className="mt-auto border-t border-border">
            <Container>
              <div className="py-6">
                <TextLink href="https://www.instagram.com/omkputussibau/">
                  Instagram OMK Putussibau
                </TextLink>
              </div>
            </Container>
          </div>
        </div>
      </dialog>
    </>
  );
}
```

- [ ] **Step 8: Buat `SiteHeader`**

Create `src/components/layout/site-header.tsx`:

```tsx
import { BrandMark } from "@/components/layout/brand-mark";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4 py-3 lg:min-h-20">
          <BrandMark />
          <DesktopNav />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
```

- [ ] **Step 9: Tambahkan header dan skip link ke layout**

Ubah body di `src/app/layout.tsx` menjadi:

```tsx
<body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
  <SkipLink />
  <SiteHeader />
  <main
    id="main-content"
    tabIndex={-1}
    className="flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
  >
    {children}
  </main>
</body>
```

Tambahkan import `SkipLink` dan `SiteHeader`.

- [ ] **Step 10: Build dan uji keyboard di browser**

Run build:

```bash
bun run build
```

Buka `http://localhost:3000` pada 390px. Lakukan:

1. Tab pertama harus mencapai "Lewati ke konten utama"; Enter memindahkan fokus ke `main`.
2. Tekan "Menu"; dialog terbuka, fokus berada di dalam dialog.
3. Tab berputar di dalam dialog; Escape menutup; fokus kembali ke tombol "Menu".
4. Buka lagi, klik "Berita"; URL menjadi `/berita/` dan dialog tertutup.
5. Pada 1024px, nav desktop terlihat dan tombol Menu tidak terlihat.
6. Tidak ada error konsol.

Expected: semua langkah PASS.

- [ ] **Step 11: Commit**

```bash
git add package.json bun.lock src/app/layout.tsx src/components
git commit -m "feat: add site header and accessible mobile menu"
```

---

### Task 6: Footer

**Files:**
- Create: `src/components/layout/site-footer.tsx`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `Container`, `TextLink`.
- Produces: footer dengan identitas, lokasi, nav, Instagram, dan copyright.

- [ ] **Step 1: Buat `SiteFooter`**

Create `src/components/layout/site-footer.tsx`:

```tsx
import { Instagram } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { NAV_ITEMS } from "@/data/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-omk-yellow bg-omk-green-dark text-white">
      <Container>
        <div className="grid gap-10 py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-16">
          <div>
            <Link
              href="/"
              className="font-display text-2xl text-white transition-colors duration-150 ease-out hover:text-omk-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-yellow"
            >
              OMK Santo Yohanes Berchmans
            </Link>
            <p className="mt-3 max-w-sm text-body-sm text-surface-green">
              Putussibau, Kapuas Hulu, Kalimantan Barat
            </p>
            <p className="mt-6">
              <TextLink
                href="https://www.instagram.com/omkputussibau/"
                tone="inverse"
                className="inline-flex min-h-11 items-center gap-2"
              >
                <Instagram aria-hidden="true" className="size-4" />
                Instagram OMK Putussibau
              </TextLink>
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="text-body-sm font-semibold text-white">Halaman</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <TextLink
                    href={item.href}
                    tone="inverse"
                    className="flex min-h-11 items-center text-body-sm"
                  >
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-white/20 py-5 text-body-sm text-surface-green">
          © {year} OMK Santo Yohanes Berchmans
        </div>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 2: Tambahkan footer ke layout**

Tambahkan `<SiteFooter />` setelah `</main>` dan import yang sesuai di `src/app/layout.tsx`.

Body harus tetap `flex min-h-full flex-col`, dan `main` tetap `flex-1`.

- [ ] **Step 3: Verifikasi kontras dan build**

Run:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#EAF1E8" "#07500C"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFE901" "#07500C"
bun run build
```

Expected: kedua kontras PASS (8.44:1 dan 7.82:1), build PASS.

- [ ] **Step 4: Cek footer di browser**

Pada 390px dan 1440px:

1. Footer berada di bawah konten, bukan menutupi konten.
2. Tujuh tautan nav terlihat dan dapat diklik.
3. Instagram membuka URL resmi.
4. Tidak ada teks yang keluar dari container atau overflow.
5. Copyright menampilkan tahun berjalan.

Expected: semua PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/layout.tsx src/components/layout/site-footer.tsx
git commit -m "feat: add site footer"
```

---

### Task 7: QA, Antislop Delivery Gate, dan Detector

**Files:**
- Tidak ada file baru. Perbaikan kecil dilakukan pada file yang sudah ada jika gate menemukan FAIL.

**Interfaces:**
- Consumes: seluruh M1.
- Produces: bukti QA dan Delivery Gate PASS.

- [ ] **Step 1: Jalankan gate teknis**

Run:

```bash
bun run lint
bun run typecheck
bun test
rm -rf .next out
bun run build
```

Expected: semua PASS. `bun test` mencakup test site URL dan navigation.

- [ ] **Step 2: Verifikasi route dan tidak ada tautan mati**

Run:

```bash
test -f out/index.html
for route in tentang-kami kegiatan berita galeri spiritualitas kontak; do test -f "out/$route/index.html"; done
```

Buka setiap tautan nav dan footer di browser. Expected: tujuh route 200, tidak ada 404 internal.

- [ ] **Step 3: Uji matriks responsif**

Uji 320, 360, 390, 768, 1024, 1280, dan 1440px:

- Tidak ada horizontal overflow.
- Wordmark tidak menabrak tombol Menu.
- Nav desktop hanya tampil pada 1024px ke atas.
- Footer nav tetap terbaca dan target sentuh minimal 44px.
- H1 tidak terpotong.

Expected: semua PASS.

- [ ] **Step 4: Uji keyboard, fokus, dan dialog**

Uji dengan keyboard saja:

1. Tab pertama mencapai skip link.
2. Skip link memindahkan fokus ke main.
3. Setiap tautan nav memiliki focus ring yang terlihat.
4. Menu mobile: Enter membuka, Tab terkurung, Escape menutup, fokus kembali ke Menu.
5. `aria-current="page"` ada pada tautan aktif di `/berita/`.
6. Tidak ada `outline: none` tanpa pengganti.

Expected: semua PASS.

- [ ] **Step 5: Uji reduced motion dan kontras**

Emulasikan `prefers-reduced-motion: reduce`. Expected: tidak ada transisi/animasi yang berarti; dialog tetap dapat digunakan.

Jalankan:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#6B756B" "#FCFCF8"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFFFFF" "#07500C"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#FFE901" "#07500C"
```

Expected: semua PASS.

- [ ] **Step 6: Jalankan Impeccable detector**

Run:

```bash
/home/riot/.agents/skills/impeccable/scripts/impeccable detect --json src/app src/components
```

Expected: tidak ada temuan Critical. Temuan Minor dicatat, bukan diperbaiki tanpa persetujuan.

- [ ] **Step 7: Susun laporan Antislop Delivery Gate**

Tempel laporan PASS/FAIL di deskripsi PR, satu baris per item:

```text
Antislop Delivery Gate M1
R-02 PASS: tidak ada em dash di copy UI; dicek pada page.tsx, site-header, mobile-menu, site-footer.
R-03 PASS: 320, 360, 390, 768, 1024, 1280, 1440 tanpa overflow; target 44px.
R-17/R-18/R-36 PASS: tidak ada angka, testimoni, atau klaim rekaan.
R-23/R-38 PASS: hanya logo resmi, nama resmi, lokasi PRD, dan Instagram resmi.
R-24 PASS: tujuh tautan nav menuju tujuh route statis; tidak ada 404.
R-25 PASS: muted 4.66:1, footer 8.44:1, hover kuning 7.82:1.
R-26 PASS: Menu membuka dialog, X dan Escape menutup, semua tautan memiliki tujuan.
R-27 PASS: route stub memiliki empty state jujur dan aksi berikutnya.
R-32 PASS: skip link, Tab, Enter, Escape, focus visible, dan focus kembali.
R-35 PASS: build, click-through, keyboard, dan reduced motion diuji.
R-39 PASS: native button/a, accessible name, alt, cursor pointer, dan focus state.
R-40 PASS: logo 128px memiliki width/height; tidak ada media lain.
Purpose-Gate PASS: tanpa gradient, glass, glow, shadow dekoratif, pill, ikon dekoratif, atau animasi template.
Liveliness PASS: dial ENERGY 2 / RHYTHM 2 / MOTION 1; satu aksen kuning di footer; motif garis hijau.
```

Jika ada FAIL, perbaiki dulu, ulangi gate, lalu perbarui laporan.

- [ ] **Step 8: Commit perbaikan jika ada**

Jika gate mengubah file:

```bash
git add <file-yang berubah>
git commit -m "fix: pass m1 delivery gate"
```

Jika tidak ada perubahan, tidak perlu commit.

## Execution Handoff

Plan M1 selesai disimpan di `docs/implementation-plans/2026-11-30-m1-design-system-shell.md`. Review plan ini. Metode eksekusi: subagent-driven atau native. Rekomendasi **native**, karena M1 terdiri dari satu shell yang saling terkait, nilai token dan kelas visual dipakai lintas komponen, dan seluruh verifikasi UI perlu satu sesi browser yang sama.
