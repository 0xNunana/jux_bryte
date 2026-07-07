import { ShieldCheck, MapPinned, Timer, Boxes } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const reasons = [
  { icon: ShieldCheck, title: "Reliability by design", description: "We commit to a schedule and hold it. Tracking and confirmations at every step keep promises kept." },
  { icon: MapPinned, title: "True nationwide reach", description: "Hubs in Accra, Kumasi and the north dispatch to all sixteen regions through owned and vetted fleet." },
  { icon: Timer, title: "Speed without shortcuts", description: "Planned routes and disciplined dispatch cut idle time — fast delivery with the paperwork done right." },
  { icon: Boxes, title: "One integrated operator", description: "Transport, warehousing, distribution and cold chain from a single accountable partner." },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Why JUXBRYTE"
          index="02"
          title="Built for the way Ghana actually moves goods"
          description="Roads, ports, markets and grid realities shape every delivery. Our operation is designed around them."
        />
        <Reveal stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <RevealItem
                key={r.title}
                className="group border border-border bg-panel p-7 transition-colors hover:border-accent"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-bg-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="mt-6 text-lg font-bold tracking-tight text-fg">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{r.description}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
