import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { industryGuides } from "@/lib/data/industry-guides";
import { absoluteUrl, pageMetadata, person, personId, organization, organizationId, websiteId } from "@/lib/seo";

const path = "/insights/automation-readiness";
const headline = "What should your business automate first?";
const description = "A practical decision guide for business owners: identify repetitive work, measure the cost, assess risks, and choose an automation pilot with clear acceptance criteria.";

export const metadata: Metadata = pageMetadata(path, headline + " | Laoni", description, undefined, true);

const criteria = [
  ["Frequency", "How often does the team repeat the task? Count real occurrences over a normal week."],
  ["Effort", "How many minutes are spent per occurrence? Include checking, retyping and follow-up."],
  ["Rules", "Can staff describe the normal steps and the exceptions? If not, document the process first."],
  ["Access", "Can the system obtain the right data through approved integrations without copying unnecessary personal information?"],
  ["Risk", "What happens if a step fails or repeats? Keep a human approval step for irreversible or consequential actions."],
];

export default function AutomationReadiness() {
  return (
    <article className="mx-auto max-w-[900px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization,
        { "@type": "Article", "@id": absoluteUrl(path + "#article"), headline, description, mainEntityOfPage: absoluteUrl(path), author: { "@id": personId }, publisher: { "@id": organizationId }, isPartOf: { "@id": websiteId }, inLanguage: "en" },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: headline, item: absoluteUrl(path) }] }
      ] }} />
      <nav aria-label="Breadcrumb" className="t-small mb-8 text-muted"><Link href="/" prefetch={false} className="link-underline">Home</Link> / Automation readiness</nav>
      <h1 className="t-display max-w-[20ch]">{headline}</h1>
      <p className="t-small mt-6 text-muted">Engineering guide from Laoni · <Link prefetch={false} href="/about" className="link-underline">Olawale Emmanuel Olaonipekun</Link></p>
      <p className="t-body mt-8">Start with a frequent, time-consuming process that has clear rules, accessible data and a manageable failure mode. An automation should make work more reliable, not simply make an unreliable process faster.</p>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">Five checks before choosing a workflow</h2>
        <dl className="mt-6 grid gap-5">
          {criteria.map(([name, detail]) => <div key={name} className="border-b border-rule pb-4"><dt className="font-semibold">{name}</dt><dd className="t-body mt-2 text-muted">{detail}</dd></div>)}
        </dl>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">Calculate the opportunity</h2>
        <p className="t-body mt-4 text-muted">Task volume multiplied by minutes per task gives the weekly manual workload. For example, 60 enquiries at five minutes each is five hours per week. That is an illustrative workload, not a promise of five hours saved: allow for review, exceptions, maintenance and the cost of the tools.</p>
        <p className="t-body mt-4 text-muted">Measure the baseline before a pilot. Compare handling time, error rate and response time afterwards. If the process does not improve, change the scope rather than expanding it.</p>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">Examples worth evaluating</h2>
        <ul className="mt-5 grid gap-6">
          <li><h3 className="font-semibold">Lead capture and routing</h3><p className="t-body mt-2 text-muted">Store every enquiry in one CRM record and notify the responsible team. See the <Link href="/work/lead-capture-crm-sync" prefetch={false} className="link-underline">documented lead capture workflow</Link> for the implementation approach.</p></li>
          <li><h3 className="font-semibold">Order intake and payment confirmation</h3><p className="t-body mt-2 text-muted">Validate the order, check payment against the provider and make the same record available to staff. The <Link href="/work/whatsapp-ordering-system" prefetch={false} className="link-underline">restaurant ordering case study</Link> describes relevant historical work; it is not proof that every proposed integration is live.</p></li>
          <li><h3 className="font-semibold">Customer enquiries and human handover</h3><p className="t-body mt-2 text-muted">Use a defined knowledge source for routine questions and route uncertain or high-impact requests to a person. The <Link href="/work/elion-sales-command-centre" prefetch={false} className="link-underline">real estate sales case study</Link> records the implementation and verification boundaries.</p></li>
        </ul>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">When should you use AI instead of rules?</h2>
        <p className="t-body mt-4 text-muted">Use deterministic rules for exact checks, calculations, permissions and state changes. AI is useful for interpreting variable language, summarising messages or classifying unstructured requests. Validate its output before any consequential action, and provide a fallback when the model is uncertain.</p>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">What a pilot should prove</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-6 t-body text-muted"><li>The normal path works end to end.</li><li>Duplicates and retries cannot create conflicting records.</li><li>Failures are visible to the team and can be recovered.</li><li>A human can review exceptions and stop the workflow.</li><li>The measured business outcome justifies ongoing operation.</li></ol>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">Explore workflows for your industry</h2>
        <ul className="mt-5 space-y-4">{industryGuides.map(guide => <li key={guide.slug}><Link prefetch={false} href={"/industries/" + guide.slug} className="link-underline">{guide.title}</Link></li>)}</ul>
      </section>
      <section className="mt-14 border-t border-rule pt-8">
        <h2 className="t-h2">Discuss your first automation</h2>
        <p className="t-body mt-4 text-muted">If you have a process in mind, share the current steps, approximate volume, tools and recurring problems. We can identify a sensible starting scope.</p>
        <div className="mt-5 flex flex-wrap gap-6"><Link prefetch={false} href="/services/ai-automation" className="link-underline">AI automation services</Link><Link prefetch={false} href="/contact" className="link-underline">Contact Laoni</Link></div>
      </section>
    </article>
  );
}
