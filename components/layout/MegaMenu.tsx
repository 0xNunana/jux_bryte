"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";

/** Services mega menu panel — rendered by the Navbar on hover/focus. */
export function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-[min(46rem,90vw)] border border-border bg-panel p-2 shadow-[var(--shadow-lift)]"
    >
      <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              onClick={onNavigate}
              className="group flex items-start gap-3 rounded-sm p-3 transition-colors hover:bg-bg-subtle"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-bg-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-sm font-semibold text-fg">
                  {service.title}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="mt-0.5 block truncate text-xs text-fg-muted">{service.summary}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}
