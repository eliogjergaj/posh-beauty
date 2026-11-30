import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Schema.org data built ONLY from verified, visible facts. Address, phone,
 * opening hours and ratings are added automatically once confirmed in
 * content/site.ts — never invented.
 */
export function localBusinessJsonLd() {
  const url = getSiteUrl().toString();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${url}#business`,
    name: site.fullName,
    url,
    image: new URL("/opengraph-image", url).toString(),
    description: `Lip fillers, Posh Lips and facial aesthetic treatments in ${site.city}.`,
    founder: { "@type": "Person", name: site.practitioner, jobTitle: site.role },
    areaServed: { "@type": "City", name: site.city },
    sameAs: [site.instagram.url, site.threadsUrl],
  };

  if (site.address.street && site.address.postcode) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postcode,
      addressLocality: site.city,
      addressCountry: site.countryCode,
    };
  }
  if (site.phone) data.telephone = site.phone;
  if (site.email) data.email = site.email;
  return data;
}
