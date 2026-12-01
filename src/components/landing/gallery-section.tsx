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
          <SectionHeading tone="dark" title={LANDING.gallery.title} />
          <SampleBadge tone="dark" />
        </div>

        <div className="mt-12 columns-2 gap-3 lg:columns-3">
          {photos.map((photo, photoIndex) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setIndex(photoIndex)}
              aria-label={`Buka foto: ${photo.alt}`}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-forest-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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
          ))}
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
