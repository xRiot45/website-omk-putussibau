# M3 - Tentang Kami dan Kontak Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun halaman Tentang Kami dan Kontak dari fakta yang sudah dikonfirmasi, dengan satu panel status materi yang jujur dan tanpa kanal kontak rekaan.

**Architecture:** Dua halaman editorial yang memakai `PageIntro`, `Container`, `TextLink`, dan `ButtonLink` dari M1/M2. `src/data/organization.ts` menjadi sumber tunggal nama, lokasi, deskripsi, dan Instagram. Materi C1 yang belum ada ditampilkan sebagai satu panel status, bukan enam section kosong.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS 4.3.3, Bun 1.4.0, Biome 2.4.2.

**Spec:** `docs/ROADMAP.md` M3, `docs/PRD.md` §6.3 dan §6.8, `docs/DESIGN.md` §9.2 dan §9.8.

## Design Read

Reading this as: two trust-building community pages, for OMK members and general visitors, in a Modern Catholic Editorial language, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

- Tentang Kami: identitas, fakta komunitas, dan satu panel status materi.
- Kontak: Instagram dan lokasi, tanpa formulir, peta, WhatsApp, atau alamat rekaan.
- Tipografi DM Serif Display untuk H1 dan angka besar, Inter untuk teks.
- Tidak ada kartu template berulang. Fakta identitas memakai definition list dan garis tipis.
- Tidak ada foto atau logo besar. Header sudah memegang logo.
- Tidak ada motion selain hover, focus, dan press.

### Wireframe Tentang Kami Desktop

```text
+--------------------------------------------------------------------------+
| [logo] OMK Santo Yohanes Berchmans      Beranda  Tentang  Kegiatan ...   |
+--------------------------------------------------------------------------+
|                                                                          |
|  Tentang Kami                                                            |
|  OMK Santo Yohanes Berchmans                                             |
|  Komunitas orang muda Katolik di Putussibau, Kapuas Hulu...              |
|                                                                          |
+--------------------------------------------------------------------------+
| Identitas komunitas        Nama       OMK Santo Yohanes Berchmans        |
|                            Lokasi     Putussibau, Kapuas Hulu...         |
|                            Instagram  @omkputussibau                     |
+--------------------------------------------------------------------------+
| Materi komunitas                                                         |
| Sejarah, visi dan misi, serta struktur pengurus belum tersedia...        |
| Hubungi Kami                                                             |
+--------------------------------------------------------------------------+
```

### Wireframe Kontak Desktop

```text
+--------------------------------------------------------------------------+
| [logo] OMK Santo Yohanes Berchmans      Beranda  Tentang  Kegiatan ...   |
+--------------------------------------------------------------------------+
|  Kontak                                                                  |
|  Hubungi OMK Santo Yohanes Berchmans melalui kanal resmi.                |
+--------------------------------------------------------------------------+
| Instagram                              Lokasi                            |
| @omkputussibau                         Putussibau, Kapuas Hulu...        |
| [Buka Instagram OMK Putussibau]                                          |
+--------------------------------------------------------------------------+
```

## Global Constraints

- Static export tetap: `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`.
- Tidak ada backend, database, CMS, API route, server action, formulir, peta, atau dependensi baru.
- Hanya fakta terkonfirmasi: nama, lokasi, deskripsi komunitas, dan Instagram resmi.
- Jangan membuat sejarah, visi, misi, nilai, struktur, alamat, nomor WhatsApp, email, jadwal, atau foto.
- Satu panel status materi di Tentang. Jangan membuat section kosong berulang.
- Kontak hanya Instagram dan lokasi. Tanpa formulir, WhatsApp, peta, atau tautan telepon.
- Jangan memakai em dash di copy UI.
- Jangan memakai ALL CAPS untuk label.
- Target sentuh minimal 44px. Fokus terlihat. Tidak ada overflow pada 320, 360, 390, 768, 1024, 1280, 1440px.
- Gate: `bun run lint`, `bun run typecheck`, `bun test`, `bun run build`.
- Antislop during aktif. Delivery Gate wajib PASS.

## Review Focus

- Tidak ada fakta organisasi rekaan. Cek copy Tentang dan Kontak terhadap PRD §2.2 dan TBD-002 sampai TBD-005. Verifikasi di Task 3, Task 4, dan Task 5.
- Panel materi tidak boleh berubah menjadi enam section kosong. Satu panel saja. Verifikasi di Task 3.
- Kontak tidak boleh memuat formulir, WhatsApp, peta, atau tautan telepon. Grep `<form>`, `wa.me`, `tel:`, dan `maps` di Task 5.
- Data nama, lokasi, dan Instagram harus konsisten setelah refactor `organization.ts`. Verifikasi di Task 2 dan Task 5.
- Kontras muted pada surface-soft gagal 4.32:1; body panel memakai `text-foreground`. Verifikasi di Task 3 dan Task 5.
- Semua CTA 44px dan menuju tujuan nyata. Verifikasi di Task 5.

## File Structure

| File | Tanggung jawab |
| ---- | -------------- |
| `src/data/organization.ts` | Sumber tunggal identitas dan Instagram |
| `src/components/ui/page-intro.tsx` | Eyebrow, H1, lead untuk halaman dalam |
| `src/app/tentang-kami/page.tsx` | Identitas dan panel status materi |
| `src/app/kontak/page.tsx` | Instagram dan lokasi |
| `src/data/home.ts` | Memakai `ORGANIZATION` |
| `src/components/layout/site-footer.tsx` | Memakai `ORGANIZATION` |
| `docs/DESIGN.md` | Aturan panel status materi |
| `docs/ROADMAP.md` | Keputusan dan scope M3 |

---

### Task 1: Sinkronisasi Dokumen M3

**Files:**
- Modify: `docs/DESIGN.md`
- Modify: `docs/ROADMAP.md`

**Interfaces:**
- Consumes: tidak ada.
- Produces: aturan panel status materi dan keputusan M3.

- [ ] **Step 1: Tambahkan aturan panel status ke DESIGN.md**

Di §9.2 setelah daftar urutan section, tambahkan:

```markdown
Jika sejarah, visi/misi, nilai, atau struktur belum disetujui, jangan membuat section kosong berulang. Tampilkan satu panel status materi yang menyebut bagian mana yang belum tersedia. Jangan mengisi panel dengan fakta rekaan. Logo besar tidak wajib; header sudah memuat logo.
```

- [ ] **Step 2: Tambahkan keputusan ROADMAP**

Tambahkan setelah `RM-022`:

```markdown
| RM-023 | M3 hanya menampilkan identitas terkonfirmasi dan satu panel status untuk materi C1 yang belum ada | Diskusi |
| RM-024 | Kontak hanya menampilkan Instagram dan lokasi; tanpa formulir, WhatsApp, peta, atau alamat | Diskusi |
| RM-025 | Tentang Kami tidak menampilkan logo besar sampai aset SVG resmi tersedia | Diskusi |
```

Ganti bullet pekerjaan M3 menjadi:

```markdown
- `src/data/organization.ts` sebagai sumber tunggal nama, lokasi, deskripsi, dan Instagram.
- Tentang Kami: intro, definition list identitas, dan satu panel status materi C1.
- Kontak: Instagram resmi dan lokasi, tanpa formulir, WhatsApp, peta, atau alamat.
- Refactor Beranda dan footer memakai data organisasi yang sama.
```

Ganti gate M3 menjadi:

```markdown
- Tidak ada sejarah, visi/misi, nilai, struktur, alamat, atau nomor yang belum dikonfirmasi.
- Tentang Kami menampilkan satu panel status materi, bukan section kosong berulang.
- Kontak hanya menampilkan Instagram dan lokasi.
- Tautan kontak dapat dibuka dan benar.
- Metadata dan struktur heading benar.
- Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, dan 1440px.
```

Ubah versi menjadi `1.5` dan tambahkan change log:

```markdown
| 1.5   | 2026-11-30 | M3: identitas terkonfirmasi, panel status C1, Kontak Instagram dan lokasi |
```

- [ ] **Step 3: Verifikasi dan commit**

Run:

```bash
grep -q "RM-023" docs/ROADMAP.md
grep -q "panel status materi" docs/DESIGN.md
bun run lint
git add docs/DESIGN.md docs/ROADMAP.md
git commit -m "docs: define M3 confirmed-content scope"
```

Expected: PASS.

---

### Task 2: Data Organisasi dan Konsistensi Beranda/Footer

**Files:**
- Create: `src/data/organization.ts`
- Modify: `src/data/home.ts`
- Modify: `src/components/layout/site-footer.tsx`

**Interfaces:**
- Consumes: tidak ada.
- Produces: `ORGANIZATION` dengan `name`, `description`, `location`, `shortLocation`, dan `instagram`.

- [ ] **Step 1: Buat data organisasi**

Create `src/data/organization.ts`:

```ts
export const ORGANIZATION = {
  name: "OMK Santo Yohanes Berchmans",
  description:
    "Komunitas orang muda Katolik di Putussibau, Kapuas Hulu, Kalimantan Barat.",
  location: "Putussibau, Kapuas Hulu, Kalimantan Barat",
  shortLocation: "Putussibau, Kapuas Hulu",
  instagram: {
    handle: "@omkputussibau",
    url: "https://www.instagram.com/omkputussibau/",
  },
} as const;
```

- [ ] **Step 2: Pakai data organisasi di Beranda**

Di `src/data/home.ts`, import `ORGANIZATION` dan ganti nilai duplikat:

```ts
import { ORGANIZATION } from "@/data/organization";
```

Ganti `hero.eyebrow` menjadi `ORGANIZATION.shortLocation`, `hero.title` menjadi `ORGANIZATION.name`, `hero.description` menjadi `ORGANIZATION.description`, dan `closing.action.href` menjadi `ORGANIZATION.instagram.url`.

- [ ] **Step 3: Pakai data organisasi di footer**

Di `src/components/layout/site-footer.tsx`, import `ORGANIZATION` dan ganti:

- Nama footer menjadi `ORGANIZATION.name`.
- Lokasi footer menjadi `ORGANIZATION.location`.
- Link Instagram menjadi `ORGANIZATION.instagram.url`.
- Teks link Instagram tetap `Instagram OMK Putussibau`.

- [ ] **Step 4: Build dan cek tidak ada duplikasi literal**

Run:

```bash
bun run typecheck
bun run build
grep -R "https://www.instagram.com/omkputussibau/" src | wc -l
```

Expected: typecheck/build PASS; URL Instagram hanya muncul di `src/data/organization.ts`.

- [ ] **Step 5: Commit**

```bash
git add src/data/organization.ts src/data/home.ts src/components/layout/site-footer.tsx
git commit -m "refactor: centralize organization data"
```

---

### Task 3: Page Intro dan Halaman Tentang Kami

**Files:**
- Create: `src/components/ui/page-intro.tsx`
- Modify: `src/app/tentang-kami/page.tsx`

**Interfaces:**
- Consumes: `ORGANIZATION`, `Container`, `TextLink`, `PageIntro`.
- Produces: `PageIntro({ eyebrow, title, lead })` dan halaman Tentang Kami.

- [ ] **Step 1: Buat `PageIntro`**

Create `src/components/ui/page-intro.tsx`:

```tsx
import { Container } from "@/components/ui/container";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  lead: string;
};

export function PageIntro({ eyebrow, title, lead }: PageIntroProps) {
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-body-sm font-medium text-omk-green">{eyebrow}</p>
          <h1 className="mt-3 font-display text-display-lg text-foreground">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-muted">{lead}</p>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Bangun halaman Tentang Kami**

Ganti `src/app/tentang-kami/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { TextLink } from "@/components/ui/text-link";
import { ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "Tentang Kami",
};

export default function TentangKamiPage() {
  return (
    <>
      <PageIntro
        eyebrow="Tentang Kami"
        title={ORGANIZATION.name}
        lead={ORGANIZATION.description}
      />

      <section className="border-t border-border py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
            <h2 className="font-display text-heading-lg text-foreground">
              Identitas komunitas
            </h2>

            <dl className="divide-y divide-border border-t border-border lg:border-t-0">
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">Nama</dt>
                <dd className="text-body-md text-foreground">
                  {ORGANIZATION.name}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">Lokasi</dt>
                <dd className="text-body-md text-foreground">
                  {ORGANIZATION.location}
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">
                  Instagram
                </dt>
                <dd className="text-body-md text-foreground">
                  <TextLink href={ORGANIZATION.instagram.url}>
                    {ORGANIZATION.instagram.handle}
                  </TextLink>
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="max-w-2xl rounded-lg border border-border bg-surface-soft p-6 sm:p-8">
            <h2 className="font-display text-heading-md text-foreground">
              Materi komunitas
            </h2>
            <p className="mt-3 text-body-md text-foreground">
              Sejarah, visi dan misi, serta struktur pengurus belum tersedia
              untuk publikasi.
            </p>
            <p className="mt-4">
              <TextLink
                href="/kontak/"
                className="inline-flex min-h-11 items-center"
              >
                Hubungi Kami
              </TextLink>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 3: Build dan verifikasi tidak ada fakta rekaan**

Run:

```bash
bun run typecheck
bun run build
grep -q "Identitas komunitas" out/tentang-kami/index.html
grep -q "belum tersedia untuk publikasi" out/tentang-kami/index.html
if grep -q "Visi kami" out/tentang-kami/index.html; then exit 1; fi
if grep -q "Didirikan" out/tentang-kami/index.html; then exit 1; fi
```

Expected: PASS; hanya fakta terkonfirmasi dan satu panel status.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/page-intro.tsx src/app/tentang-kami/page.tsx
git commit -m "feat: add about page with confirmed content"
```

---

### Task 4: Halaman Kontak

**Files:**
- Modify: `src/app/kontak/page.tsx`

**Interfaces:**
- Consumes: `ORGANIZATION`, `PageIntro`, `ButtonLink`, `Container`.
- Produces: halaman Kontak dengan Instagram dan lokasi.

- [ ] **Step 1: Bangun halaman Kontak**

Ganti `src/app/kontak/page.tsx` dengan:

```tsx
import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "Kontak",
};

export default function KontakPage() {
  return (
    <>
      <PageIntro
        eyebrow="Kontak"
        title="Hubungi Kami"
        lead="Hubungi OMK Santo Yohanes Berchmans melalui kanal resmi komunitas."
      />

      <section className="border-t border-border py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="font-display text-heading-lg text-foreground">
                Instagram
              </h2>
              <p className="mt-3 font-display text-heading-md text-omk-green">
                {ORGANIZATION.instagram.handle}
              </p>
              <p className="mt-3 max-w-md text-body-md text-foreground">
                Kabar kegiatan dan dokumentasi terbaru dibagikan melalui
                Instagram resmi OMK Putussibau.
              </p>
              <div className="mt-6">
                <ButtonLink
                  href={ORGANIZATION.instagram.url}
                  variant="primary"
                >
                  Buka Instagram OMK Putussibau
                </ButtonLink>
              </div>
            </div>

            <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
              <h2 className="font-display text-heading-lg text-foreground">
                Lokasi
              </h2>
              <p className="mt-3 max-w-md text-body-md text-foreground">
                {ORGANIZATION.location}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
```

- [ ] **Step 2: Build dan cek larangan**

Run:

```bash
bun run typecheck
bun run build
grep -q "@omkputussibau" out/kontak/index.html
grep -q "Putussibau, Kapuas Hulu, Kalimantan Barat" out/kontak/index.html
if grep -q "<form" out/kontak/index.html; then exit 1; fi
if grep -Eq "wa\.me|tel:|maps|google.com/maps" out/kontak/index.html; then exit 1; fi
```

Expected: PASS; hanya Instagram dan lokasi.

- [ ] **Step 3: Commit**

```bash
git add src/app/kontak/page.tsx
git commit -m "feat: add contact page with instagram and location"
```

---

### Task 5: QA, Antislop Delivery Gate, dan Detector

**Files:**
- Tidak ada file baru. Perbaiki file terkait jika gate menemukan FAIL.

**Interfaces:**
- Consumes: seluruh M3.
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

Expected: 10 test PASS; build PASS; seluruh route statis.

- [ ] **Step 2: Uji matriks responsif**

Uji 320, 360, 390, 768, 1024, 1280, 1440px untuk `/tentang-kami/` dan `/kontak/`:

- Tidak ada overflow horizontal.
- H1 dan lead tidak terpotong.
- Definition list tidak bertabrakan.
- Panel status materi tetap terbaca.
- Dua kolom Kontak menjadi satu kolom di mobile.
- Tombol Instagram 44px.

Expected: semua PASS.

- [ ] **Step 3: Uji fakta dan larangan**

Run:

```bash
if grep -Eq "wa\.me|tel:|mailto:|<form|google.com/maps" out/tentang-kami/index.html out/kontak/index.html; then exit 1; fi
if grep -q "Bertumbuh dalam Iman" out/tentang-kami/index.html out/kontak/index.html; then exit 1; fi
```

Baca manual copy Tentang dan Kontak terhadap PRD §2.2. Expected: hanya nama, lokasi, deskripsi, Instagram, dan status materi.

- [ ] **Step 4: Uji keyboard, kontras, dan reduced motion**

- Tab mencapai skip link, nav, link Instagram, tombol Instagram, dan link Hubungi Kami.
- Focus ring terlihat di background terang dan hijau.
- Target sentuh minimal 44px.
- Jalankan:

```bash
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#263426" "#F2F4ED"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#016C0B" "#FCFCF8"
python3 /home/riot/.agents/skills/antislop-human/contrast-check.py "#EAF1E8" "#07500C"
```

- Emulasikan `prefers-reduced-motion: reduce`; tidak ada animasi non-esensial.

Expected: PASS.

- [ ] **Step 5: Jalankan Impeccable detector**

Run:

```bash
/home/riot/.agents/skills/impeccable/scripts/impeccable detect --json src/app src/components
```

Expected: `[]` atau hanya temuan Minor yang dicatat.

- [ ] **Step 6: Susun laporan Antislop Delivery Gate**

```text
Antislop Delivery Gate M3
R-02 PASS: tidak ada em dash di copy UI.
R-03 PASS: 320-1440 tanpa overflow; target 44px.
R-17/R-18/R-36 PASS: tidak ada angka, testimoni, atau klaim rekaan.
R-23/R-38 PASS: tidak ada logo besar, foto, peta, atau kanal baru.
R-24 PASS: CTA menuju route dan Instagram resmi.
R-25 PASS: foreground 11.82:1; hijau pada off-white 6.48:1; footer 8.44:1.
R-26 PASS: link Instagram dan Hubungi Kami berfungsi.
R-27 PASS: satu panel status materi, bukan section kosong berulang.
R-32 PASS: keyboard, focus visible, skip link.
R-35 PASS: build, click-through, responsif, reduced motion diuji.
R-39 PASS: definition list, heading, link native, alt tidak diperlukan.
R-40 PASS: tidak ada media baru atau script pihak ketiga.
Purpose-Gate PASS: tanpa gradient, glass, glow, shadow dekoratif, pill, ikon dekoratif.
Liveliness PASS: dial ENERGY 2 / RHYTHM 2 / MOTION 1; tipografi editorial dan satu panel status.
```

Jika ada FAIL, perbaiki, ulangi gate, perbarui laporan.

- [ ] **Step 7: Commit perbaikan jika ada**

```bash
git add <file-yang-berubah>
git commit -m "fix: pass m3 delivery gate"
```

## Execution Handoff

Plan M3 disimpan di `docs/implementation-plans/2026-11-30-m3-tentang-kontak.md`. Belum ada kode yang diubah. Review plan ini. Rekomendasi eksekusi **native** karena dua halaman berbagi data organisasi dan perlu satu sesi verifikasi browser. Tunggu arahan sebelum implementasi.
