import rawGallery from "@/content/gallery.json";

export type GalleryPhoto = {
  /** Path under /public, e.g. "/images/gallery/lips-01.webp". */
  src: string;
  /** Description for screen readers and search engines. */
  alt: string;
  width: number;
  height: number;
  /** Only approved photos are published (owner permission + client consent). */
  approved: boolean;
  /** Use this photo in the homepage hero. */
  hero?: boolean;
};

export const FALLBACK_ALT = "Aesthetics work by Posh Beauty, Birmingham";

export function publishedPhotos(photos: GalleryPhoto[]): GalleryPhoto[] {
  return photos
    .filter((p) => p.approved === true && typeof p.src === "string" && p.src.startsWith("/"))
    .map((p) => ({ ...p, alt: p.alt.trim() || FALLBACK_ALT }));
}

export const galleryPhotos: GalleryPhoto[] = publishedPhotos(rawGallery as GalleryPhoto[]);

export const heroPhoto: GalleryPhoto | undefined = galleryPhotos.find((p) => p.hero);
