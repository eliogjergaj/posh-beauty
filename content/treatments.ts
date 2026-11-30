/**
 * Treatment catalogue and price list.
 *
 * Prices are from Klaudia's own price list (supplied by the owner,
 * 30 Nov 2026). Descriptions are deliberately factual, with no result or
 * medical claims (UK ASA / CAP Code).
 *
 * IMPORTANT (UK): prescription-only medicines must not be promoted to the
 * public. That includes botulinum toxin ("Botox") and hyaluronidase
 * ("Hyalase"). So anti-wrinkle treatment is shown as a CONSULTATION, and
 * filler dissolving is shown without a product name or price. A unit test
 * fails if banned product names are added here. See docs/PROJECT_REQUIREMENTS.md.
 */

import { designImages } from "@/content/design-images";

export type PriceItem = {
  name: string;
  /** e.g. "£200" or "£200–£250". Leave empty to show "Price on request". */
  price?: string;
  note?: string;
};

export type Treatment = {
  slug: string;
  name: string;
  /** Card image: a real photo of Klaudia's work, or an illustrative design image. */
  image: { src: string; alt: string };
  summary: string;
  details: string;
  /** Lowest price, shown on cards as "From £…". */
  fromPrice?: string;
  items: PriceItem[];
  /** Show on the homepage. */
  featured?: boolean;
};

export const treatments: Treatment[] = [
  {
    slug: "lip-filler",
    name: "Lip Filler",
    image: { src: "/images/gallery/03-posh-lips-glossy.webp", alt: "Glossy, defined lips after a Posh Lips treatment" },
    summary: "Including Klaudia's signature Posh Lips.",
    details:
      "Lips planned around your natural shape and proportions. Every lip treatment begins with a conversation about your goals and your medical history.",
    fromPrice: "£250",
    items: [
      { name: "Posh Lips", price: "£250" },
      { name: "Filler dissolving", note: "Consultation required" },
    ],
    featured: true,
  },
  {
    slug: "dermal-filler",
    name: "Dermal Filler",
    image: { src: designImages.contour.src, alt: designImages.contour.alt },
    summary: "Cheeks, jawline, chin and full face volumetry.",
    details:
      "Facial filler treatments are planned individually at consultation, where suitability and any risks are explained before anything is booked.",
    fromPrice: "£180",
    items: [
      { name: "Cheek filler (1 ml)", price: "£200" },
      { name: "Jawline filler (1 ml)", price: "£200" },
      { name: "Chin filler (1 ml)", price: "£200" },
      { name: "Nasolabial lines (1 ml)", price: "£180" },
      { name: "Full face volumetry", note: "Tailored plan" },
    ],
    featured: true,
  },
  {
    slug: "fat-dissolving",
    name: "Fat Dissolving",
    image: { src: designImages.consultation.src, alt: designImages.consultation.alt },
    summary: "Injectable treatment for small, targeted areas.",
    details:
      "Suitable areas and the number of sessions are discussed at consultation, after an assessment of whether the treatment is right for you.",
    fromPrice: "£100",
    items: [
      { name: "Fat dissolving (1 area)", price: "£100" },
      { name: "Fat dissolving (large area)", price: "£250" },
    ],
    featured: true,
  },
  {
    slug: "skin-rejuvenation",
    name: "Skin Rejuvenation",
    image: { src: designImages.skin.src, alt: designImages.skin.alt },
    summary: "Mesotherapy, skin boosters and polynucleotides.",
    details:
      "Skin treatments chosen individually for your skin. The right product and the number of sessions are agreed at consultation.",
    fromPrice: "£150",
    items: [
      { name: "Mesotherapy", price: "£150" },
      { name: "Skin booster (individual choice)", price: "£200–£250" },
      { name: "Eye polynucleotides", note: "Package of 3 sessions" },
    ],
    featured: true,
  },
  {
    slug: "anti-wrinkle-consultation",
    name: "Anti-wrinkle Consultation",
    image: { src: designImages.forehead.src, alt: designImages.forehead.alt },
    summary: "A consultation to discuss lines and wrinkles.",
    details:
      "A private consultation to talk through your concerns and the options available. Any treatment is only ever offered after an individual assessment.",
    items: [{ name: "Anti-wrinkle consultation", note: "Message for details" }],
  },
];

export const PRICE_FALLBACK = "Price on request";

/** Face areas (homepage "Areas" section). */
export type FaceArea = { slug: string; name: string; text: string; treatments: string[] };

export const faceAreas: FaceArea[] = [
  {
    slug: "lips",
    name: "Lips",
    text: "Shape, definition and hydration, planned in proportion to the rest of your face. Home of the signature Posh Lips.",
    treatments: ["lip-filler"],
  },
  {
    slug: "cheeks-jawline-chin",
    name: "Cheeks, jawline and chin",
    text: "Contour and structure for the mid-face, jaw and chin, or a full face volumetry plan. Suitability is assessed at consultation.",
    treatments: ["dermal-filler", "fat-dissolving"],
  },
  {
    slug: "forehead-eyes",
    name: "Forehead and around the eyes",
    text: "Lines, wrinkles and the delicate eye area are assessed individually at a private consultation.",
    treatments: ["anti-wrinkle-consultation", "skin-rejuvenation"],
  },
  {
    slug: "skin",
    name: "Skin",
    text: "Hydration, texture and glow with mesotherapy and skin boosters, chosen for your skin type.",
    treatments: ["skin-rejuvenation"],
  },
];
