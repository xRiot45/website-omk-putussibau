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
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const photo = photos[index];

  useEffect(() => {
    returnFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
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
      className="m-auto max-h-[92dvh] w-[min(96vw,72rem)] max-w-5xl overflow-hidden border border-gold/30 bg-forest p-0 text-ivory backdrop:bg-forest/90"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gold/20 p-4 sm:p-6">
          <p className="min-w-0 text-xs uppercase tracking-[0.16em] text-gold-light">
            {photo.albumTitle}
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="inline-flex min-h-11 shrink-0 items-center border border-gold/40 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light transition-colors duration-200 hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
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
            className="mx-auto max-h-[60vh] w-auto max-w-full object-contain"
          />

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              {photo.credit ? (
                <p className="text-body-sm text-ivory/50">
                  Foto: {photo.credit}
                </p>
              ) : null}
            </div>
            <p className="text-body-sm text-ivory/50" aria-live="polite">
              {index + 1} dari {photos.length}
              <span className="sr-only">. {photo.alt}</span>
            </p>
          </div>

          {photos.length > 1 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPrevious}
                className="inline-flex min-h-11 shrink-0 items-center border border-gold/40 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light transition-colors duration-200 hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-11 shrink-0 items-center border border-gold/40 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light transition-colors duration-200 hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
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
