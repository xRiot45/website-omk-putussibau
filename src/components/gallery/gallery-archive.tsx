"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { CategoryFilter } from "@/components/content/category-filter";
import {
  GalleryLightbox,
  type GalleryPhotoView,
} from "@/components/gallery/gallery-lightbox";
import type { GalleryAlbum } from "@/content/types";

type GalleryArchiveProps = {
  albums: readonly GalleryAlbum[];
};

export function GalleryArchive({ albums }: GalleryArchiveProps) {
  const [active, setActive] = useState("Semua");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleAlbums =
    active === "Semua"
      ? albums
      : albums.filter((album) => album.title === active);
  const photos: GalleryPhotoView[] = visibleAlbums.flatMap((album) =>
    album.photos.map((photo) => ({ ...photo, albumTitle: album.title })),
  );
  const showFilter = albums.length >= 2;

  function closeLightbox() {
    const index = openIndex;
    setOpenIndex(null);

    if (index !== null) {
      requestAnimationFrame(() => triggerRefs.current[index]?.focus());
    }
  }

  return (
    <div>
      <CategoryFilter
        categories={albums.map((album) => album.title)}
        active={active}
        onChange={setActive}
        label="Filter album galeri"
      />
      <p className="sr-only" aria-live="polite">
        {photos.length} foto ditampilkan.
      </p>
      <div
        className={`${showFilter ? "mt-8 " : ""}grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4`}
      >
        {photos.map((photo, index) => (
          <button
            key={`${photo.albumTitle}-${photo.id}`}
            ref={(element) => {
              triggerRefs.current[index] = element;
            }}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Buka foto: ${photo.alt}`}
            onClick={() => setOpenIndex(index)}
            className="group relative min-w-0 aspect-[4/3] overflow-hidden rounded-md border border-border bg-surface-soft transition-[border-color,transform] duration-150 ease-out hover:border-omk-green active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green"
          >
            <Image
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-omk-green-deep px-3 py-2 text-left text-body-sm font-medium text-white transition-colors duration-150 ease-out group-hover:bg-omk-green">
              Buka foto
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && photos[openIndex] ? (
        <GalleryLightbox
          photos={photos}
          index={openIndex}
          onClose={closeLightbox}
          onPrevious={() =>
            setOpenIndex((current) =>
              current === null
                ? null
                : (current - 1 + photos.length) % photos.length,
            )
          }
          onNext={() =>
            setOpenIndex((current) =>
              current === null ? null : (current + 1) % photos.length,
            )
          }
        />
      ) : null}
    </div>
  );
}
