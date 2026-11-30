import Link from "next/link";

import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { NAV_ITEMS } from "@/data/navigation";
import { ORGANIZATION } from "@/data/organization";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-omk-yellow bg-omk-green-dark text-white">
      <Container>
        <div className="grid gap-10 py-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-16">
          <div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center font-display text-2xl text-white transition-colors duration-150 ease-out hover:text-omk-yellow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-yellow"
            >
              {ORGANIZATION.name}
            </Link>
            <p className="mt-3 max-w-sm text-body-sm text-surface-green">
              {ORGANIZATION.location}
            </p>
            <p className="mt-6">
              <TextLink
                href={ORGANIZATION.instagram.url}
                tone="inverse"
                className="inline-flex min-h-11 items-center"
              >
                Instagram OMK Putussibau
              </TextLink>
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="text-body-sm font-semibold text-white">Halaman</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <TextLink
                    href={item.href}
                    tone="inverse"
                    className="flex min-h-11 items-center text-body-sm"
                  >
                    {item.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/20 py-5 text-body-sm text-surface-green sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {ORGANIZATION.name}
          </p>
          <p>
            Foto beranda:{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Kapuas_Bridge_Putussibau.jpg"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-omk-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
            >
              Lookmie
            </a>
            ,{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-omk-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
            >
              CC BY-SA 3.0
            </a>
            , via Wikimedia Commons.
          </p>
        </div>
      </Container>
    </footer>
  );
}
