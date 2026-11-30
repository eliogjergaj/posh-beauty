# QA report — 30 November 2026

All results below were measured locally on Windows 11, Node 26.13, against the production build (`next start`).

## Automated checks

| Check                             | Command             | Result                                                     |
| --------------------------------- | ------------------- | ---------------------------------------------------------- |
| TypeScript (strict)               | `npm run typecheck` | ✅ 0 errors                                                |
| ESLint (next/core-web-vitals, TS) | `npm run lint`      | ✅ 0 errors, 0 warnings                                    |
| Unit tests (Vitest)               | `npm test`          | ✅ 14 / 14 passed                                          |
| Production build                  | `npm run build`     | ✅ 12 routes, all static                                   |
| End-to-end (Playwright, Chrome)   | `npm run test:e2e`  | ✅ 22 passed, 2 skipped (lightbox: no approved photos yet) |
| Dependency audit                  | `npm audit`         | ✅ 0 vulnerabilities                                       |

The e2e suite runs on a desktop viewport and a Pixel 7 mobile viewport and checks, for each page: HTTP 200, one `h1`,
title, canonical tag, **zero axe-core WCAG 2.1 A/AA violations**, no horizontal scroll, and no console errors. It also
checks internal links, the mobile menu (open, Escape, navigate), desktop navigation, booking-link targets,
robots/sitemap/OG image, and security headers.

### Photo pipeline and lightbox (verified with temporary test images)

Four generated test JPEGs containing EXIF and GPS data were processed with `npm run photos`:

- Output was resized to max 1600px WebP (6–10 KB each); **EXIF/GPS metadata was confirmed removed**.
- New photos were added to `gallery.json` as `approved: false` (not published).
- After approving them, the lightbox tests passed on desktop and mobile (open, counter, arrow-key navigation,
  Escape to close), and the hero photo rendered in the arch frame.
- All test images and entries were then **deleted**; the gallery is empty in the delivered build.

## Bugs found and fixed

1. `as const` site config typed empty fields as `""`, which would break the build once filled in → explicit type.
2. Wordmark `aria-label` did not match its visible text (axe `label-content-name-mismatch`) → removed.
3. Mobile menu rendered inside the header's `backdrop-filter` stacking context, so it collapsed to 80px and the page
   showed through → menu moved outside `<header>`. Verified by screenshot.
4. Heading entrance animation delayed Largest Contentful Paint → removed from `h1` elements.
5. Unused font weights and the `latin-ext` subset were loaded → trimmed.

## Lighthouse (v12, local, mobile = simulated slow 4G)

| Page       | Perf (mobile) | Perf (desktop) | Accessibility | Best practices | SEO |
| ---------- | ------------- | -------------- | ------------- | -------------- | --- |
| Home       | 79–93         | 100            | 100           | 100            | 100 |
| Treatments | 77–93         | 100            | 100           | 100            | 100 |
| Gallery    | 77–86         | 100            | 100           | 100            | 100 |
| Contact    | 84–96         | 100            | 100           | 100            | 100 |

CLS was 0 everywhere. Mobile performance varied by up to ~15 points between identical runs, because of CPU load on
the test machine: Total Blocking Time ranged from 50 ms to 780 ms with no code change. Mobile LCP is ~2.7–3.3 s,
mostly web-font loading under simulated throttling. **Re-measure on the deployed site with PageSpeed Insights**,
which is more representative than local runs. Possible next step if still below 90: switch the body font to
`display: "optional"`.

## Not verified / requires manual checks

- Deployment, HTTPS, custom domain and production logs (not deployed; see DEPLOYMENT.md).
- The `ig.me` DM link's behaviour on real iOS/Android devices with the Instagram app installed. The URL is correct,
  but opening it was not tested on a phone.
- Real browsers other than Chrome (Safari, Firefox): use of `<dialog>` is widely supported, but not tested here.
- Social preview rendering on Facebook, WhatsApp and LinkedIn (needs a public URL).
- Vite prints a harmless warning about its future config loader during `npm test`.

## Update: redesign after the Lovable reference (30 November 2026)

The design was rebuilt to follow https://klaudia-zawrocka-beauty.lovable.app/ (owner's Lovable project): Arapey and
DM Sans fonts, its blush, espresso and maroon palette, a portrait hero, image treatment cards, an interactive face-areas
selector, an about section, a first-visit section, an image strip and a maroon call to action.

**Content deliberately not copied from the reference**, because it is unverified or unlawful for a UK clinic:
"aesthetic doctor" (Instagram says "Advanced Aesthetics Practitioner"), prices in złoty, durations and longevity
claims, open advertising of "botulinum toxin" (a prescription-only medicine), the "Marta W." testimonial and the
journal articles.

**Images:** the reference's design images (from the owner's Lovable project) are used as **illustrative mood images
only**. They are not captioned as Klaudia, her clinic or her clients, and the footer says so. They are listed in
`content/design-images.ts`. Confirm they may be used (they appear to be AI-generated for the Lovable project).

Results after the redesign:

| Check                            | Result                                                |
| -------------------------------- | ----------------------------------------------------- |
| Typecheck, lint, build           | ✅ pass                                               |
| Unit tests                       | ✅ 14 / 14                                            |
| E2E + axe (desktop, mobile)      | ✅ 26 passed, 2 skipped (no approved local photos)    |
| Lighthouse home, mobile (3 runs) | Perf 81 / 95 / 92, Accessibility 100, BP 100, SEO 100 |
| Lighthouse home, desktop         | Perf 99, Accessibility 100, BP 100, SEO 100           |
| Lighthouse treatments            | Mobile perf 97, desktop 100; all other categories 100 |

## Update: real photos, price list and offer (30 November 2026)

Nine owner-supplied photos were processed by `npm run photos` (WebP, metadata stripped) and approved. With real photos
present, the lightbox tests now run instead of being skipped.

| Check                           | Result                                              |
| ------------------------------- | --------------------------------------------------- |
| Typecheck, lint, build          | ✅ pass                                             |
| Unit tests                      | ✅ 14 / 14 (banned-name check now includes Hyalase) |
| E2E + axe (desktop, mobile)     | ✅ 28 / 28 passed, 0 skipped                        |
| Lighthouse home mobile (2 runs) | Perf 89 / 95, A11y 100, BP 100, SEO 100             |
| Lighthouse home desktop         | Perf 100, A11y 100, BP 100, SEO 100                 |

Fixed during this round: invalid `<dl>` markup in the price list, and low-contrast grey "Friday" text (3:1 → 4.6:1).
