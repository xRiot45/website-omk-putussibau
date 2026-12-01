import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { TextLink } from "@/components/ui/text-link";
import { ORGANIZATION } from "@/data/organization";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Tentang Kami",
  description:
    "Identitas, lokasi, dan kanal resmi OMK Santo Yohanes Berchmans Putussibau.",
  path: "/tentang-kami/",
});

export default function TentangKamiPage() {
  return (
    <>
      <PageIntro
        eyebrow="Tentang Kami"
        title={ORGANIZATION.name}
        lead={ORGANIZATION.description}
      />

      <section className="border-t border-border py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
            <h2 className="font-display text-heading-lg text-foreground">
              Identitas komunitas
            </h2>

            <dl className="divide-y divide-border border-t border-border lg:border-t-0">
              <div className="grid items-center gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">Nama</dt>
                <dd className="text-body-md text-foreground">
                  {ORGANIZATION.name}
                </dd>
              </div>
              <div className="grid items-center gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">Lokasi</dt>
                <dd className="text-body-md text-foreground">
                  {ORGANIZATION.location}
                </dd>
              </div>
              <div className="grid items-center gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-body-sm font-medium text-muted">
                  Instagram
                </dt>
                <dd className="text-body-md text-foreground">
                  <TextLink
                    href={ORGANIZATION.instagram.url}
                    className="inline-flex min-h-11 items-center"
                  >
                    {ORGANIZATION.instagram.handle}
                  </TextLink>
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="max-w-2xl rounded-lg border border-border bg-surface-soft p-6 sm:p-8">
            <h2 className="font-display text-heading-md text-foreground">
              Materi komunitas
            </h2>
            <p className="mt-3 text-body-md text-foreground">
              Sejarah, makna nama Santo Yohanes Berchmans, visi dan misi, nilai
              komunitas, serta struktur pengurus belum tersedia untuk publikasi.
            </p>
            <p className="mt-4">
              <TextLink
                href="/kontak/"
                className="inline-flex min-h-11 items-center"
              >
                Hubungi Kami
              </TextLink>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
