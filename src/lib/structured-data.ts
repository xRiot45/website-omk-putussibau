import { ORGANIZATION } from "@/data/organization";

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
