import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { SkipLink } from "@/components/ui/skip-link";
import { ORGANIZATION } from "@/data/organization";
import { getSiteUrl } from "@/lib/site";
import { buildOrganizationJsonLd } from "@/lib/structured-data";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${ORGANIZATION.name} Putussibau`,
    template: `%s | ${ORGANIZATION.name}`,
  },
  description: `Website komunitas ${ORGANIZATION.name}, ${ORGANIZATION.shortLocation}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${dmSerif.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <SkipLink />
        <SiteHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
        >
          {children}
        </main>
        <JsonLd data={buildOrganizationJsonLd(getSiteUrl())} />
        <SiteFooter />
      </body>
    </html>
  );
}
