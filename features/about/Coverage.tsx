import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { REGIONS } from "@/data/coverage";
import { cn } from "@/lib/utils";

export function Coverage() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Coverage"
          index="04"
          title="Every region. One network."
          description="Owned fleet and vetted partners let us dispatch to all sixteen regions of Ghana. Hubs marked in amber anchor the network."
        />
        <Reveal stagger staggerAmount={0.05} className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
          {REGIONS.map((region) => (
            <RevealItem
              key={region.name}
              className={cn(
                "flex items-center gap-2.5 bg-panel px-5 py-4 text-sm font-medium",
                region.hub ? "text-fg" : "text-fg-muted",
              )}
            >
              <MapPin className={cn("h-4 w-4 shrink-0", region.hub ? "text-accent" : "text-fg-faint")} />
              <span>{region.name}</span>
              {region.hub && <span className="readout ml-auto text-accent">HUB</span>}
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
