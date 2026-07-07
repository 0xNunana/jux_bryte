import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink text-white pt-[var(--header-h)]">
      <div className="absolute inset-0 grid-backdrop opacity-30" aria-hidden />
      <Container className="relative z-10 py-24 text-center">
        <span className="readout readout--accent">Error / 404</span>
        <p className="mt-6 font-mono text-6xl font-semibold tracking-tight sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl leading-tight sm:text-4xl text-balance">
          This route doesn't exist on our map.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
          The page you're looking for may have moved or never existed. Let's get you back on track.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="!border-white/30 !text-white">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
