import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { InstagramIcon, ThreadsIcon } from "@/components/icons";
import { nav, site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand/60">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            {site.role} {site.practitioner}, {site.city}.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-line transition-colors hover:border-ink"
              aria-label="Instagram (opens in a new tab)"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={site.threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center border border-line transition-colors hover:border-ink"
              aria-label="Threads (opens in a new tab)"
            >
              <ThreadsIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="inline-block py-1.5 hover:text-gold">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Good to know</p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
            <li>Treatments are for clients aged 18 and over.</li>
            <li>Every treatment is subject to an individual consultation.</li>
            <li>
              Treatment-result photos are Klaudia&rsquo;s own work. Other images are illustrative. Individual results
              vary.
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs tracking-wide text-muted sm:px-8">
          © {site.fullName}, {site.city}
        </p>
      </div>
    </footer>
  );
}
