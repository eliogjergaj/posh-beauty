import { PRICE_FALLBACK, treatments } from "@/content/treatments";

/** Dark editorial price list, styled after Klaudia's own price-list graphic. */
export function PriceList({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="rounded-md bg-[#1c1717] px-6 py-14 text-ivory sm:px-12 sm:py-20">
      <div className="text-center">
        <Heading id="price-list" className="scroll-mt-28 font-display text-ivory">
          <span className="block text-6xl italic sm:text-7xl">Price</span>
          <span className="mt-1 block text-sm tracking-[0.5em] text-ivory/90 uppercase">List</span>
        </Heading>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl gap-x-16 gap-y-12 md:grid-cols-2">
        {treatments.map((t) => (
          <section
            key={t.slug}
            id={`price-${t.slug}`}
            className="scroll-mt-28"
            aria-labelledby={`price-${t.slug}-heading`}
          >
            <h3 id={`price-${t.slug}-heading`} className="font-display text-xl tracking-[0.25em] text-ivory uppercase">
              {t.name}
            </h3>
            <ul className="mt-5 space-y-3">
              {t.items.map((item) => (
                <li key={item.name} className="flex items-baseline gap-3 text-[0.95rem]">
                  <span className="tracking-wide text-ivory/90">
                    {item.name}
                    {item.note && <span className="block text-xs tracking-normal text-ivory/60">{item.note}</span>}
                  </span>
                  <span className="min-w-6 flex-1 border-b border-dotted border-ivory/30" aria-hidden="true" />
                  <span className="shrink-0 tracking-wide text-ivory">{item.price || PRICE_FALLBACK}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mx-auto mt-14 max-w-xl text-center text-xs leading-relaxed text-ivory/60">
        All treatments are subject to consultation and are for clients aged 18 and over. Prices are confirmed before
        your appointment.
      </p>
    </div>
  );
}
