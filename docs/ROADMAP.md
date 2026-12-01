---
project: Website OMK Santo Yohanes Berchmans Putussibau
doc_type: Roadmap Pengerjaan dan Peluncuran
version: "1.8"
status: Disetujui
language: id
companion_docs: [PRD.md, DESIGN.md]
source_of_truth_for: urutan pengerjaan, gate konten, dan kriteria peluncuran
---

# ROADMAP — Website OMK Santo Yohanes Berchmans Putussibau

## 0. Ringkasan

Roadmap ini menerjemahkan `PRD.md` dan `DESIGN.md` menjadi urutan milestone yang dapat dikerjakan, gate konten yang harus dilewati sebelum publikasi, dan kriteria peluncuran. Fokus MVP adalah website statis tanpa backend, database, CMS, autentikasi, atau dashboard admin. Pasca-MVP direncanakan terpisah dan tidak boleh dikerjakan tanpa revisi PRD.

Urutan ringkas:

```text
Konten   C0 ── C1 ── C2 ── C3 ───────── C4
Teknis   M0 ── M1 ── M2 ── M3 ── M4 ── M5 ── M6 ── M7
```

- **M0–M7** adalah milestone MVP.
- **C0–C4** adalah track konten yang berjalan paralel dan menjadi prasyarat peluncuran.
- **P1–P5** adalah fase pasca-MVP.

## 1. Keputusan Roadmap

| ID     | Keputusan                                                                 | Sumber  |
| ------ | ------------------------------------------------------------------------- | ------- |
| RM-001 | Cakupan dokumen: MVP dan roadmap pasca-rilis rinci                        | Diskusi |
| RM-002 | Konten artikel dan renungan memakai data TypeScript, bukan MDX            | Diskusi |
| RM-003 | Hosting produksi: Vercel, tetap dengan `output: "export"`                 | Diskusi |
| RM-004 | Peluncuran bertahap; halaman tanpa materi resmi memakai empty state jujur | Diskusi |
| RM-005 | Pencarian lokal (FR-013) masuk pasca-MVP                                  | Diskusi |
| RM-006 | Roadmap memakai milestone dan estimasi relatif, tanpa tanggal kalender    | Diskusi |
| RM-007 | Spiritualitas memiliki route detail `/spiritualitas/[slug]`               | Diskusi |
| RM-008 | Galeri memakai satu halaman `/galeri` dengan filter album                 | Diskusi |
| RM-009 | Struktur milestone: hybrid (fondasi, slice per halaman, hardening)        | Diskusi |
| RM-010 | Ambang konten peluncuran: paket seimbang (lihat Bagian 7)                 | Diskusi |
| RM-011 | Gambar dipra-optimasi; Next Image dipakai dengan `unoptimized`            | Teknis  |
| RM-012 | Validasi konten lewat skrip build, tanpa framework test tambahan          | Teknis  |
| RM-013 | PRD perlu revisi sebelum route spiritualitas detail diimplementasikan     | Dokumen |
| RM-014 | Validator konten `check:content` dibuat di M4, bukan M0                   | Diskusi |
| RM-015 | Preview dan uji Vercel dipindahkan ke M7; M0 ditutup dengan verifikasi static server lokal | Diskusi |
| RM-016 | M1 memakai tujuh route stub agar seluruh tautan nav memiliki tujuan | Diskusi |
| RM-017 | M1 hanya membuat komponen yang dipakai; Button penuh, Badge, dan SectionHeading ditunda | Diskusi |
| RM-018 | Header statis tanpa CTA; menu mobile memakai dialog layar penuh | Diskusi |
| RM-019 | Token `muted` diubah ke `#6B756B` agar lolos WCAG AA | Teknis |
| RM-020 | Hero M2 memakai foto Jembatan Kapuas berlisensi CC BY-SA 3.0 sebagai ilustrasi wilayah, bukan dokumentasi OMK | Diskusi |
| RM-021 | M2 hanya membangun section yang punya konten; preview kegiatan, berita, galeri, dan spiritualitas ditunda ke M4/M5 | Diskusi |
| RM-022 | Hero memakai nama resmi dan deskripsi faktual; slogan usulan tidak dipakai | Diskusi |
| RM-023 | M3 hanya menampilkan identitas terkonfirmasi dan satu panel status untuk materi C1 yang belum ada | Diskusi |
| RM-024 | Kontak hanya menampilkan Instagram dan lokasi; tanpa formulir, WhatsApp, peta, atau alamat | Diskusi |
| RM-025 | Tentang Kami tidak menampilkan logo besar sampai aset SVG resmi tersedia | Diskusi |
| RM-026 | M4 memakai satu pengumuman faktual tentang status website agar detail route statis dapat dibangun | Diskusi |
| RM-027 | Kartu berita dan kegiatan tidak memakai gambar sampai foto dokumentasi disetujui | Diskusi |
| RM-028 | Kategori berita dan kegiatan memakai daftar persis dari PRD | Diskusi |
| RM-029 | Kegiatan tidak memiliki halaman detail; tautan opsional menuju berita, album, atau Instagram | Diskusi |
| RM-030 | M5 memakai filter album saja; tahun dan kategori album menjadi metadata; kategori album memakai daftar kegiatan PRD | Diskusi |
| RM-031 | Foto hanya dirender bila `consent: true`; album terbit wajib punya minimal satu foto berizin; file pending disimpan di luar `public/` | Diskusi |
| RM-032 | Detail renungan ditunda sampai ada renungan terbit yang sudah ditinjau, karena static export menolak `generateStaticParams` kosong | Diskusi |
| RM-033 | Kategori renungan memakai jenis konten PRD: Renungan, Refleksi iman, Inspirasi Kitab Suci, Doa orang muda, Pengenalan Santo Yohanes Berchmans | Diskusi |
| RM-034 | Tanpa C3, Galeri dan Spiritualitas menampilkan empty state; tidak ada placeholder foto atau renungan | Diskusi |
| RM-035 | Lightbox galeri memakai `dialog` native tanpa dependensi baru | Teknis |
| RM-036 | Setiap foto galeri punya `id` unik per album untuk key stabil dan posisi lightbox | Teknis |
| RM-037 | OG default memakai foto Jembatan Kapuas berlisensi CC BY-SA 3.0, crop 1200x630, dengan kredit Lookmie | Diskusi |
| RM-038 | Canonical memakai `getSiteUrl()`; build lokal boleh localhost, produksi memakai env atau host Vercel | Diskusi |
| RM-039 | JSON-LD M6 hanya Organization, WebSite, dan BreadcrumbList; tanpa Article untuk pengumuman meta | Diskusi |
| RM-040 | Lighthouse M6 diukur dengan `serve` dan xvfb; target mobile homepage minimal 90 | Teknis |
| RM-041 | Hero memakai WebP pra-optimasi; JPG asli dipertahankan untuk OG; `logo.png` dipindah ke `docs/assets/` | Teknis |
| RM-042 | `sitemap.ts` dan `robots.ts` memakai `export const dynamic = "force-static"` untuk static export | Teknis |

## 2. Kondisi Awal Repositori

| Aspek         | Kondisi saat ini                                                            | Implikasi                                                                              |
| ------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Framework     | Next.js 16.4.6, App Router, React 19.3                                      | Versi baru; baca dokumentasi lokal `node_modules/next/dist/docs/` sebelum menulis kode |
| Bahasa        | TypeScript                                                                  | Sesuai DEC-009                                                                         |
| Styling       | Tailwind CSS 4.3.3 via Turbopack                                            | Token `@theme` di DESIGN cocok dengan versi ini                                        |
| Lint/format   | Biome 2.4.2                                                                 | Pertahankan sebagai alat utama                                                         |
| Konfigurasi   | `cacheComponents`, `partialPrefetching`, `experimental.agentFeedback` aktif | Kompatibilitas dengan static export wajib diverifikasi di M0                           |
| Halaman       | Masih scaffold `create-next-app` dengan font Geist                          | Diganti total                                                                          |
| Aset          | `public/assets/logo-128.png` tersedia; sumber `logo.png` di `docs/assets/` | SVG dan favicon simbol belum ada                                                       |
| Dependensi    | Belum ada Lucide React, MDX, atau alat test                                 | Tambah hanya saat milestone membutuhkannya                                             |
| Static export | Belum dikonfigurasi                                                         | Target utama M0                                                                        |
| Deployment    | Belum ada proyek Vercel                                                     | Dibuat di M0 untuk preview                                                             |
| Dokumen       | `docs/PRD.md` dan `docs/DESIGN.md` ada, belum di-commit                     | Commit bersama roadmap                                                                 |

## 3. Prinsip Kerja

1. **Scope guard.** Tidak ada backend, database, CMS, autentikasi, CRUD, dashboard admin, API route, server action, atau formulir penyimpan data pada MVP.
2. **Konten nyata atau empty state.** Jangan mengarang sejarah, visi/misi, struktur, kontak, jadwal, atau foto. Materi yang belum disetujui tidak tampil sebagai fakta.
3. **Static-first.** Semua halaman dihasilkan saat build. Tidak ada ketergantungan server runtime.
4. **Mobile-first.** Setiap slice diuji pada 360px sebelum dianggap selesai.
5. **Gate per milestone.** Milestone selesai hanya jika build, lint, typecheck, unit test, validasi konten bila relevan, dan review preview lulus.
6. **Preview sebagai alat persetujuan.** Setiap perubahan konten diverifikasi lewat preview Vercel sebelum merge.
7. **Estimasi relatif.** S/M/L bukan tanggal. Kalibrasi ulang setelah M0.
8. **Perubahan kebutuhan lewat PRD.** Fitur baru tidak dikerjakan langsung; PRD direvisi lebih dulu.

## 4. Peta Dependensi

| Milestone                | Prasyarat teknis      | Prasyarat konten             | Memblokir       |
| ------------------------ | --------------------- | ---------------------------- | --------------- |
| M0 Fondasi               | —                     | —                            | Semua milestone |
| M1 Design system         | M0                    | C0 aset dasar                | M2–M5           |
| M2 Beranda               | M1                    | C0, C1 copy hero             | M6              |
| M3 Tentang, Kontak       | M1                    | C1 materi organisasi         | M6              |
| M4 Kegiatan, Berita      | M1, M4 validator      | C2 artikel dan kegiatan      | M5, M6          |
| M5 Galeri, Spiritualitas | M1, M4 layout artikel | C3 foto berizin dan renungan | M6              |
| M6 Hardening             | M2–M5                 | Konten mendekati final       | M7              |
| M7 Peluncuran            | M6                    | C4 persetujuan akhir         | —               |

Jalur kritis peluncuran adalah **C1 → M3**, **C2 → M4**, **C3 → M5**, dan **C4 → M7**. Engineering boleh maju dengan empty state; peluncuran tidak boleh mendahului gate konten.

## 5. Track Konten

Track ini dimiliki pengurus OMK dan peninjau konten rohani, dengan pengelola teknis sebagai penerima materi.

| ID  | Fokus                | Isi minimum                                                                                                 | Gate selesai                                                                       | Memengaruhi |
| --- | -------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------- |
| C0  | Aset dan izin        | Logo final, favicon simbol (jika ada), foto hero, kandidat foto section dan galeri, catatan izin dan kredit | Daftar aset disetujui; foto tanpa izin tidak masuk `public/`                       | M1, M2, M5  |
| C1  | Materi organisasi    | Nama, sejarah, makna nama pelindung, visi/misi, nilai, struktur pengurus, kontak, lokasi, keputusan slogan  | Persetujuan tertulis pengurus; TBD-002 s.d. TBD-005 dan TBD-010 selesai            | M2, M3      |
| C2  | Artikel dan kegiatan | 3 berita (1 unggulan), 3 kegiatan, tanggal, kategori, foto                                                  | Nama, tanggal, lokasi, dan pihak terkait diperiksa                                 | M4          |
| C3  | Galeri dan renungan  | 1 album dengan 6 foto berizin, 2 renungan                                                                   | Izin foto terdokumentasi; renungan ditinjau pihak berwenang                        | M5          |
| C4  | Review akhir         | Seluruh halaman produksi dalam preview                                                                      | Pengurus menyetujui tampilan dan isi; audit izin foto, termasuk anak di bawah umur | M7          |

Aturan track konten:

- Materi mentah tidak boleh langsung masuk repositori tanpa seleksi.
- Setiap foto galeri memiliki `alt`, kredit bila perlu, dan status izin.
- Renungan menyimpan peninjau dan tanggal tinjauan.
- Slogan dan copy hero tidak dipublikasikan sebagai slogan resmi sebelum disetujui.
- Perubahan konten setelah peluncuran mengikuti alur: materi → PR → preview → persetujuan → merge → deploy.

## 6. Milestone MVP

Skala estimasi: **S** = satu sesi fokus, **M** = beberapa sesi, **L** = pekerjaan besar dengan beberapa subbagian dan review.

### M0 — Fondasi Teknis dan Validasi Static Export

**Estimasi:** S–M
**Tujuan:** membuktikan bahwa stack yang terpasang dapat menghasilkan website statis di Vercel sebelum halaman dibangun.

**Pekerjaan:**

- Konfigurasi `output: "export"`, `trailingSlash: true`, dan `images.unoptimized: true`.
- Verifikasi kompatibilitas `cacheComponents` dan `partialPrefetching` dengan static export. Jika konflik, matikan `cacheComponents`; situs ini tidak membutuhkannya.
- Ganti scaffold: `lang="id"`, metadata dasar, hapus halaman dan font contoh.
- Pasang token warna, radius, dan spacing DESIGN di `globals.css` dengan `@theme`.
- Pasang DM Serif Display dan Inter melalui `next/font`, self-hosted saat build.
- Buat struktur `src/components`, `src/content`, `src/data`, `src/lib`.
- Tambah skrip `typecheck` dan `test`; validator konten dibuat bersama model data di M4.
- Tunda koneksi Vercel ke M7; verifikasi hasil export dengan static server lokal.
- Tetapkan aturan gambar: WebP/AVIF, dimensi eksplisit, target internal hero ≤ 300 KB dan gambar bawah fold ≤ 150 KB.

**Gate selesai:**

- `bun run lint`, `bun run typecheck`, `bun test`, dan `bun run build` lulus.
- Folder `out/` berisi HTML untuk halaman uji.
- Static server lokal menyajikan `/` 200, logo 200, dan route tidak ada 404.
- Preview Vercel dan uji deployment ditunda ke M7 (RM-015).
- Tidak ada fitur server, route handler, server action, atau image optimizer server.
- Token dan font tampil benar di halaman uji.
- Revisi PRD untuk format konten TypeScript dan hosting Vercel dicatat.

**Status:** Selesai 2026-11-30. Verifikasi lokal lulus; preview Vercel ditunda ke M7.

**Risiko:** `vercel.json` (`framework: null`, `outputDirectory: out`) belum diuji sampai M7; siapkan fallback static host jika preset gagal.

---

### M1 — Design System dan Shell

**Estimasi:** M
**Tujuan:** menyediakan komponen dasar dan navigasi yang stabil sebelum halaman banyak dibangun.

**Pekerjaan:**

- Komponen yang dipakai shell: `Container`, `TextLink`, `PagePlaceholder`, `IconButton`, `SkipLink`; `Button` penuh, `Badge`, dan `SectionHeading` ditunda ke milestone yang memakainya.
- Navbar desktop dan menu mobile dengan `aria-expanded`, `aria-controls`, Escape, fokus terkelola, dan penutupan saat navigasi.
- Footer hijau gelap sesuai DESIGN.
- Logo PNG dipakai apa adanya; ajukan SVG resmi dan favicon simbol.
- Pasang Lucide React untuk ikon.
- State hover, focus-visible, active, disabled; baseline `prefers-reduced-motion`.
- Layout shell: header, main, footer, skip link.
- Tujuh route stub dengan empty state jujur agar nav tidak menuju 404.

**Gate selesai:**

- Tujuh route utama ada sebagai stub jujur dan seluruh tautan nav menuju halaman yang ada.
- Menu mobile dapat dibuka dan ditutup dengan keyboard, Escape, dan tombol tutup; fokus kembali ke pemicu.
- Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, dan 1440px.
- Logo tidak diubah proporsi atau warnanya.
- Semua kontrol memiliki accessible name.

**Prasyarat konten:** C0 untuk logo dan favicon.

---

### M2 — Beranda

**Estimasi:** M
**Tujuan:** menyelesaikan halaman pertama secara utuh sebagai acuan visual dan teknis.

**Pekerjaan:**

- Hero dua kolom: nama resmi, lokasi, deskripsi faktual, CTA, dan foto wilayah berlisensi.
- Section pengenalan komunitas dengan fakta yang sudah dikonfirmasi.
- CTA penutup ke Instagram resmi.
- Kredit foto di footer dan `docs/ASSET-CREDITS.md`.
- Preview kegiatan, berita, galeri, dan spiritualitas ditunda sampai data tersedia.

**Gate selesai:**

- Identitas komunitas terlihat tanpa menggulir.
- Hero menampilkan foto berlisensi dengan kredit yang benar.
- Copy tidak memuat slogan atau fakta yang belum disetujui.
- CTA menuju Tentang Kami, Kegiatan, dan Instagram resmi.
- Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, dan 1440px.
- Metadata halaman tersedia.

**Prasyarat konten:** C0, C1 untuk copy hero dan nilai komunitas.

---

### M3 — Tentang Kami dan Kontak

**Estimasi:** S–M
**Tujuan:** menyediakan halaman identitas dan kanal komunikasi tanpa fakta rekaan.

**Pekerjaan:**

- `src/data/organization.ts` sebagai sumber tunggal nama, lokasi, deskripsi, dan Instagram.
- Tentang Kami: intro, definition list identitas, dan satu panel status materi C1.
- Kontak: Instagram resmi dan lokasi, tanpa formulir, WhatsApp, peta, atau alamat.
- Refactor Beranda dan footer memakai data organisasi yang sama.

**Gate selesai:**

- Tidak ada sejarah, visi/misi, nilai, struktur, alamat, atau nomor yang belum dikonfirmasi.
- Tentang Kami menampilkan satu panel status materi, bukan section kosong berulang.
- Kontak hanya menampilkan Instagram dan lokasi.
- Tautan kontak dapat dibuka dan benar.
- Metadata dan struktur heading benar.
- Tidak ada overflow horizontal pada 320, 360, 390, 768, 1024, 1280, dan 1440px.

**Prasyarat konten:** C1.

---

### M4 — Kegiatan, Berita, dan Detail Berita

**Estimasi:** L
**Tujuan:** menyediakan koleksi konten utama dengan model data tervalidasi.

**Pekerjaan:**

- Model data TypeScript untuk berita dan kegiatan, dengan cover opsional.
- Validator konten: slug unik, tanggal valid, kategori dikenal, body valid, cover ada bila diisi, artikel draf tidak tampil.
- `check:content` berjalan sebelum `next build`.
- Halaman Kegiatan: intro, filter kategori, grid, empty state. Kegiatan awal kosong.
- Halaman Berita: artikel unggulan, filter kategori, grid.
- Satu pengumuman faktual tentang status website sebagai artikel awal.
- Detail berita: route statis, breadcrumb, metadata, body, berbagi, artikel terkait.
- Tanpa gambar kartu, search, pagination, atau detail kegiatan.

**Gate selesai:**

- Artikel draf tidak muncul di halaman publik.
- Halaman detail berita dihasilkan statis dari data.
- Filter bekerja dengan keyboard dan hanya menampilkan kategori yang punya data.
- Berbagi berfungsi atau fallback terlihat.
- Validator konten berjalan sebelum build dan menolak data tidak valid.
- Kegiatan kosong menampilkan empty state, bukan data rekaan.

**Prasyarat konten:** C2 untuk isi peluncuran; pengembangan boleh memakai data uji yang ditandai.

---

### M5 — Galeri dan Spiritualitas

**Estimasi:** L
**Tujuan:** menyelesaikan arsip visual dan konten pembinaan iman.

**Pekerjaan:**

- Model galeri: album, tahun, kategori, foto dengan `src`, `alt`, `width`, `height`, `caption?`, `credit?`, `consent`.
- Halaman Galeri: intro, filter album, grid 2/3/4 kolom, empty state sampai C3.
- Lightbox memakai `dialog` native: nama aksesibel, tutup, sebelumnya/berikutnya, Escape, panah kiri/kanan, scroll terkunci, fokus dikembalikan.
- Foto dengan `consent: false` tidak dirender; album terbit wajib punya minimal satu foto berizin.
- Model renungan: `title`, `slug`, `date`, `category`, `excerpt`, `cover?`, `author`, `reviewedBy`, `reviewedAt`, `published`, `body`.
- Halaman Spiritualitas: intro, daftar renungan, filter kategori bila data cukup, empty state sampai C3.
- Detail renungan memakai layout artikel berita; route statis ditunda sampai ada renungan terbit yang sudah ditinjau.
- Review konten dicatat di metadata.

**Gate selesai:**

- Lightbox dapat digunakan sepenuhnya dengan keyboard, diuji dengan fixture sementara.
- Tidak ada foto tanpa consent atau tanpa alt text.
- Renungan terbit wajib punya `reviewedBy` dan `reviewedAt`.
- Galeri dan Spiritualitas kosong menampilkan empty state.
- Detail renungan statis dan metadata benar setelah C3 tersedia.

**Prasyarat konten:** C3.

---

### M6 — Hardening SEO, Aksesibilitas, dan Performa

**Estimasi:** M
**Tujuan:** memenuhi AC PRD dan checklist DESIGN sebelum peluncuran.

**Pekerjaan:**

- Metadata unik per halaman, canonical, Open Graph 1200x630, dan Twitter card.
- `sitemap.ts` dan `robots.ts` dengan `force-static`; hasilnya ada di `out/`.
- Halaman 404 berbahasa Indonesia dengan noindex.
- Structured data Organization, WebSite, dan BreadcrumbList saja.
- Audit heading, alt text, kontras, focus-visible, target sentuh, reduced motion, dan tautan.
- Optimasi hero ke WebP, dimensi eksplisit, lazy loading, prioritas LCP.
- Uji Lighthouse mobile homepage minimal 90 dengan `serve` dan xvfb.
- Uji responsif 320, 360, 390, 768, 1024, 1280, 1440px.
- Pastikan pencarian tidak tampil karena belum diimplementasikan.

**Gate selesai:**

- AC-001 sampai AC-006 terpenuhi dengan bukti pengujian.
- Sitemap dan `robots.txt` benar di hasil build.
- 404 mengembalikan status 404 dan noindex.
- OG image 1200x630 dengan kredit.
- Lighthouse Performance mobile homepage minimal 90.
- Tidak ada error konsol yang menghalangi penggunaan.
- Tidak ada overflow horizontal atau elemen utama terpotong.

---

### M7 — Peluncuran

**Estimasi:** S
**Tujuan:** merilis website produksi dan menyerahkan alur pembaruan konten.

**Pekerjaan:**

- Konfigurasi proyek Vercel: Framework Preset **Other**, `outputDirectory: out`, system environment variables aktif, dan `NEXT_PUBLIC_SITE_URL`.
- Deploy preview pertama dan verifikasi `/` 200, logo 200, route tidak ada 404, serta tidak ada Vercel Function.
- Deploy produksi Vercel dengan environment yang benar.
- Periksa ketentuan paket Vercel yang dipakai sebelum produksi. Jika tidak layak, gunakan fallback hosting statis dan catat keputusannya.
- Hubungkan domain resmi jika TBD-001 sudah diputuskan; jika belum, gunakan domain Vercel sementara.
- Uji produksi: beranda, seluruh halaman, detail berita, detail renungan, lightbox, tautan sosial, 404, sitemap, robots.
- Pastikan preview deployment tidak diindeks.
- Perbarui `README.md`: struktur konten, alur PR, aturan gambar, deployment, rollback.
- Latihan perubahan konten: edit → PR → preview → setujui → merge → deploy.
- Dokumentasikan rollback Vercel.

**Gate selesai:**

- Checklist Bagian 7 lulus.
- Preview Vercel lulus uji 200/404 dan tidak membuat Vercel Function.
- Pengurus menyetujui hasil produksi.
- Domain atau URL sementara tercatat.
- Alur pembaruan konten diuji oleh pengelola.

## 7. Gate Peluncuran

Peluncuran hanya dilakukan jika seluruh item berikut terpenuhi.

### 7.1 Kriteria PRD

- [ ] AC-001 Identitas: nama konsisten, logo utuh, tidak ada fakta belum terkonfirmasi.
- [ ] AC-002 Navigasi: semua halaman utama dapat diakses, tidak ada tautan internal rusak.
- [ ] AC-003 Konten: berita, kegiatan, galeri, lightbox, dan detail berfungsi; konten draf tidak tampil.
- [ ] AC-004 Responsivitas: mobile dan desktop dapat digunakan tanpa elemen terpotong.
- [ ] AC-005 Static website: build produksi berhasil dan disajikan static hosting.
- [ ] AC-006 SEO dan aksesibilitas: metadata, sitemap, robots, alt text, keyboard, heading semantik.

### 7.2 Ambang Konten

Usulan yang disetujui untuk gate peluncuran:

- [ ] 3 berita terpublikasi, 1 di antaranya unggulan.
- [ ] 3 kegiatan dengan data yang tersedia.
- [ ] 1 album galeri dengan 6 foto berizin.
- [ ] 2 renungan yang sudah ditinjau.
- [ ] Tentang Kami memuat identitas dan sejarah singkat yang disetujui; section lain boleh disembunyikan.
- [ ] Kontak memuat Instagram resmi; WhatsApp dan lokasi hanya jika disetujui.

### 7.3 Operasional

- [ ] Izin foto terdokumentasi, termasuk anak di bawah umur.
- [ ] Kredit foto tersedia bila diperlukan.
- [ ] Domain diputuskan atau URL sementara disetujui.
- [ ] Ketentuan paket hosting diperiksa.
- [ ] Lighthouse Performance minimal 90.
- [ ] Rollback diuji.
- [ ] README dan alur konten diserahkan.

## 8. Pasca-MVP

Fase ini **tidak dikerjakan** sebelum MVP stabil dan PRD direvisi. Urutan berdasarkan manfaat dan biaya.

### P1 — Pencarian Artikel Lokal (FR-013)

**Estimasi:** M
**Masuk ketika:** jumlah artikel membuat filter kategori tidak lagi cukup, atau pengurus meminta.

- Indeks dibangun saat build dari koleksi berita dan renungan.
- Pencarian client-side, tanpa request backend.
- Empty state, jumlah hasil, tombol hapus query.
- Tidak ada pencarian jika indeks belum siap.
- Gate: hasil relevan untuk judul dan ringkasan; bundle tetap wajar.

### P2 — Analitik Ramah Privasi

**Estimasi:** S
**Masuk ketika:** pengurus ingin mengukur kunjungan tanpa pelacakan invasif.

- Pilih satu: Vercel Web Analytics, Plausible, atau Umami self-hosted.
- Tanpa cookie iklan dan tanpa data pribadi.
- Perbarui catatan privasi di website.
- Gate: metrik dasar terbaca; tidak ada penurunan performa berarti.

### P3 — Halaman Wilayah (TBD-009)

**Estimasi:** M
**Masuk ketika:** komunitas memiliki materi per wilayah/stasi yang cukup dan disetujui.

- PRD direvisi lebih dulu: sitemap, konten, dan kriteria penerimaan.
- Struktur mengikuti pola halaman konten yang sudah ada.
- Gate: tidak ada wilayah yang ditampilkan tanpa data resmi.

### P4 — Evaluasi CMS

**Estimasi:** L (evaluasi dan proof of concept)
**Masuk ketika:** frekuensi pembaruan konten membuat alur Git menyulitkan pengurus.

- Bandingkan tiga opsi: tetap Git, CMS berbasis Git (misalnya Decap), atau headless CMS.
- Kriteria: biaya, autentikasi, keamanan, izin edit, media, dan kesesuaian static export.
- Revisi PRD wajib sebelum implementasi karena DEC-004 sampai DEC-007 berubah.
- Gate: keputusan tertulis, bukan implementasi langsung.

### P5 — Peningkatan Kondisional

Tidak dijadwalkan. Masing-masing memerlukan revisi PRD dan bukti kebutuhan.

- Route album terpisah `/galeri/[album]` jika tautan per album dibutuhkan.
- Pagination statis jika artikel melewati sekitar 20 item.
- RSS jika ada permintaan nyata.
- Structured data lanjutan setelah fakta organisasi lengkap.

## 9. Risiko dan Mitigasi

| Risiko                                                  | Dampak                              | Mitigasi                                                                      | Titik periksa |
| ------------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------- | ------------- |
| Static export tidak kompatibel dengan `cacheComponents` | Build gagal                         | Verifikasi M0; matikan `cacheComponents` bila perlu                           | M0            |
| Image optimizer Next tidak tersedia                     | Gambar berat atau rusak             | Pra-optimasi WebP/AVIF, `unoptimized`, dimensi eksplisit                      | M0, M6        |
| Ketentuan paket Vercel tidak sesuai                     | Peluncuran tertunda                 | Periksa sebelum produksi; siapkan fallback Cloudflare Pages atau GitHub Pages | M7            |
| Materi konten terlambat                                 | Peluncuran tertunda                 | Track C paralel, empty state, preview untuk persetujuan                       | C1–C4         |
| Foto tanpa izin atau anak di bawah umur                 | Risiko privasi                      | Field `consent`, seleksi C0, audit C4                                         | C0, C3, C4    |
| Logo hanya PNG                                          | Favicon dan tampilan tajam terbatas | Minta SVG dan simbol favicon; jangan potong otomatis                          | C0, M1        |
| Informasi organisasi berubah                            | Konten usang                        | Tinjauan berkala; tanggal tinjauan di data                                    | C4            |
| Scope creep fitur                                       | MVP molor                           | Scope guard; fitur baru lewat revisi PRD                                      | Semua         |
| Konten draf bocor ke produksi                           | Publikasi belum disetujui           | `published` filter, validator, cek preview                                    | M4, M6        |
| Regresi aksesibilitas                                   | AC gagal                            | Checklist per milestone, bukan hanya M6                                       | M1–M6         |

## 10. Definisi Selesai dan QA

### 10.1 Definisi selesai per milestone

1. Lingkup sesuai PRD dan DESIGN; tidak ada fitur tambahan.
2. `bun run lint`, `bun run typecheck`, `bun test`, dan `bun run build` lulus.
3. Responsif pada 360, 390, 768, 1024, 1280, dan 1440px.
4. Navigasi keyboard dan focus-visible berfungsi.
5. Tidak ada error konsol yang menghalangi penggunaan.
6. Preview Vercel ditinjau.
7. Gate konten terkait terpenuhi atau empty state disetujui.
8. Dokumen diperbarui bila ada keputusan baru.

### 10.2 Matriks QA minimum

| Area          | Uji                                               |
| ------------- | ------------------------------------------------- |
| Build         | Lint, typecheck, unit test, build export; validasi konten di M4 |
| Responsif     | Enam lebar viewport; tanpa overflow horizontal    |
| Keyboard      | Navigasi, menu mobile, filter, lightbox, berbagi  |
| Aksesibilitas | Heading, alt text, kontras, focus, reduced motion |
| Konten        | Fakta disetujui, tanggal, nama, kredit, izin foto |
| SEO           | Metadata, canonical, OG, sitemap, robots, 404     |
| Performa      | Lighthouse mobile minimal 90                      |
| Deployment    | Preview dan produksi; rollback                    |

## 11. Pemetaan TBD

| TBD                                | Dampak                    | Diselesaikan di                                 |
| ---------------------------------- | ------------------------- | ----------------------------------------------- |
| TBD-001 Domain resmi               | URL produksi dan metadata | M7                                              |
| TBD-002 Sejarah dan makna nama     | Halaman Tentang           | C1, M3                                          |
| TBD-003 Visi dan misi              | Halaman Tentang           | C1, M3                                          |
| TBD-004 Struktur pengurus          | Halaman Tentang           | C1, M3                                          |
| TBD-005 WhatsApp publik            | Halaman Kontak            | C1, M3                                          |
| TBD-006 Konten dan jadwal kegiatan | Halaman Kegiatan          | C2, M4                                          |
| TBD-007 Izin dokumentasi           | Galeri dan foto section   | C0, C3, C4                                      |
| TBD-008 Hosting final              | Deployment                | Selesai: Vercel, dengan pemeriksaan paket di M7 |
| TBD-009 Halaman wilayah            | Pasca-MVP                 | P3                                              |
| TBD-010 Slogan resmi               | Hero dan copy             | C1, M2                                          |
| TBD-D01 Logo SVG                   | Navbar, favicon           | C0, M1                                          |
| TBD-D02 Font final                 | Tipografi                 | M0, M1                                          |
| TBD-D03 Slogan hero                | Copy Beranda              | C1, M2                                          |
| TBD-D04 Foto hero                  | Beranda                   | C0, M2                                          |
| TBD-D05 Foto section               | Beranda sampai Galeri     | C0, M2–M5                                       |
| TBD-D06 Kontak dan lokasi          | Halaman Kontak            | C1, M3                                          |
| TBD-D07 Sejarah, visi, misi        | Halaman Tentang           | C1, M3                                          |
| TBD-D08 Persetujuan foto           | Galeri dan section        | C0, C3, C4                                      |

## 12. Perubahan Dokumen yang Diperlukan

| Dokumen      | Perubahan                                                               | Waktu         |
| ------------ | ----------------------------------------------------------------------- | ------------- |
| `PRD.md`     | Tambah route `/spiritualitas/[slug]` di sitemap dan spesifikasi halaman | Sebelum M5    |
| `PRD.md`     | Catat format konten TypeScript dan hosting Vercel                       | M0            |
| `PRD.md`     | Perbarui status TBD-008                                                 | M0            |
| `DESIGN.md`  | Konfirmasi detail spiritualitas dan galeri satu halaman                 | Sebelum M5    |
| `README.md`  | Alur konten, build, deploy, rollback                                    | M7            |
| `ROADMAP.md` | Catat keputusan dan perubahan urutan                                    | Berkelanjutan |

## 13. Langkah Berikutnya

1. Commit `PRD.md`, `DESIGN.md`, dan `ROADMAP.md`.
2. Mulai C0: inventaris aset dan izin.
3. Mulai M0: konfigurasi static export dan preview Vercel.

## 14. Catatan Perubahan

| Versi | Tanggal    | Perubahan                                                                      |
| ----- | ---------- | ------------------------------------------------------------------------------ |
| 1.0   | 2026-11-30 | Versi awal disetujui, berdasarkan PRD v1.0, DESIGN v1.0, dan keputusan diskusi |
| 1.1   | 2026-11-30 | Validator konten dipindahkan ke M4; gate M0 memakai `bun test`              |
| 1.2   | 2026-11-30 | M0 selesai dengan verifikasi lokal; preview Vercel dipindahkan ke M7        |
| 1.3   | 2026-11-30 | M1: route stub, header statis, dialog mobile, scope komponen, token muted AA |
| 1.4   | 2026-11-30 | M2: hero faktual, foto wilayah berlisensi, section berbasis konten tersedia |
| 1.5   | 2026-11-30 | M3: identitas terkonfirmasi, panel status C1, Kontak Instagram dan lokasi |
| 1.6   | 2026-12-01 | M4: model konten tervalidasi, satu pengumuman faktual, filter, detail berita statis |
| 1.7   | 2026-12-01 | M5: model galeri dan renungan tervalidasi, lightbox native, empty state sampai C3, detail renungan ditunda |
| 1.8   | 2026-12-01 | M6: metadata, canonical, OG, sitemap, robots, 404, JSON-LD, audit aksesibilitas dan performa |
| 1.9   | 2026-12-01 | M7: Berita/Renungan dihapus, Visi/Misi contoh, Santo Yohanes Berchmans, kutipan Alkitab |

## 15. M7: Pratinjau Sinematik

- Scope: landing satu halaman, Tentang + Visi/Misi contoh, section Santo Yohanes Berchmans, 3 kegiatan, galeri, kutipan Alkitab, dan 404 baru.
- Berita dan Renungan dihapus dari build karena situs statis belum punya CMS/CRUD. Keduanya ditunda sampai ada CMS.
- Route lama dihapus; navigasi menjadi anchor.
- Seluruh halaman `noindex, nofollow`; `robots.txt` menolak semua crawler; sitemap dihapus.
- Framer Motion untuk hero, pinned activities, dan parallax gambar. Quote statis agar terbaca tanpa JavaScript.
- Portrait Santo memakai Rijksmuseum CC0. Visi/Misi adalah contoh berlabel.
- Mobile dan `prefers-reduced-motion` memakai layout stacked statis.
- Sebelum peluncuran produksi: ganti Visi/Misi dan konten contoh, hapus label pratinjau, aktifkan indexing, dan pulihkan metadata produksi.
