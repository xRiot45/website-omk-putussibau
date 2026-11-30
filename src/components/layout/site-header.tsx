import { BrandMark } from "@/components/layout/brand-mark";
import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4 py-3 lg:min-h-20">
          <BrandMark />
          <DesktopNav />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
