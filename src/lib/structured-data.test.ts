import { describe, expect, test } from "bun:test";

import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/structured-data";

const siteUrl = "https://omk.example.org";

describe("buildOrganizationJsonLd", () => {
  test("describes the organization and website with verified facts", () => {
    const data = buildOrganizationJsonLd(siteUrl);
    const graph = data["@graph"] as Array<Record<string, unknown>>;
    const organization = graph[0] as Record<string, unknown>;
    const address = organization.address as Record<string, unknown>;

    expect(graph.map((item) => item["@type"])).toEqual([
      "Organization",
      "WebSite",
    ]);
    expect(organization.name).toBe("OMK Santo Yohanes Berchmans");
    expect(organization.logo).toBe(
      "https://omk.example.org/assets/logo-128.png",
    );
    expect(organization.sameAs).toEqual([
      "https://www.instagram.com/omkputussibau/",
    ]);
    expect(address.addressLocality).toBe("Putussibau");
    expect(address.addressRegion).toBe("Kalimantan Barat");
    expect(address.addressCountry).toBe("ID");
    expect(JSON.stringify(data)).not.toContain("Article");
  });
});

describe("buildBreadcrumbJsonLd", () => {
  test("emits absolute breadcrumb URLs with positions", () => {
    const data = buildBreadcrumbJsonLd(
      [
        { name: "Beranda", path: "/" },
        { name: "Berita", path: "/berita/" },
        {
          name: "Website komunitas sedang disiapkan",
          path: "/berita/website-komunitas-sedang-disiapkan/",
        },
      ],
      siteUrl,
    );
    const items = data.itemListElement as Array<Record<string, unknown>>;

    expect(items[0]?.position).toBe(1);
    expect(items[1]?.item).toBe("https://omk.example.org/berita/");
    expect(items[2]?.name).toBe("Website komunitas sedang disiapkan");
  });
});
