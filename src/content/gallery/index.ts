import type { GalleryAlbum } from "@/content/types";

const photo = (index: number, width: number, height: number, alt: string) => ({
  id: `galeri-${String(index).padStart(2, "0")}`,
  src: `/assets/galleries/galeri-${String(index).padStart(2, "0")}.webp`,
  alt,
  width,
  height,
  consent: true,
});

export const GALLERY_ALBUMS: readonly GalleryAlbum[] = [
  {
    title: "Galeri Kegiatan",
    slug: "galeri-kegiatan",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [
      photo(
        1,
        1500,
        1000,
        "Anggota OMK berfoto bersama di depan jendela kaca patri gereja.",
      ),
      photo(
        2,
        1500,
        1000,
        "Anggota OMK berfoto bersama sambil memegang lembar nyanyian di dalam gereja.",
      ),
      photo(
        3,
        1500,
        1000,
        "Dua anggota OMK bersiap di dekat keyboard saat latihan musik.",
      ),
      photo(
        4,
        1500,
        1000,
        "Seorang anggota OMK bernyanyi di mimbar dengan mikrofon.",
      ),
      photo(
        5,
        1500,
        1000,
        "Seorang anggota OMK bernyanyi dengan mikrofon sambil menggerakkan tangan.",
      ),
      photo(
        6,
        1500,
        1000,
        "Seorang anggota OMK memainkan keyboard saat latihan musik.",
      ),
      photo(
        7,
        1500,
        1000,
        "Tiga anggota OMK bernyanyi bersama dengan mikrofon.",
      ),
      photo(
        8,
        1500,
        1000,
        "Empat anggota OMK pria bernyanyi sambil memegang lembar nyanyian.",
      ),
      photo(
        9,
        1500,
        1000,
        "Sekelompok anggota OMK pria bernyanyi bersama di dalam gereja.",
      ),
      photo(
        10,
        1500,
        1000,
        "Dua anggota OMK berpose di lorong gereja sambil menunjuk ke arah kamera.",
      ),
      photo(11, 1000, 1500, "Seorang anggota OMK berpose di lorong gereja."),
      photo(12, 1500, 1000, "Foto bersama anggota OMK di dalam gereja."),
      photo(13, 1500, 1000, "Tiga anggota OMK berpose di bangku gereja."),
      photo(
        14,
        1500,
        1000,
        "Dua anggota OMK berjabat tangan di depan salib dengan latar kain merah.",
      ),
      photo(
        15,
        1000,
        1500,
        "Seorang anggota OMK berbicara di depan salib dengan latar kain merah.",
      ),
      photo(
        16,
        1024,
        768,
        "Umat dan anggota OMK berfoto bersama di dalam gereja.",
      ),
      photo(
        17,
        1024,
        768,
        "Foto bersama umat dan anggota OMK dari belakang gereja.",
      ),
    ],
  },
];
