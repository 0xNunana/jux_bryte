import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceDetail } from "@/features/services/ServiceDetail";
import { CTABanner } from "@/components/ui/CTABanner";
import { SERVICES, getService } from "@/data/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return pageMetadata({ title: "Service not found", path: "/services" });

  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const jsonLd = serviceJsonLd({
    name: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={`${service.code} / Service`}
        title={service.title}
        description={service.summary}
        image={service.image}
        imageAlt={service.title}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />
      <ServiceDetail service={service} />
      <CTABanner
        title={`Ready to get started with ${service.title.toLowerCase()}?`}
        description="Send us your requirement and we'll return a clear, costed plan."
      />
    </>
  );
}
