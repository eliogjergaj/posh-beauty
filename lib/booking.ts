import { site } from "@/content/site";

export type BookingChannel = {
  kind: "booking" | "whatsapp" | "instagram";
  href: string;
  /** Short label for buttons. */
  label: string;
  /** Explains where the button leads. */
  description: string;
};

type BookingConfig = {
  bookingUrl: string;
  whatsappNumber: string;
  instagramMessageUrl: string;
};

const DEFAULT_MESSAGE = "Hi Klaudia, I found you through your website and would like to ask about booking";

export function whatsappLink(number: string, message = DEFAULT_MESSAGE): string | null {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Returns the booking channels in priority order:
 * external booking page → WhatsApp → Instagram Direct Message.
 * Only configured (verified) channels are returned.
 */
export function getBookingChannels(config: BookingConfig, treatment?: string): BookingChannel[] {
  const channels: BookingChannel[] = [];

  if (config.bookingUrl && isHttpsUrl(config.bookingUrl)) {
    channels.push({
      kind: "booking",
      href: config.bookingUrl,
      label: "Book online",
      description: "Choose a time on the online booking page",
    });
  }

  const message = treatment ? `${DEFAULT_MESSAGE}: ${treatment}.` : `${DEFAULT_MESSAGE}.`;
  const wa = config.whatsappNumber ? whatsappLink(config.whatsappNumber, message) : null;
  if (wa) {
    channels.push({
      kind: "whatsapp",
      href: wa,
      label: "Message on WhatsApp",
      description: "Opens WhatsApp with a pre-written message",
    });
  }

  if (isHttpsUrl(config.instagramMessageUrl)) {
    channels.push({
      kind: "instagram",
      href: config.instagramMessageUrl,
      label: "Message on Instagram",
      description: "Opens a Direct Message to @" + site.instagram.handle,
    });
  }

  return channels;
}

export const siteBookingConfig: BookingConfig = {
  bookingUrl: site.bookingUrl,
  whatsappNumber: site.whatsappNumber,
  instagramMessageUrl: site.instagram.messageUrl,
};

export function primaryBooking(treatment?: string): BookingChannel {
  // Instagram is always configured, so there is always at least one channel.
  return getBookingChannels(siteBookingConfig, treatment)[0];
}
