import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: `How ${site.fullName} handles personal information on this website.`,
  alternates: { canonical: "/privacy" },
};

/*
 * DRAFT privacy notice written for the website as built (no forms, no
 * cookies, no analytics). It has NOT been reviewed by a lawyer. Update it if
 * analytics, forms or a booking system are added. See docs/PROJECT_REQUIREMENTS.md.
 */
export default function PrivacyPage() {
  const controller = site.legal.controllerName || site.fullName;
  return (
    <>
      <PageIntro eyebrow="Legal" title="Privacy notice" />
      <article className="mx-auto max-w-3xl space-y-8 px-5 pb-24 leading-relaxed text-muted sm:px-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">
        <section>
          <h2>Who we are</h2>
          <p className="mt-3">
            This website is run by {controller}, {site.city}, {site.country}.
            {site.legal.icoRegistration ? ` ICO registration number: ${site.legal.icoRegistration}.` : ""}
          </p>
        </section>
        <section>
          <h2>What this website collects</h2>
          <p className="mt-3">
            This website does not use contact forms, advertising cookies or analytics (other than the optional Instagram
            posts described below), and does not ask you for any personal information. Our hosting provider processes
            standard technical data (such as IP addresses) in server logs to deliver and secure the website.
          </p>
        </section>
        <section id="instagram" className="scroll-mt-28">
          <h2>Instagram posts</h2>
          <p className="mt-3">
            Our gallery can show posts from our Instagram account. These are only loaded after you click &ldquo;Show
            Instagram posts&rdquo;. Instagram (Meta) may then set cookies and receive information such as your IP
            address, under Instagram&rsquo;s own privacy policy. Your choice is remembered in your browser; you can
            withdraw it at any time by clearing this site&rsquo;s data in your browser settings.
          </p>
        </section>
        <section>
          <h2>Messaging and booking</h2>
          <p className="mt-3">
            When you contact us via Instagram{site.whatsappNumber ? " or WhatsApp" : ""}, your messages are handled by
            that platform under its own privacy policy. We use the details you send only to reply to you and arrange
            your appointment. Health information shared during a consultation is treated as confidential.
          </p>
        </section>
        <section>
          <h2>Your rights</h2>
          <p className="mt-3">
            Under UK data protection law you can ask for access to, correction of, or deletion of your personal
            information. Contact us via the details on our contact page. You can also complain to the Information
            Commissioner&rsquo;s Office (ico.org.uk).
          </p>
        </section>
        <p className="border-t border-line pt-6 text-sm">Last updated: November 2026.</p>
      </article>
    </>
  );
}
