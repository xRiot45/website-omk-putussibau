import type { GalleryAlbum } from "@/content/types";

function newestAlbumFirst(a: GalleryAlbum, b: GalleryAlbum): number {
  return b.year - a.year || a.title.localeCompare(b.title);
}

export function getPublishedAlbums(
  albums: readonly GalleryAlbum[],
): GalleryAlbum[] {
  return albums
    .filter((album) => album.published)
    .map((album) => ({
      ...album,
      photos: album.photos.filter((photo) => photo.consent),
    }))
    .filter((album) => album.photos.length > 0)
    .sort(newestAlbumFirst);
}
