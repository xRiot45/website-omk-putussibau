import type { CoverImage } from "@/content/types";

export type StockImage = Omit<CoverImage, "credit"> & {
  credit: string;
  source: string;
  license: string;
  licenseUrl: string;
};

export const STOCK_IMAGES = {
  forestLight: {
    src: "/assets/stock/forest-light.webp",
    alt: "Cahaya matahari menembus hutan pinus yang lebat.",
    width: 2000,
    height: 1332,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2000&q=70&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  forestBridge: {
    src: "/assets/stock/forest-bridge.webp",
    alt: "Jembatan kayu di tengah hutan hijau.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  river: {
    src: "/assets/stock/river.webp",
    alt: "Aliran sungai berbatu di tengah hutan.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  hills: {
    src: "/assets/stock/hills.webp",
    alt: "Perbukitan hijau dengan cahaya pagi.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  churchInterior: {
    src: "/assets/stock/church-interior.webp",
    alt: "Interior gereja dengan bangku kayu dan jendela kaca patri.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1438032005730-c779502df39b?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  mistyMountains: {
    src: "/assets/stock/misty-mountains.webp",
    alt: "Pegunungan berkabut saat matahari terbit.",
    width: 1600,
    height: 953,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  lake: {
    src: "/assets/stock/lake.webp",
    alt: "Danau biru di antara pegunungan.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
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
  valley: {
    src: "/assets/stock/valley.webp",
    alt: "Lembah berbatu dengan pohon-pohon tinggi.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1600&q=72&fm=webp",
    license: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
  },
  bible: {
    src: "/assets/stock/bible.webp",
    alt: "Alkitab terbuka di atas meja kayu.",
    width: 1600,
    height: 1067,
    credit: "Unsplash",
    source:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1600&q=72&fm=webp",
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
  bridgeKapuas: {
    src: "/assets/hero-kapuas-bridge.webp",
    alt: "Jembatan di atas Sungai Kapuas di Putussibau.",
    width: 700,
    height: 475,
    credit: "Lookmie",
    source:
      "https://commons.wikimedia.org/wiki/File:Kapuas_Bridge_Putussibau.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
} as const satisfies Record<string, StockImage>;
