"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import type { KeyboardEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { BrandMark } from "@/components/layout/brand-mark";
import { NavLinks } from "@/components/layout/nav-links";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { TextLink } from "@/components/ui/text-link";
import { ORGANIZATION } from "@/data/organization";

const TRIGGER_ID = "mobile-menu-trigger";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );
    const first = focusable[0];
    const last = focusable.at(-1);

    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const handleClose = () => {
      setOpen(false);
      const trigger = document.getElementById(TRIGGER_ID);

      if (trigger && trigger.getClientRects().length > 0) {
        trigger.focus();
        return;
      }

      const desktopNav = document.querySelector<HTMLElement>(
        'header nav[aria-label="Navigasi utama"]',
      );
      const fallback = desktopNav?.querySelector<HTMLElement>("a[href]");
      fallback?.focus();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktop = () => {
      if (desktop.matches) {
        dialogRef.current?.close();
      }
    };

    desktop.addEventListener("change", handleDesktop);
    return () => desktop.removeEventListener("change", handleDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        id={TRIGGER_ID}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={openMenu}
        className="inline-flex min-h-11 items-center gap-2 border border-ivory/40 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors duration-200 hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light lg:hidden"
      >
        Menu
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onKeyDown={handleKeyDown}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-forest p-0 text-ivory backdrop:bg-forest/80 lg:hidden"
      >
        <div className="flex min-h-dvh flex-col">
          <div className="border-b border-ivory/15">
            <Container>
              <div className="flex min-h-[4.5rem] items-center justify-between gap-4 py-2">
                <BrandMark onNavigate={closeMenu} />
                <IconButton label="Tutup menu" onClick={closeMenu}>
                  <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </IconButton>
              </div>
            </Container>
          </div>

          <Container>
            <div className="py-6">
              <h2 id="mobile-menu-title" className="sr-only">
                Menu
              </h2>
              <nav aria-label="Navigasi utama">
                <NavLinks variant="mobile" onNavigate={closeMenu} />
              </nav>
            </div>
          </Container>

          <div className="mt-auto border-t border-ivory/15">
            <Container>
              <div className="py-6">
                <TextLink
                  href={ORGANIZATION.instagram.url}
                  tone="inverse"
                  className="inline-flex min-h-11 items-center gap-2 text-sm"
                >
                  {ORGANIZATION.instagram.handle}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.5}
                  />
                </TextLink>
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-ivory/50">
                  Pratinjau desain. Konten contoh, bukan publikasi resmi.
                </p>
              </div>
            </Container>
          </div>
        </div>
      </dialog>
    </>
  );
}
