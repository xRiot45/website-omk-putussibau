"use client";

import Image from "next/image";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
} from "react";

import type { GalleryPhoto } from "@/content/types";

export type GalleryPhotoView = GalleryPhoto & {
  albumTitle: string;
};

type GalleryLightboxProps = {
  photos: readonly GalleryPhotoView[];
  index: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export function GalleryLightbox({
  photos,
  index,
  onClose,
  onPrevious,
  onNext,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const photo = photos[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onPrevious, onNext]);

  if (!photo) return null;

  function handleDialogKeyDown(event: ReactKeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;

    const focusables = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Lihat foto galeri"
      onClose={onClose}
      onKeyDown={handleDialogKeyDown}
      className="m-auto max-h-[92dvh] w-[min(96vw,72rem)] max-w-5xl overflow-hidden rounded-lg border border-white/20 bg-omk-green-deep text-white backdrop:bg-omk-green-deep/80"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/20 p-4 sm:p-6">
          <p className="min-w-0 text-body-sm font-medium text-surface-green">
            {photo.albumTitle}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
          >
            Tutup
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto p-4 sm:p-6">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            className="mx-auto max-h-[60vh] w-auto max-w-full rounded-md object-contain"
          />

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              {photo.caption ? (
                <p className="text-body-md text-white">{photo.caption}</p>
              ) : null}
              {photo.credit ? (
                <p className="mt-1 text-body-sm text-surface-green">
                  Foto: {photo.credit}
                </p>
              ) : null}
            </div>
            <p className="text-body-sm text-surface-green" aria-live="polite">
              {index + 1} dari {photos.length}
              <span className="sr-only">. {photo.alt}</span>
            </p>
          </div>

          {photos.length > 1 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPrevious}
                className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-11 shrink-0 items-center rounded-md border border-white/40 px-4 text-sm font-semibold text-white transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-yellow"
              >
                Berikutnya
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
