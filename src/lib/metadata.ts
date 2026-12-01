import type { Metadata } from "next";

import { ORGANIZATION } from "@/data/organization";
import { getSiteUrl } from "@/lib/site";

export const DEFAULT_OG_IMAGE = {
  path: "/assets/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Jembatan Kapuas di Putussibau dengan nama OMK Santo Yohanes Berchmans",
} as const;

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: readonly string[];
};

export function absoluteUrl(path: string, siteUrl: string): string {
  return new URL(path, siteUrl).toString();
}

export function createPageMetadata(
  input: PageMetadataInput,
  siteUrl: string = getSiteUrl(),
): Metadata {
  const url = absoluteUrl(input.path, siteUrl);
  const imageUrl = absoluteUrl(DEFAULT_OG_IMAGE.path, siteUrl);
  const fullTitle = input.absoluteTitle
    ? input.title
    : `${input.title} | ${ORGANIZATION.name}`;
  const image = {
    url: imageUrl,
    width: DEFAULT_OG_IMAGE.width,
    height: DEFAULT_OG_IMAGE.height,
    alt: DEFAULT_OG_IMAGE.alt,
  };

  const baseOpenGraph = {
    title: fullTitle,
    description: input.description,
    url,
    siteName: ORGANIZATION.name,
    locale: "id_ID",
    images: [image],
  };

  const openGraph: Metadata["openGraph"] =
    input.type === "article"
      ? {
          ...baseOpenGraph,
          type: "article",
          publishedTime: input.publishedTime,
          authors: input.authors ? [...input.authors] : undefined,
        }
      : {
          ...baseOpenGraph,
          type: "website",
        };

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: {
      canonical: url,
    },
    robots: {
      index: false,
      follow: false,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [imageUrl],
    },
  };
}
