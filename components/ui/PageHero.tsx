import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface Crumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: Crumb[];
}

/** Compact dark hero for inner pages, with breadcrumb and background image. */
export function PageHero({ eyebrow, title, description, image, imageAlt, breadcrumbs = [] }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[62svh] items-end overflow-hidden bg-ink pt-[var(--header-h)]">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/40" aria-hidden />
      <div className="absolute inset-0 grid-backdrop opacity-20" aria-hidden />
      <Container className="relative z-10 pb-16 pt-16">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-white/60">
            <Link href="/" className="readout hover:text-white">Home</Link>
            {breadcrumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <ChevronRight className="h-3 w-3" />
                <Link href={c.href} className="readout hover:text-white">{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-accent" aria-hidden />
            <span className="readout text-white/80">{eyebrow}</span>
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{description}</p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
