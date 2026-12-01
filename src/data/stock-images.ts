import type { CoverImage } from "@/content/types";

export type StockImage = Omit<CoverImage, "credit"> & {
  credit: string;
  source: string;
  license: string;
  licenseUrl: string;
};

export const STOCK_IMAGES = {
  nightMountains: {
    src: "/assets/stock/night-mountains.webp",
    alt: "Pegunungan bersalju di bawah langit malam berbintang.",
    width: 1600,
    height: 1068,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  saintBerchmans: {
    src: "/assets/stock/saint-berchmans.webp",
    alt: "Ukiran Santo Yohanes Berchmans berlutut di dekat meja altar sambil memegang salib dan rosario, dengan tengkorak di depannya.",
    width: 960,
    height: 1379,
    credit: "Rijksmuseum",
    source:
      "https://commons.wikimedia.org/wiki/File:Portret_van_jezu%C3%AFet_Johannes_(Jan)_Berchmans_Ioannes_Bercmans_(titel_op_object),_RP-P-BI-2363.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
} as const satisfies Record<string, StockImage>;
