/**
 * Central business information for the POSH BEAUTY website.
 *
 * ✅ VERIFIED  = taken from the public Instagram profile (checked 30 Nov 2026).
 * ❓ CONFIRM   = not publicly verifiable. Leave as an empty string / empty
 *               array to HIDE it on the site, or fill it in once the owner
 *               confirms it. Nothing here is ever shown as a placeholder.
 */

export type OpeningHours = { days: string; hours: string };

export type SiteConfig = {
  name: string;
  fullName: string;
  practitioner: string;
  role: string;
  city: string;
  country: string;
  countryCode: string;
  instagram: { handle: string; url: string; messageUrl: string };
  threadsUrl: string;
  /** Extra location note shown on the contact page. Empty = hidden. */
  locationNote: string;
  bookingUrl: string;
  whatsappNumber: string;
  email: string;
  phone: string;
  address: { street: string; postcode: string };
  openingHours: OpeningHours[];
  legal: { controllerName: string; icoRegistration: string };
};

export const site: SiteConfig = {
  /** ✅ Brand name as used on Instagram ("POSHBEAUTY AESTHETICS"). */
  name: "Posh Beauty",
  fullName: "Posh Beauty Aesthetics",
  /** ✅ Practitioner name, from the Instagram handle. */
  practitioner: "Klaudia Zawrocka",
  /** ✅ From the Instagram bio. */
  role: "Advanced Aesthetics Practitioner",
  /** ✅ From the Instagram display name ("Birmingham 🇬🇧"). */
  city: "Birmingham",
  country: "United Kingdom",
  countryCode: "GB",

  instagram: {
    handle: "poshbeauty_klaudiazawrocka",
    url: "https://www.instagram.com/poshbeauty_klaudiazawrocka/",
    /** Official Instagram short link that opens a Direct Message thread. */
    messageUrl: "https://ig.me/m/poshbeauty_klaudiazawrocka",
  },
  /** ✅ Linked from the Instagram bio. */
  threadsUrl: "https://www.threads.com/@poshbeauty_klaudiazawrocka",
  /** ✅ From Klaudia's London treatment-day post. */
  locationNote: "Treatment days in London are announced on Instagram.",

  /** ❓ CONFIRM: external booking page (Fresha, Booksy, Treatwell…). Takes priority over messaging. */
  bookingUrl: "",
  /** ❓ CONFIRM: WhatsApp number in international format without "+" or spaces, e.g. "447700900123". */
  whatsappNumber: "",
  /** ❓ CONFIRM: public email address. */
  email: "",
  /** ❓ CONFIRM: public phone number, e.g. "+44 7700 900123". */
  phone: "",
  /**
   * ❓ CONFIRM: studio address. When empty, the site only says "Birmingham"
   * and no map or street address is shown anywhere.
   */
  address: {
    street: "",
    postcode: "",
  },
  /** ❓ CONFIRM: opening hours. Hidden while empty. */
  openingHours: [],

  /**
   * ❓ CONFIRM before publishing the privacy notice: the legal name of the
   * data controller (sole trader name or limited company) and ICO number.
   */
  legal: {
    controllerName: "",
    icoRegistration: "",
  },
};

export const nav = [
  { href: "/treatments", label: "Treatments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
