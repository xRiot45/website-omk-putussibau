"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/layout/brand-mark";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { PreviewBar } from "@/components/layout/preview-bar";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const solid = !isHome || scrolled;

  useEffect(() => {
    setScrolled(window.scrollY > 80);
  }, []);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 80);
  });

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <PreviewBar />
      <header
        className={`border-b transition-colors duration-300 ${
          solid
            ? "border-gold/20 bg-forest"
            : "border-transparent bg-transparent"
        }`}
      >
        <Container>
          <div className="flex min-h-[4.5rem] items-center justify-between gap-4 py-2">
            <BrandMark />
            <DesktopNav />
            <MobileMenu />
          </div>
        </Container>
      </header>
    </div>
  );
}
