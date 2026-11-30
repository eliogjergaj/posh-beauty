import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { BookingOptions } from "@/components/BookingOptions";
import { InstagramIcon, ThreadsIcon } from "@/components/icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Book lip fillers and aesthetic treatments with ${site.practitioner} in ${site.city}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const hasAddress = Boolean(site.address.street && site.address.postcode);
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={
          <>
            Book your <span className="italic">appointment</span>
          </>
        }
      >
        <p>
          Send Klaudia a message with the treatment you are interested in, and she will get back to you to arrange a
          time.
        </p>
      </PageIntro>

      <section className="mx-auto grid max-w-7xl gap-16 px-5 pb-20 sm:px-8 sm:pb-28 md:grid-cols-2">
        <div id="book" className="scroll-mt-28">
          <h2 className="eyebrow">Book</h2>
          <div className="mt-6">
            <BookingOptions />
          </div>
        </div>

        <div>
          <h2 className="eyebrow">Find us</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            <div className="flex gap-5 py-5">
              <dt>
                <MapPin className="size-5 text-gold" strokeWidth={1.5} />
                <span className="sr-only">Location</span>
              </dt>
              <dd>
                {hasAddress ? (
                  <>
                    {site.address.street}
                    <br />
                    {site.city} {site.address.postcode}
                  </>
                ) : (
                  <>
                    {site.city}, {site.country}
                    <span className="mt-1 block text-sm text-muted">The full address is shared when you book.</span>
                    {site.locationNote && <span className="mt-1 block text-sm text-muted">{site.locationNote}</span>}
                  </>
                )}
              </dd>
            </div>
            {site.phone && (
              <div className="flex gap-5 py-5">
                <dt>
                  <Phone className="size-5 text-gold" strokeWidth={1.5} />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                    {site.phone}
                  </a>
                </dd>
              </div>
            )}
            {site.email && (
              <div className="flex gap-5 py-5">
                <dt>
                  <Mail className="size-5 text-gold" strokeWidth={1.5} />
                  <span className="sr-only">Email</span>
                </dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="hover:text-gold">
                    {site.email}
                  </a>
                </dd>
              </div>
            )}
            <div className="flex gap-5 py-5">
              <dt>
                <InstagramIcon className="size-5 text-gold" />
                <span className="sr-only">Instagram</span>
              </dt>
              <dd>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                  @{site.instagram.handle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div className="flex gap-5 py-5">
              <dt>
                <ThreadsIcon className="size-5 text-gold" />
                <span className="sr-only">Threads</span>
              </dt>
              <dd>
                <a href={site.threadsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                  Threads
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>

          {site.openingHours.length > 0 && (
            <>
              <h2 className="eyebrow mt-12">Opening hours</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {site.openingHours.map((h) => (
                  <div key={h.days} className="flex justify-between py-4">
                    <dt>{h.days}</dt>
                    <dd className="text-muted">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </section>
    </>
  );
}
