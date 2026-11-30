import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import rawGallery from "@/content/gallery.json";
import { FALLBACK_ALT, publishedPhotos, type GalleryPhoto } from "@/lib/gallery";
import { treatments } from "@/content/treatments";
import { slugify } from "@/scripts/add-photos.mjs";

const photo = (over: Partial<GalleryPhoto> = {}): GalleryPhoto => ({
  src: "/images/gallery/a.webp",
  alt: "Lips after treatment",
  width: 800,
  height: 1000,
  approved: true,
  ...over,
});

describe("publishedPhotos", () => {
  it("only publishes approved photos", () => {
    expect(publishedPhotos([photo(), photo({ src: "/images/gallery/b.webp", approved: false })])).toHaveLength(1);
  });
  it("fills in missing alt text", () => {
    expect(publishedPhotos([photo({ alt: "  " })])[0].alt).toBe(FALLBACK_ALT);
  });
  it("rejects external image URLs", () => {
    expect(publishedPhotos([photo({ src: "https://example.com/x.jpg" })])).toHaveLength(0);
  });
});

describe("content/gallery.json", () => {
  it("every listed photo exists in /public", () => {
    for (const p of rawGallery as GalleryPhoto[]) {
      expect(existsSync(path.join(process.cwd(), "public", p.src)), p.src).toBe(true);
    }
  });
});

describe("content/treatments.ts", () => {
  it("has unique slugs and every item is named", () => {
    for (const t of treatments) expect(t.items.length, t.slug).toBeGreaterThan(0);
    const slugs = treatments.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("never names prescription-only products (UK advertising rules)", () => {
    const text = JSON.stringify(treatments).toLowerCase();
    for (const banned of [
      "botox",
      "botulinum",
      "azzalure",
      "bocouture",
      "dysport",
      "xeomin",
      "hyalase",
      "hyaluronidase",
    ]) {
      expect(text).not.toContain(banned);
    }
  });
});

describe("slugify", () => {
  it("creates safe file names", () => {
    expect(slugify("IMG_2034 Lips Ä.JPG")).toBe("img-2034-lips-a-jpg");
    expect(slugify("💋")).toBe("photo");
  });
});
