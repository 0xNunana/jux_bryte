import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { INDUSTRIES } from "@/data/industries";

export function Industries() {
  return (
    <section className="border-y border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Industries served"
          index="04"
          title="Sectors that depend on us"
          description="From construction sites to cold rooms, our operation is tuned to the demands of each industry we carry for."
        />
        <Reveal stagger className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <RevealItem key={industry.name} className="group bg-panel p-8 transition-colors hover:bg-bg-subtle">
                <Icon className="h-8 w-8 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.75} />
                <h3 className="mt-5 text-lg font-bold tracking-tight text-fg">{industry.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{industry.description}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
