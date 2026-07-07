import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialsSlider } from "@/components/ui/TestimonialsSlider";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow="Client voices"
            index="07"
            title="Trusted by builders, brands and distributors"
            description="The partners who rely on us to keep their operations moving."
          />
          <Reveal delay={0.1}>
            <TestimonialsSlider testimonials={TESTIMONIALS} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
