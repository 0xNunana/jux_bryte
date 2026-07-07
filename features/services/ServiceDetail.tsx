import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/data/services";
import type { Service } from "@/types";

interface ServiceDetailProps {
  service: Service;
}

/** Full detail layout for a single service: intro, benefits, process, and related links. */
export function ServiceDetail({ service }: ServiceDetailProps) {
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      {/* Intro: image + long description */}
      <section className="bg-bg py-24 sm:py-32">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="order-2 lg:order-1">
              <span className="readout readout--accent">{service.code}</span>
              <h2 className="mt-4 text-3xl leading-[1.08] text-fg sm:text-4xl text-balance">
                {service.tagline}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-fg-muted sm:text-lg text-pretty">
                {service.description}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/contact" size="lg">
                  Request a quote
                </Button>
                <Button href="/services" variant="outline" size="lg">
                  All services
                </Button>
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2" variants={undefined}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" aria-hidden />
                <span className="readout absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-white">
                  {service.code}
                </span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="border-t border-border bg-panel py-24 sm:py-32">
        <Container>
          <SectionHeading
            index="01"
            eyebrow="Key benefits"
            title="What you get"
          />
          <Reveal
            as="ul"
            stagger
            className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2"
          >
            {service.benefits.map((benefit) => (
              <RevealItem key={benefit} as="li">
                <div className="flex h-full items-start gap-4 bg-bg p-7">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-accent/12 text-accent">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="text-base leading-relaxed text-fg">{benefit}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-bg py-24 sm:py-32">
        <Container>
          <SectionHeading
            index="02"
            eyebrow="How it works"
            title="A clear path from request to delivery."
          />
          <Reveal
            as="ul"
            stagger
            className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {service.process.map((step, i) => (
              <RevealItem key={step.title} as="li">
                <div className="relative h-full border border-border bg-panel p-7">
                  <div className="route-rule mb-6" aria-hidden />
                  <span className="readout text-fg-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {step.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Related services */}
      <section className="border-t border-border bg-panel py-24 sm:py-32">
        <Container>
          <SectionHeading index="03" eyebrow="Explore more" title="Related services" />
          <Reveal as="ul" stagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((s) => {
              const Icon = s.icon;
              return (
                <RevealItem key={s.slug} as="li">
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col justify-between border border-border bg-bg p-7 transition-colors duration-300 hover:border-accent"
                  >
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-accent/12 text-accent">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.summary}</p>
                    </div>
                    <span className="readout mt-6 flex items-center gap-1.5 text-accent">
                      View service
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
