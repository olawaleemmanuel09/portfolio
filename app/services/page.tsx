import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/data/services";
import { industryGuides } from "@/lib/data/industry-guides";
import { pageMetadata, absoluteUrl, websiteId, organization, person } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata("/services", "AI Automation & Business Systems Services | Laoni", "Explore Laoni's AI workflow automation, WhatsApp automation, CRM integration, custom applications and AI assistant development services.");

export default function Services() {
  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization, { "@type": "CollectionPage", "@id": absoluteUrl("/services#page"), url: absoluteUrl("/services"), name: "Laoni services", isPartOf: { "@id": websiteId }, mainEntity: { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: absoluteUrl("/services/" + s.slug) })) } }] }} />
      <h1 className="t-display max-w-[18ch]">Technology for the work your business needs done.</h1>
      <p className="t-body mt-8 max-w-[65ch] text-muted">I am Olawale Emmanuel Olaonipekun, the engineer behind Laoni. I help businesses connect systems, reduce repetitive work and build tools around their operations.</p>
      <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
        {services.map(s => <li key={s.slug} className="border-b border-rule py-8">
          <h2 className="t-h2"><Link prefetch={false} href={"/services/" + s.slug} className="link-underline">{s.name}</Link></h2>
          <p className="t-body mt-3 text-muted">{s.intro}</p>
          <Link prefetch={false} href={"/services/" + s.slug} className="mt-5 inline-block link-underline">Explore the service</Link>
        </li>)}
      </ul>
      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Automation by industry</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{industryGuides.map(guide => <article key={guide.slug} className="border-t border-rule pt-5"><h3 className="text-xl font-semibold"><Link href={"/industries/" + guide.slug} prefetch={false} className="link-underline">{guide.name}</Link></h3><p className="t-body mt-3 text-muted">{guide.description}</p></article>)}</div>
      </section>
      <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">Decide what to automate first</h2><p className="t-body mt-3 text-muted">Evaluate repetitive work, calculate the current workload and choose a measurable pilot.</p><Link prefetch={false} href="/insights/automation-readiness" className="mt-5 inline-block link-underline">Read the automation readiness guide</Link><div className="mt-5"><Link href="/assessment" className="inline-block border border-ink px-5 py-3 t-small">Start the automation assessment</Link></div></section>
      <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">Have a process in mind?</h2><p className="t-body mt-3 text-muted">Tell me what your team needs to improve. We can review the workflow and agree on a practical scope.</p><Link prefetch={false} className="mt-5 inline-block link-underline" href="/contact">Discuss a project</Link></section>
    </div>
  );
}
