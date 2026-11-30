"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { designImages } from "@/content/design-images";
import { faceAreas, treatments } from "@/content/treatments";

export function FaceAreas() {
  const [active, setActive] = useState(faceAreas[0].slug);
  const area = faceAreas.find((a) => a.slug === active) ?? faceAreas[0];
  const image = designImages.faceAreas;

  return (
    <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-sand">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
      </div>

      <div>
        <div role="tablist" aria-label="Face areas" className="flex flex-col border-t border-line">
          {faceAreas.map((a, i) => {
            const selected = a.slug === active;
            return (
              <button
                key={a.slug}
                type="button"
                role="tab"
                id={`area-tab-${a.slug}`}
                aria-selected={selected}
                aria-controls="area-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(a.slug)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                  e.preventDefault();
                  const next = faceAreas[(i + (e.key === "ArrowDown" ? 1 : -1) + faceAreas.length) % faceAreas.length];
                  setActive(next.slug);
                  document.getElementById(`area-tab-${next.slug}`)?.focus();
                }}
                className="flex min-h-14 items-center justify-between border-b border-line py-4 text-left font-display text-2xl transition-colors aria-selected:italic sm:text-3xl"
              >
                <span className={selected ? "text-ink" : "text-muted"}>{a.name}</span>
                <span
                  className={`size-2 rounded-full transition-colors ${selected ? "bg-ink" : "bg-transparent"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div
          id="area-panel"
          role="tabpanel"
          aria-labelledby={`area-tab-${area.slug}`}
          className="mt-8 rounded-md bg-sand/70 p-6 sm:p-8"
        >
          <p className="leading-relaxed text-espresso">{area.text}</p>
          <p className="mt-5 text-xs font-medium tracking-[0.2em] text-gold uppercase">Related treatments</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {area.treatments.map((slug) => {
              const t = treatments.find((x) => x.slug === slug);
              if (!t) return null;
              return (
                <li key={slug}>
                  <Link
                    href={`/treatments#price-${slug}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-ink/30 bg-ivory px-4 text-sm text-ink transition-colors hover:border-ink"
                  >
                    {t.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
