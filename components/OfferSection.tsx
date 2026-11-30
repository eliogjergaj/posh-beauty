import Image from "next/image";
import { offer } from "@/content/offers";
import { primaryBooking } from "@/lib/booking";

/** Current promotion. Hidden when content/offers.ts has `enabled: false`. */
export function OfferSection() {
  if (!offer.enabled || offer.items.length === 0) return null;
  const booking = primaryBooking(`${offer.title} offer`);

  return (
    <section className="bg-[#ececea] text-[#141414]" aria-labelledby="offer-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr] md:py-20">
        <div>
          <h2 id="offer-heading" className="font-display leading-none text-[#141414]">
            <span className="block text-6xl tracking-tight uppercase sm:text-7xl">{offer.title.split(" ")[0]}</span>
            <span className="block text-5xl text-[#6b6b6b] italic sm:text-6xl">
              {offer.title.split(" ").slice(1).join(" ")}
            </span>
          </h2>
          <p className="mt-4 text-xs tracking-[0.35em] text-[#555] uppercase">{offer.subtitle}</p>

          <ul className="mt-10 space-y-6">
            {offer.items.map((item) => (
              <li key={item.name}>
                <p className="text-sm font-medium tracking-[0.12em] uppercase">{item.name}</p>
                <p className="mt-2 flex items-center gap-4">
                  <span className="bg-[#141414] px-3 py-1 font-display text-2xl text-white">{item.price}</span>
                  <span className="font-display text-xl text-[#666] italic line-through">
                    <span className="sr-only">was </span>
                    {item.was}
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <a
            href={booking.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center rounded-md bg-[#141414] px-8 text-[0.78rem] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-ink"
          >
            Claim the offer
            <span className="sr-only">: {booking.description} (opens in a new tab)</span>
          </a>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-md bg-[#e2e2e0] sm:max-w-xs">
          <Image
            src="/images/klaudia/portrait.webp"
            alt="Klaudia Zawrocka, founder of Posh Beauty"
            fill
            sizes="20rem"
            className="object-cover object-top grayscale"
          />
        </div>
      </div>
    </section>
  );
}
