import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { TreatmentCards } from "@/components/TreatmentCards";
import { PriceList } from "@/components/PriceList";
import { ButtonLink } from "@/components/ButtonLink";
import { treatments } from "@/content/treatments";
import { site } from "@/content/site";
import { primaryBooking } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Treatments",
  description: `Prices for Posh Lips, dermal filler, fat dissolving and skin rejuvenation with ${site.practitioner} in ${site.city}.`,
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  const booking = primaryBooking();
  return (
    <>
      <PageIntro
        eyebrow="Treatments"
        title={
          <>
            Treatments, <span className="italic">tailored.</span>
          </>
        }
      >
        <p>
          Each treatment is planned individually after a consultation. The full price list is below; your price is
          confirmed before your appointment.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28" aria-label="Treatment list">
        <TreatmentCards items={treatments.filter((t) => t.featured)} headingLevel="h2" showDetails />

        <div className="mt-24">
          <PriceList />
        </div>

        <div className="mt-20 grid gap-10 rounded-md bg-sand/70 p-8 sm:p-12 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl">Before you book</h2>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted">
              <li>Treatments are only available to clients aged 18 and over.</li>
              <li>A consultation, including your medical history, takes place before any treatment.</li>
              <li>Results vary from person to person, and suitability is assessed individually.</li>
            </ul>
          </div>
          <div className="md:justify-self-end">
            <ButtonLink href={booking.href} ariaLabel={`Ask about a treatment — ${booking.description}`}>
              Ask about a treatment
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
