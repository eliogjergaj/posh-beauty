import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PRICE_FALLBACK, type Treatment } from "@/content/treatments";
import { primaryBooking } from "@/lib/booking";

type Props = { items: Treatment[]; headingLevel?: "h2" | "h3"; showDetails?: boolean };

export function TreatmentCards({ items, headingLevel = "h3", showDetails = false }: Props) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => {
        const booking = primaryBooking(t.name);
        return (
          <li key={t.slug} id={t.slug} className="group flex scroll-mt-28 flex-col">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand">
              <Image
                src={t.image.src}
                alt={t.image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <Heading className="mt-6 font-display text-3xl">{t.name}</Heading>
            <p className="mt-2 leading-relaxed text-muted">{showDetails ? t.details : t.summary}</p>
            <p className="mt-5 border-t border-line pt-4 text-sm">
              {t.fromPrice ? (
                <>
                  <span className="text-muted">From </span>
                  <span className="font-display text-2xl text-ink">{t.fromPrice}</span>
                </>
              ) : (
                <span className="text-ink">{PRICE_FALLBACK}</span>
              )}
            </p>
            <a
              href={booking.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-[0.74rem] font-medium tracking-[0.18em] text-ink uppercase underline decoration-champagne underline-offset-[6px] hover:decoration-ink"
            >
              Enquire
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">
                about {t.name}: {booking.description} (opens in a new tab)
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
