import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  /** index for load-order display; used as the readout number */
  index?: number;
}

/**
 * Server component. Stagger/reveal animation is provided by wrapping this in a
 * <RevealItem> at the call site, which keeps the icon (a function) off the
 * server→client prop boundary.
 */
export function ServiceCard({ service, index }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden border border-border bg-panel transition-colors duration-300 hover:border-accent"
    >
      {/* image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <span className="readout absolute left-4 top-4 rounded-sm bg-ink/70 px-2 py-1 text-white/90 backdrop-blur-sm">
          {service.code}
        </span>
        <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-sm bg-accent text-accent-fg">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold tracking-tight text-fg">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{service.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors group-hover:text-accent">
          Explore service
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* bottom accent bar */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
      />
      {typeof index === "number" && <span className="sr-only">Service {index + 1}</span>}
    </Link>
  );
}
