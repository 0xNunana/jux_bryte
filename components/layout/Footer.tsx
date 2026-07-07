import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { SERVICES } from "@/data/services";
import { SITE, CONTACT, SOCIAL } from "@/constants";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div className="absolute inset-0 grid-backdrop opacity-25" aria-hidden />
      <Container className="relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo invert />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              {SITE.legalName}. Logistics, trading, supply and distribution — delivered across Ghana with
              reliability and operational discipline.
            </p>
            <div className="mt-6 flex gap-3">
              {Object.entries(SOCIAL).map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-xs uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  {name.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="readout readout--accent">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="readout readout--accent">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/about" className="transition-colors hover:text-white">About</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Services</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">Request a quote</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="readout readout--accent">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{CONTACT.address.line1}, {CONTACT.address.line2}, {CONTACT.address.country}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={CONTACT.phoneHref} className="hover:text-white">{CONTACT.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={CONTACT.emailHref} className="hover:text-white">{CONTACT.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>Mon–Fri 07:00–18:00 · Sat 08:00–15:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center">
          <p>© {year} {SITE.legalName}. All rights reserved.</p>
          <p className="readout text-white/40">Moving Ghana forward · GH</p>
        </div>
      </Container>
    </footer>
  );
}
