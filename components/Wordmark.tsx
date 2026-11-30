import Link from "next/link";

/**
 * Temporary typographic wordmark. This is NOT the official Posh Beauty logo —
 * replace with the owner's logo file when supplied (see README).
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex flex-col leading-none ${className}`}>
      <span className="font-display text-[1.65rem] tracking-[0.22em] text-ink">
        POSH <span className="italic tracking-[0.12em]">Beauty</span>
      </span>
      <span className="mt-1 text-[0.58rem] font-medium tracking-[0.42em] text-gold uppercase">Aesthetics</span>
    </Link>
  );
}
