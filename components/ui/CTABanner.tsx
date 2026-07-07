import { ArrowRight, PhoneCall } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT } from "@/constants";

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

/** Full-width closing call-to-action. Reused across pages. */
export function CTABanner({
  eyebrow = "Get started",
  title,
  description,
  primaryLabel = "Request a quote",
  primaryHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
      <div
        className="absolute -right-24 top-1/2 h-[120%] w-[40%] -translate-y-1/2 skew-x-12 bg-accent/10"
        aria-hidden
      />
      <Container className="relative py-20 sm:py-28">
        <Reveal className="max-w-3xl">
          <span className="readout readout--accent">{eyebrow}</span>
          <h2 className="mt-4 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl text-balance">{title}</h2>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {description}
            </p>
          )}
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href={primaryHref} size="lg">
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={CONTACT.phoneHref} variant="outline" size="lg" className="border-white/30 text-white hover:border-accent">
              <PhoneCall className="h-4 w-4" />
              {CONTACT.phone}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
