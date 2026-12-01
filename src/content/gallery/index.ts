import type { GalleryAlbum } from "@/content/types";
import { STOCK_IMAGES } from "@/data/stock-images";

export const GALLERY_ALBUMS: readonly GalleryAlbum[] = [
  {
    title: "Galeri Contoh",
    slug: "galeri-contoh",
    year: 2026,
    category: "Spiritualitas",
    published: true,
    photos: [
      {
        id: "contoh-1",
        ...STOCK_IMAGES.mistyMountains,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
      {
        id: "contoh-2",
        ...STOCK_IMAGES.lake,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
      {
        id: "contoh-3",
        ...STOCK_IMAGES.nightMountains,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
      {
        id: "contoh-4",
        ...STOCK_IMAGES.valley,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
      {
        id: "contoh-5",
        ...STOCK_IMAGES.bible,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
      {
        id: "contoh-6",
        ...STOCK_IMAGES.hills,
        caption: "Contoh suasana untuk pratinjau desain.",
        consent: true,
      },
    ],
  },
];
