import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { PHOTO_CREDITS } from "@/data/credits";
import { LANDING } from "@/data/landing";
import { LANDING_NAV } from "@/data/navigation";
import { ORGANIZATION } from "@/data/organization";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="kontak" className="bg-forest text-ivory">
      <Container>
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="max-w-3xl text-balance font-display text-display-lg font-light leading-[1.05] text-ivory">
              {ORGANIZATION.name}
            </p>
            <div className="mt-8 flex items-start gap-3 text-sm leading-relaxed text-ivory/70">
              <MapPin
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-gold"
                strokeWidth={1.5}
              />
              <p>{ORGANIZATION.location}</p>
            </div>
            <div className="mt-4">
              <TextLink
                href={ORGANIZATION.instagram.url}
                tone="inverse"
                className="inline-flex min-h-11 items-center gap-2 text-sm"
              >
                {ORGANIZATION.instagram.handle}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.5}
                />
              </TextLink>
            </div>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-ivory/60">
              {LANDING.footer.note}
            </p>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-ivory/50">
              {LANDING.footer.bibleNote}
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="lg:col-span-6">
            <h2 className="text-xs uppercase tracking-[0.16em] text-gold">
              Jelajahi
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
              {LANDING_NAV.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/${item.hash}`}
                    className="flex min-h-11 items-center text-sm text-ivory/70 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-ivory/15 py-6 text-sm text-ivory/50 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {ORGANIZATION.name}
          </p>
          <p className="max-w-2xl leading-relaxed">
            Kredit gambar:{" "}
            {PHOTO_CREDITS.map((credit, index) => (
              <span key={credit.name}>
                {index > 0 ? ", " : null}
                <a
                  href={credit.source}
                  className="underline decoration-gold/40 underline-offset-4 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                >
                  {credit.name}
                </a>{" "}
                (
                <a
                  href={credit.licenseUrl}
                  className="underline decoration-gold/40 underline-offset-4 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                >
                  {credit.license}
                </a>
                )
              </span>
            ))}
          </p>
          <p>Pratinjau desain</p>
        </div>
      </Container>
    </footer>
  );
}
