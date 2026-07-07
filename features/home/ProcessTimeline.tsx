import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { COMPANY_PROCESS } from "@/data/process";

export function ProcessTimeline() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          index="05"
          title="A process you can plan around"
          description="Every engagement runs the same five steps — so you always know where your goods are and what happens next."
        />

        <Reveal stagger staggerAmount={0.12} className="relative mt-16">
          {/* connecting route line */}
          <div className="absolute left-0 right-0 top-6 hidden route-rule lg:block" aria-hidden />
          <div className="grid gap-8 lg:grid-cols-5">
            {COMPANY_PROCESS.map((step) => (
              <RevealItem key={step.code} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border-strong bg-bg font-display text-lg font-extrabold text-accent">
                  {step.code}
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-fg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.description}</p>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
