import { CalendarDays } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { getBookingChannels, siteBookingConfig, type BookingChannel } from "@/lib/booking";

const icons: Record<BookingChannel["kind"], React.ComponentType<{ className?: string }>> = {
  booking: CalendarDays,
  whatsapp: WhatsAppIcon,
  instagram: InstagramIcon,
};

export function BookingOptions() {
  const channels = getBookingChannels(siteBookingConfig);
  return (
    <ul className="grid gap-3">
      {channels.map((c, i) => {
        const Icon = icons[c.kind];
        return (
          <li key={c.kind}>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-16 items-center gap-5 border px-6 py-5 transition-colors duration-300 ${
                i === 0
                  ? "border-ink bg-ink text-ivory hover:border-gold hover:bg-gold"
                  : "border-line hover:border-ink"
              }`}
            >
              <Icon className="size-6 shrink-0" />
              <span className="flex flex-col">
                <span className="text-[0.78rem] font-medium tracking-[0.18em] uppercase">{c.label}</span>
                <span className={`mt-1 text-sm ${i === 0 ? "text-ivory/80" : "text-muted"}`}>{c.description}</span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
