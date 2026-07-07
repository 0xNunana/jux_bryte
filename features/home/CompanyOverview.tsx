"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { imageReveal, slideInRight, VIEWPORT } from "@/lib/animations";
import { ArrowRight } from "lucide-react";

export function CompanyOverview() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              index="01"
              title="One accountable partner across the supply chain"
              description="JUXBRYTE brings transportation, trading, supply, distribution and cold-chain under a single operator. That means fewer hand-offs, tighter schedules and one team answerable for the outcome — whether you're building, stocking shelves or moving perishables."
            />
            <Reveal delay={0.15} className="mt-8">
              <ul className="space-y-4">
                {[
                  "Nationwide reach across all 16 regions",
                  "Managed fleet, warehousing and cold storage",
                  "Clean documentation and dependable reporting",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-fg-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Button href="/about" variant="outline" className="mt-8">
                Our story
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Reveal>
          </div>

          <motion.div
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={slideInRight}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <motion.div className="absolute inset-0" variants={imageReveal}>
                <Image
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=75"
                  alt="Warehouse operations with palletised goods"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            {/* floating stat plate */}
            <div className="absolute -bottom-6 -left-6 border border-border bg-panel p-6 shadow-[var(--shadow-lift)]">
              <span className="readout readout--accent">Since 2014</span>
              <p className="mt-2 max-w-[12rem] text-sm font-medium leading-snug text-fg">
                A decade moving Ghana&rsquo;s goods, reliably.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
