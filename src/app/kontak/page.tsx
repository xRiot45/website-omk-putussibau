import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { ORGANIZATION } from "@/data/organization";

export const metadata: Metadata = {
  title: "Kontak",
};

export default function KontakPage() {
  return (
    <>
      <PageIntro
        eyebrow="Kontak"
        title="Hubungi Kami"
        lead="Hubungi OMK Santo Yohanes Berchmans melalui kanal resmi komunitas."
      />

      <section className="border-t border-border py-12 sm:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="font-display text-heading-lg text-foreground">
                Instagram
              </h2>
              <p className="mt-3 font-display text-heading-md text-omk-green">
                {ORGANIZATION.instagram.handle}
              </p>
              <p className="mt-3 max-w-md text-body-md text-foreground">
                Kabar kegiatan dan dokumentasi terbaru dibagikan melalui
                Instagram resmi OMK Putussibau.
              </p>
              <div className="mt-6">
                <ButtonLink href={ORGANIZATION.instagram.url} variant="primary">
                  Buka Instagram OMK Putussibau
                </ButtonLink>
              </div>
            </div>

            <div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
              <h2 className="font-display text-heading-lg text-foreground">
                Lokasi
              </h2>
              <p className="mt-3 max-w-md text-body-md text-foreground">
                {ORGANIZATION.location}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
