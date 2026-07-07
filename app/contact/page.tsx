import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/features/contact/ContactForm";
import { ContactInfo } from "@/features/contact/ContactInfo";
import { MapPlaceholder } from "@/features/contact/MapPlaceholder";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FAQS } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with JUXBRYTE for transportation, distribution, cold-store and supply enquiries. Call, email or message us on WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact / Get in touch"
        title="Let's move your business forward."
        description="Tell us what you need to move, store or distribute — our team responds within one business day."
        image="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1600&q=70"
        imageAlt="JUXBRYTE dispatch and coordination"
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />

      {/* Form + info */}
      <section className="bg-bg py-24 sm:py-32">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <Reveal>
              <span className="readout readout--accent">Send a message</span>
              <h2 className="mt-4 text-3xl leading-[1.08] text-fg sm:text-4xl text-balance">
                Request a quote or ask a question.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-fg-muted">
                Fill in the form and we'll get back to you with the right person and a clear next step.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ContactInfo />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="border-t border-border bg-panel py-24 sm:py-32">
        <Container>
          <SectionHeading
            index="/ GEO"
            eyebrow="Find us"
            title="Head office & operations hub"
            description="Our Accra facility anchors dispatch and cold-store operations, with distribution reaching all sixteen regions."
          />
          <div className="mt-14">
            <MapPlaceholder />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-bg py-24 sm:py-32">
        <Container size="narrow">
          <SectionHeading
            align="center"
            index="/ FAQ"
            eyebrow="Questions"
            title="Frequently asked"
          />
          <div className="mt-12">
            <FAQAccordion faqs={FAQS} />
          </div>
        </Container>
      </section>
    </>
  );
}
