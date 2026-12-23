import Link from "next/link";
import type { Metadata } from "next";
import { insights } from "@/lib/data/insights";
import { absoluteUrl, pageMetadata, person, organization, websiteId } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata("/insights", "AI Automation Engineering Insights | Laoni", "Practical articles on business workflow automation, WhatsApp customer operations and reliable AI agents from Laoni's engineering portfolio.");

export default function Insights() {
  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization, { "@type": "CollectionPage", "@id": absoluteUrl("/insights#page"), url: absoluteUrl("/insights"), name: "Laoni engineering insights", isPartOf: { "@id": websiteId }, mainEntity: { "@type": "ItemList", itemListElement: insights.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.title, url: absoluteUrl("/insights/" + a.slug) })) } }] }} />
      <h1 className="t-display max-w-[18ch]">Engineering insights</h1>
      <p className="t-body mt-8 max-w-[65ch] text-muted">Practical notes on designing, testing and operating automation in real businesses. From the Laoni portfolio of <Link prefetch={false} href="/about" className="link-underline">Olawale Emmanuel Olaonipekun</Link>.</p>
      <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
        {insights.map(a => <li key={a.slug} className="border-b border-rule py-8">
          <h2 className="t-h2"><Link prefetch={false} href={"/insights/" + a.slug} className="link-underline">{a.title}</Link></h2>
          <p className="t-body mt-3 text-muted">{a.description}</p>
        </li>)}
      </ul>
      <Link prefetch={false} href="/services" className="mt-10 inline-block link-underline">Explore automation services</Link>
    </div>
  );
}
