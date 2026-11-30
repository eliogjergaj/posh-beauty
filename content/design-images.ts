/**
 * Illustrative design imagery (from the owner's Lovable design project).
 * These are mood images ONLY. They do not show Klaudia, her clinic or her
 * clients, so they must never be captioned as such. Real work is shown via
 * the Instagram gallery (content/instagram.ts) and approved photos
 * (content/gallery.json). Replace any of these with real photos by changing
 * the file in public/images/design/ (same name) or the path below.
 */
export type DesignImage = { src: string; alt: string; width: number; height: number };

const img = (name: string, alt: string, width: number, height: number): DesignImage => ({
  src: `/images/design/${name}.webp`,
  alt,
  width,
  height,
});

export const designImages = {
  hero: img("hero", "Portrait of a woman with natural, softly glowing skin", 1024, 1280),
  faceAreas: img("face-areas", "Front-facing portrait used to illustrate treatment areas", 1024, 1280),
  room: img("room", "Calm treatment room with a cream chair and linen curtains", 960, 1280),
  consultation: img("consultation", "Gloved hands marking a cheek during a consultation", 1248, 832),
  tray: img("tray", "Treatment tray with vials, gauze and a syringe", 1024, 1024),
  detail: img("detail", "Travertine side table with a cup, towel and hand mirror", 960, 1200),
  portraitSmile: img("portrait-smile", "Woman with rested, glowing skin smiling", 1024, 1280),
  lips: img("lips", "Close-up of natural, softly full lips", 832, 1040),
  forehead: img("forehead", "Smooth forehead and closed eye in soft light", 832, 1040),
  contour: img("contour", "Side profile showing cheekbone and jawline", 832, 1040),
  skin: img("skin", "Hydrated, luminous skin on a cheek", 832, 1040),
} as const;

export type DesignImageKey = keyof typeof designImages;
