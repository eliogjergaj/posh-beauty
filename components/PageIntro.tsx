import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
      <p className="eyebrow animate-rise">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] sm:text-7xl">{title}</h1>
      {children && (
        <div className="mt-7 max-w-2xl animate-rise text-lg leading-relaxed text-muted [animation-delay:160ms]">
          {children}
        </div>
      )}
    </section>
  );
}
