import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { insights } from "@/lib/data/insights";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work", "/about", "/contact", "/resume", "/services", "/insights", ...insights.map(a => `/insights/${a.slug}`), ...services.map(s => `/services/${s.slug}`), ...projects.map((p) => `/work/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
