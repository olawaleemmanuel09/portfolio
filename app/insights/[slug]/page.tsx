import Link from "next/link";
import { contactHref } from "@/lib/enquiry";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { insights } from "@/lib/data/insights";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { absoluteUrl, pageMetadata, person, organization, websiteId, personId, organizationId, personName } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return insights.map(a => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find(a => a.slug === slug);
  return article ? pageMetadata("/insights/" + slug, article.title + " | Laoni", article.description, undefined, true) : {};
}

export default async function Insight({ params }: Props) {
  const { slug } = await params;
  const a = insights.find(item => item.slug === slug);
  if (!a) notFound();
  const path = "/insights/" + a.slug;
  const related = a.caseSlugs.map(s => projects.find(p => p.slug === s)).filter(p => p !== undefined);
  const service = services.find(s => s.slug === a.service);
  return (
    <article className="mx-auto max-w-[920px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization,
        { "@type": "Article", "@id": absoluteUrl(path + "#article"), url: absoluteUrl(path), mainEntityOfPage: absoluteUrl(path), headline: a.title, description: a.description, author: { "@id": personId }, publisher: { "@id": organizationId }, isPartOf: { "@id": websiteId }, inLanguage: "en" },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Insights", item: absoluteUrl("/insights") }, { "@type": "ListItem", position: 3, name: a.title, item: absoluteUrl(path) }] }
      ] }} />
      <nav aria-label="Breadcrumb" className="t-small mb-8 text-muted"><Link prefetch={false} href="/insights" className="link-underline">Insights</Link> / {a.title}</nav>
      <h1 className="t-display max-w-[22ch]">{a.title}</h1>
      <p className="t-small mt-6 text-muted">Laoni · <Link prefetch={false} href="/about" className="link-underline">{personName}</Link></p>
      <p className="t-body mt-10 max-w-[70ch]">{a.answer}</p>
      {a.sections.map((section, i) => <section key={section.heading} aria-labelledby={"section-" + i} className="mt-12 border-t border-rule pt-8">
        <h2 id={"section-" + i} className="t-h2">{section.heading}</h2>
        {section.paragraphs.map(p => <p key={p} className="t-body mt-5 max-w-[70ch] text-muted">{p}</p>)}
      </section>)}
      <section className="mt-14 border-t border-rule pt-10">
        <h2 className="t-h2">Related engineering work</h2>
        <p className="t-body mt-4 text-muted">Explore the documented implementations and their verification boundaries.</p>
        <ul className="mt-6 grid gap-4">{related.map(p => <li key={p.slug}><Link prefetch={false} href={"/work/" + p.slug} className="link-underline">{p.title}</Link><p className="t-small mt-1 text-muted">{p.statusLabel}</p></li>)}</ul>
      </section>
      <section className="mt-14 border-t border-rule pt-10">
        <h2 className="t-h2">Discuss your workflow</h2>
        <div className="mt-5 flex flex-wrap gap-6">{service && <Link prefetch={false} href={"/services/" + service.slug} className="link-underline">{service.name}</Link>}<Link prefetch={false} href={contactHref(path)} className="link-underline">Contact Laoni</Link><Link prefetch={false} href="/insights" className="link-underline">All insights</Link></div>
      </section>
    </article>
  );
}
