import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesGrid } from "@/features/services/ServicesGrid";
import { ProcessTimeline } from "@/features/home/ProcessTimeline";
import { CTABanner } from "@/components/ui/CTABanner";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Transportation & logistics, general trading, building materials, beverage distribution, cold store and general goods distribution — delivered nationwide by JUXBRYTE.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / Overview"
        title="Logistics, trading & distribution — end to end."
        description="Six specialised operations, run to a single standard of reliability across all sixteen regions of Ghana."
        image="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1600&q=70"
        imageAlt="JUXBRYTE fleet and distribution operations"
        breadcrumbs={[{ label: "Services", href: "/services" }]}
      />
      <ServicesGrid />
      <ProcessTimeline />
      <CTABanner
        title="Not sure which service fits? Let's talk it through."
        description="Describe your requirement and we'll point you to the right operation — or combine several into one plan."
      />
    </>
  );
}
