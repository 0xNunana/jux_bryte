import type { MetadataRoute } from "next";
import { SITE } from "@/constants";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/about", "/services", "/contact"].map((path) => ({
    url: new URL(path || "/", SITE.url).toString(),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const services = SERVICES.map((s) => ({
    url: new URL(`/services/${s.slug}`, SITE.url).toString(),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...services];
}
