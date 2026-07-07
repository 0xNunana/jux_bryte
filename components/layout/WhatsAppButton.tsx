import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/constants";

/** Persistent WhatsApp contact CTA, bottom-right. */
export function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] pl-3.5 pr-3.5 text-white shadow-[var(--shadow-lift)] transition-all duration-300 hover:pr-5"
      style={{ height: "3.25rem" }}
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[8rem] group-hover:opacity-100">
        WhatsApp us
      </span>
    </a>
  );
}
