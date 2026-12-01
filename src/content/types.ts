export const NEWS_CATEGORIES = [
  "Kegiatan OMK",
  "Spiritualitas",
  "Pelayanan sosial",
  "Pengumuman",
  "Kegiatan paroki",
  "Kegiatan keuskupan",
] as const;

export const ACTIVITY_CATEGORIES = [
  "Spiritualitas",
  "Persaudaraan",
  "Pelayanan",
  "Sosial kemasyarakatan",
  "Kegiatan paroki",
] as const;

export type NewsCategory = (typeof NEWS_CATEGORIES)[number];
export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export type CoverImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit?: string;
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "quote"; text: string; cite?: string }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | { type: "list"; items: readonly string[]; ordered?: boolean };

export type NewsArticle = {
  title: string;
  slug: string;
  date: string;
  category: NewsCategory;
  excerpt: string;
  author: string;
  published: boolean;
  featured?: boolean;
  cover?: CoverImage;
  body: readonly ContentBlock[];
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

export const REFLECTION_CATEGORIES = [
  "Renungan",
  "Refleksi iman",
  "Inspirasi Kitab Suci",
  "Doa orang muda",
  "Pengenalan Santo Yohanes Berchmans",
] as const;

export type ReflectionCategory = (typeof REFLECTION_CATEGORIES)[number];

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

export type Reflection = {
  title: string;
  slug: string;
  date: string;
  category: ReflectionCategory;
  excerpt: string;
  author: string;
  reviewedBy?: string;
  reviewedAt?: string;
  published: boolean;
  cover?: CoverImage;
  body: readonly ContentBlock[];
};

export type ReflectionSummary = Omit<Reflection, "body">;

export type NewsSummary = Omit<NewsArticle, "body">;
