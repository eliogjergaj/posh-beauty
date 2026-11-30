# Posh Beauty Aesthetics — website

Website for **Posh Beauty Aesthetics**, Klaudia Zawrocka, advanced aesthetics practitioner in Birmingham.
Built with Next.js 16, TypeScript and Tailwind CSS. Static, fast, and with no database.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Command            | What it does                                                                            |
| ------------------ | --------------------------------------------------------------------------------------- |
| `npm run dev`      | Local development server                                                                |
| `npm run build`    | Production build                                                                        |
| `npm start`        | Serve the production build                                                              |
| `npm run check`    | Type-check + lint + unit tests + build (run before deploying)                           |
| `npm test`         | Unit tests (Vitest)                                                                     |
| `npm run test:e2e` | Browser + accessibility tests (needs `npm run build` first and Google Chrome installed) |
| `npm run photos`   | Process new photos from `photos-inbox/` into the gallery                                |
| `npm run format`   | Format code with Prettier                                                               |

## Environment variables

Copy `.env.example` to `.env.local` for local overrides.

| Name                   | Required          | Purpose                                                         |
| ---------------------- | ----------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Once domain known | Canonical URL for SEO, sitemap and social previews. Not secret. |

There are no secrets in this project.

## Editing content

Everything business-specific lives in **`content/`**:

- **`content/site.ts`**: contact details, booking link, WhatsApp, address, opening hours. Fields left empty (`""`)
  are hidden on the site. Adding a `bookingUrl` or `whatsappNumber` automatically makes it the main booking button.
- **`content/treatments.ts`**: treatments. Add `price: "£180"` / `duration: "45 min"` to show them; otherwise the site
  shows "Price on request". ⚠️ Never name prescription medicines (e.g. "Botox") — UK advertising rules forbid it, and
  a test enforces this.
- **`content/gallery.json`**: photo list (see below).
- **`content/offers.ts`**: the current promotion (Black Friday). Set `enabled: false` when it ends; the section
  disappears from the homepage.

## Design images

The hero, treatment cards, face-areas portrait, about image and image strip use **illustrative mood images** taken
from the Lovable design project. They are listed in **`content/design-images.ts`**. To replace one with a real photo,
overwrite the file in `public/images/design/` (keep the same name) or change its path in that file. These images must
never be described as Klaudia, her clinic or her clients. Her real work is shown in the gallery.

## Instagram posts in the gallery

The gallery shows Klaudia's latest Instagram posts using Instagram's **official embed**. The posts stay on Instagram,
so likes and captions are always current. The list of posts is in **`content/instagram.ts`**:

- **Add a post:** on Instagram tap "…" → _Copy link_, then paste the link into the list.
- **Remove or reorder:** delete or move its line.
- The homepage shows the first 3; the gallery page shows all of them.

Because Instagram's embed sets cookies, visitors click **"Show Instagram posts"** once (UK cookie rules). The choice
is remembered on their device. This is controlled by `requireConsentForInstagram` in the same file.

## Adding your own photo files (optional, fastest-loading)

Photos are **not** scraped from Instagram: that breaks Instagram's terms, gives low-resolution copies, and client
photos need the client's consent before reuse. Instead:

1. **Get the originals.** On Klaudia's account: Instagram → _Settings → Accounts Centre → Your information and
   permissions → Download your information_ → choose the Instagram account, _Some of your information → Media_,
   format _HTML or JSON_, quality _High_. Instagram emails a download link. Alternatively, use the original photos
   from her phone.
2. Copy the photos you want into a folder named **`photos-inbox/`** in this project.
3. Run **`npm run photos`**. Each photo is resized, converted to WebP, and stripped of location/camera data, then
   listed in `content/gallery.json`.
4. Open `content/gallery.json`. For each photo:
   - write a short `"alt"` description (e.g. `"Natural lip filler result, side view"`);
   - set `"approved": true` **only** if publication is allowed, including written consent from any client shown;
   - optionally set `"hero": true` on one portrait photo to show it in the homepage arch.
5. Run `npm run check`, then commit and push. Vercel redeploys automatically.

Unapproved photos are never shown. To remove a photo, delete its entry and the file in `public/images/gallery/`.

## Replacing the wordmark with a logo

The "POSH _Beauty_" wordmark in `components/Wordmark.tsx` is a temporary typographic mark. To use a real logo, place
it at `public/images/logo.svg` and replace the wordmark markup with `<Image src="/images/logo.svg" … />`.

## Docs

- [Requirements, verified facts and open questions](docs/PROJECT_REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Deployment and domain setup](docs/DEPLOYMENT.md)
- [QA report](docs/QA_REPORT.md)
