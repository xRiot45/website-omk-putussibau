"use client";

import Image from "next/image";
import { useState } from "react";

import {
  GalleryLightbox,
  type GalleryPhotoView,
} from "@/components/gallery/gallery-lightbox";
import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import type { GalleryAlbum } from "@/content/types";
import { LANDING } from "@/data/landing";

export function GallerySection({ album }: { album: GalleryAlbum }) {
  const [index, setIndex] = useState<number | null>(null);
  const photos: GalleryPhotoView[] = album.photos.map((photo) => ({
    ...photo,
    albumTitle: album.title,
  }));

  function goPrevious() {
    setIndex((current) =>
      current === null ? null : (current - 1 + photos.length) % photos.length,
    );
  }

  function goNext() {
    setIndex((current) =>
      current === null ? null : (current + 1) % photos.length,
    );
  }

  return (
    <section id="galeri" className="bg-forest py-24 text-ivory lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            tone="dark"
            title={LANDING.gallery.title}
            lead={LANDING.gallery.lead}
          />
          <SampleBadge tone="dark" />
        </div>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 lg:auto-rows-[220px] lg:grid-cols-4">
          {photos.map((photo, photoIndex) => {
            const isLead = photoIndex === 0;
            const isTall = photoIndex === 2;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setIndex(photoIndex)}
                aria-label={`Buka foto: ${photo.alt}`}
                className={`group relative overflow-hidden bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light ${
                  isLead ? "col-span-2 row-span-2" : ""
                } ${isTall ? "lg:row-span-2" : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={
                    isLead
                      ? "(min-width: 1024px) 50vw, 100vw"
                      : "(min-width: 1024px) 25vw, 50vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/20"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 bg-forest/85 px-3 py-2 font-display text-sm text-gold"
                >
                  {String(photoIndex + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>
      </Container>

      {index !== null ? (
        <GalleryLightbox
          photos={photos}
          index={index}
          onClose={() => setIndex(null)}
          onPrevious={goPrevious}
          onNext={goNext}
        />
      ) : null}
    </section>
  );
}
