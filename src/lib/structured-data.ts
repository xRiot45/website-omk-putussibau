import { ORGANIZATION } from "@/data/organization";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function buildOrganizationJsonLd(
  siteUrl: string,
): Record<string, unknown> {
  const url = new URL("/", siteUrl).toString();
  const organizationId = new URL("/#organization", siteUrl).toString();
  const websiteId = new URL("/#website", siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: ORGANIZATION.name,
        url,
        description: ORGANIZATION.description,
        logo: new URL("/assets/logo-128.png", siteUrl).toString(),
        sameAs: [ORGANIZATION.instagram.url],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Putussibau",
          addressRegion: "Kalimantan Barat",
          addressCountry: "ID",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url,
        name: `${ORGANIZATION.name} Putussibau`,
        inLanguage: "id",
        publisher: {
          "@id": organizationId,
        },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
  siteUrl: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}
