import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";
import { primaryBooking } from "@/lib/booking";

export const metadata: Metadata = {
  title: `About ${site.practitioner}`,
  description: `${site.practitioner} is an advanced aesthetics practitioner and the founder of ${site.fullName} in ${site.city}.`,
  alternates: { canonical: "/about" },
};

/*
 * Only verified facts are used here. To add Klaudia's story, training and
 * qualifications, edit the paragraphs below once she has supplied them.
 */
export default function AboutPage() {
  const booking = primaryBooking();
  return (
    <>
      <PageIntro
        eyebrow="About"
        title={
          <>
            {site.practitioner.split(" ")[0]}{" "}
            <span className="italic">{site.practitioner.split(" ").slice(1).join(" ")}</span>
          </>
        }
      >
        <p>
          {site.role} and founder of {site.fullName}, {site.city}.
        </p>
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid items-center gap-12 border-t border-line pt-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <figure className="mx-auto w-full max-w-[300px] sm:max-w-xs md:max-w-sm">
            <div className="relative aspect-[892/1414] overflow-hidden rounded-md bg-[#dcdcdc]">
              <Image
                src="/images/klaudia/about.webp"
                alt={`${site.practitioner}, founder of ${site.fullName}, in a black tailored suit with her arms crossed`}
                fill
                priority
                sizes="(min-width: 768px) 24rem, 20rem"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-center font-display text-xl text-ink italic">
              {site.practitioner}
              <span className="mt-1 block font-sans text-xs tracking-[0.25em] text-gold not-italic uppercase">
                Founder, {site.fullName}
              </span>
            </figcaption>
          </figure>
          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <p>
              Klaudia works with clients in {site.city} on lip, facial and skin treatments: lip filler and her signature{" "}
              <em className="text-ink">Posh Lips</em>, dermal filler and full face volumetry, fat dissolving, and skin
              rejuvenation. She also holds treatment days in London.
            </p>
            <p>
              Her approach is personal: every treatment is discussed first, so that you understand what is suitable for
              you before anything is booked.
            </p>
            <p>
              You can follow her work day to day on{" "}
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-champagne underline-offset-4 hover:decoration-ink"
              >
                Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
            <div className="pt-4">
              <ButtonLink href={booking.href} ariaLabel={`Get in touch — ${booking.description}`}>
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
