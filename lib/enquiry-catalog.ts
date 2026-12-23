import { services } from "@/lib/data/services";
import { insights } from "@/lib/data/insights";
import { projects } from "@/lib/data/projects";
import type { EnquiryContext } from "@/lib/enquiry";

export const enquiryNeeds = [
  ...services.map(service => service.name),
  "Contract or freelance work",
  "A role on your team",
  "Something else",
];

export const enquiryCatalog: EnquiryContext[] = [
  { path: "/services", label: "Services" },
  { path: "/work", label: "Projects" },
  { path: "/insights", label: "Engineering insights" },
  ...services.map(service => ({ path: "/services/" + service.slug, label: service.name, need: service.name })),
  ...projects.map(project => ({ path: "/work/" + project.slug, label: project.title })),
  ...insights.map(article => ({
    path: "/insights/" + article.slug,
    label: article.title,
    need: services.find(service => service.slug === article.service)?.name,
  })),
];
