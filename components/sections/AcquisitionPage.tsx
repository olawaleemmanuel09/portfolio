import Link from "next/link";
import { acquisitionPages, acquisitionIndex, acquisitionPath, type AcquisitionKind, type AcquisitionPage } from "@/lib/data/acquisition";
import { services } from "@/lib/data/services";
import { projects } from "@/lib/data/projects";
import { contactHref } from "@/lib/enquiry";
import { absoluteUrl, person, organization, organizationId, websiteId, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const landingMetadata = (page: AcquisitionPage) => pageMetadata(acquisitionPath(page), page.title + " | Laoni", page.description);
export const indexMetadata = (kind: AcquisitionKind) => pageMetadata("/" + kind, acquisitionIndex[kind].title + " | Laoni", acquisitionIndex[kind].description);
const frame = "mx-auto max-w-[1180px] px-6 pb-20 pt-28 md:px-8 md:pt-36";
const primary = "inline-flex min-h-11 max-w-full items-center rounded-md bg-accent px-5 py-3 text-base font-semibold text-white text-center";

export function AcquisitionIndex({ kind }: { kind: AcquisitionKind }) {
  const info = acquisitionIndex[kind];
  const path = "/" + kind;
  const pages = acquisitionPages.filter(p => p.kind === kind);
  const other = kind === "industries" ? "solutions" : "industries";
  return <div className={frame}>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization, {
      "@type": "CollectionPage", "@id": absoluteUrl(path + "#page"), url: absoluteUrl(path), name: info.title,
      description: info.description, isPartOf: { "@id": websiteId }, mainEntity: { "@type": "ItemList", itemListElement: pages.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: absoluteUrl(acquisitionPath(p)) })) }
    }] }} />
    <h1 className="t-display max-w-[22ch]">{info.title}</h1>
    <p className="t-body mt-5 max-w-[65ch] text-muted">{info.intro}</p>
    <ul className="mt-10 grid gap-x-12 md:grid-cols-2">{pages.map(p => <li key={p.slug} className="min-w-0 border-t border-rule py-6">
      <h2 className="text-xl font-semibold leading-snug"><Link prefetch={false} href={acquisitionPath(p)} className="link-underline">{p.name}</Link></h2>
      <p className="t-body mt-3 text-muted">{p.intro}</p>
      <Link prefetch={false} href={acquisitionPath(p)} className="mt-4 inline-flex min-h-11 items-center link-underline">Explore {p.name.toLowerCase()}</Link>
    </li>)}</ul>
    <section className="mt-10 border-t border-rule pt-8"><h2 className="t-h2">Discuss your workflow</h2>
      <p className="t-body mt-3 max-w-[65ch] text-muted">I work with teams in Nigeria and remotely. Describe the tools you use and the problem to solve.</p>
      <div className="mt-5 flex flex-wrap items-center gap-5"><Link prefetch={false} href={contactHref(path)} className={primary}>Discuss your project</Link><Link prefetch={false} href={"/" + other} className="link-underline">{acquisitionIndex[other].title}</Link><Link prefetch={false} href="/services" className="link-underline">All services</Link></div>
    </section>
  </div>;
}

export function AcquisitionLanding({ page }: { page: AcquisitionPage }) {
  const path = acquisitionPath(page);
  const relatedCases = page.cases.map(slug => projects.find(p => p.slug === slug)).filter(p => p !== undefined);
  const related = acquisitionPages.filter(p => p.kind !== page.kind && (page.related as readonly string[]).includes(p.slug));
  const service = services.find(s => s.slug === page.service);
  return <article className={frame}>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization,
      { "@type": "Service", "@id": absoluteUrl(path + "#service"), name: page.title, serviceType: page.name, description: page.description, url: absoluteUrl(path), provider: { "@id": organizationId } },
      { "@type": "WebPage", "@id": absoluteUrl(path + "#page"), url: absoluteUrl(path), name: page.title, description: page.description, isPartOf: { "@id": websiteId }, mainEntity: { "@id": absoluteUrl(path + "#service") } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: acquisitionIndex[page.kind].title, item: absoluteUrl("/" + page.kind) }, { "@type": "ListItem", position: 3, name: page.name, item: absoluteUrl(path) }] }
    ] }} />
    <nav aria-label="Breadcrumb" className="t-small mb-6 text-muted"><Link prefetch={false} href={"/" + page.kind} className="link-underline">{acquisitionIndex[page.kind].title}</Link> / {page.name}</nav>
    <h1 className="t-display max-w-[22ch]">{page.title}</h1>
    <p className="t-body mt-6 max-w-[65ch] text-muted">{page.intro}</p>
    <Link prefetch={false} href={contactHref(path)} className={primary + " mt-6"}>Discuss your workflow</Link>
    <div className="mt-12 grid gap-10 border-t border-rule pt-8 md:grid-cols-2">
      <section><h2 className="t-h2">Problems this addresses</h2><ul className="mt-4 grid gap-4">{page.problems.map(problem => <li key={problem} className="t-body border-b border-rule pb-4">{problem}</li>)}</ul></section>
      <section><h2 className="t-h2">How the workflow can work</h2><ol className="mt-4 grid gap-5">{page.steps.map(([title, detail]) => <li key={title}><h3 className="text-base font-semibold">{title}</h3><p className="t-body mt-1 text-muted">{detail}</p></li>)}</ol></section>
    </div>
    <section className="mt-12 border-t border-rule pt-8"><h2 className="t-h2">What we need to review first</h2><p className="t-body mt-4 max-w-[65ch] text-muted">{page.review}</p></section>
    <section className="mt-12 border-t border-rule pt-8"><h2 className="t-h2">Relevant project evidence</h2><p className="t-body mt-3 max-w-[65ch] text-muted">These existing projects illustrate relevant engineering experience. Their case studies explain delivery status and verification limitations.</p>
      <ul className="mt-5 grid gap-6 md:grid-cols-2">{relatedCases.map(p => <li key={p.slug} className="min-w-0 border-t border-rule pt-4"><h3 className="text-lg font-semibold"><Link prefetch={false} href={"/work/" + p.slug} className="link-underline">{p.title}</Link></h3><p className="t-small mt-2 text-muted">{p.statusLabel}</p><p className="t-body mt-2 text-muted">{p.summary}</p></li>)}</ul>
    </section>
    <section className="mt-12 border-t border-rule pt-8"><h2 className="t-h2">{page.question}</h2><p className="t-body mt-4 max-w-[65ch] text-muted">{page.answer}</p></section>
    <section className="mt-12 border-t border-rule pt-8">
      <h2 className="t-h2">Start with your existing process</h2><p className="t-body mt-3 max-w-[65ch] text-muted">Tell me what you want to improve, what systems you use and where work currently gets stuck.</p>
      <Link prefetch={false} href={contactHref(path)} className={primary + " mt-5"}>Discuss this project</Link>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">{service && <Link prefetch={false} href={"/services/" + service.slug} className="link-underline">{service.name}</Link>}{related.map(p => <Link key={p.slug} prefetch={false} href={acquisitionPath(p)} className="link-underline">{p.name}</Link>)}</div>
    </section>
  </article>;
}
