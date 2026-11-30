# Architecture

## Stack

- **Next.js 16.4 (App Router)** with Cache Components, React 19, TypeScript (strict)
- **Tailwind CSS 4**: design tokens in `app/globals.css` (`@theme`)
- **next/font**: Cormorant Garamond + Manrope, self-hosted at build time (no requests to Google from visitors)
- **next/image**: AVIF/WebP, responsive sizes, lazy loading
- **lucide-react**: UI icons (brand icons are hand-drawn SVGs in `components/icons.tsx`)
- Tests: **Vitest** (unit), **Playwright + axe-core** (end-to-end and accessibility, using the installed Chrome)
- No database, no API routes, no third-party scripts. Every page is pre-rendered as static HTML.

## Layout

```
app/                    routes, metadata, sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  page.tsx              homepage
  treatments/ gallery/ about/ contact/ privacy/
components/             Header (mobile menu), Footer, Gallery (lightbox), TreatmentList, BookingOptions, …
content/                ALL editable business content
  site.ts               name, location, links, contact details (empty = hidden)
  treatments.ts         treatment catalogue (prices optional)
  gallery.json          photo list (only "approved": true photos are published)
lib/                    booking channel logic, gallery filtering, site URL, JSON-LD
scripts/add-photos.mjs  photo pipeline (resize → WebP → strip EXIF/GPS → add to gallery.json)
public/images/gallery/  processed photos
tests/unit, tests/e2e   automated tests
```

## Key decisions

- **Booking = links, not a custom system.** The business currently takes bookings by Instagram DM. `lib/booking.ts`
  picks the best configured channel (booking page → WhatsApp → Instagram) for every booking button. This avoids
  storing client data, which is especially sensitive for medical-aesthetic treatments.
- **Photos are opt-in.** New photos are added with `"approved": false`. Only approved photos are rendered, which
  prevents accidentally publishing a client photo without consent.
- **Structured data** (`HealthAndBeautyBusiness`) contains only verified facts. Address, phone and email are added
  automatically once filled in. No ratings or reviews are included.
- **Security headers** are set in `next.config.ts` (HSTS, nosniff, frame-ancestors none, referrer policy,
  permissions policy). There is no user input, so the attack surface is minimal.
