import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const reasons = [
  "A single accountable partner across transport, storage and distribution",
  "Owned fleet and cold-store assets — not just a broker",
  "Continuous tracking and proof of delivery on every consignment",
  "Clean import, clearing and delivery documentation",
  "Backup power protecting the cold chain through grid outages",
  "A decade of repeat business from builders, brands and institutions",
];

export function TrustReasons() {
  return (
    <section className="border-t border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why clients trust us"
          index="05"
          title="Reasons the work keeps coming back"
        />
        <Reveal stagger className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {reasons.map((reason) => (
            <RevealItem key={reason} className="flex items-start gap-3 border-b border-border pb-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span className="text-fg-muted">{reason}</span>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
