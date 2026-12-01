---
project: Website OMK Santo Yohanes Berchmans Putussibau
doc_type: Design System dan Spesifikasi UI
version: "1.0"
status: Superseded untuk pratinjau oleh DESIGN-PREVIEW.md
language: id
parent_doc: PRD.md v1.0
framework: Next.js App Router
programming_language: TypeScript
styling: Tailwind CSS
ui_approach: Komponen internal, tanpa UI component library eksternal
source_of_truth_for: sistem visual, layout, komponen, interaksi, dan aturan UI
---

# DESIGN — Website OMK Santo Yohanes Berchmans Putussibau

> **Catatan pratinjau:** dokumen ini adalah sistem visual v1.0 untuk situs produksi. Untuk landing sinematik pratinjau, lihat `DESIGN-PREVIEW.md`. Dokumen ini dipertahankan sebagai riwayat dan tidak lagi menjadi sumber kebenaran visual untuk pratinjau.

> Dokumen ini menerjemahkan kebutuhan produk di `PRD.md` menjadi arahan visual, sistem desain, tata letak halaman, perilaku responsif, dan spesifikasi interaksi. **Jika ada konflik kebutuhan produk, `PRD.md` menjadi sumber kebenaran.**

## Daftar Isi

0. [Ringkasan Cepat dan Instruksi untuk AI Agent](#0-ringkasan-cepat-dan-instruksi-untuk-ai-agent)
1. [Tujuan dan Dasar Desain](#1-tujuan-dan-dasar-desain)
2. [Identitas Visual: Konsep, Logo, dan Warna](#2-identitas-visual-konsep-logo-dan-warna)
3. [Tipografi](#3-tipografi)
4. [Layout, Grid, dan Spacing](#4-layout-grid-dan-spacing)
5. [Breakpoint dan Perilaku Responsif](#5-breakpoint-dan-perilaku-responsif)
6. [Penggunaan Logo dan Aset Visual](#6-penggunaan-logo-dan-aset-visual)
7. [Sistem Navigasi](#7-sistem-navigasi)
8. [Spesifikasi Komponen UI Internal](#8-spesifikasi-komponen-ui-internal)
9. [Spesifikasi Desain per Halaman](#9-spesifikasi-desain-per-halaman)
10. [Interaksi, State, dan Motion](#10-interaksi-state-dan-motion)
11. [Aksesibilitas Visual dan Interaksi](#11-aksesibilitas-visual-dan-interaksi)
12. [Panduan Implementasi Next.js dan Tailwind CSS](#12-panduan-implementasi-nextjs-dan-tailwind-css)
13. [Konten, Copywriting, dan Editorial UI](#13-konten-copywriting-dan-editorial-ui)
14. [SEO dan Metadata Visual](#14-seo-dan-metadata-visual)
15. [Checklist QA Desain](#15-checklist-qa-desain)
16. [Keputusan Desain (DS)](#16-keputusan-desain-ds)
17. [Hal yang Masih Memerlukan Konfirmasi (TBD-D)](#17-hal-yang-masih-memerlukan-konfirmasi-tbd-d)
18. [Hubungan dengan Dokumen Lain](#18-hubungan-dengan-dokumen-lain)

---

## 0. Ringkasan Cepat dan Instruksi untuk AI Agent

### 0.1 Ringkasan dalam satu paragraf

Konsep visual **Modern Catholic Editorial — Green Identity**: hangat, muda, bersih, humanis, berbasis dokumentasi asli komunitas. Hijau (`#016C0B`) adalah warna identitas utama, kuning sebagai aksen, merah/biru/cokelat dipakai terbatas. Tipografi: DM Serif Display (display) dan Inter (body/UI). Mobile-first, container terpusat, grid responsif, semua komponen dibuat internal dengan React, TypeScript, dan Tailwind CSS. Tanpa fitur backend, CMS, CRUD, autentikasi, database, atau dashboard admin.

### 0.2 Aturan wajib bagi AI agent

**Lakukan:**

1. Baca `PRD.md` dan `DESIGN.md` secara utuh sebelum mengerjakan UI.
2. Perlakukan PRD sebagai sumber kebenaran **kebutuhan produk**, dan DESIGN sebagai sumber kebenaran **visual dan perilaku UI**.
3. Buat komponen UI internal dengan React, TypeScript, dan Tailwind CSS.
4. Pertahankan logo dan warna identitas.
5. Pastikan setiap kontrol interaktif benar-benar berfungsi.
6. Prioritaskan aksesibilitas, performa, dan mobile-first.
7. Gunakan Server Components secara default; Client Components hanya saat diperlukan.
8. Pertahankan kompatibilitas dengan target static export.
9. Gunakan placeholder hanya pada lingkungan pengembangan dan tandai dengan jelas.
10. Jika desain membutuhkan informasi yang belum tersedia, tandai sebagai TBD dan minta materi yang benar.

**Jangan:**

1. Menambahkan fitur yang tidak diminta atau bertentangan dengan PRD.
2. Membuat backend, database, CMS, CRUD, dashboard admin, atau autentikasi.
3. Menggunakan UI component library eksternal.
4. Membuat informasi komunitas, dokumentasi, atau foto palsu.
5. Mengarang informasi yang belum dikonfirmasi (sejarah, visi/misi, jadwal, alamat, kontak, struktur pengurus).

**Jika terjadi konflik antar dokumen:** jangan mengambil keputusan arsitektur besar secara sepihak. Ajukan klarifikasi.

### 0.3 Konvensi ID

| Awalan                         | Arti                                   | Lokasi                                                      |
| ------------------------------ | -------------------------------------- | ----------------------------------------------------------- |
| `DS-xxx`                       | Keputusan desain yang sudah ditetapkan | [Bagian 16](#16-keputusan-desain-ds)                        |
| `TBD-Dxx`                      | Hal desain yang masih perlu konfirmasi | [Bagian 17](#17-hal-yang-masih-memerlukan-konfirmasi-tbd-d) |
| `FR-xxx`, `DEC-xxx`, `TBD-xxx` | ID dari `PRD.md`                       | `PRD.md`                                                    |

### 0.4 Token inti (rujukan cepat)

| Kategori             | Token                                                                    |
| -------------------- | ------------------------------------------------------------------------ |
| Warna utama          | `omk-green` `#016C0B`                                                    |
| Aksen                | `omk-yellow` `#FFE901`, `omk-red` `#D40000`                              |
| Pendukung (terbatas) | `omk-blue` `#0647CA`, `omk-brown` `#98500E`                              |
| Latar / teks         | `background` `#FCFCF8` / `foreground` `#263426`                          |
| Font                 | `--font-display` DM Serif Display, `--font-sans` Inter                   |
| Spacing              | Kelipatan 4px                                                            |
| Breakpoint           | Baseline Tailwind (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536) |

Tabel lengkap ada di Bagian 2 sampai 5.

---

## 1. Tujuan dan Dasar Desain

### 1.1 Tujuan dokumen

`DESIGN.md` menjadi panduan implementasi antarmuka website bagi desainer, developer, dan AI agent. Dokumen ini menetapkan:

- Arah visual dan karakter desain.
- Palet warna dan design tokens.
- Tipografi.
- Sistem layout, grid, spacing, dan breakpoint.
- Aturan penggunaan logo dan fotografi.
- Struktur visual setiap halaman.
- Spesifikasi komponen UI internal.
- Perilaku interaksi dan state.
- Prinsip responsivitas dan aksesibilitas.
- Pedoman motion dan animasi.
- Aturan implementasi UI dengan Next.js dan Tailwind CSS.

Dokumen ini **tidak** menambahkan fitur backend, CMS, CRUD, autentikasi, database, atau dashboard admin.

### 1.2 Identitas produk

| Aspek             | Informasi                                                    |
| ----------------- | ------------------------------------------------------------ |
| Nama komunitas    | OMK Santo Yohanes Berchmans                                  |
| Lokasi            | Putussibau, Kapuas Hulu, Kalimantan Barat                    |
| Target pengunjung | Anggota OMK, umat Katolik, dan masyarakat umum               |
| Media sosial      | <https://www.instagram.com/omkputussibau/>                   |
| Aset tersedia     | Logo, foto, dan dokumentasi komunitas yang dimiliki pengguna |

### 1.3 Halaman yang wajib dirancang

Beranda, Tentang Kami, Kegiatan, Berita, Detail berita, Galeri, Spiritualitas, Kontak.

Halaman `/wilayah/` hanya opsi masa depan dan **tidak** termasuk rancangan MVP sampai konten serta kebutuhannya dikonfirmasi.

---

## 2. Identitas Visual: Konsep, Logo, dan Warna

### 2.1 Konsep visual

**Modern Catholic Editorial — Green Identity.** Website menggabungkan karakter editorial modern dengan identitas warna logo komunitas. Hasil desain harus terasa:

- Hangat dan bersahabat.
- Muda, tetapi tidak kekanak-kanakan.
- Berakar pada identitas Katolik.
- Bersih dan mudah dibaca.
- Humanis dan berorientasi pada dokumentasi nyata.
- Modern tanpa terlihat seperti template dashboard atau website korporat generik.

### 2.2 Prinsip desain utama

| #   | Prinsip                                | Penjelasan                                                                |
| --- | -------------------------------------- | ------------------------------------------------------------------------- |
| 1   | Identitas lebih dahulu                 | Logo dan warna komunitas menjadi dasar visual.                            |
| 2   | Konten lebih penting daripada dekorasi | Ruang kosong, hierarki, dan keterbacaan diutamakan.                       |
| 3   | Fotografi autentik                     | Dokumentasi asli komunitas menjadi sumber visual utama.                   |
| 4   | Hijau sebagai jangkar visual           | Warna lain digunakan secara terukur.                                      |
| 5   | Editorial, bukan dashboard             | Komposisi editorial: headline kuat, foto besar, section dengan ritme.     |
| 6   | Mobile-first                           | Seluruh keputusan layout harus bekerja pada layar ponsel terlebih dahulu. |
| 7   | Konsisten                              | Komponen, jarak, warna, dan perilaku tidak dibuat berbeda tanpa alasan.   |

### 2.3 Sumber identitas visual (logo)

Logo resmi yang diberikan pengguna adalah referensi utama. Logo menampilkan: lingkaran merah, bidang kuning, segitiga hijau, salib cokelat, tiga cincin kuning, dan tulisan OMK berwarna biru.

Bentuk, proporsi, susunan simbol, dan warna logo **tidak boleh diubah** saat digunakan di website.

### 2.4 Palet warna

> Kode warna adalah nilai representatif yang diperkirakan dari gambar logo. Nilai ini **bukan** standar warna resmi yang telah disahkan komunitas.

**Warna identitas**

| Token            | Hex       | Peran                                     |
| ---------------- | --------- | ----------------------------------------- |
| `omk-green`      | `#016C0B` | Primary brand                             |
| `omk-green-dark` | `#07500C` | Hover, footer, heading pada bidang terang |
| `omk-green-deep` | `#123D19` | Teks/permukaan gelap bernuansa hijau      |
| `omk-yellow`     | `#FFE901` | Accent dan highlight                      |
| `omk-red`        | `#D40000` | Aksen sekunder dan penanda penting        |
| `omk-blue`       | `#0647CA` | Aksen pendukung yang jarang digunakan     |
| `omk-brown`      | `#98500E` | Aksen pendukung yang jarang digunakan     |

**Warna netral**

| Token           | Hex       | Peran                     |
| --------------- | --------- | ------------------------- |
| `background`    | `#FCFCF8` | Latar halaman utama       |
| `surface`       | `#FFFFFF` | Kartu dan permukaan utama |
| `surface-soft`  | `#F2F4ED` | Section alternatif        |
| `surface-green` | `#EAF1E8` | Highlight lembut          |
| `foreground`    | `#263426` | Teks utama                |
| `muted`         | `#6B756B` | Teks sekunder             |
| `border`        | `#E2E8DE` | Border dan divider        |
| `border-strong` | `#C8D3C5` | Border dengan penekanan   |
| `white`         | `#FFFFFF` | Teks pada latar gelap     |

### 2.5 Proporsi warna

Panduan komposisi awal pada keseluruhan halaman (bukan batas matematis yang harus dipenuhi setiap halaman):

| Kelompok | Proporsi | Isi                                                        |
| -------- | -------- | ---------------------------------------------------------- |
| Netral   | 65–75%   | Background, surface, ruang kosong                          |
| Hijau    | 15–25%   | Identitas, heading tertentu, tombol utama, section penutup |
| Aksen    | 5–10%    | Kuning, merah, biru, atau cokelat                          |

### 2.6 Aturan penggunaan warna

| Warna            | Gunakan untuk                                                                                                  | Hindari                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Hijau            | Warna utama tombol; tautan utama; heading atau eyebrow tertentu; footer dan section CTA; elemen aktif navigasi | —                                                                             |
| Kuning           | Highlight kecil; garis dekoratif; penanda visual pada hero; aksen CTA di atas background hijau                 | Teks berukuran kecil di atas putih                                            |
| Merah            | Label atau kategori penting jika relevan; penanda visual terbatas                                              | Warna tombol utama global                                                     |
| Biru dan cokelat | Pemakaian selektif                                                                                             | Menjadi warna dominan; ditambahkan ke setiap section hanya karena ada di logo |
| Netral           | Dasar keterbacaan, dengan kontras yang memadai antara teks dan background                                      | —                                                                             |

### 2.7 Kombinasi warna yang diutamakan

| Background | Foreground | Penggunaan                   |
| ---------- | ---------- | ---------------------------- |
| `#FCFCF8`  | `#263426`  | Teks utama                   |
| `#FFFFFF`  | `#263426`  | Kartu                        |
| `#F2F4ED`  | `#263426`  | Section alternatif           |
| `#016C0B`  | `#FFFFFF`  | Tombol dan section hijau     |
| `#07500C`  | `#FFFFFF`  | Footer                       |
| `#FFE901`  | `#123D19`  | Tombol aksen di bidang hijau |

**Larangan:** jangan gunakan teks putih di atas kuning, atau teks kuning di atas putih, untuk informasi penting.

---

## 3. Tipografi

### 3.1 Pasangan font (usulan, lihat `TBD-D02`)

| Peran       | Font             | Karakter                                                         |
| ----------- | ---------------- | ---------------------------------------------------------------- |
| Display     | DM Serif Display | Nuansa editorial, humanis, berkarakter                           |
| Body dan UI | Inter            | Menjaga navigasi, metadata, paragraf, dan kontrol UI tetap jelas |

Jika font eksternal menambah beban atau tidak tersedia, gunakan fallback sistem yang sesuai.

### 3.2 Font stack

```css
--font-display: "DM Serif Display", Georgia, serif;
--font-sans: "Inter", Arial, sans-serif;
```

### 3.3 Skala tipografi

Ukuran adalah panduan awal untuk desktop. Terapkan ukuran yang lebih kecil secara responsif pada mobile.

| Token        | Ukuran | Weight  | Penggunaan                 |
| ------------ | ------ | ------- | -------------------------- |
| `display-xl` | 64px   | 400     | Headline hero desktop      |
| `display-lg` | 52px   | 400     | Headline halaman           |
| `heading-xl` | 40px   | 400–600 | Judul section utama        |
| `heading-lg` | 32px   | 400–600 | Judul section              |
| `heading-md` | 24px   | 500–600 | Judul kartu besar          |
| `heading-sm` | 20px   | 600     | Judul kartu                |
| `body-lg`    | 18px   | 400     | Intro dan lead             |
| `body-md`    | 16px   | 400     | Paragraf utama             |
| `body-sm`    | 14px   | 400     | Metadata dan teks sekunder |
| `label`      | 12px   | 600     | Eyebrow dan label          |

### 3.4 Line height dan panjang teks

| Elemen   | Line height |
| -------- | ----------- |
| Headline | 1.05–1.2    |
| Heading  | 1.15–1.3    |
| Body     | 1.55–1.75   |
| Label    | 1.3–1.5     |

- Lebar paragraf artikel idealnya sekitar 60–75 karakter per baris pada desktop.
- Hindari paragraf yang terlalu lebar atau terlalu rapat.

### 3.5 Aturan editorial tipografi

- Gunakan sentence case, bukan seluruh teks huruf kapital.
- Huruf kapital penuh hanya untuk label pendek atau eyebrow.
- Jangan gunakan font display untuk paragraf panjang.
- Headline harus ringkas dan menggambarkan isi section.
- Judul artikel harus tetap terbaca pada layar kecil.

---

## 4. Layout, Grid, dan Spacing

### 4.1 Container

| Token           | Nilai  |
| --------------- | ------ |
| `container-sm`  | 640px  |
| `container-md`  | 768px  |
| `container-lg`  | 1024px |
| `container-xl`  | 1200px |
| `container-2xl` | 1320px |

Aturan:

- Konten utama memakai lebar maksimum 1200–1320px.
- Artikel memakai lebar baca yang lebih sempit.

| Viewport | Padding horizontal                     |
| -------- | -------------------------------------- |
| Mobile   | Minimal 20px                           |
| Tablet   | Sekitar 32px                           |
| Desktop  | Sekitar 48px, menyesuaikan lebar layar |

### 4.2 Grid

| Viewport | Kolom konseptual | Gap  |
| -------- | ---------------- | ---- |
| Mobile   | 4                | 16px |
| Tablet   | 8                | 20px |
| Desktop  | 12               | 24px |

Contoh pemakaian kolom:

| Konten          | Mobile                                   | Tablet  | Desktop |
| --------------- | ---------------------------------------- | ------- | ------- |
| Berita          | 1 kolom                                  | 2 kolom | 3 kolom |
| Galeri          | 2 kolom                                  | 3 kolom | 4 kolom |
| Feature section | 1 kolom                                  | —       | 2 kolom |
| Detail artikel  | Kolom baca tunggal dengan lebar terbatas | ←       | ←       |

### 4.3 Spacing scale

Skala berbasis kelipatan 4px.

| Token     | Nilai | Token      | Nilai |
| --------- | ----- | ---------- | ----- |
| `space-1` | 4px   | `space-10` | 40px  |
| `space-2` | 8px   | `space-12` | 48px  |
| `space-3` | 12px  | `space-16` | 64px  |
| `space-4` | 16px  | `space-20` | 80px  |
| `space-5` | 20px  | `space-24` | 96px  |
| `space-6` | 24px  | `space-28` | 112px |
| `space-8` | 32px  |            |       |

Jarak antar-section: mobile 56–72px, desktop 88–112px.

Jangan menambah margin arbitrer di luar skala, kecuali ada kebutuhan komposisi yang jelas.

### 4.4 Radius dan border

| Token         | Nilai  | Penggunaan             |
| ------------- | ------ | ---------------------- |
| `radius-sm`   | 6px    | Label dan elemen kecil |
| `radius-md`   | 10px   | Tombol dan input       |
| `radius-lg`   | 16px   | Kartu                  |
| `radius-xl`   | 24px   | Media dan panel besar  |
| `radius-full` | 9999px | Pill dan avatar        |

Gunakan border tipis dan lembut. Hindari border tebal pada semua kartu.

### 4.5 Shadow

Gunakan shadow secara hemat:

- Shadow kecil untuk dropdown atau menu yang mengambang.
- Shadow lembut untuk modal/lightbox bila diperlukan.
- Kartu editorial lebih baik dibedakan melalui spacing, background, atau border daripada shadow besar.

---

## 5. Breakpoint dan Perilaku Responsif

Gunakan breakpoint Tailwind CSS sebagai baseline:

| Nama  | Lebar minimum | Perilaku      |
| ----- | ------------- | ------------- |
| `sm`  | 640px         | Ponsel besar  |
| `md`  | 768px         | Tablet        |
| `lg`  | 1024px        | Laptop        |
| `xl`  | 1280px        | Desktop       |
| `2xl` | 1536px        | Desktop lebar |

### 5.1 Mobile

- Navbar menggunakan menu toggle.
- Hero menggunakan susunan vertikal.
- Headline tidak boleh terpotong.
- CTA dapat ditumpuk jika ruang tidak cukup.
- Grid kartu dan galeri menggunakan kolom lebih sedikit.
- Konten artikel memiliki padding samping yang cukup.
- Lightbox memenuhi sebagian besar viewport dan kontrol mudah dijangkau.

### 5.2 Tablet

- Gunakan layout dua kolom jika konten mendukung.
- Pertahankan ukuran teks yang nyaman.
- Navigasi desktop hanya digunakan jika seluruh item tetap memiliki ruang yang cukup.

### 5.3 Desktop

- Navbar horizontal.
- Hero dapat memakai komposisi dua kolom atau editorial asimetris.
- Gunakan whitespace yang cukup.
- Batasi lebar teks panjang.
- Hindari memperbesar semua elemen hanya karena viewport lebar.

### 5.4 Aturan umum

- Tidak boleh ada horizontal overflow yang tidak disengaja.
- Gambar harus menjaga rasio atau memakai crop yang disengaja.
- Tombol dan kontrol harus mudah dioperasikan dengan pointer maupun keyboard.
- Uji setidaknya pada lebar **360, 390, 768, 1024, 1280, dan 1440px**.

---

## 6. Penggunaan Logo dan Aset Visual

### 6.1 Aturan logo

Logo resmi harus:

- Mempertahankan rasio aspek asli.
- Tidak diregangkan atau dipotong.
- Tidak diberi filter warna.
- Tidak diubah susunan simbolnya.
- Memiliki ruang kosong yang cukup di sekelilingnya.
- Ditampilkan pada ukuran yang membuat tulisan dan simbol tetap dapat dikenali.

### 6.2 Penempatan logo

| Lokasi       | Panduan                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Navbar       | Ukuran ringkas tetapi tetap terbaca                                                                                       |
| Footer       | Dapat memakai ukuran lebih besar                                                                                          |
| Tentang Kami | Dapat menampilkan logo lebih besar beserta penjelasan yang telah diverifikasi                                             |
| Favicon      | Gunakan versi simbol yang disiapkan khusus jika tersedia; jangan memotong logo kompleks secara otomatis tanpa pemeriksaan |

### 6.3 Format aset (urutan prioritas)

1. SVG untuk logo, jika file SVG resmi tersedia (lihat `TBD-D01`).
2. PNG transparan untuk logo raster.
3. WebP atau AVIF untuk foto, jika alur build dan hosting mendukung.
4. JPEG untuk dokumentasi foto jika diperlukan.

Simpan aset dengan nama deskriptif dan konsisten. Hindari nama seperti `IMG_001.jpg` pada struktur final.

### 6.4 Fotografi

Dokumentasi asli komunitas harus menjadi sumber gambar utama.

- Pilih foto yang menunjukkan kegiatan dan interaksi nyata.
- Hindari foto stok generik sebagai pengganti dokumentasi komunitas.
- Hindari filter berlebihan.
- Jaga warna kulit dan suasana foto tetap natural.
- Gunakan crop yang tidak menghilangkan konteks penting.
- Berikan alt text yang menjelaskan isi foto.
- Pastikan izin publikasi dan privasi telah diperhatikan (lihat `TBD-D08`).

### 6.5 Rasio gambar yang direkomendasikan

| Konteks                  | Rasio                     |
| ------------------------ | ------------------------- |
| Hero landscape           | 16:9 atau 3:2             |
| Kartu berita             | 16:9                      |
| Kartu kegiatan           | 4:3                       |
| Galeri                   | 1:1, 4:3, atau rasio asli |
| Potret anggota/pembicara | 3:4                       |
| Logo                     | Rasio asli                |

Rasio adalah rekomendasi komposisi. Jangan memaksa semua foto ke rasio yang sama jika informasi visual penting jadi hilang.

### 6.6 Placeholder

Jika aset asli belum tersedia:

- Gunakan placeholder netral yang konsisten.
- Jangan membuat dokumentasi komunitas palsu.
- Jangan menampilkan gambar hasil pencarian seolah-olah anggota atau kegiatan OMK.
- Ganti placeholder sebelum halaman dipublikasikan.

---

## 7. Sistem Navigasi

### 7.1 Navbar desktop

Item navigasi utama: Beranda, Tentang Kami, Kegiatan, Berita, Galeri, Spiritualitas, Kontak.

- Logo di sisi kiri.
- Menu di sisi kanan atau area tengah sesuai komposisi.
- Tautan aktif memiliki penanda yang jelas.
- Navbar tetap sederhana dan tidak penuh dekorasi.
- CTA tambahan hanya jika mengarah ke tindakan yang benar-benar tersedia, misalnya kanal Instagram atau kontak.

### 7.2 Navbar mobile

- Logo di sisi kiri, tombol menu di sisi kanan.
- Menu dibuka melalui tombol dengan label aksesibel; `aria-expanded` dan `aria-controls` disediakan.
- Menu dapat ditutup dengan tombol, pemilihan tautan, atau tombol Escape.
- Saat menu terbuka, fokus keyboard harus tetap terkelola dengan baik dan tidak hilang secara tidak terduga.
- Jangan menampilkan menu yang menutupi konten tanpa cara menutup yang jelas.

### 7.3 Footer

Footer memakai background hijau gelap.

**Isi:**

- Logo atau nama komunitas.
- Deskripsi singkat yang telah disetujui.
- Navigasi halaman utama.
- Tautan Instagram.
- Kontak publik, jika telah dikonfirmasi.
- Lokasi komunitas, jika telah dikonfirmasi.
- Copyright.

Jangan mengarang alamat, nomor kontak, jadwal, atau akun selain kanal resmi yang telah diketahui.

---

## 8. Spesifikasi Komponen UI Internal

Semua komponen dibuat sendiri dengan React, TypeScript, dan Tailwind CSS. **Jangan memasang atau memakai UI component library eksternal.**

### 8.1 Button

| Varian      | Tampilan                                        |
| ----------- | ----------------------------------------------- |
| `primary`   | Background hijau, teks putih                    |
| `secondary` | Background transparan/putih dengan border hijau |
| `accent`    | Background kuning dengan teks hijau gelap       |
| `text`      | Tombol berbentuk tautan untuk aksi sekunder     |

- **Ukuran:** `sm` (kontrol ringkas), `md` (standar), `lg` (CTA utama).
- **State:** default, hover, focus-visible, active, disabled.

Aturan:

- Label aksi harus jelas.
- Jangan pakai tombol untuk navigasi jika elemen tautan lebih tepat.
- Area klik harus nyaman pada perangkat sentuh.
- Jangan pakai warna kuning sebagai teks tombol di atas putih.

### 8.2 Link

- Tautan internal memakai navigasi Next.js.
- Tautan eksternal ditandai secara visual bila konteks memerlukannya.
- Hover dan focus state terlihat jelas.
- Jangan mengandalkan warna saja untuk menandai tautan.

### 8.3 News Card

- **Konten:** gambar sampul, kategori (jika tersedia), judul, ringkasan, tanggal publikasi (jika tersedia), tautan ke detail artikel.
- Seluruh area kartu boleh menjadi tautan jika implementasinya semantik.
- Judul dan ringkasan tidak boleh terpotong hingga kehilangan makna.
- Gambar memiliki alt text yang sesuai.

Jika foto dokumentasi belum tersedia, kartu berita dan kegiatan tampil tanpa gambar. Jangan memakai foto stok atau placeholder palsu. Hierarki tetap dibentuk oleh kategori, judul, tanggal, dan ringkasan.

### 8.4 Activity Card

- **Konten:** foto, nama kegiatan, tanggal (jika tersedia), kategori, ringkasan singkat, tautan berita atau album terkait (jika tersedia).
- Jangan menampilkan tanggal atau lokasi yang tidak diketahui.

### 8.5 Gallery Tile

- Foto sebagai fokus; caption opsional.
- Ada indikasi bahwa foto dapat dibuka.
- Hover hanya sebagai enhancement, bukan satu-satunya petunjuk interaksi.
- Rasio dan crop konsisten dalam satu grid jika memungkinkan.
- Foto hanya tampil jika `consent: true`. Jangan memakai foto stok atau placeholder palsu.
- Setiap tile adalah `button` native dengan label "Buka foto" dan nama aksesibel yang menyebut alt foto.
- Jika belum ada foto berizin, halaman menampilkan empty state.
- File foto yang belum disetujui disimpan di luar `public/` sampai izinnya disetujui.

### 8.6 Category Filter

- Menampilkan hanya kategori yang benar-benar tersedia.
- State aktif terlihat secara visual dan semantik.
- Bekerja pada data lokal.
- Menyediakan opsi kembali ke "Semua".
- Karena hanya kategori yang punya data yang ditampilkan, filter tidak menghasilkan daftar kosong. Empty state disediakan di level halaman saat belum ada data.
- Pada mobile, kontrol dapat digulir horizontal tanpa menyebabkan overflow halaman.

### 8.7 Search

Pencarian artikel bersifat lokal dan **opsional** (prioritas P2 di PRD, `FR-013`).

- Hanya mencari data artikel yang sudah dibundel pada website.
- Tidak mengirim query ke server (tidak ada request backend).
- Menyediakan state kosong jika tidak ada hasil, dan menampilkan jumlah atau daftar hasil jika mudah dipahami.
- Menyediakan tombol hapus query.
- Jangan menampilkan kontrol pencarian jika fitur belum diimplementasikan.

### 8.8 Lightbox Galeri

- Memakai elemen `dialog` native.
- Membuka foto dalam tampilan lebih besar.
- Modal memiliki nama aksesibel.
- Tombol tutup selalu terlihat; tombol foto sebelumnya dan berikutnya tersedia.
- Escape menutup dialog; panah kiri dan kanan untuk navigasi.
- Menampilkan caption dan kredit foto jika tersedia.
- Mengunci scroll halaman latar saat terbuka.
- Fokus dikelola, dan dikembalikan ke elemen pemicu setelah ditutup.
- Foto tidak boleh menyebabkan overflow layar.
- Tidak boleh menjadi satu-satunya cara mengetahui informasi foto.
- Tombol kontrol memenuhi target sentuh 44px dan fokus terlihat.

### 8.9 Accordion

Gunakan untuk konten yang memang cocok dibuka-tutup, bukan untuk menyembunyikan informasi utama.

- Tombol memiliki `aria-expanded`.
- Dapat digunakan dengan keyboard.
- State terbuka dan tertutup jelas.
- Hindari animasi tinggi konten yang berlebihan.

### 8.10 Badge dan Label

- Untuk kategori, status, atau metadata singkat.
- Hindari banyak warna dalam satu kartu.
- Pastikan teks tetap terbaca.
- Jangan jadikan badge pengganti heading.

### 8.11 Breadcrumb

Digunakan pada halaman detail bila membantu orientasi. Contoh: `Beranda / Berita / Judul Artikel`.

- Setiap item navigasi harus benar.
- Halaman saat ini ditandai secara semantik.
- Pada mobile, breadcrumb panjang dapat dipersingkat tanpa menghilangkan orientasi.

### 8.12 Empty State

Untuk daftar konten kosong atau hasil pencarian tanpa hasil:

- Berikan pesan yang jelas.
- Jangan tampilkan error teknis kepada pengunjung.
- Jangan buat konten contoh seolah-olah konten asli.
- Sediakan tautan kembali jika relevan.

---

## 9. Spesifikasi Desain per Halaman

### 9.1 Beranda — `/`

**Tujuan:** memperkenalkan komunitas secara cepat dan mengarahkan pengunjung ke konten utama.

**Urutan section:**

1. Navbar.
2. Hero.
3. Pengenalan singkat komunitas.
4. Nilai atau fokus komunitas.
5. Sorotan kegiatan.
6. Berita terbaru.
7. Pratinjau galeri.
8. Pratinjau spiritualitas.
9. CTA untuk mengenal atau menghubungi komunitas.
10. Footer.

#### Hero

| Aspek        | Spesifikasi                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop      | Layout dua kolom atau editorial asimetris. Kolom teks: eyebrow, headline, deskripsi, CTA. Kolom media: foto dokumentasi asli komunitas. |
| Mobile       | Urutan: eyebrow, headline, deskripsi, CTA, foto.                                                                                        |
| Logo         | Boleh ditempatkan terpisah di navbar; tidak wajib diulang besar di hero.                                                                |
| CTA utama    | "Kenali Kami" → Tentang Kami                                                                                                            |
| CTA sekunder | "Jelajahi Kegiatan" → Kegiatan                                                                                                          |

Headline awal yang diusulkan: **"Bertumbuh dalam Iman, Bergerak dalam Kasih."** Kalimat ini adalah copy usulan, **bukan slogan resmi** sampai disetujui komunitas (lihat `TBD-D03`).

Jika foto dokumentasi komunitas belum tersedia, hero boleh memakai foto wilayah Putussibau yang berlisensi. Foto tersebut bukan dokumentasi kegiatan OMK, wajib dikreditkan di footer, dan tidak boleh memakai caption yang menyiratkan kegiatan komunitas. H1 memakai nama resmi sampai slogan disetujui.

#### Section pengenalan

- Heading singkat.
- Paragraf ringkas.
- Foto pendukung jika tersedia.
- Tautan ke halaman Tentang Kami.

#### Nilai komunitas

Pengelompokan yang dapat dipakai: Spiritualitas, Persaudaraan, Pelayanan. Ini adalah pengelompokan konten yang diusulkan di PRD. Desain tidak boleh mengklaimnya sebagai rumusan resmi visi atau misi tanpa konfirmasi.

#### Sorotan kegiatan dan berita

- Gunakan kartu dengan gambar yang kuat.
- Tampilkan hanya data yang tersedia.
- Prioritaskan satu item unggulan dan beberapa item pendukung.
- CTA "Lihat Semua" menuju halaman terkait.

#### Pratinjau galeri

- Grid editorial dengan variasi ukuran secara terukur.
- Jangan pakai masonry yang membuat urutan baca membingungkan.
- Tampilkan tautan ke halaman galeri.

#### CTA penutup

- Background hijau, headline putih.
- Tombol kuning dengan teks hijau gelap.
- Arahkan ke halaman Kontak atau kanal resmi yang tersedia.

### 9.2 Tentang Kami — `/tentang-kami/`

**Urutan section:**

1. Page intro atau hero ringkas.
2. Identitas komunitas.
3. Sejarah komunitas.
4. Makna identitas Santo Yohanes Berchmans.
5. Visi dan misi.
6. Nilai komunitas.
7. Struktur kepengurusan, jika disetujui untuk publikasi.
8. Dokumentasi perjalanan.
9. CTA kontak.

**Aturan:**

- Layout editorial dengan teks dan foto bergantian.
- Jangan mengisi sejarah, visi, misi, atau kepengurusan dengan teks rekaan (lihat `TBD-D07`).
- Jika sejarah, visi/misi, nilai, atau struktur belum disetujui, jangan membuat section kosong berulang. Tampilkan satu panel status materi yang menyebut bagian mana yang belum tersedia. Jangan mengisi panel dengan fakta rekaan. Logo besar tidak wajib; header sudah memuat logo.

### 9.3 Kegiatan — `/kegiatan/`

**Urutan section:** page intro → deskripsi singkat → filter kategori → grid kegiatan → empty state bila belum ada data.

**Kategori (sesuai PRD):** Spiritualitas, Persaudaraan, Pelayanan, Sosial kemasyarakatan, Kegiatan paroki.

Card kegiatan menampilkan tanggal dan lokasi **hanya jika tersedia**.

### 9.4 Berita — `/berita/`

**Urutan section:** page intro → artikel unggulan (jika tersedia) → kontrol kategori → pencarian lokal (hanya jika diimplementasikan) → grid daftar berita → empty state.

- Artikel unggulan dapat berukuran visual lebih besar dari kartu lain.
- Jangan membuat pagination server-side. Jika daftar panjang, gunakan pagination statis saat build atau tombol pemuatan lokal, hanya bila manfaatnya jelas dan tidak menambah kompleksitas berlebihan.

### 9.5 Detail berita — `/berita/[slug]/`

**Urutan section:**

1. Breadcrumb.
2. Kategori dan tanggal.
3. Judul artikel.
4. Ringkasan atau lead.
5. Gambar sampul.
6. Isi artikel.
7. Kredit foto jika diperlukan.
8. Tombol berbagi.
9. Artikel terkait jika tersedia.
10. CTA kembali ke daftar berita.

**Aturan baca:**

- Kolom artikel dibatasi lebarnya.
- Paragraf memiliki jarak vertikal yang cukup.
- Heading artikel mengikuti hierarki semantik.
- Gambar tidak melampaui lebar kolom.
- Tautan berbagi memakai Web Share API bila tersedia, dengan fallback salin URL atau tautan berbagi yang sesuai.
- Jika fitur berbagi tidak dapat dilakukan, jangan tampilkan kontrol inert.

### 9.6 Galeri — `/galeri/`

**Urutan section:** page intro → filter album (jika data tersedia) → grid foto → lightbox → empty state.

**Aturan:**

- Foto adalah fokus utama.
- Hindari caption panjang pada setiap tile; gunakan caption di dalam lightbox bila tersedia.
- Pertahankan urutan album yang konsisten.
- Pastikan kontrol lightbox dapat digunakan dengan keyboard.
- Filter memakai album saja; tahun dan kategori album menjadi metadata.
- Satu album tidak menampilkan filter.
- Tanpa foto berizin, halaman menampilkan empty state dan tidak merender lightbox.
- Tidak ada route detail foto.

### 9.7 Spiritualitas — `/spiritualitas/`

**Urutan section:** page intro → pengantar → daftar renungan/refleksi/inspirasi → detail konten (jika struktur konten membutuhkannya) → CTA atau tautan terkait.

**Aturan:**

- Konten harus telah ditinjau oleh pihak komunitas yang berwenang.
- Gunakan layout baca editorial yang tenang dan mudah dibaca.
- Jangan memakai ornamen religius secara berlebihan, atau menambah simbol yang tidak berasal dari identitas komunitas tanpa alasan.
- Daftar renungan memakai kartu artikel yang sama dengan berita.
- Detail renungan memakai breadcrumb, body, share, dan related yang sama.
- `reviewedBy` dan `reviewedAt` wajib untuk renungan terbit dan tampil di halaman detail.
- Tanpa renungan tertinjau, halaman menampilkan empty state dan route detail belum dibuat.

### 9.8 Kontak — `/kontak/`

**Urutan section:** page intro → pesan ajakan untuk terhubung → kanal Instagram resmi → WhatsApp atau kontak publik (jika dikonfirmasi) → lokasi/paroki (jika dikonfirmasi) → footer.

**Aturan:**

- Gunakan tautan langsung ke kanal komunikasi.
- Jangan membuat formulir yang memberi kesan data akan dikirim atau disimpan jika tidak ada layanan pengiriman.
- Jangan tampilkan nomor telepon, alamat, jadwal, atau peta yang belum dikonfirmasi (lihat `TBD-D06`).

---

## 10. Interaksi, State, dan Motion

Spesifikasi perilaku per komponen (menu mobile, filter, pencarian, lightbox, accordion) ada di [Bagian 7](#7-sistem-navigasi) dan [Bagian 8](#8-spesifikasi-komponen-ui-internal). Bagian ini memuat prinsip lintas komponen.

### 10.1 Prinsip interaksi

- Interaksi harus memiliki tujuan yang jelas.
- Semua aksi harus memberi respons visual.
- Jangan membuat tombol atau tautan dekoratif yang tidak berfungsi.
- Interaksi sederhana lebih diutamakan daripada animasi kompleks.
- Fitur yang tidak termasuk PRD tidak boleh ditambahkan tanpa revisi PRD.

### 10.2 State standar

Komponen interaktif perlu mempertimbangkan:

- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled, bila relevan.
- Open/closed untuk menu dan dialog.
- Empty state untuk daftar atau pencarian.

### 10.3 Motion

Gunakan animasi untuk memperjelas perubahan state, bukan untuk dekorasi yang terus bergerak.

| Jenis               | Durasi yang direkomendasikan         |
| ------------------- | ------------------------------------ |
| Micro-interaction   | 120–200ms                            |
| Transisi panel/menu | 180–260ms                            |
| Reveal section      | 300–500ms, jika benar-benar membantu |

- Gunakan easing yang lembut.
- Hindari parallax berat, scroll hijacking, dan animasi berulang yang mengganggu.
- **Hormati `prefers-reduced-motion: reduce`.** Saat aktif, hilangkan atau sederhanakan animasi non-esensial.

---

## 11. Aksesibilitas Visual dan Interaksi

Target desain:

- Kontras teks dan background memadai.
- Semua kontrol dapat diakses dengan keyboard.
- Focus-visible jelas.
- Heading memiliki urutan semantik.
- Gambar informatif memiliki alt text.
- Kontrol ikon memiliki accessible name.
- Status tidak hanya disampaikan melalui warna.
- Menu, dialog, dan lightbox memiliki perilaku aksesibel.
- Ukuran target sentuh nyaman digunakan.

Jangan mengandalkan hover sebagai satu-satunya cara mengungkap informasi. Pastikan desain tetap berfungsi pada layar sentuh.

---

## 12. Panduan Implementasi Next.js dan Tailwind CSS

### 12.1 Prinsip implementasi

- Gunakan Next.js App Router, TypeScript, dan Tailwind CSS.
- Buat seluruh UI sebagai komponen internal; jangan gunakan UI component library eksternal.
- Utamakan Server Components; Client Components hanya untuk interaksi browser.
- Hindari state client jika interaksi tidak memerlukannya.
- Jangan membuat backend, database, CMS, autentikasi, atau API aplikasi.

### 12.2 Struktur komponen (rekomendasi)

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── tentang-kami/
│   ├── kegiatan/
│   ├── berita/
│   │   └── [slug]/
│   ├── galeri/
│   ├── spiritualitas/
│   └── kontak/
│
├── components/
│   ├── layout/
│   │   ├── navbar.tsx
│   │   ├── mobile-menu.tsx
│   │   ├── footer.tsx
│   │   └── container.tsx
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── link.tsx
│   │   ├── badge.tsx
│   │   ├── section-heading.tsx
│   │   ├── breadcrumb.tsx
│   │   └── empty-state.tsx
│   ├── content/
│   │   ├── article-card.tsx
│   │   ├── activity-card.tsx
│   │   ├── gallery-grid.tsx
│   │   ├── category-filter.tsx
│   │   └── article-share.tsx
│   └── overlays/
│       └── lightbox.tsx
│
├── content/
│   ├── news/
│   ├── activities/
│   └── reflections/
│
├── data/
│   ├── organization.ts
│   ├── navigation.ts
│   ├── gallery.ts
│   └── social-links.ts
│
└── styles/
    └── globals.css

public/
├── logo/
└── images/
```

Struktur ini rekomendasi awal. Penyesuaian nama folder diperbolehkan selama pemisahan layout, UI, konten, dan data tetap jelas.

### 12.3 Design tokens di CSS (Tailwind CSS v4)

```css
@import "tailwindcss";

@theme {
  --color-omk-green: #016C0B;
  --color-omk-green-dark: #07500C;
  --color-omk-green-deep: #123D19;
  --color-omk-yellow: #FFE901;
  --color-omk-red: #D40000;
  --color-omk-blue: #0647CA;
  --color-omk-brown: #98500E;

  --color-background: #FCFCF8;
  --color-surface: #FFFFFF;
  --color-surface-soft: #F2F4ED;
  --color-surface-green: #EAF1E8;
  --color-foreground: #263426;
  --color-muted: #6B756B;
  --color-border: #E2E8DE;

  --font-display: "DM Serif Display", Georgia, serif;
  --font-sans: "Inter", Arial, sans-serif;

  --radius-card: 1rem;
  --radius-panel: 1.5rem;
}
```

Token di atas adalah baseline. Jika memakai Tailwind CSS versi berbeda, sesuaikan sintaks dengan versi yang benar **tanpa mengubah nama dan makna token desain**.

### 12.4 Aturan komponen

- Komponen memiliki tanggung jawab yang jelas.
- Gunakan props TypeScript yang eksplisit.
- Hindari komponen raksasa yang menggabungkan banyak section dan logika.
- Hindari duplikasi markup yang dapat diselesaikan dengan komponen bersama.
- Jangan membuat abstraksi terlalu dini.
- Jangan membuat komponen generik dengan banyak props tidak relevan.
- Pisahkan konten dan data dari presentasi sejauh masuk akal.

### 12.5 Aturan ikon

Lucide React dapat dipakai sebagai sumber ikon (bukan sebagai UI component library). Ikon harus:

- Berukuran konsisten.
- Tidak menggantikan label penting.
- Memiliki accessible name jika menjadi kontrol.
- Memakai stroke dan gaya yang konsisten.

### 12.6 Static export

Desain dan implementasi harus kompatibel dengan target website statis pada PRD.

Hindari desain yang memerlukan: server runtime untuk menampilkan konten inti, server actions, API route, autentikasi, database, atau image optimization server Next.js.

Jika memakai `output: "export"`, siapkan gambar agar dapat disajikan langsung oleh static hosting dan pastikan seluruh route dinamis dapat dihasilkan pada build.

---

## 13. Konten, Copywriting, dan Editorial UI

### 13.1 Tone of voice

Ramah, hangat, mengundang, positif, sopan, mudah dipahami. Tidak terlalu formal dan tidak memakai slang berlebihan.

### 13.2 Prinsip copywriting

- Gunakan kalimat ringkas.
- Utamakan kata kerja yang jelas pada CTA.
- Hindari klaim organisasi yang belum diverifikasi.
- Jangan menyebut jadwal, alamat, kontak, struktur, atau sejarah yang belum dikonfirmasi.
- Hindari lorem ipsum pada hasil produksi.
- Jika konten belum tersedia, jangan tampilkan placeholder sebagai informasi nyata.

### 13.3 Contoh CTA

Dapat dipakai setelah disesuaikan dengan konteks: Kenali Kami · Jelajahi Kegiatan · Baca Cerita Kami · Lihat Galeri · Ikuti Instagram · Hubungi Kami.

---

## 14. SEO dan Metadata Visual

**Setiap halaman harus memiliki:**

- Page title unik.
- Meta description relevan.
- Open Graph title, description, dan image bila tersedia.
- URL yang mudah dibaca.
- Canonical URL jika diperlukan.
- Struktur heading yang benar.
- OG image default: `/assets/og-default.jpg`, 1200x630, foto Jembatan Kapuas berlisensi CC BY-SA 3.0, dengan kredit Lookmie di gambar dan footer.
- Canonical memakai `getSiteUrl()`; build lokal boleh localhost, produksi memakai domain atau host Vercel.
- JSON-LD hanya Organization, WebSite, dan BreadcrumbList. Tidak ada Article untuk pengumuman status website.
- Structured data tidak boleh memuat alamat jalan, statistik, atau klaim yang belum terverifikasi.

**Kartu berita:**

- Gambar sampul memiliki rasio konsisten.
- Judul dapat dibaca tanpa bergantung pada gambar.
- Tanggal hanya ditampilkan jika tersedia.

**Detail artikel:**

- Judul utama menjadi H1.
- Metadata artikel terlihat tetapi tidak mendominasi.
- Konten memiliki hierarki H2/H3 yang teratur.
- Gambar memiliki alt text dan kredit bila diperlukan.

Structured data hanya boleh memuat fakta yang benar-benar tersedia dan telah diverifikasi.

---

## 15. Checklist QA Desain

### 15.1 Visual

- [ ] Warna sesuai token desain.
- [ ] Hijau tetap menjadi warna identitas utama.
- [ ] Warna kuning, merah, biru, dan cokelat tidak digunakan berlebihan.
- [ ] Logo tidak berubah proporsi atau warnanya.
- [ ] Tipografi konsisten.
- [ ] Spacing mengikuti sistem.
- [ ] Foto asli komunitas diprioritaskan.
- [ ] Tidak ada placeholder palsu pada produksi.

### 15.2 Responsivitas

- [ ] Tampilan 360px tidak mengalami horizontal overflow.
- [ ] Tampilan 390px terbaca dan nyaman.
- [ ] Tablet menggunakan grid yang sesuai.
- [ ] Desktop tidak terlalu melebar.
- [ ] Navbar mobile berfungsi.
- [ ] Kartu dan galeri menyesuaikan viewport.
- [ ] Lightbox nyaman digunakan pada mobile.

### 15.3 Interaksi

- [ ] Semua tombol memiliki aksi.
- [ ] Semua tautan mengarah ke tujuan yang benar.
- [ ] Focus state terlihat.
- [ ] Filter kategori bekerja.
- [ ] Pencarian hanya ditampilkan jika diimplementasikan.
- [ ] Lightbox dapat ditutup dengan Escape.
- [ ] Menu mobile dapat dibuka dan ditutup.
- [ ] Tidak ada kontrol inert.

### 15.4 Aksesibilitas

- [ ] Kontras teks memadai.
- [ ] Struktur heading benar.
- [ ] Alt text tersedia untuk gambar informatif.
- [ ] Kontrol ikon memiliki label.
- [ ] Navigasi keyboard berfungsi.
- [ ] Reduced motion dihormati.
- [ ] Informasi tidak hanya dibedakan dengan warna.

### 15.5 Konten

- [ ] Nama resmi komunitas konsisten.
- [ ] Sejarah dan visi/misi telah dikonfirmasi.
- [ ] Foto memiliki izin publikasi yang sesuai.
- [ ] Tanggal dan lokasi benar.
- [ ] Kontak publik telah disetujui.
- [ ] Tidak ada informasi rekaan.

---

## 16. Keputusan Desain (DS)

| ID     | Keputusan                                                     |
| ------ | ------------------------------------------------------------- |
| DS-001 | Arah visual menggunakan Modern Catholic Editorial             |
| DS-002 | Identitas visual berpusat pada logo resmi OMK                 |
| DS-003 | Forest Green menjadi warna utama                              |
| DS-004 | Golden Yellow menjadi aksen utama                             |
| DS-005 | Catholic Red menjadi aksen sekunder                           |
| DS-006 | Royal Blue dan Cross Brown digunakan secara terbatas          |
| DS-007 | Off-white dan neutral green menjadi dasar permukaan           |
| DS-008 | Tipografi usulan menggunakan DM Serif Display dan Inter       |
| DS-009 | Layout menggunakan container terpusat dan grid responsif      |
| DS-010 | Dokumentasi asli komunitas menjadi sumber visual utama        |
| DS-011 | UI dibuat dengan komponen internal                            |
| DS-012 | Tidak menggunakan UI component library eksternal              |
| DS-013 | Interaksi dibuat ringan dan client-side hanya bila diperlukan |
| DS-014 | Desain harus kompatibel dengan website statis                 |

---

## 17. Hal yang Masih Memerlukan Konfirmasi (TBD-D)

| ID      | Hal                                | Catatan                                            |
| ------- | ---------------------------------- | -------------------------------------------------- |
| TBD-D01 | File logo transparan/SVG           | Gunakan aset resmi jika tersedia                   |
| TBD-D02 | Font final                         | DM Serif Display dan Inter adalah usulan           |
| TBD-D03 | Slogan final                       | Copy pada hero belum disahkan sebagai slogan resmi |
| TBD-D04 | Foto hero                          | Pilih dari dokumentasi asli komunitas              |
| TBD-D05 | Foto untuk tiap section            | Menunggu kurasi aset                               |
| TBD-D06 | Kontak dan lokasi yang ditampilkan | Menunggu konfirmasi pengurus                       |
| TBD-D07 | Isi sejarah, visi, dan misi        | Menunggu materi resmi                              |
| TBD-D08 | Persetujuan foto                   | Pastikan izin publikasi                            |

---

## 18. Hubungan dengan Dokumen Lain

| Dokumen     | Tanggung jawab                                              |
| ----------- | ----------------------------------------------------------- |
| `PRD.md`    | Tujuan, pengguna, ruang lingkup, fitur, dan batasan produk  |
| `DESIGN.md` | Sistem visual, layout, komponen, interaksi, dan aturan UI   |
| `README.md` | Cara instalasi, menjalankan, build, dan pemeliharaan proyek |

**Urutan acuan kerja:**

1. Baca `PRD.md`.
2. Baca `DESIGN.md`.
3. Periksa aset dan materi konten.
4. Implementasikan sesuai kedua dokumen.
5. Uji hasil implementasi terhadap acceptance criteria PRD dan checklist DESIGN ([Bagian 15](#15-checklist-qa-desain)).

---

*Akhir Dokumen DESIGN v1.0. Dokumen ini adalah panduan desain antarmuka versi pertama website OMK Santo Yohanes Berchmans Putussibau. Perubahan besar pada arah visual atau perilaku UI harus dicatat pada dokumen ini agar implementasi tetap konsisten.*
