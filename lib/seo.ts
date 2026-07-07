import type { Metadata } from "next";
import { SITE } from "@/constants";

interface PageMetaInput {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}

/** Build consistent per-page metadata with Open Graph + Twitter cards. */
export function pageMetadata({
  title,
  description = SITE.description,
  path = "/",
  image = "/og-image.png",
}: PageMetaInput): Metadata {
  const url = new URL(path, SITE.url).toString();
  const fullTitle = path === "/" ? `${SITE.name} — ${SITE.tagline}` : `${title} · ${SITE.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: SITE.locale,
      images: [{ url: image, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Organization JSON-LD for the site root. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    description: SITE.description,
    foundingDate: SITE.founded,
    areaServed: { "@type": "Country", name: "Ghana" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Accra",
      addressCountry: "GH",
    },
  };
}

/** Service JSON-LD for a service detail page. */
export function serviceJsonLd(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    provider: { "@type": "Organization", name: SITE.legalName, url: SITE.url },
    areaServed: { "@type": "Country", name: "Ghana" },
    url: new URL(input.path, SITE.url).toString(),
  };
}
