"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, VIEWPORT } from "@/lib/animations";
import { PROJECTS } from "@/data/projects";

export function FeaturedProjects() {
  return (
    <section className="border-y border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          index="06"
          title="Operations we&rsquo;re proud of"
          description="A snapshot of programmes we&rsquo;ve run — the kind of delivery our clients come back for."
        />
        <motion.div
          className="mt-14 grid gap-5 sm:grid-cols-2"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeUp}
              className="group relative overflow-hidden border border-border bg-panel"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <span className="readout text-accent">{project.category}</span>
                    <span className="flex items-center gap-1 text-xs text-white/70">
                      <MapPin className="h-3 w-3" /> {project.location}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold tracking-tight">{project.title}</h3>
                  <p className="mt-1 max-w-md text-sm text-white/75">{project.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
