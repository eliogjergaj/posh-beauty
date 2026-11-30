/**
 * Instagram posts shown in the gallery using Instagram's official embed.
 * These are Klaudia's own public posts (from her public profile grid,
 * 30 Nov 2026). To add a post: open it on Instagram → "…" → "Copy link" and
 * paste the link below. To remove one, delete its line. Order = display order.
 */
export const instagramPosts: string[] = [
  "https://www.instagram.com/p/Df0P9t6jXtD/",
  "https://www.instagram.com/p/Df0PJu5Dai4/",
  "https://www.instagram.com/p/Df0OKotDSBe/",
  "https://www.instagram.com/reel/DcgrnJptjpj/",
  "https://www.instagram.com/reel/DcyrMiGs-ZA/",
  "https://www.instagram.com/p/DcTqgl2jaav/",
  "https://www.instagram.com/reel/DcLr2IAsmAx/",
  "https://www.instagram.com/p/DcI3Gh4jDfO/",
  "https://www.instagram.com/reel/DbNqCzbMeI0/",
  "https://www.instagram.com/reel/DbJM0o3swZo/",
  "https://www.instagram.com/p/DbSjmsqMGDl/",
  "https://www.instagram.com/reel/DbFtmJsopmo/",
];

/**
 * Instagram's embed script sets third-party cookies. Under UK PECR / UK GDPR
 * these normally need consent, so visitors click "Show Instagram posts" first
 * (the choice is remembered on their device). Set to false to load the posts
 * automatically — only do this after taking advice, and update the privacy page.
 */
export const requireConsentForInstagram = true;
