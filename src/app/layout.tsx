import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { SkipLink } from "@/components/ui/skip-link";
import { ORGANIZATION } from "@/data/organization";
import { getSiteUrl } from "@/lib/site";
import { buildOrganizationJsonLd } from "@/lib/structured-data";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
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
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${fraunces.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink antialiased">
        <noscript>
          <style>{`header{background-color:var(--color-forest)!important;border-bottom-color:rgba(198,161,91,.2)!important}.join-art .art-path,.ihs-mark .art-path{stroke-dashoffset:0!important;animation:none!important}.join-art .art-figure{opacity:1!important;animation:none!important}.saint-timeline-rule{transform:none!important;animation:none!important}`}</style>
        </noscript>
        <MotionProvider>
          <SkipLink />
          <SiteHeader />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 scroll-mt-28 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {children}
          </main>
          <JsonLd data={buildOrganizationJsonLd(getSiteUrl())} />
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
