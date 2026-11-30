import type { SVGProps } from "react";

/** Simple outline brand icons (lucide-react no longer ships brand marks). */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ThreadsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M16.5 11.2c-.3-2.3-1.9-3.6-4.3-3.6-2 0-3.4.9-4 2.4" strokeLinecap="round" />
      <path
        d="M19 8.2C17.8 5 15.3 3.3 12 3.3 7 3.3 4.2 6.8 4.2 12S7 20.7 12 20.7c3.6 0 6.2-2 6.6-4.8.4-2.8-1.6-4.6-5-4.6-2.4 0-3.9 1.1-3.9 2.7 0 1.5 1.3 2.4 3 2.3 2.6-.1 3.7-2 3.8-5.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M4 20l1.2-4A8.2 8.2 0 1 1 8.3 19L4 20z" strokeLinejoin="round" />
      <path d="M9 8.8c0 3 2.3 5.6 5.4 6 .6-.1 1.2-.6 1.3-1.2l-1.6-.9-.9.8c-1-.4-2-1.3-2.5-2.4l.8-.9-.8-1.6c-.6.1-1.1.6-1.2 1.2" />
    </svg>
  );
}
