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
        consent: true,
      },
      {
        id: "contoh-2",
        ...STOCK_IMAGES.lake,
        consent: true,
      },
      {
        id: "contoh-3",
        ...STOCK_IMAGES.nightMountains,
        consent: true,
      },
      {
        id: "contoh-4",
        ...STOCK_IMAGES.valley,
        consent: true,
      },
      {
        id: "contoh-5",
        ...STOCK_IMAGES.bible,
        consent: true,
      },
      {
        id: "contoh-6",
        ...STOCK_IMAGES.hills,
        consent: true,
      },
    ],
  },
];
