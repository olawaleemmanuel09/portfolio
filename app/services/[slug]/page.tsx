import Link from "next/link";
import { contactHref } from "@/lib/enquiry";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { acquisitionPages, acquisitionPath } from "@/lib/data/acquisition";
import { services } from "@/lib/data/services";
import { projects } from "@/lib/data/projects";
import { absoluteUrl, pageMetadata, person, organization, organizationId, websiteId } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) return {};
  return pageMetadata("/services/" + slug, service.name + " | Laoni", service.description);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) notFound();
  const path = "/services/" + service.slug;
  const related = service.cases.map(caseSlug => projects.find(p => p.slug === caseSlug)).filter(p => p !== undefined);
  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization,
        { "@type": "Service", "@id": absoluteUrl(path + "#service"), name: service.name, serviceType: service.name, description: service.description, url: absoluteUrl(path), provider: { "@id": organizationId } },
        { "@type": "WebPage", "@id": absoluteUrl(path + "#page"), url: absoluteUrl(path), name: service.name, isPartOf: { "@id": websiteId }, mainEntity: { "@id": absoluteUrl(path + "#service") } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") }, { "@type": "ListItem", position: 3, name: service.name, item: absoluteUrl(path) }] }
      ] }} />
      <nav aria-label="Breadcrumb" className="t-small mb-8 text-muted"><Link prefetch={false} href="/services" className="link-underline">Services</Link> / {service.name}</nav>
      <h1 className="t-display max-w-[18ch]">{service.name}</h1>
      <p className="t-body mt-8 max-w-[65ch] text-muted">{service.intro}</p>
      <Link prefetch={false} href={contactHref(path)} className="mt-6 inline-block link-underline">Discuss your project</Link>
      <div className="mt-16 grid gap-12 border-t border-rule pt-10 md:grid-cols-2">
        <section><h2 className="t-h2">When this helps</h2><ul className="mt-5 grid gap-4">{service.situations.map(text => <li key={text} className="t-body border-b border-rule pb-4">{text}</li>)}</ul></section>
        <section><h2 className="t-h2">What we can build</h2><ul className="mt-5 grid gap-4">{service.deliverables.map(text => <li key={text} className="t-body border-b border-rule pb-4">{text}</li>)}</ul></section>
      </div>
      <section className="mt-16">
        <h2 className="t-h2">Related engineering work</h2>
        <p className="t-body mt-3 text-muted">These case studies show relevant experience, including their documented delivery status and outstanding verification.</p>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">{related.map(p => <li key={p.slug} className="min-w-0 border-t border-rule pt-5"><h3 className="text-xl font-semibold"><Link prefetch={false} href={"/work/" + p.slug} className="link-underline">{p.title}</Link></h3><p className="t-small mt-2 text-muted">{p.statusLabel}</p><p className="t-body mt-3 text-muted">{p.summary}</p></li>)}</ul>
      </section>
      {acquisitionPages.some(p => p.service === service.slug) && <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">Explore specific applications</h2><ul className="mt-4 grid gap-3">{acquisitionPages.filter(p => p.service === service.slug).map(p => <li key={p.slug}><Link prefetch={false} href={acquisitionPath(p)} className="link-underline">{p.name}</Link></li>)}</ul></section>}
      <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">{service.question}</h2><p className="t-body mt-4 max-w-[65ch] text-muted">{service.answer}</p></section>
      <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">Let&apos;s review your workflow.</h2><p className="t-body mt-3 text-muted">Start with your current process and what needs to change. Scope and delivery depend on the systems involved.</p><div className="mt-5 flex flex-wrap gap-6"><Link prefetch={false} href={contactHref(path)} className="link-underline">Contact Laoni</Link><Link prefetch={false} href="/services" className="link-underline">All services</Link></div></section>
    </div>
  );
}
