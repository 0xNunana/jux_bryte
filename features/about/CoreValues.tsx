import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { CORE_VALUES } from "@/data/values";

export function CoreValues() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Core values"
          index="02"
          title="What we don&rsquo;t compromise on"
          align="center"
        />
        <Reveal stagger className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <RevealItem key={value.title} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-border-strong text-accent">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-fg">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{value.description}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
