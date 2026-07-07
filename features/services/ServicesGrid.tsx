import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SERVICES } from "@/data/services";

/** Full services listing — every service rendered as a premium card. */
export function ServicesGrid() {
  return (
    <section className="bg-bg py-24 sm:py-32">
      <Container>
        <SectionHeading
          index="/ SVC"
          eyebrow="What we do"
          title="Six operations, one accountable partner."
          description="From haulage and warehousing to cold-chain and beverage distribution, every JUXBRYTE service is run to the same standard: on schedule, on record, nationwide."
        />

        <Reveal
          as="ul"
          stagger
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service, i) => (
            <RevealItem as="li" key={service.slug} className="h-full">
              <ServiceCard service={service} index={i + 1} />
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
