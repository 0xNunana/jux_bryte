import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Story } from "@/features/about/Story";
import { MissionVision } from "@/features/about/MissionVision";
import { CoreValues } from "@/features/about/CoreValues";
import { CompanyTimeline } from "@/features/about/CompanyTimeline";
import { Coverage } from "@/features/about/Coverage";
import { TrustReasons } from "@/features/about/TrustReasons";
import { CTABanner } from "@/components/ui/CTABanner";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Since 2014, JUXBRYTE has grown into a nationwide logistics, trading and distribution partner. Learn our story, mission and Ghana-wide coverage.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About / JUXBRYTE"
        title="Built to move Ghana forward."
        description="A logistics, trading and distribution company grown on reliability — one delivery, one region, one partner at a time."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=70"
        imageAlt="JUXBRYTE logistics operations"
        breadcrumbs={[{ label: "About", href: "/about" }]}
      />
      <Story />
      <MissionVision />
      <CoreValues />
      <CompanyTimeline />
      <Coverage />
      <TrustReasons />
      <CTABanner
        title="Let's build something dependable together."
        description="From a single shipment to a full distribution contract, we're ready when you are."
      />
    </>
  );
}
