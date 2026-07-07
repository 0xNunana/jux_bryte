import { Target, Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const blocks = [
  {
    icon: Target,
    label: "Mission",
    title: "Keep Ghana&rsquo;s goods moving — reliably.",
    body: "To be the supply-chain partner Ghanaian businesses can build on: dependable transport, storage and distribution that turns logistics from a worry into an advantage.",
  },
  {
    icon: Compass,
    label: "Vision",
    title: "The country&rsquo;s most trusted integrated logistics company.",
    body: "To operate the network the whole country relies on — connecting every region, sector and shelf with the same standard of reliability and care.",
  },
];

export function MissionVision() {
  return (
    <section className="border-y border-border bg-bg-subtle py-24 sm:py-32">
      <Container>
        <Reveal stagger className="grid gap-5 lg:grid-cols-2">
          {blocks.map((b) => {
            const Icon = b.icon;
            return (
              <RevealItem key={b.label} className="border border-border bg-panel p-9">
                <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-accent text-accent-fg">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="readout readout--accent mt-6 block">{b.label}</span>
                <h3
                  className="mt-3 text-2xl font-bold tracking-tight text-fg"
                  dangerouslySetInnerHTML={{ __html: b.title }}
                />
                <p className="mt-3 leading-relaxed text-fg-muted">{b.body}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}
