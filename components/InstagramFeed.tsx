"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { InstagramIcon } from "@/components/icons";
import { instagramPosts, requireConsentForInstagram } from "@/content/instagram";
import { site } from "@/content/site";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

const STORAGE_KEY = "pb-instagram-consent";
const EVENT = "pb-instagram-consent-change";
const EMBED_SRC = "https://www.instagram.com/embed.js";

function readConsent(): boolean {
  if (!requireConsentForInstagram) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "yes";
  } catch {
    return false;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function grantConsent() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "yes");
  } catch {
    /* storage unavailable (private mode): consent lasts for this page view */
  }
  window.dispatchEvent(new Event(EVENT));
}

function loadInstagramEmbeds() {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  if (document.querySelector(`script[src="${EMBED_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = EMBED_SRC;
  script.async = true;
  script.onload = () => window.instgrm?.Embeds.process();
  document.body.appendChild(script);
}

export function InstagramFeed({ limit }: { limit?: number }) {
  // Server render (and first client render) always shows the consent panel.
  const consented = useSyncExternalStore(subscribe, readConsent, () => false);
  const posts = limit ? instagramPosts.slice(0, limit) : instagramPosts;

  useEffect(() => {
    if (consented) loadInstagramEmbeds();
  }, [consented]);

  if (posts.length === 0) return null;

  if (!consented) {
    return (
      <div className="grid gap-2 sm:grid-cols-3 sm:gap-3" data-testid="instagram-consent">
        <div className="hidden aspect-[4/5] bg-sand sm:block" aria-hidden="true" />
        <div className="flex aspect-[4/5] flex-col items-center justify-center border border-line bg-ivory px-6 text-center sm:px-8">
          <InstagramIcon className="size-8 text-gold" />
          <p className="mt-5 font-display text-2xl">Klaudia&rsquo;s latest work</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {posts.length} recent posts from @{site.instagram.handle}.
          </p>
          <button
            type="button"
            onClick={grantConsent}
            className="mt-6 inline-flex min-h-11 items-center justify-center bg-ink px-6 text-[0.74rem] font-medium tracking-[0.18em] text-ivory uppercase transition-colors duration-300 hover:bg-gold"
          >
            Show Instagram posts
          </button>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Loads content from Instagram, which may set cookies.{" "}
            <Link href="/privacy#instagram" className="underline underline-offset-2 hover:text-ink">
              Privacy
            </Link>
          </p>
        </div>
        <div className="hidden aspect-[4/5] bg-nude/60 sm:block" aria-hidden="true" />
      </div>
    );
  }

  return (
    <ul
      className="grid items-start gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,326px),1fr))]"
      aria-label="Instagram posts"
    >
      {posts.map((url) => (
        <li key={url} className="flex justify-center">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={`${url}?utm_source=ig_embed`}
            data-instgrm-version="14"
            style={{
              background: "#fff",
              border: 0,
              margin: 0,
              maxWidth: 540,
              minWidth: 300,
              width: "100%",
              padding: 0,
            }}
          >
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-40 items-center justify-center gap-2 p-6 text-sm text-muted"
            >
              <InstagramIcon className="size-5" /> View this post on Instagram
            </a>
          </blockquote>
        </li>
      ))}
    </ul>
  );
}
