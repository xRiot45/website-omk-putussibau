"use client";

import { useState } from "react";

export function ArticleShare({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setStatus("Artikel dibagikan.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("Tautan artikel disalin.");
    } catch {
      setStatus(
        "Tautan tidak dapat disalin otomatis. Salin dari alamat browser.",
      );
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 items-center justify-center rounded-md border border-omk-green px-5 text-sm font-semibold text-omk-green transition-colors duration-150 ease-out hover:bg-surface-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-omk-green"
      >
        Bagikan artikel
      </button>
      <output className="mt-2 block text-body-sm text-muted" aria-live="polite">
        {status}
      </output>
    </div>
  );
}
