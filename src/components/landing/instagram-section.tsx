import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import { ORGANIZATION } from "@/data/organization";
import { STOCK_IMAGES } from "@/data/stock-images";

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-ivory py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SampleBadge />
            <SectionHeading
              className="mt-5"
              title={LANDING.instagram.title}
              lead={LANDING.instagram.lead}
            />
            <p className="mt-6 font-semibold text-forest-800">
              {ORGANIZATION.instagram.handle}
            </p>
            <div className="mt-6">
              <ButtonLink href={ORGANIZATION.instagram.url}>
                {LANDING.instagram.action.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-2 size-4"
                  strokeWidth={1.5}
                />
              </ButtonLink>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Foto contoh, bukan dokumentasi kegiatan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden bg-forest">
              <Image
                src={STOCK_IMAGES.forestBridge.src}
                alt={STOCK_IMAGES.forestBridge.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-forest">
              <Image
                src={STOCK_IMAGES.lake.src}
                alt={STOCK_IMAGES.lake.alt}
                fill
                sizes="(min-width: 1024px) 29vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-forest">
              <Image
                src={STOCK_IMAGES.churchInterior.src}
                alt={STOCK_IMAGES.churchInterior.alt}
                fill
                sizes="(min-width: 1024px) 29vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
