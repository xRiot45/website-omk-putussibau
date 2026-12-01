import type { Metadata } from "next";

import { GalleryArchive } from "@/components/gallery/gallery-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { getPublishedAlbums } from "@/lib/gallery";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Galeri",
  description: "Dokumentasi kegiatan OMK Santo Yohanes Berchmans Putussibau.",
  path: "/galeri/",
});

export default function GaleriPage() {
  const albums = getPublishedAlbums(GALLERY_ALBUMS);

  return (
    <>
      <PageIntro
        eyebrow="OMK Santo Yohanes Berchmans"
        title="Galeri"
        lead="Dokumentasi kegiatan OMK Santo Yohanes Berchmans."
      />
      {albums.length === 0 ? (
        <EmptyState
          title="Belum ada foto"
          message="Dokumentasi komunitas akan tampil di sini setelah foto dan izin publikasinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="pb-12 sm:pb-16">
          <Container>
            <GalleryArchive albums={albums} />
          </Container>
        </section>
      )}
    </>
  );
}
