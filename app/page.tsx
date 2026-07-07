import type { Metadata } from "next";
import { Hero } from "@/features/home/Hero";
import { CompanyOverview } from "@/features/home/CompanyOverview";
import { WhyChooseUs } from "@/features/home/WhyChooseUs";
import { ServicesOverview } from "@/features/home/ServicesOverview";
import { Stats } from "@/features/home/Stats";
import { Industries } from "@/features/home/Industries";
import { ProcessTimeline } from "@/features/home/ProcessTimeline";
import { FeaturedProjects } from "@/features/home/FeaturedProjects";
import { Testimonials } from "@/features/home/Testimonials";
import { CTABanner } from "@/components/ui/CTABanner";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Home",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyOverview />
      <WhyChooseUs />
      <ServicesOverview />
      <Stats />
      <Industries />
      <ProcessTimeline />
      <FeaturedProjects />
      <Testimonials />
      <CTABanner
        eyebrow="Work with us"
        title="Ready to move your goods with a partner you can rely on?"
        description="Tell us what you need to move, store or distribute. We'll come back with a costed plan built around your timeline."
      />
    </>
  );
}
