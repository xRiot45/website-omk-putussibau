---
project: Website OMK Santo Yohanes Berchmans Putussibau
doc_type: Product Requirements Document (PRD)
version: "1.0"
status: Draft dasar kebutuhan produk
language: id
platform: Website responsif
stack: [Next.js (App Router), TypeScript, Tailwind CSS]
app_model: Website statis, tanpa backend dan database
companion_docs: [DESIGN.md]
source_of_truth_for: kebutuhan produk (apa yang dibangun dan mengapa)
---

# PRD — Website OMK Santo Yohanes Berchmans Putussibau

> **Produksi:** landing memakai konten kegiatan, foto dokumentasi, dan Visi/Misi komunitas. Indexing aktif, `sitemap.xml` tersedia, dan `NEXT_PUBLIC_SITE_URL` produksi diisi `https://omkputussibau.vercel.app`. Tidak ada label pratinjau atau kredit gambar di footer. Lihat `DESIGN-PREVIEW.md`.
>
> **Berita dan Renungan ditunda:** situs statis ini belum punya CMS/CRUD. Landing memakai Visi/Misi resmi dan section Santo Yohanes Berchmans. Berita dan Renungan dapat dikembalikan setelah ada alur konten yang nyata.

## Daftar Isi

0. [Ringkasan Cepat dan Instruksi untuk AI Agent](#0-ringkasan-cepat-dan-instruksi-untuk-ai-agent)
1. [Ringkasan Produk](#1-ringkasan-produk)
2. [Konteks dan Prinsip Produk](#2-konteks-dan-prinsip-produk)
3. [Sasaran Pengguna](#3-sasaran-pengguna)
4. [Ruang Lingkup Produk](#4-ruang-lingkup-produk)
5. [Keputusan Produk (DEC)](#5-keputusan-produk-dec)
6. [Sitemap dan Spesifikasi Halaman](#6-sitemap-dan-spesifikasi-halaman)
7. [Kebutuhan Fungsional (FR)](#7-kebutuhan-fungsional-fr)
8. [Kebutuhan Non-Fungsional (NFR)](#8-kebutuhan-non-fungsional-nfr)
9. [Identitas Visual dan Prinsip UI](#9-identitas-visual-dan-prinsip-ui)
10. [Arsitektur Teknis dan Batasan Implementasi](#10-arsitektur-teknis-dan-batasan-implementasi)
11. [Strategi Konten dan Sumber Materi](#11-strategi-konten-dan-sumber-materi)
12. [Kriteria Penerimaan (AC)](#12-kriteria-penerimaan-ac)
13. [Metrik Keberhasilan](#13-metrik-keberhasilan)
14. [Risiko dan Mitigasi](#14-risiko-dan-mitigasi)
15. [Rencana Tahapan Pengerjaan](#15-rencana-tahapan-pengerjaan)
16. [Hal yang Belum Diputuskan (TBD)](#16-hal-yang-belum-diputuskan-tbd)
17. [Hubungan PRD.md dengan DESIGN.md](#17-hubungan-prdmd-dengan-designmd)

---

## 0. Ringkasan Cepat dan Instruksi untuk AI Agent

### 0.1 Ringkasan dalam satu paragraf

Website publik statis berbahasa Indonesia untuk komunitas Orang Muda Katolik (OMK) Santo Yohanes Berchmans di Putussibau, Kapuas Hulu, Kalimantan Barat. Website memuat profil komunitas, kegiatan, berita, galeri foto, konten spiritualitas, dan kontak. Dibangun dengan Next.js (App Router), TypeScript, dan Tailwind CSS sebagai output statis. **Tanpa backend, database, CMS, autentikasi, maupun dashboard admin.** Konten dikelola lewat berkas di repositori Git dan diperbarui lewat deployment ulang.

### 0.2 Aturan wajib bagi AI agent

**Lakukan:**

1. Baca seluruh PRD sebelum mengubah atau membuat kode.
2. Patuhi ruang lingkup MVP ([Bagian 4](#4-ruang-lingkup-produk)) dan keputusan produk ([Bagian 5](#5-keputusan-produk-dec)).
3. Gunakan TypeScript dan komponen internal.
4. Gunakan logo resmi sebagai acuan identitas visual.
5. Utamakan dokumentasi asli komunitas daripada gambar generik.
6. Ikuti `DESIGN.md` setelah dokumen tersebut tersedia.
7. Pastikan hasil akhir kompatibel dengan static hosting.

**Jangan:**

1. Menambahkan backend, database, CMS, authentication, CRUD, atau dashboard admin.
2. Mengasumsikan informasi organisasi yang belum dikonfirmasi (lihat [Bagian 16](#16-hal-yang-belum-diputuskan-tbd)).
3. Menambahkan dependensi tanpa kebutuhan yang jelas.

**Jika terjadi konflik:** bila instruksi implementasi bertentangan dengan keputusan produk di dokumen ini, hentikan asumsi dan minta klarifikasi sebelum membuat perubahan arsitektur yang berdampak besar.

### 0.3 Konvensi ID dalam dokumen

| Awalan    | Arti                              | Lokasi                                         |
| --------- | --------------------------------- | ---------------------------------------------- |
| `DEC-xxx` | Keputusan produk yang sudah final | [Bagian 5](#5-keputusan-produk-dec)            |
| `FR-xxx`  | Kebutuhan fungsional              | [Bagian 7](#7-kebutuhan-fungsional-fr)         |
| `AC-xxx`  | Kriteria penerimaan               | [Bagian 12](#12-kriteria-penerimaan-ac)        |
| `TBD-xxx` | Hal yang belum diputuskan         | [Bagian 16](#16-hal-yang-belum-diputuskan-tbd) |

### 0.4 Prioritas

| Kode | Arti                                                         |
| ---- | ------------------------------------------------------------ |
| P0   | Wajib tersedia pada peluncuran MVP                           |
| P1   | Penting, dapat diselesaikan setelah fungsi utama             |
| P2   | Opsional; dikerjakan hanya jika waktu dan manfaatnya sepadan |

---

## 1. Ringkasan Produk

Website OMK Santo Yohanes Berchmans Putussibau adalah website publik yang menjadi pusat informasi dan representasi digital komunitas Orang Muda Katolik Santo Yohanes Berchmans di Putussibau.

- **Audiens:** anggota OMK, umat Katolik, dan masyarakat umum.
- **Isi:** identitas komunitas, kegiatan, berita, dokumentasi foto, spiritualitas, dan informasi kontak.
- **Model:** website statis untuk meminimalkan biaya operasional dan kompleksitas pemeliharaan. Versi pertama tidak menggunakan backend, database, CMS, autentikasi, maupun dashboard admin. Konten dikelola melalui berkas proyek dan diperbarui melalui perubahan kode serta deployment ulang.

### 1.1 Tujuan utama

1. Memperkenalkan identitas dan nilai komunitas OMK Santo Yohanes Berchmans.
2. Menyediakan informasi kegiatan dan publikasi komunitas.
3. Menjadi arsip digital dokumentasi perjalanan komunitas.
4. Memudahkan pengunjung menemukan kanal komunikasi resmi komunitas.
5. Menyediakan pengalaman menjelajah yang nyaman pada perangkat desktop maupun mobile.

### 1.2 Pernyataan produk

> Ruang digital yang memperkenalkan identitas, iman, persaudaraan, karya pelayanan, dan perjalanan OMK Santo Yohanes Berchmans Putussibau.

### 1.3 Slogan komunikasi (usulan, belum resmi)

**Bertumbuh dalam Iman, Bersatu dalam Persaudaraan, Bergerak dalam Pelayanan.**

Slogan ini adalah usulan arah komunikasi dan perlu persetujuan komunitas sebelum dipublikasikan sebagai slogan resmi (lihat `TBD-010`).

---

## 2. Konteks dan Prinsip Produk

### 2.1 Latar belakang

Komunitas memiliki logo serta aset foto dan dokumentasi kegiatan, dan memiliki akun Instagram sebagai salah satu kanal publikasi. Website melengkapi media sosial dengan informasi yang lebih terstruktur dan dapat diakses melalui alamat website tersendiri.

### 2.2 Konteks organisasi yang telah dikonfirmasi

| Aspek                | Informasi                                               |
| -------------------- | ------------------------------------------------------- |
| Nama resmi komunitas | OMK Santo Yohanes Berchmans                             |
| Lokasi               | Putussibau, Kapuas Hulu, Kalimantan Barat               |
| Target pengunjung    | Anggota OMK, umat Katolik, dan masyarakat umum          |
| Kanal media sosial   | <https://www.instagram.com/omkputussibau/>              |
| Aset visual          | Pengguna memiliki logo, foto, dan dokumentasi komunitas |

### 2.3 Prinsip produk

| Prinsip                | Penjelasan                                                                    |
| ---------------------- | ----------------------------------------------------------------------------- |
| Identitas              | Mempertahankan identitas visual dan nama resmi komunitas.                     |
| Kesederhanaan          | Hanya membangun fitur yang memiliki manfaat jelas.                            |
| Efisiensi biaya        | Menghindari layanan backend berbayar dan infrastruktur yang tidak diperlukan. |
| Kemudahan pemeliharaan | Konten dan struktur proyek mudah dipahami serta diperbarui.                   |
| Aksesibilitas          | Konten mudah dibaca dan digunakan oleh beragam pengunjung.                    |
| Keaslian               | Mengutamakan dokumentasi asli komunitas daripada gambar ilustrasi generik.    |

---

## 3. Sasaran Pengguna

### 3.1 Segmen pengguna

| Segmen             | Kebutuhan utama                                                  |
| ------------------ | ---------------------------------------------------------------- |
| Anggota OMK        | Menemukan informasi, berita, kegiatan, dan dokumentasi komunitas |
| Orang muda Katolik | Mengenal komunitas dan mengetahui cara menghubunginya            |
| Umat Katolik       | Mengetahui aktivitas dan karya pelayanan OMK                     |
| Masyarakat umum    | Memahami kegiatan sosial dan kontribusi komunitas                |

### 3.2 Kebutuhan pengguna

1. Pengunjung dapat memahami identitas komunitas dari halaman beranda.
2. Pengunjung dapat menemukan informasi tentang komunitas.
3. Pengunjung dapat membaca berita dan informasi kegiatan.
4. Pengunjung dapat melihat dokumentasi foto.
5. Pengunjung dapat membaca konten spiritualitas.
6. Pengunjung dapat menemukan akun media sosial atau kontak komunitas.

---

## 4. Ruang Lingkup Produk

### 4.1 Termasuk dalam MVP

- Website publik yang responsif.
- Halaman: Beranda, Tentang Kami, Kegiatan, Berita (+ detail berita), Galeri, Spiritualitas, Kontak.
- Navigasi desktop dan mobile.
- Filter kategori pada konten yang tersedia secara lokal.
- Pencarian artikel lokal, hanya jika implementasinya ringan dan tidak membutuhkan layanan backend.
- Lightbox foto.
- Tautan berbagi artikel menggunakan kemampuan browser atau URL berbagi.
- Metadata SEO dasar.
- Sitemap dan `robots.txt`.
- Pengelolaan konten berbasis berkas lokal.
- Deployment sebagai website statis.

### 4.2 Tidak termasuk dalam MVP (eksplisit)

- CRUD konten melalui website.
- Dashboard admin.
- Login dan registrasi pengguna.
- Database.
- Backend atau API aplikasi.
- CMS.
- Manajemen anggota.
- Pendaftaran anggota yang menyimpan data ke server.
- Komentar artikel.
- Forum atau chat internal.
- Notifikasi berbasis server.
- Sistem pembayaran atau donasi.
- Kalender yang tersinkronisasi dengan layanan eksternal.
- Analitik pengguna yang memerlukan pelacakan invasif.

### 4.3 Alur pembaruan konten (tanpa CMS)

Pengurus OMK adalah pemilik dan penyedia materi publikasi, tetapi tidak dapat mengubah konten langsung melalui antarmuka website karena tidak ada CMS atau dashboard admin.

1. Pengurus menyiapkan teks, foto, dan informasi kegiatan.
2. Materi diserahkan kepada pengelola teknis website.
3. Pengelola memperbarui berkas konten di repositori proyek.
4. Perubahan diperiksa dan dikirim ke repositori Git.
5. Proses deployment membangun ulang website statis.
6. Konten terbaru tampil di website setelah deployment selesai.

CMS mandiri dapat dipertimbangkan sebagai pengembangan masa depan, bukan bagian dari versi pertama.

---

## 5. Keputusan Produk (DEC)

Keputusan berikut sudah final dan menjadi acuan implementasi versi pertama.

| ID      | Keputusan                                                                                          |
| ------- | -------------------------------------------------------------------------------------------------- |
| DEC-001 | Nama resmi website adalah OMK Santo Yohanes Berchmans                                              |
| DEC-002 | Target pengunjung mencakup anggota OMK, umat Katolik, dan masyarakat umum                          |
| DEC-003 | Website versi pertama bersifat statis                                                              |
| DEC-004 | Tidak ada CRUD melalui website                                                                     |
| DEC-005 | Tidak ada dashboard admin                                                                          |
| DEC-006 | Tidak ada backend dan database                                                                     |
| DEC-007 | Konten dikelola melalui berkas lokal dan deployment ulang                                          |
| DEC-008 | Next.js App Router digunakan sebagai framework                                                     |
| DEC-009 | TypeScript digunakan sebagai bahasa utama                                                          |
| DEC-010 | Tailwind CSS digunakan untuk styling                                                               |
| DEC-011 | UI dibuat menggunakan komponen internal, tanpa UI component library eksternal                      |
| DEC-012 | Logo komunitas menjadi sumber utama identitas visual                                               |
| DEC-013 | Hijau menjadi warna utama website, dengan kuning, merah, biru, dan cokelat sebagai warna pendukung |
| DEC-014 | Foto dan dokumentasi asli komunitas diprioritaskan                                                 |

---

## 6. Sitemap dan Spesifikasi Halaman

### 6.1 Sitemap

```text
/
├── /tentang-kami/
├── /kegiatan/
├── /berita/
│   └── /berita/[slug]/
├── /galeri/
├── /spiritualitas/
└── /kontak/
```

Halaman `/wilayah/` hanya opsi pengembangan. Halaman ini dibuat hanya jika komunitas memiliki materi dan dokumentasi per wilayah yang cukup (lihat `TBD-009`).

### 6.2 Beranda — `/`

**Tujuan:** memperkenalkan komunitas dan mengarahkan pengunjung ke informasi utama.

**Urutan konten:**

1. Navbar dan navigasi utama.
2. Hero berisi identitas, pesan utama, dan foto komunitas.
3. Pengenalan singkat komunitas.
4. Nilai utama komunitas.
5. Sorotan kegiatan.
6. Berita terbaru.
7. Pratinjau galeri.
8. Pratinjau konten spiritualitas.
9. Ajakan untuk mengenal atau menghubungi komunitas.
10. Footer dan tautan media sosial.

**Kriteria penerimaan:**

- Identitas komunitas terlihat jelas tanpa harus menggulir halaman.
- Pengunjung dapat menuju halaman utama melalui navigasi.
- CTA mengarah ke halaman atau kanal yang benar.
- Layout dapat digunakan pada layar mobile dan desktop.
- Foto berasal dari aset komunitas atau aset yang memiliki izin.

### 6.3 Tentang Kami — `/tentang-kami/`

**Tujuan:** menjelaskan identitas dan latar belakang komunitas.

**Konten:**

- Nama dan identitas komunitas.
- Sejarah komunitas.
- Makna nama Santo Yohanes Berchmans bagi komunitas.
- Visi dan misi.
- Nilai-nilai komunitas.
- Struktur kepengurusan, jika data telah disetujui untuk dipublikasikan.
- Dokumentasi perjalanan komunitas.

> **Peringatan:** sejarah, visi, misi, struktur pengurus, dan penjelasan identitas pelindung harus memakai informasi yang telah dikonfirmasi komunitas. Jangan membuat fakta organisasi yang belum tersedia (lihat `TBD-002`, `TBD-003`, `TBD-004`).

### 6.4 Kegiatan — `/kegiatan/`

**Tujuan:** menampilkan ragam aktivitas komunitas.

**Kategori yang dapat digunakan:** Spiritualitas, Persaudaraan, Pelayanan, Sosial kemasyarakatan, Kegiatan paroki.

**Field per item kegiatan:**

| Field     | Keterangan                                  |
| --------- | ------------------------------------------- |
| Judul     | Judul kegiatan                              |
| Tanggal   | Jika tersedia                               |
| Ringkasan | Ringkasan singkat                           |
| Foto      | Foto dokumentasi                            |
| Kategori  | Salah satu kategori di atas                 |
| Tautan    | Ke berita atau album terkait, jika tersedia |

### 6.5 Berita — `/berita/` dan `/berita/[slug]/`

> **Status: ditunda.** Situs statis belum punya CMS/CRUD. Spesifikasi ini menjadi scope produksi setelah alur konten tersedia.

**Tujuan:** menyediakan publikasi dan cerita kegiatan komunitas.

**Fitur:**

- Daftar artikel.
- Kategori artikel.
- Artikel unggulan.
- Ringkasan artikel.
- Tanggal publikasi.
- Gambar sampul.
- Halaman detail artikel.
- Tautan berbagi artikel.
- Artikel terkait, jika tersedia.

**Kategori awal yang diusulkan:** Kegiatan OMK, Spiritualitas, Pelayanan sosial, Pengumuman, Kegiatan paroki, Kegiatan keuskupan.

**Kriteria penerimaan:**

- Setiap artikel memiliki URL yang stabil.
- Halaman detail menampilkan judul, tanggal, isi, dan gambar yang relevan.
- Artikel yang tidak berstatus publikasi tidak tampil di halaman publik.
- Kategori hanya ditampilkan jika memiliki data.

### 6.6 Galeri — `/galeri/`

**Tujuan:** menjadi arsip visual kegiatan komunitas.

**Fitur:**

- Album foto.
- Kategori album.
- Pengelompokan berdasarkan kegiatan atau tahun jika datanya tersedia.
- Grid foto responsif.
- Lightbox untuk melihat foto lebih besar.
- Navigasi foto sebelumnya dan berikutnya.
- Teks alternatif gambar.

> **Privasi:** foto yang menampilkan anggota atau masyarakat harus dipublikasikan dengan memperhatikan persetujuan dan privasi pihak yang bersangkutan, terutama anak di bawah umur (lihat `TBD-007`).

### 6.7 Spiritualitas — `/spiritualitas/`

> **Status: ditunda.** Situs statis belum punya CMS/CRUD. Spesifikasi ini menjadi scope produksi setelah alur konten tersedia.

**Tujuan:** menyediakan konten pembinaan dan inspirasi iman.

**Jenis konten:** Renungan, Refleksi iman, Inspirasi Kitab Suci, Doa orang muda, Pengenalan Santo Yohanes Berchmans.

> **Tinjauan:** konten keagamaan harus ditinjau oleh pihak komunitas yang berwenang sebelum dipublikasikan.

### 6.8 Kontak — `/kontak/`

**Tujuan:** memudahkan pengunjung menghubungi komunitas.

**Konten:**

- Tautan Instagram resmi.
- Nomor WhatsApp atau kontak publik, jika telah disetujui (lihat `TBD-005`).
- Informasi lokasi atau paroki, jika telah dikonfirmasi.
- Ajakan untuk mengikuti kegiatan komunitas.

**Batasan:** kontak memakai tautan eksternal. Versi pertama tidak menyimpan pesan atau formulir ke database.

---

## 7. Kebutuhan Fungsional (FR)

ID digunakan sebagai referensi konsisten untuk implementasi dan pengujian. Arti prioritas ada di [Bagian 0.4](#04-prioritas).

| ID     | Kebutuhan                                                            | Prioritas |
| ------ | -------------------------------------------------------------------- | --------- |
| FR-001 | Website menampilkan halaman beranda                                  | P0        |
| FR-002 | Website menyediakan navigasi ke seluruh halaman utama                | P0        |
| FR-003 | Website menampilkan profil komunitas                                 | P0        |
| FR-004 | Website menampilkan daftar kegiatan                                  | P0        |
| FR-005 | Website menampilkan daftar berita                                    | P0        |
| FR-006 | Website menyediakan halaman detail berita                            | P0        |
| FR-007 | Website menampilkan galeri foto                                      | P0        |
| FR-008 | Pengunjung dapat membuka foto melalui lightbox                       | P1        |
| FR-009 | Website menampilkan konten spiritualitas                             | P1        |
| FR-010 | Website menyediakan informasi kontak dan media sosial                | P0        |
| FR-011 | Website menyediakan navigasi mobile                                  | P0        |
| FR-012 | Website menyediakan filter kategori konten yang tersedia             | P1        |
| FR-013 | Website menyediakan pencarian artikel lokal jika layak secara teknis | P2        |
| FR-014 | Website menyediakan metadata SEO pada halaman publik                 | P0        |
| FR-015 | Website menyediakan sitemap dan `robots.txt`                         | P0        |
| FR-016 | Website dapat dibangun sebagai output statis                         | P0        |
| FR-017 | Konten publik dapat dikelola melalui berkas lokal                    | P0        |
| FR-018 | Tautan media sosial dapat dibuka dari website                        | P0        |

---

## 8. Kebutuhan Non-Fungsional (NFR)

### 8.1 Performa

- Halaman harus ringan dan cepat dimuat.
- Gunakan ukuran gambar yang sesuai dengan konteks tampilannya.
- Gunakan format gambar modern jika didukung oleh alur build dan hosting.
- Terapkan lazy loading pada gambar di luar area awal tampilan.
- Hindari JavaScript client-side yang tidak diperlukan.
- Prioritaskan React Server Components untuk konten statis.
- Gunakan Client Components hanya untuk interaksi yang membutuhkannya.

### 8.2 Responsivitas

Website harus mendukung ponsel kecil dan besar, tablet, laptop, dan desktop.

Tidak boleh ada overflow horizontal yang tidak disengaja. Navigasi, teks, foto, kartu, dan galeri harus menyesuaikan ukuran viewport.

### 8.3 Aksesibilitas

- Gunakan elemen HTML semantik.
- Sediakan teks alternatif untuk gambar informatif.
- Pastikan navigasi dapat digunakan dengan keyboard.
- Tampilkan focus state yang jelas.
- Jaga kontras teks dan latar belakang.
- Gunakan label yang jelas untuk kontrol interaktif.
- Hormati preferensi `prefers-reduced-motion`.

### 8.4 SEO

- Metadata unik untuk setiap halaman.
- Judul dan deskripsi halaman yang relevan.
- Open Graph metadata.
- URL yang mudah dibaca.
- Canonical URL jika diperlukan.
- Sitemap XML.
- `robots.txt`.
- Structured data yang sesuai dengan konten dan fakta yang telah diverifikasi.
- Gambar memiliki alt text yang deskriptif.

### 8.5 Keamanan dan privasi

- Jangan menyimpan data pribadi pengunjung karena versi pertama tidak memiliki backend.
- Jangan menampilkan informasi pribadi anggota tanpa persetujuan.
- Hindari memasukkan kredensial atau secret ke dalam source code publik.
- Pastikan tautan eksternal memakai atribut keamanan yang sesuai ketika dibuka di tab baru.
- Perhatikan persetujuan publikasi foto dan dokumentasi, khususnya anak di bawah umur.

### 8.6 Kompatibilitas

Browser modern yang didukung: Google Chrome, Microsoft Edge, Mozilla Firefox, Safari, serta browser mobile Android dan iOS.

---

## 9. Identitas Visual dan Prinsip UI

Bagian ini hanya menetapkan batasan identitas visual tingkat produk. Spesifikasi visual rinci (layout final, ukuran komponen, tipografi, aturan desain) dijelaskan di **DESIGN.md**.

### 9.1 Sumber identitas visual

Logo resmi yang diberikan pengguna adalah sumber utama identitas visual website (`DEC-012`).

| Nama warna    | Kode perkiraan | Peran           |
| ------------- | -------------- | --------------- |
| Forest Green  | `#016C0B`      | Warna utama     |
| Golden Yellow | `#FFE901`      | Aksen utama     |
| Catholic Red  | `#D40000`      | Aksen sekunder  |
| Royal Blue    | `#0647CA`      | Warna pendukung |
| Cross Brown   | `#98500E`      | Warna pendukung |

> Nilai warna adalah perkiraan dari gambar logo yang diberikan, **bukan** standar warna resmi yang telah disahkan komunitas.

### 9.2 Arah visual

- Gaya: Modern Catholic Editorial.
- Karakter: hangat, muda, bersih, humanis, dan informatif.
- Hijau menjadi identitas utama; kuning sebagai aksen; merah, biru, dan cokelat dipakai secara terbatas.
- Gunakan dokumentasi asli komunitas sebagai elemen visual utama.
- Hindari dekorasi berlebihan.
- Pertahankan bentuk, proporsi, dan warna asli logo.

### 9.3 Prinsip desain

1. Konten lebih penting daripada dekorasi.
2. Foto dokumentasi menjadi elemen visual utama.
3. Tipografi harus nyaman dibaca.
4. Layout harus konsisten di seluruh halaman.
5. Interaksi harus sederhana dan memiliki tujuan.
6. Desain harus mengutamakan pengalaman mobile.

---

## 10. Arsitektur Teknis dan Batasan Implementasi

### 10.1 Stack teknologi

| Lapisan         | Teknologi                                         |
| --------------- | ------------------------------------------------- |
| Framework       | Next.js, versi stabil terbaru yang kompatibel     |
| Routing         | Next.js App Router                                |
| Bahasa          | TypeScript                                        |
| UI              | React dengan komponen internal                    |
| Styling         | Tailwind CSS                                      |
| Ikon            | Lucide React                                      |
| Konten artikel  | Data TypeScript terstruktur (ROADMAP RM-002)      |
| Hosting         | Static hosting yang mendukung hasil build Next.js |
| Version control | Git dan GitHub                                    |

Versi dependensi ditetapkan dan dikunci saat inisialisasi proyek. Jangan memakai versi eksperimental tanpa alasan yang jelas.

### 10.2 Aturan arsitektur

- Gunakan pendekatan static-first.
- Utamakan Server Components; gunakan Client Components hanya untuk interaksi browser.
- Tidak menggunakan database.
- Tidak menggunakan backend aplikasi.
- Tidak menggunakan API route untuk kebutuhan website versi pertama.
- Tidak menggunakan authentication.
- Tidak menggunakan CMS.
- Konten disimpan dalam berkas lokal.
- Hindari ketergantungan pada layanan eksternal untuk menampilkan konten inti.

### 10.3 Static export

Target deployment adalah output statis dengan konfigurasi Next.js yang kompatibel dengan `output: "export"`, apabila seluruh kebutuhan memenuhi batasan static export.

**Implikasi:**

- Halaman harus dapat dihasilkan pada saat build.
- Data konten harus tersedia saat build.
- Tidak mengandalkan server runtime Next.js.
- Tidak menggunakan server actions.
- Tidak menggunakan route handler dinamis.
- Tidak mengandalkan optimasi gambar yang memerlukan image optimization server Next.js.
- Gambar harus disiapkan agar dapat disajikan langsung oleh static hosting.

### 10.4 Struktur proyek dan konten (usulan)

```text
src/
├── content/
│   ├── news/
│   ├── activities/
│   └── reflections/
├── data/
│   ├── organization.ts
│   ├── navigation.ts
│   ├── gallery.ts
│   └── social-links.ts
└── app/

public/
├── images/
│   ├── branding/
│   ├── hero/
│   ├── news/
│   ├── activities/
│   └── gallery/
└── logo/
```

**Format konten:**

- MDX untuk artikel yang membutuhkan struktur konten kaya.
- TypeScript atau JSON untuk data sederhana: navigasi, kategori, tautan sosial, metadata album.

**Field standar entri konten:**

| Field       | Keterangan                                                                                |
| ----------- | ----------------------------------------------------------------------------------------- |
| `title`     | Judul                                                                                     |
| `slug`      | Bagian URL yang stabil                                                                    |
| `date`      | Tanggal publikasi                                                                         |
| `category`  | Kategori                                                                                  |
| `excerpt`   | Ringkasan                                                                                 |
| `cover`     | Gambar sampul                                                                             |
| `author`    | Penulis                                                                                   |
| `published` | Status publikasi (artikel dengan nilai tidak terpublikasi tidak tampil di halaman publik) |

Validasi data konten dilakukan saat build agar kesalahan metadata ditemukan sebelum deployment.

---

## 11. Strategi Konten dan Sumber Materi

### 11.1 Prioritas sumber materi

1. Informasi resmi dari pengurus komunitas.
2. Logo, foto, dan dokumentasi yang disediakan komunitas.
3. Akun Instagram resmi OMK Putussibau.
4. Sumber paroki atau gereja yang dapat diverifikasi.
5. Publikasi media yang relevan, dengan atribusi yang sesuai.

### 11.2 Informasi yang belum dikonfirmasi

Jangan menganggap informasi yang belum dikonfirmasi sebagai fakta final. Informasi berikut masih membutuhkan konfirmasi sebelum dipublikasikan:

| Informasi                                                                 | TBD terkait |
| ------------------------------------------------------------------------- | ----------- |
| Sejarah resmi komunitas                                                   | `TBD-002`   |
| Penjelasan resmi nama Santo Yohanes Berchmans sebagai identitas komunitas | `TBD-002`   |
| Visi dan misi                                                             | `TBD-003`   |
| Struktur pengurus terbaru                                                 | `TBD-004`   |
| Jadwal kegiatan rutin                                                     | `TBD-006`   |
| Kontak publik yang disetujui                                              | `TBD-005`   |
| Daftar wilayah atau stasi yang masih aktif                                | `TBD-009`   |
| Persetujuan penggunaan foto dan dokumentasi                               | `TBD-007`   |

### 11.3 Pedoman editorial

- Gunakan bahasa Indonesia yang jelas, ramah, dan inklusif.
- Hindari klaim yang tidak dapat diverifikasi.
- Periksa nama, tanggal, lokasi, dan pihak yang terlibat.
- Berikan kredit untuk foto atau materi milik pihak lain.
- Pastikan publikasi telah disetujui pihak yang berwenang.
- Gunakan tanggal publikasi yang konsisten.
- Hindari mengunggah informasi pribadi anggota.

---

## 12. Kriteria Penerimaan (AC)

Produk MVP dinyatakan memenuhi kebutuhan apabila seluruh kriteria berikut terpenuhi.

### AC-001 — Identitas

- Nama komunitas ditampilkan secara konsisten.
- Logo resmi digunakan tanpa perubahan bentuk atau warna.
- Informasi yang belum dikonfirmasi tidak ditampilkan sebagai fakta.

### AC-002 — Navigasi

- Seluruh halaman utama dapat diakses.
- Navigasi desktop dan mobile berfungsi.
- Tidak ada tautan internal yang rusak.

### AC-003 — Konten

- Halaman berita dan detail berita berfungsi.
- Halaman kegiatan dapat menampilkan data yang tersedia.
- Galeri dapat menampilkan foto.
- Lightbox berfungsi jika fitur tersebut termasuk build MVP.
- Konten yang belum disetujui untuk publikasi tidak dipublikasikan.

### AC-004 — Responsivitas

- Semua halaman dapat digunakan pada mobile dan desktop.
- Tidak ada elemen utama yang terpotong.
- Teks dan tombol tetap mudah dibaca serta digunakan.

### AC-005 — Static website

- Build produksi berhasil.
- Hasil build dapat disajikan melalui static hosting.
- Halaman inti tidak membutuhkan backend atau database.
- Interaksi frontend tidak menyebabkan error yang menghalangi penggunaan.

### AC-006 — SEO dan aksesibilitas

- Setiap halaman utama memiliki metadata.
- Sitemap dan `robots.txt` tersedia.
- Gambar informatif memiliki alt text.
- Navigasi dasar dapat digunakan dengan keyboard.
- Struktur heading dan HTML semantik diterapkan.

---

## 13. Metrik Keberhasilan

Metrik adalah indikator evaluasi, bukan jaminan hasil.

| Area          | Indikator                                                                  |
| ------------- | -------------------------------------------------------------------------- |
| Ketersediaan  | Website dapat diakses melalui domain                                       |
| Navigasi      | Pengunjung dapat menemukan halaman utama                                   |
| Konten        | Informasi komunitas dan dokumentasi tersedia                               |
| Responsivitas | Halaman dapat digunakan pada mobile dan desktop                            |
| Performa      | Target Lighthouse Performance minimal 90 pada pengujian yang representatif |
| SEO           | Metadata dan sitemap terpasang dengan benar                                |
| Pemeliharaan  | Konten dapat diperbarui melalui workflow Git                               |
| Biaya         | Tidak ada biaya database, backend, atau CMS untuk MVP                      |

---

## 14. Risiko dan Mitigasi

| Risiko                                   | Dampak                                     | Mitigasi                                                                         |
| ---------------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------- |
| Materi komunitas belum lengkap           | Halaman kosong atau informasi tidak akurat | Publikasikan halaman secara bertahap dan tandai materi yang belum tersedia       |
| Foto berukuran besar                     | Website lambat                             | Optimalkan ukuran dan format gambar sebelum deployment                           |
| Pengurus ingin mengubah konten sendiri   | Ketergantungan pada pengelola teknis       | Jelaskan workflow konten; evaluasi CMS pada fase berikutnya                      |
| Informasi organisasi berubah             | Konten website menjadi usang               | Tinjau data organisasi secara berkala                                            |
| Foto dipublikasikan tanpa izin           | Risiko privasi                             | Terapkan persetujuan publikasi dan seleksi dokumentasi                           |
| Hosting gratis memiliki batas penggunaan | Website dapat melampaui ketentuan paket    | Periksa ketentuan provider sebelum peluncuran                                    |
| Static export membatasi fitur            | Fitur tertentu tidak dapat digunakan       | Tetapkan batasan teknis sejak awal dan hindari fitur yang bergantung pada server |

---

## 15. Rencana Tahapan Pengerjaan

### Tahap 1 — Persiapan

- [ ] Konfirmasi identitas dan informasi resmi komunitas.
- [ ] Kumpulkan logo dan aset foto.
- [ ] Seleksi dokumentasi yang boleh dipublikasikan.
- [ ] Susun materi halaman utama.
- [ ] Tetapkan struktur konten.

### Tahap 2 — Desain

- [ ] Susun dokumen `DESIGN.md`.
- [ ] Tetapkan design tokens.
- [ ] Tentukan tipografi.
- [ ] Tentukan grid dan spacing.
- [ ] Buat wireframe desktop dan mobile.
- [ ] Tentukan komponen visual.

### Tahap 3 — Implementasi

- [ ] Inisialisasi Next.js dan TypeScript.
- [ ] Konfigurasi Tailwind CSS.
- [ ] Buat komponen internal.
- [ ] Implementasikan layout dan navigasi.
- [ ] Implementasikan halaman utama.
- [ ] Implementasikan konten lokal.
- [ ] Implementasikan interaksi frontend.

### Tahap 4 — Validasi dan Peluncuran

- [ ] Uji seluruh halaman.
- [ ] Uji responsivitas.
- [ ] Uji tautan dan interaksi.
- [ ] Uji build static export.
- [ ] Periksa SEO dan aksesibilitas.
- [ ] Optimalkan gambar.
- [ ] Deploy website.
- [ ] Uji website pada domain produksi.

---

## 16. Hal yang Belum Diputuskan (TBD)

Hal berikut harus dikonfirmasi atau ditetapkan sebelum implementasi terkait. Selama belum diputuskan, tampilkan sebagai placeholder atau jangan dipublikasikan; jangan mengarang isinya.

| ID      | Hal yang belum diputuskan         | Tindak lanjut                                     |
| ------- | --------------------------------- | ------------------------------------------------- |
| TBD-001 | Domain resmi website              | Periksa ketersediaan dan pilih domain             |
| TBD-002 | Sejarah resmi komunitas           | Minta materi dari pengurus                        |
| TBD-003 | Visi dan misi resmi               | Konfirmasi kepada pengurus                        |
| TBD-004 | Struktur pengurus terbaru         | Minta data yang disetujui untuk publikasi         |
| TBD-005 | Kontak WhatsApp publik            | Konfirmasi nomor yang boleh ditampilkan           |
| TBD-006 | Konten dan jadwal kegiatan        | Kumpulkan materi terbaru                          |
| TBD-007 | Persetujuan publikasi dokumentasi | Seleksi foto dan konfirmasi izin                  |
| TBD-008 | Hosting final                     | Diputuskan: Vercel dengan static export; periksa ketentuan paket sebelum peluncuran (ROADMAP M7) |
| TBD-009 | Halaman wilayah                   | Putuskan berdasarkan ketersediaan konten          |
| TBD-010 | Slogan resmi                      | Minta persetujuan komunitas atas slogan usulan    |

---

## 17. Hubungan PRD.md dengan DESIGN.md

`PRD.md` menetapkan **apa yang harus dibangun dan mengapa produk tersebut dibutuhkan**. `DESIGN.md` adalah turunan PRD dan menetapkan **bagaimana produk dirancang secara visual dan interaktif**.

### 17.1 Cakupan yang sebaiknya ada di DESIGN.md

- Prinsip dan arah visual.
- Color tokens lengkap.
- Typography scale.
- Spacing dan layout system.
- Grid dan breakpoint.
- Aturan penggunaan logo.
- Button dan komponen UI.
- Navbar dan footer.
- Desain setiap halaman.
- State interaksi.
- Responsive behavior.
- Motion dan animation.
- Accessibility visual.
- Panduan penggunaan aset gambar.

### 17.2 Aturan konsistensi

1. `PRD.md` adalah sumber kebenaran kebutuhan produk.
2. `DESIGN.md` tidak boleh menambahkan fitur produk yang bertentangan dengan PRD.
3. Jika kebutuhan produk berubah, perbarui PRD terlebih dahulu.
4. Jika keputusan visual berubah, perbarui `DESIGN.md`.
5. Informasi yang belum dikonfirmasi tetap ditandai sebagai TBD.
6. AI agent harus membaca PRD dan DESIGN sebelum mengimplementasikan fitur atau halaman.

---

*Akhir Dokumen PRD v1.0. Dokumen ini adalah dasar kebutuhan produk versi pertama. Detail visual dan spesifikasi komponen ditetapkan dalam `DESIGN.md`.*
