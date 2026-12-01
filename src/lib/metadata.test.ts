import { describe, expect, test } from "bun:test";

import { absoluteUrl, createPageMetadata } from "@/lib/metadata";

const siteUrl = "https://omk.example.org";

describe("absoluteUrl", () => {
  test("resolves a path against the site URL", () => {
    expect(absoluteUrl("/contoh/", siteUrl)).toBe(
      "https://omk.example.org/contoh/",
    );
  });
});

describe("createPageMetadata", () => {
  test("builds canonical, Open Graph, and Twitter metadata", () => {
    const metadata = createPageMetadata(
      {
        title: "Halaman contoh",
        description: "Kabar komunitas.",
        path: "/contoh/",
      },
      siteUrl,
    );

    expect(metadata.alternates?.canonical).toBe(
      "https://omk.example.org/contoh/",
    );
    expect(metadata.openGraph).toMatchObject({
      title: "Halaman contoh | OMK Santo Yohanes Berchmans",
      type: "website",
      images: [
        {
          url: "https://omk.example.org/assets/og-default.jpg",
          width: 1200,
          height: 630,
        },
      ],
    });
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
    });
  });

  test("builds article metadata with published time and authors", () => {
    const metadata = createPageMetadata(
      {
        title: "Judul",
        description: "Ringkasan",
        path: "/contoh/judul/",
        type: "article",
        publishedTime: "2026-12-01",
        authors: ["Penulis"],
      },
      siteUrl,
    );

    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2026-12-01",
      authors: ["Penulis"],
    });
  });

  test("marks every generated page as noindex and nofollow", () => {
    const metadata = createPageMetadata(
      { title: "Pratinjau", description: "Konten contoh.", path: "/" },
      siteUrl,
    );

    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  test("supports an absolute home title", () => {
    const metadata = createPageMetadata(
      {
        title: "OMK Santo Yohanes Berchmans Putussibau",
        description: "Website komunitas.",
        path: "/",
        absoluteTitle: true,
      },
      siteUrl,
    );

    expect(metadata.title).toEqual({
      absolute: "OMK Santo Yohanes Berchmans Putussibau",
    });
    expect(metadata.openGraph).toMatchObject({
      title: "OMK Santo Yohanes Berchmans Putussibau",
    });
  });
});
