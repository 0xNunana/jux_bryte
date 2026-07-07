import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/constants";

/**
 * Placeholder wordmark. Replace with the real logo asset when available —
 * swap the inner markup only; the link + sizing wrapper can stay.
 */
export function Logo({ className, invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE.name} home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden
        className="flex h-9 w-9 items-center justify-center bg-accent text-accent-fg"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.4}>
          <path d="M3 7h13v8H3z" strokeLinejoin="round" />
          <path d="M16 10h3l2 3v2h-5z" strokeLinejoin="round" />
          <circle cx="7" cy="17" r="1.6" />
          <circle cx="17" cy="17" r="1.6" />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          invert ? "text-white" : "text-fg",
        )}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
