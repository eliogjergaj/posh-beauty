import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "text";
  className?: string;
  ariaLabel?: string;
};

const styles = {
  solid: "bg-ink text-ivory hover:bg-espresso border border-ink hover:border-espresso px-7 py-3.5",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-ivory px-7 py-3.5",
  text: "text-ink underline decoration-champagne decoration-1 underline-offset-[6px] hover:decoration-ink py-2",
} as const;

export function ButtonLink({ href, children, variant = "solid", className = "", ariaLabel }: Props) {
  const isExternal = /^https?:\/\//.test(href);
  const cls = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md text-[0.78rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${styles[variant]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
