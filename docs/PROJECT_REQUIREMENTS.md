# Project requirements — Posh Beauty Aesthetics website

Research date: 30 November 2026. Source: the public Instagram profile
https://www.instagram.com/poshbeauty_klaudiazawrocka/ (viewed without logging in). No other public website,
listing or review source was found during this build.

## 1. Verified business facts

| Fact            | Value                                                                     | Source                    |
| --------------- | ------------------------------------------------------------------------- | ------------------------- |
| Brand name      | POSHBEAUTY AESTHETICS                                                     | Instagram display name    |
| Practitioner    | Klaudia Zawrocka                                                          | Instagram handle          |
| Role            | "Advanced Aesthetics Practitioner"                                        | Instagram bio             |
| Location        | Birmingham, UK                                                            | Instagram display name    |
| Treatments      | Posh Lips, Lip Fillers, Anti-wrinkle Treatments                           | Instagram bio             |
| Further topic   | Face volumetry                                                            | Instagram highlight title |
| Booking channel | Instagram Direct Messages (no booking link or contact details are public) | Instagram profile         |
| Other social    | Threads: https://www.threads.com/@poshbeauty_klaudiazawrocka              | Instagram bio link        |
| Audience size   | ~3.8k Instagram followers                                                 | Instagram profile         |

Instagram highlights named "Prices", "Info", "Clients love" and "Healed Lips" exist, but their content could not be
read without logging in, so none of it is used.

## 2. Design and content assumptions

- Visual direction: warm ivory, nude, blush and champagne-gold palette with an editorial serif (Cormorant Garamond)
  and a clean sans (Manrope). No logo was available, so a **temporary typographic wordmark** is used. It is not
  presented as the official logo.
- Booking: the primary call to action is "Message on Instagram" (`https://ig.me/m/<handle>`, Instagram's official
  DM short link). A booking page or WhatsApp number automatically takes priority once added to `content/site.ts`.
- Treatment descriptions are written neutrally, with no result or medical claims.
- "Treatments are for clients aged 18 and over" reflects the law in England (Botulinum Toxin and Cosmetic Fillers
  (Children) Act 2021).
- **Anti-wrinkle treatment is presented only as a consultation**, without naming any product. Botulinum toxin is a
  prescription-only medicine, and UK rules (CAP Code / MHRA) prohibit promoting it to the public. A unit test fails if
  product names such as "Botox" are added to the treatments file.
- No contact form, cookies or analytics, so no cookie banner is needed and very little personal data is processed.

## 3. Missing information — owner to confirm

Fill these in `content/site.ts` / `content/treatments.ts`. Empty fields are hidden on the site, never shown as
placeholders.

1. Confirm she is happy with the 12 Instagram posts embedded via `content/instagram.ts`. Optionally supply
   **original photo files for the gallery and hero**, with written consent from every client shown (see README).
2. Official logo file, if one exists.
3. Prices and durations for each treatment (from the "Prices" highlight).
4. Exact description of the signature "Posh Lips" treatment.
5. Is the anti-wrinkle treatment prescribed by an independent prescriber (doctor, dentist, nurse or pharmacist
   prescriber)? This affects how it may be described.
6. Studio address/postcode (or confirm it stays private until booking), opening hours.
7. Preferred booking method: booking platform URL (Fresha, Booksy…), WhatsApp number, email, phone.
8. Biography, training and qualifications, and insurance (for the About page).
9. Client reviews she is happy to publish (with the clients' permission). None are used now.
10. Legal name of the business (sole trader / Ltd) and ICO registration number, for the privacy notice.
11. Production domain name (if any).
12. Do clients need to be addressed in Polish too? (Possible multilingual option.)

## Update: owner-supplied material (30 November 2026)

The owner supplied Klaudia's price list, Black Friday post, London treatment-day post, and nine photos of her lip work.
Newly verified:

| Fact               | Value                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Lip filler         | Posh Lips £250; filler dissolving £150–250 (**shown as "price on request", see below**)                                   |
| Dermal filler      | Cheek / jawline / chin filler 1 ml £200 each; nasolabial lines 1 ml £180; full face volumetry                             |
| Fat dissolving     | 1 area £100; large area £250                                                                                              |
| Skin rejuvenation  | Mesotherapy £150; skin booster (individual choice) £200–250; eye polynucleotides (3-session package)                      |
| Black Friday offer | Posh Lips + chin filler £369 (was £450); Posh Lips + skin booster £349 (was £500); eye polynucleotides ×3 £429 (was £540) |
| Location           | Also holds treatment days in London (announced on Instagram)                                                              |
| Branding           | Photos carry a "POSH BEAUTY by Klaudia Zawrocka" script watermark: a real logo exists                                     |

Compliance decisions:

- **Hyalase (hyaluronidase) is a prescription-only medicine**, so its name and price are not published. It is listed
  as "Filler dissolving – consultation required". The owner may decide otherwise after advice.
- **Black Friday:** set `enabled: false` in `content/offers.ts` as soon as the offer ends (UK CMA pricing rules).
- **Client photos:** one photo (`05-client-lips-result.webp`) shows a client's full face. Confirm that this client
  consented to website use. The other photos show only the lips.

Still needed: the logo as a vector or PNG file, a high-resolution portrait of Klaudia (the current one is cropped from
a 646 px poster), the anti-wrinkle price policy, and the end date of the Black Friday offer.
