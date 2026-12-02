import Image from "next/image";

import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import { STOCK_IMAGES } from "@/data/stock-images";

export function SaintSection() {
  return (
    <section id="santo" className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <figure className="order-2 mx-auto w-full max-w-md lg:order-1 lg:col-span-5 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2 translate-x-2 translate-y-2 border border-gold/40"
              />
              <div className="relative aspect-[2/3] overflow-hidden bg-forest">
                <Image
                  src={STOCK_IMAGES.saintBerchmans.src}
                  alt={STOCK_IMAGES.saintBerchmans.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-4 text-xs leading-relaxed text-muted">
              Sumber gambar:{" "}
              <a
                href={LANDING.saint.imageSource.href}
                className="underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-forest-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-800"
              >
                {LANDING.saint.imageSource.label}
              </a>
            </figcaption>
          </figure>

          <div className="order-1 max-w-2xl lg:order-2 lg:col-span-7">
            <SectionHeading
              title={LANDING.saint.title}
              lead={LANDING.saint.subtitle}
            />
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">
              {LANDING.saint.feast}
            </p>

            <div className="mt-7 space-y-5">
              {LANDING.saint.paragraphs.slice(0, 2).map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty text-body-lg leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="mt-8 border-t border-gold pt-6 font-display text-2xl font-light italic leading-snug text-forest-800">
              {LANDING.saint.paragraphs[2]}
            </p>
          </div>
        </div>

        <div className="mt-16 bg-forest p-8 text-ivory lg:p-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LANDING.saint.timeline.map((item) => (
              <div key={item.year} className="pt-4">
                <span
                  aria-hidden="true"
                  className="saint-timeline-rule mb-4 block h-px origin-left bg-gold/60"
                />
                <p className="font-display text-3xl leading-none text-gold-light">
                  {item.year}
                </p>
                <h3 className="mt-3 text-sm font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ivory/70">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
