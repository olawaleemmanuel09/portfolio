import Link from "next/link";
import { contactHref } from "@/lib/enquiry";
import type { Metadata } from "next";
import { services } from "@/lib/data/services";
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
      <section className="mt-10 border-t border-rule pt-8"><h2 className="t-h2">Explore by industry or problem</h2><div className="mt-4 flex flex-wrap gap-5"><Link prefetch={false} href="/industries" className="link-underline">Automation by industry</Link><Link prefetch={false} href="/solutions" className="link-underline">Automation solutions</Link></div></section>
      <p className="t-body mt-10 text-muted">Not sure where to begin? Read the <Link prefetch={false} href="/insights" className="link-underline">engineering guides</Link> on choosing and validating automation.</p>
      <section className="mt-16 border-t border-rule pt-10"><h2 className="t-h2">Have a process in mind?</h2><p className="t-body mt-3 text-muted">Tell me what your team needs to improve. We can review the workflow and agree on a practical scope.</p><Link prefetch={false} className="mt-5 inline-block link-underline" href={contactHref("/services")}>Discuss a project</Link></section>
    </div>
  );
}
