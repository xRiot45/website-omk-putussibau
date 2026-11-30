import { NavLinks } from "@/components/layout/nav-links";

export function DesktopNav() {
  return (
    <nav aria-label="Navigasi utama" className="hidden lg:block">
      <NavLinks variant="desktop" />
    </nav>
  );
}
