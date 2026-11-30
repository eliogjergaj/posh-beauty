"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryPhoto } from "@/lib/gallery";

type Props = {
  photos: GalleryPhoto[];
  /** Larger images for the first row (homepage teaser). */
  priorityCount?: number;
};

export function Gallery({ photos, priorityCount = 0 }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-sand"
              aria-label={`View larger: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                priority={i < priorityCount}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-ivory backdrop:bg-ink/80"
      >
        {current && (
          <div
            className="relative flex h-full w-full items-center justify-center p-4 sm:p-14"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="max-h-full w-auto max-w-full object-contain"
            />
            <p className="absolute top-5 left-5 text-xs tracking-[0.2em] uppercase" aria-live="polite">
              {index! + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="absolute top-3 right-3 inline-flex size-12 items-center justify-center hover:text-champagne"
              aria-label="Close photo viewer"
            >
              <X className="size-7" strokeWidth={1.25} />
            </button>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute bottom-4 left-4 inline-flex size-12 items-center justify-center bg-ink/60 hover:text-champagne sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="size-7" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-4 bottom-4 inline-flex size-12 items-center justify-center bg-ink/60 hover:text-champagne sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2"
                  aria-label="Next photo"
                >
                  <ChevronRight className="size-7" strokeWidth={1.25} />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
