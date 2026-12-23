import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { industryGuides } from "@/lib/data/industry-guides";
import { projects } from "@/lib/data/projects";
import { absoluteUrl, pageMetadata, person, personId, organization, organizationId, websiteId } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return industryGuides.map(guide => ({ slug: guide.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = industryGuides.find(item => item.slug === slug);
  if (!guide) return {};
  return pageMetadata("/industries/" + slug, guide.title + " | Laoni", guide.description, undefined, true);
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const guide = industryGuides.find(item => item.slug === slug);
  if (!guide) notFound();
  const path = "/industries/" + guide.slug;
  const related = guide.cases.map(caseSlug => projects.find(project => project.slug === caseSlug)).filter(project => project !== undefined);
  return (
    <article className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization,
        { "@type": "Article", "@id": absoluteUrl(path + "#article"), headline: guide.title, description: guide.description, mainEntityOfPage: absoluteUrl(path), author: { "@id": personId }, publisher: { "@id": organizationId }, isPartOf: { "@id": websiteId }, inLanguage: "en" },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: guide.title, item: absoluteUrl(path) }] }
      ] }} />
      <nav aria-label="Breadcrumb" className="t-small mb-8 text-muted"><Link href="/" prefetch={false} className="link-underline">Home</Link> / {guide.name}</nav>
      <h1 className="t-display max-w-[20ch]">{guide.title}</h1>
      <p className="t-small mt-6 text-muted">Engineering guide from Laoni · <Link href="/about" prefetch={false} className="link-underline">Olawale Emmanuel Olaonipekun</Link></p>
      <p className="t-body mt-8 max-w-[70ch]">{guide.answer}</p>
      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Workflows to evaluate</h2>
        <div className="mt-6 grid gap-x-12 md:grid-cols-2">{guide.workflows.map(workflow => <section key={workflow.title} className="border-b border-rule py-6"><h3 className="text-xl font-semibold">{workflow.title}</h3><p className="t-body mt-3 text-muted">{workflow.detail}</p></section>)}</div>
      </section>
      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Start with a measurable pilot</h2>
        <p className="t-body mt-4 max-w-[75ch] text-muted">{guide.pilot}</p>
        <div className="mt-8 grid gap-12 md:grid-cols-2">
          <div><h3 className="text-xl font-semibold">What to measure</h3><ul className="mt-4 space-y-3 t-body text-muted">{guide.measures.map(measure => <li key={measure} className="border-b border-rule pb-3">{measure}</li>)}</ul></div>
          <div><h3 className="text-xl font-semibold">Safeguards</h3><ul className="mt-4 space-y-3 t-body text-muted">{guide.safeguards.map(safeguard => <li key={safeguard} className="border-b border-rule pb-3">{safeguard}</li>)}</ul></div>
        </div>
      </section>
      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Related engineering work</h2>
        <p className="t-body mt-3 text-muted">Explore the relevant implementation experience and the verification limits recorded in each case study.</p>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">{related.map(project => <li key={project.slug} className="min-w-0 border-t border-rule pt-5"><h3 className="text-xl font-semibold"><Link href={"/work/" + project.slug} prefetch={false} className="link-underline">{project.title}</Link></h3><p className="t-small mt-2 text-muted">{project.statusLabel}</p><p className="t-body mt-3 text-muted">{project.summary}</p></li>)}</ul>
      </section>
      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Find a starting point for your team</h2>
        <p className="t-body mt-3 text-muted">Share the process you want to improve, the tools involved and the outcome you need. Assess the scope before making a commitment.</p>
        <div className="mt-6 flex flex-wrap gap-6"><Link href={"/services/" + guide.service} prefetch={false} className="link-underline">Explore the service</Link><Link href="/insights/automation-readiness" prefetch={false} className="link-underline">Automation readiness checklist</Link><Link href="/contact" prefetch={false} className="link-underline">Contact Laoni</Link></div>
      </section>
      <nav aria-label="Other industry guides" className="mt-12 flex flex-wrap gap-6">{industryGuides.filter(item => item.slug !== slug).map(item => <Link key={item.slug} href={"/industries/" + item.slug} prefetch={false} className="link-underline">{item.name}</Link>)}</nav>
    </article>
  );
}
