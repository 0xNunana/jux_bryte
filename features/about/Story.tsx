"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { imageReveal, VIEWPORT } from "@/lib/animations";

export function Story() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            className="relative order-2 aspect-[5/4] overflow-hidden lg:order-1"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={imageReveal}
          >
            <Image
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=75"
              alt="A JUXBRYTE haulage truck on a Ghanaian highway"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </motion.div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Our story"
              index="01"
              title="From one route to a national operation"
              description="JUXBRYTE started in 2014 with a handful of trucks and a simple promise: goods delivered when we said they would be. That promise built trust, trust brought volume, and volume let us grow into new lines our clients kept asking for."
            />
            <p className="mt-6 leading-relaxed text-fg-muted">
              Today we run transportation, general trading, building-materials supply, beverage distribution,
              cold-store operations and full supply-and-distribution — connected under one roof so a client can
              lean on a single partner instead of stitching together five. What hasn&rsquo;t changed is the
              promise we started with.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
