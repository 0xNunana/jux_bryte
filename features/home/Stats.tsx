import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { STATS } from "@/data/stats";

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div className="absolute inset-0 grid-backdrop opacity-25" aria-hidden />
      <Container className="relative">
        <Reveal stagger className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <RevealItem key={stat.label} className="border-l-2 border-accent pl-5">
              <div className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="readout mt-3 text-white/60">{stat.label}</div>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
