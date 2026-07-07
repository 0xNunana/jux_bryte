import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** operational code shown before the eyebrow, e.g. "02" */
  index?: string;
}

/** Section header with a mono "readout" eyebrow — the brand's signature label style. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  index,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <div className={cn("mb-4 flex items-center gap-3", align === "center" && "justify-center")}>
          {index && <span className="readout text-fg-faint">{index}</span>}
          <span className="readout readout--accent">{eyebrow}</span>
          <span className="h-px w-8 bg-accent" aria-hidden />
        </div>
      )}
      <h2 className="text-3xl leading-[1.05] text-fg sm:text-4xl lg:text-5xl text-balance">{title}</h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg text-pretty">
          {description}
        </p>
      )}
    </Reveal>
  );
}
