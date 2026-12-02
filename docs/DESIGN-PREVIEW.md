---
project: Website OMK Santo Yohanes Berchmans Putussibau
doc_type: Design System Produksi
version: "2.3"
status: Produksi, indexing aktif
language: id
parent_doc: PRD.md v1.0
supersedes: DESIGN.md v1.0 untuk konteks produksi
source_of_truth_for: sistem visual dan perilaku landing produksi
---

# DESIGN PREVIEW: OMK Sinematik

> **Status: produksi, indexing aktif.** Landing dapat diindeks, `robots.txt` mengizinkan crawler, dan `sitemap.xml` tersedia. Konten kegiatan, foto dokumentasi, dan Visi/Misi memakai materi komunitas.

## 1. Arah

Landing satu halaman dengan suasana sinematik, tenang, dan editorial. Referensi pacing diambil dari situs vocations Jesuit: bidang terang dan gelap bergantian, headline serif besar, foto full-bleed, dan ruang kosong yang lega. Identitas dan warna tetap OMK: forest, ivory, dan gold. Bukan clone palet navy-merah referensi.

Dials:

- ENERGY 2: tegas lewat skala tipografi dan foto, bukan lewat dekorasi.
- RHYTHM 3: setiap section punya komposisi berbeda.
- MOTION 3 di desktop, 1 di mobile dan reduced motion.

## 2. Palet

| Token | Hex | Pakai |
| --- | --- | --- |
| forest | `#071C10` | Hero, section gelap, footer |
| forest-800 | `#123D19` | Teks display di latar terang, panel |
| forest-700 | `#1B5226` | Cadangan aksen hijau |
| ivory | `#F7F2E7` | Section terang |
| paper | `#FCFAF4` | Latar utama |
| gold | `#C6A15B` | Garis, label, tombol utama |
| gold-light | `#E8C879` | Aksen di latar gelap |
| ink | `#1B241C` | Teks utama |
| muted | `#5C665C` | Teks sekunder |
| line | `#D8CDB8` | Garis pemisah |

Aturan:

- Emas hanya untuk aksen, garis, label kecil, dan satu tombol utama per layar.
- Tidak ada gradient dekoratif. Gradien hanya dipakai sebagai scrim foto hero.
- Tidak ada glassmorphism. Header solid saat scroll.
- Tidak ada shadow dekoratif. Kedalaman datang dari bidang warna dan foto.

## 3. Tipografi

- Display: **Fraunces**, weight 300/400, normal dan italic. Italic hanya untuk kata aksen di hero, kutipan, statement Visi, dan refleksi Santo.
- Body/UI: **Manrope**, weight 400/600.
- H1: `clamp(2.75rem, 7vw, 6rem)`, line-height `0.98`, tracking `-0.035em`.
- H2 section: `clamp(2.1rem, 4vw, 3.5rem)`, line-height `1.08`.
- Body: 17-18px, line-height 1.65, measure 65-75ch.
- Label kecil: 11-12px, tracking `0.12em` sampai `0.16em`, uppercase hanya untuk label fungsional.
- Tidak ada eyebrow dekoratif di atas setiap heading. Heading berdiri sendiri.

## 4. Layout

- Container maksimum 1440px.
- Padding: 20px mobile, 32px tablet, 48px desktop, 64px di 2xl.
- Grid 12 kolom untuk split dan editorial.
- Section desktop 96-128px, mobile 64-96px.
- Sudut tajam. Tidak ada pill, tidak ada kartu rounded seragam.
- Satu section satu layar atau dua layar. Tidak ada section yang hanya berisi dekorasi.

## 5. Urutan Landing

```text
NAV fixed, transparan di atas hero, forest solid setelah scroll
HERO full-bleed 100svh
MARQUEE manifesto
TENTANG split foto, statement, pull quote Kolose 3:23, panel Visi/Misi
SANTO editorial split, portrait, timeline
NILAI 4 baris bernomor
KEGIATAN pinned horizontal di desktop, stacked di mobile
GALERI mosaic dan lightbox
GABUNG persyaratan, dua cara alternatif, CTA Instagram
QUOTE full-bleed, 1 Timotius 4:12
INSTAGRAM mosaic dan CTA
FOOTER
```

Section ID: `#tentang`, `#santo`, `#nilai`, `#kegiatan`, `#galeri`, `#gabung`, `#instagram`, `#kontak`.

## 6. Motion

| Elemen | Perilaku | Fallback |
| --- | --- | --- |
| Hero | CSS image scale 1.06 ke 1, CSS text stagger | statis |
| Parallax image | `y` -48 sampai 48 | statis |
| Marquee | CSS 28s linear | berhenti |
| Activities | pin 300vh hanya jika lebar >= 1024px dan tinggi >= 760px | stacked |
| Quote | statis, tanpa reveal | statis |
| Santo | garis timeline tumbuh sekali saat masuk viewport | statis |
| Gabung | line-art draw-on sekali saat masuk viewport, tanpa loop | statis |
| Hover kartu | image scale 1.03-1.04 | tidak ada |
| Header | transisi warna 300ms | tetap |

Aturan:

- Tidak ada reveal identik di setiap section.
- Tidak ada scroll-jacking.
- Tidak ada animasi layout, `top`, `left`, `width`, atau `height`.
- Reduced motion menampilkan semua konten, mematikan pinned track, dan menghentikan marquee.
- Activities memakai CSS media query, bukan state JavaScript, agar tidak ada hydration shift.
- Hero dan quote terlihat pada first paint. Entrance hero memakai CSS, bukan opacity 0 dari JavaScript.
- Hero dan quote tidak bergantung pada JavaScript untuk terbaca.

## 7. Gambar

- Foto dokumentasi komunitas berada di `public/assets/activities/`, `public/assets/galleries/`, `public/assets/hero-section.webp`, `public/assets/about-section.webp`, dan `public/assets/quote-section.webp`. Semua berformat WebP.
- Galeri berisi 17 foto dokumentasi dengan izin tampil, disusun sebagai masonry Pinterest: dua kolom di bawah `lg`, tiga kolom di atas `lg`.
- Quote memakai `public/assets/quote-section.webp` dari dokumentasi komunitas.
- Pengecualian: engraving sejarah Santo Yohanes Berchmans dari Rijksmuseum. Ini bukan foto orang modern dan dipakai sebagai potret historis.
- Hero memakai `priority` dan `sizes="100vw"`.
- Foto lain lazy dan memakai `sizes` sesuai slot.
- Sumber gambar Santo tampil di bawah portrait, dengan tautan ke Wikimedia Commons.
- Footer tidak menampilkan kredit gambar. Catatan lisensi lengkap ada di `docs/ASSET-CREDITS.md`.
- Engraving Santo adalah Rijksmuseum, CC0 1.0, kredit Rijksmuseum.

## 8. Konten

- Nama organisasi, logo, lokasi, dan Instagram memakai identitas asli.
- Kegiatan, tanggal, dan foto memakai dokumentasi komunitas.
- Visi dan Misi memakai copy resmi komunitas.
- Fakta Santo Yohanes Berchmans harus faktual. Sumber: Catholic Encyclopedia dan Wikipedia.
- Kutipan Alkitab memakai **Alkitab Deuterokanonika (TB)**. Tulis referensi dan atribusi `© Lembaga Alkitab Indonesia`.
- Tidak ada label konten contoh.
- Cara Bergabung memakai tiga persyaratan resmi dan dua opsi: Instagram atau pastoran setelah Misa Sabtu sore.
- Ilustrasi interior pada Gabung adalah line-art Katolik generik, bukan klaim interior Paroki HSPMTB.
- Tidak ada form, testimoni, statistik, nama orang, jadwal, atau alamat rekaan.

## 9. Route

| Route | Isi |
| --- | --- |
| `/` | Landing |
| `/404` | Halaman tidak ditemukan |

Berita dan Renungan tidak menjadi route. Keduanya ditunda sampai ada CMS/CRUD. Route lama `/berita/`, `/kegiatan/`, `/galeri/`, `/spiritualitas/`, `/tentang-kami/`, dan `/kontak/` tetap dihapus. Navigasi menjadi anchor.

## 10. Aksesibilitas

- Skip link ke `#main-content`.
- Fokus terlihat 2px dengan offset 4px: forest di latar terang, gold-light di latar gelap.
- Semua kontrol minimal 44px.
- Dialog menu dan lightbox: fokus terperangkap, Escape menutup, fokus kembali ke trigger.
- Alt text deskriptif, atau `alt=""` untuk gambar dekoratif.
- Teks di atas foto memakai scrim.
- Heading berurutan, satu H1 per halaman.
- `prefers-reduced-motion` dihormati di CSS dan Framer Motion.

## 11. Performa

- Visual-first. Lighthouse bukan gate rilis produksi.
- Animasi hanya `transform` dan `opacity`.
- Tidak ada library animasi selain Framer Motion.
- Tidak ada WebGL, Lenis, GSAP, atau scroll-jacking.
- Hero dimuat lebih awal, foto lain lazy.
- Set `NEXT_PUBLIC_SITE_URL=https://omkputussibau.vercel.app` pada environment produksi agar canonical, OG, dan sitemap memakai domain yang benar.
- Static export, tanpa server runtime.

## 12. Keputusan yang Disengaja

- Berita dan Renungan dihapus total karena situs statis belum punya CMS/CRUD.
- Visi dan Misi memakai copy resmi komunitas.
- Section Santo memakai fakta publik dan portrait Rijksmuseum CC0.
- Kutipan memakai Alkitab Deuterokanonika (TB), dengan referensi dan atribusi.
- Eyebrow dekoratif dihapus dari section. Tidak ada label konten contoh.
- Teks pratinjau, preview bar, dan kredit gambar footer dihapus.
- Situs memakai indexing aktif, `robots.txt` allow, dan `sitemap.xml`.
- Tidak ada reveal berbasis JavaScript. Hero entrance CSS dan pinned activities menjadi momen utama.
- Activities memakai CSS media query agar mobile dan reduced motion tidak bergantung pada JavaScript.
- Caption foto di lightbox dihapus. Kredit tetap ditampilkan.
- Nilai komunitas memakai nomor 01-04 sebagai indeks editorial, bukan urutan proses.
