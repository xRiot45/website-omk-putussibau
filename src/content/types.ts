export const ACTIVITY_CATEGORIES = [
  "Spiritualitas",
  "Persaudaraan",
  "Pelayanan",
  "Sosial kemasyarakatan",
  "Kegiatan paroki",
] as const;

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export type CoverImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

export type Activity = {
  title: string;
  date?: string;
  category: ActivityCategory;
  excerpt: string;
  published: boolean;
  cover?: CoverImage;
  link?: {
    label: string;
    href: string;
  };
};

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  consent: boolean;
};

export type GalleryAlbum = {
  title: string;
  slug: string;
  year: number;
  category: ActivityCategory;
  published: boolean;
  photos: readonly GalleryPhoto[];
};
