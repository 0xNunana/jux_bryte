"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, PlayCircle, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SITE, CONTACT } from "@/constants";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const words = ["Logistics.", "Trading.", "Distribution."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.85]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      {/* background image w/ parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=2400&q=75"
          alt="Cargo trucks and shipping containers at a logistics yard"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
      </motion.div>
      <motion.div className="absolute inset-0 bg-ink" style={{ opacity: overlayOpacity }} aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" aria-hidden />
      <div className="absolute inset-0 grid-backdrop opacity-20" aria-hidden />

      {/* floating readout — coordinates of the hub */}
      <motion.div
        className="absolute right-6 top-28 hidden items-center gap-2 border border-white/15 bg-ink/40 px-3 py-2 text-white/70 backdrop-blur-sm lg:flex"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <MapPin className="h-3.5 w-3.5 text-accent" />
        <span className="readout">05.6206° N · 000.1699° W · ACCRA HUB</span>
      </motion.div>

      <Container className="relative z-10 pb-16 pt-32 sm:pb-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
          className="max-w-4xl"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-10 bg-accent" aria-hidden />
            <span className="readout text-white/80">Est. {SITE.founded} · Accra, Ghana</span>
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            className="mt-6 text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-8xl text-balance"
          >
            Ghana&rsquo;s partner in
            <span className="mt-2 block text-accent">
              {words.map((w, i) => (
                <span key={w} className="mr-4 inline-block">
                  {w}
                </span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            Transportation, general trading, building materials, beverage distribution and cold-store
            operations — moved reliably across all sixteen regions.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="/contact" size="lg">
              Request a quote
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/services" variant="outline" size="lg" className="border-white/30 text-white hover:border-accent">
              <PlayCircle className="h-5 w-5" />
              Explore services
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* scroll cue */}
      {!reduced && (
        <motion.div
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <span className="readout text-white/50">Scroll</span>
        </motion.div>
      )}
    </section>
  );
}
