import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-forest pb-24 pt-36 text-ivory">
      <Container>
        <p className="text-sm tracking-[0.18em] text-gold">404</p>
        <h1 className="mt-5 max-w-3xl font-display text-display-xl font-light leading-[1.02]">
          Halaman ini tidak ada di dalam cerita.
        </h1>
        <p className="mt-6 max-w-xl text-body-lg leading-relaxed text-ivory/70">
          Tautan mungkin sudah berubah. Kembali ke landing untuk melanjutkan.
        </p>
        <div className="mt-9">
          <ButtonLink
            href="/"
            variant="primary"
            className="ring-gold-light ring-offset-4 ring-offset-forest focus-visible:ring-2"
          >
            Kembali ke Beranda
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
