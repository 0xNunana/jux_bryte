import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "@/components/ui/Timeline";
import { COMPANY_TIMELINE } from "@/data/timeline";

export function CompanyTimeline() {
  return (
    <section className="border-y border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Milestones"
            index="03"
            title="A decade of deliberate growth"
            description="Each new line was a response to what our clients needed next — never expansion for its own sake."
          />
          <Reveal delay={0.1}>
            <Timeline entries={COMPANY_TIMELINE} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
