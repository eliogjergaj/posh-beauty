import { describe, expect, it } from "vitest";
import { getBookingChannels, primaryBooking, whatsappLink } from "@/lib/booking";

const IG = "https://ig.me/m/poshbeauty_klaudiazawrocka";

describe("whatsappLink", () => {
  it("strips formatting and encodes the message", () => {
    expect(whatsappLink("+44 7700 900123", "Hi & hello")).toBe("https://wa.me/447700900123?text=Hi%20%26%20hello");
  });
  it("rejects numbers that are too short or too long", () => {
    expect(whatsappLink("123")).toBeNull();
    expect(whatsappLink("1234567890123456")).toBeNull();
  });
});

describe("getBookingChannels", () => {
  it("falls back to Instagram when nothing else is configured", () => {
    const channels = getBookingChannels({ bookingUrl: "", whatsappNumber: "", instagramMessageUrl: IG });
    expect(channels.map((c) => c.kind)).toEqual(["instagram"]);
    expect(channels[0].href).toBe(IG);
  });

  it("orders booking page, WhatsApp, then Instagram", () => {
    const channels = getBookingChannels({
      bookingUrl: "https://www.fresha.com/example",
      whatsappNumber: "447700900123",
      instagramMessageUrl: IG,
    });
    expect(channels.map((c) => c.kind)).toEqual(["booking", "whatsapp", "instagram"]);
  });

  it("ignores non-https booking URLs", () => {
    const channels = getBookingChannels({
      bookingUrl: "javascript:alert(1)",
      whatsappNumber: "",
      instagramMessageUrl: IG,
    });
    expect(channels.map((c) => c.kind)).toEqual(["instagram"]);
  });

  it("includes the treatment name in the WhatsApp message", () => {
    const [wa] = getBookingChannels(
      { bookingUrl: "", whatsappNumber: "447700900123", instagramMessageUrl: IG },
      "Lip Fillers",
    );
    expect(decodeURIComponent(wa.href)).toContain("Lip Fillers");
  });

  it("the live site config always yields a booking action", () => {
    expect(primaryBooking().href).toMatch(/^https:\/\//);
  });
});
