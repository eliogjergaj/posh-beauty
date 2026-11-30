import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FaceAreas } from "@/components/FaceAreas";
import { Gallery } from "@/components/Gallery";
import { InstagramFeed } from "@/components/InstagramFeed";
import { InstagramIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { OfferSection } from "@/components/OfferSection";
import { TreatmentCards } from "@/components/TreatmentCards";
import { designImages } from "@/content/design-images";
import { site } from "@/content/site";
import { treatments } from "@/content/treatments";
import { primaryBooking } from "@/lib/booking";
import { galleryPhotos, heroPhoto } from "@/lib/gallery";
import { localBusinessJsonLd } from "@/lib/structured-data";

function SectionHeading({ id, eyebrow, children }: { id: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 max-w-2xl font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
        {children}
      </h2>
    </div>
  );
}

export default function HomePage() {
  const booking = primaryBooking();
  const featured = treatments.filter((t) => t.featured);
  const teaser = galleryPhotos.slice(0, 6);
  const hero = heroPhoto ?? designImages.hero;
  const strip = [designImages.consultation, designImages.tray, designImages.detail, designImages.skin];

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-10 pb-20 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pt-16 md:pb-28">
        <div>
          <p className="eyebrow animate-rise">
            {site.role} · {site.city}
          </p>
          <h1 className="mt-6 font-display text-[3.2rem] leading-[1.02] sm:text-7xl lg:text-[5.4rem]">
            A face that looks <span className="italic">rested</span>, not redone.
          </h1>
          <p className="mt-8 max-w-lg animate-rise text-lg leading-relaxed text-muted [animation-delay:120ms]">
            Lip fillers, signature Posh Lips and facial treatments by {site.practitioner}, planned around your own
            features.
          </p>
          <p className="mt-4 animate-rise text-sm text-gold [animation-delay:160ms]">
            Every treatment starts with a consultation.
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:220ms]">
            <ButtonLink href={booking.href} ariaLabel={`${booking.label}: ${booking.description}`}>
              {booking.kind === "instagram" && <InstagramIcon className="size-4" />}
              {booking.label}
            </ButtonLink>
            <ButtonLink href="/treatments" variant="outline">
              See treatments
            </ButtonLink>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute -bottom-5 -left-5 hidden rounded-md bg-ivory px-6 py-5 shadow-[0_20px_50px_-20px_rgba(46,0,0,0.25)] sm:block"
            aria-hidden="true"
          >
            <p className="font-display text-2xl text-ink italic">Posh Lips</p>
            <p className="mt-1 text-xs tracking-[0.2em] text-gold uppercase">Signature treatment</p>
          </div>
        </div>
      </section>

      <OfferSection />

      {/* Treatments */}
      <section className="bg-sand/60 py-20 sm:py-28" aria-labelledby="treatments-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="treatments-heading" eyebrow="Treatments">
              Treatments, chosen <span className="italic">carefully</span>
            </SectionHeading>
            <ButtonLink href="/treatments#price-list" variant="text">
              Full price list <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
          </div>
          <TreatmentCards items={featured} />
        </div>
      </section>

      {/* Areas */}
      <section id="areas" className="scroll-mt-20 py-20 sm:py-28" aria-labelledby="areas-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <SectionHeading id="areas-heading" eyebrow="Areas">
              Where a little goes a <span className="italic">long</span> way
            </SectionHeading>
            <p className="max-w-md leading-relaxed text-muted">
              Choose an area to see which treatments Klaudia offers for it. Everything is confirmed at your
              consultation.
            </p>
          </div>
          <FaceAreas />
        </div>
      </section>

      {/* About */}
      <section className="bg-sand/60 py-20 sm:py-28" aria-labelledby="about-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-2 md:gap-20">
          <div className="relative order-last md:order-first">
            <div className="relative aspect-[965/1359] overflow-hidden rounded-md bg-[#dfe1e6]">
              <Image
                src="/images/klaudia/white-suit.webp"
                alt="Portrait in a white tailored suit, seated on a white plinth"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <SectionHeading id="about-heading" eyebrow={`Meet ${site.practitioner}`}>
              Treatments that start with a <span className="italic">conversation</span>
            </SectionHeading>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              Klaudia is an advanced aesthetics practitioner based in {site.city} and the founder of {site.fullName}.
              Her work focuses on lips and facial treatments, including her signature{" "}
              <em className="text-ink">Posh Lips</em>.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "A consultation before any treatment",
                "Planned around your own features",
                "Treatments for clients aged 18 and over",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={booking.href} ariaLabel={`Message Klaudia: ${booking.description}`}>
                Message Klaudia
              </ButtonLink>
              <ButtonLink href="/about" variant="text">
                More about Klaudia <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Recent work (real work: approved photos, otherwise Instagram) */}
      <section className="py-20 sm:py-28" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="gallery-heading" eyebrow="Portfolio">
              Recent <span className="italic">work</span>
            </SectionHeading>
            <ButtonLink href="/gallery" variant="text">
              View gallery <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </ButtonLink>
          </div>
          {teaser.length > 0 ? <Gallery photos={teaser} /> : <InstagramFeed limit={3} />}
        </div>
      </section>

      {/* Klaudia's own words */}
      <section className="bg-sand/60 py-20 sm:py-28" aria-label="From Klaudia">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div className="relative mx-auto aspect-[465/805] w-full max-w-xs overflow-hidden rounded-md bg-nude">
            <Image
              src="/images/gallery/05-client-lips-result.webp"
              alt="Client relaxing after a lip filler treatment by Klaudia"
              fill
              sizes="20rem"
              className="object-cover"
            />
          </div>
          <figure>
            <span className="font-display text-8xl leading-none text-champagne" aria-hidden="true">
              &ldquo;
            </span>
            <blockquote className="-mt-6 font-display text-3xl leading-snug text-ink sm:text-4xl">
              The best compliment: clients booking after seeing the lips I&rsquo;ve created on their{" "}
              <span className="italic">friends.</span>
            </blockquote>
            <figcaption className="mt-6 text-xs font-medium tracking-[0.25em] text-gold uppercase">
              {site.practitioner}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* First visit */}
      <section className="border-t border-line py-20 sm:py-28" aria-labelledby="visit-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="visit-heading" eyebrow="Booking">
            Your <span className="italic">first</span> visit
          </SectionHeading>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              [
                "Send a message",
                `Write on Instagram${site.whatsappNumber ? " or WhatsApp" : ""} and say which treatment you are interested in.`,
              ],
              ["Consultation", "Talk through your goals and questions. Klaudia explains what is suitable for you."],
              ["Treatment", "Agree a date and time that suits you, and receive your appointment details."],
            ].map(([title, text], i) => (
              <li key={title} className="border-t border-ink/70 pt-6">
                <span className="font-display text-2xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Image strip (illustrative) */}
      <section aria-label="Atmosphere" className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {strip.map((img, i) => (
            <li
              key={img.src}
              className={`relative aspect-[4/5] overflow-hidden rounded-md bg-sand ${i % 2 ? "md:mt-10" : ""}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center md:justify-between md:py-24">
          <div>
            <h2 className="font-display text-4xl leading-tight text-ivory sm:text-6xl">
              Start with a <span className="italic">message</span>
            </h2>
            <p className="mt-4 max-w-md text-ivory/80">
              Tell Klaudia which treatment you are interested in, and she will reply to arrange your consultation.
            </p>
          </div>
          <a
            href={booking.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-md bg-ivory px-8 text-[0.78rem] font-medium tracking-[0.18em] text-ink uppercase transition-colors duration-300 hover:bg-blush"
          >
            {booking.kind === "instagram" && <InstagramIcon className="size-4" />}
            {booking.label}
            <span className="sr-only">: {booking.description} (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </>
  );
}
