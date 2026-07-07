import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { CONTACT } from "@/constants";

const items = [
  {
    icon: Phone,
    label: "Phone",
    lines: [CONTACT.phone],
    href: CONTACT.phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    lines: [CONTACT.email],
    href: CONTACT.emailHref,
  },
  {
    icon: MapPin,
    label: "Head office",
    lines: [CONTACT.address.line1, CONTACT.address.line2, CONTACT.address.country],
  },
] as const;

/** Static contact details rendered as an operational readout panel. */
export function ContactInfo() {
  return (
    <div className="space-y-8">
      <ul className="space-y-6">
        {items.map((item) => {
          const Icon = item.icon;
          const content = (
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent/12 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <span className="readout text-fg-faint">{item.label}</span>
                <div className="mt-1 space-y-0.5">
                  {item.lines.map((line) => (
                    <p key={line} className="text-base leading-snug text-fg">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          );

          return (
            <li key={item.label}>
              {"href" in item && item.href ? (
                <a href={item.href} className="block transition-opacity hover:opacity-80">
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>

      {/* Business hours */}
      <div className="border-t border-border pt-8">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent/12 text-accent">
            <Clock className="h-5 w-5" />
          </span>
          <span className="readout text-fg-faint">Business hours</span>
        </div>
        <dl className="mt-4 space-y-2">
          {CONTACT.hours.map((h) => (
            <div key={h.days} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-border/60 pb-2 text-sm">
              <dt className="text-fg-muted">{h.days}</dt>
              <dd className="tnum font-medium text-fg">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 rounded-sm bg-[#25D366] px-6 py-4 text-[#062012] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <span className="flex items-center gap-3 font-semibold tracking-tight">
          <MessageCircle className="h-5 w-5" />
          Chat with us on WhatsApp
        </span>
        <span className="tnum text-sm opacity-80">{CONTACT.whatsapp}</span>
      </a>
    </div>
  );
}
