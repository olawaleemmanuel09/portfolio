import type { Metadata } from "next";
import { absoluteUrl, pageMetadata, person, organization, personId, personName, websiteId, professionalProfiles, publicPlaybook } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = pageMetadata("/about", "About Laoni | " + personName, "Meet Olawale Emmanuel Olaonipekun, the engineer behind Laoni, working on CRM, business systems, API integrations and operational reliability.", "/work/headshot.jpg");

const process = [
  { n: "01", t: "Discover", b: "Sit with the actual work. What gets typed twice, what gets forgotten, where money leaks out." },
  { n: "02", t: "Design", b: "Decide what the system owns and what stays human. Most failed automation automates the wrong half." },
  { n: "03", t: "Build", b: "Ship the smallest version that runs end to end, then extend. Nothing goes live half-wired." },
  { n: "04", t: "Connect", b: "Wire it into what the business already uses. Adoption dies the moment people are asked to open something new." },
  { n: "05", t: "Deploy", b: "Move it to production properly. Credentials rotated, backups on, failures alerting somewhere a human reads." },
  { n: "06", t: "Optimise", b: "Watch what actually happens, then fix what actually breaks. The interesting bugs only appear under real traffic." },
];

export default function About() {
  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [person, organization, { "@type": "ProfilePage", "@id": absoluteUrl("/about#profile"), url: absoluteUrl("/about"), mainEntity: { "@id": personId }, isPartOf: { "@id": websiteId } }] }} />
      <h1 className="t-display max-w-[18ch]">
        Olawale Emmanuel Olaonipekun.
      </h1>

      <div className="mt-20 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] lg:gap-20">
        <div>
          <p className="t-body ">
            I am Olawale Emmanuel Olaonipekun, the AI engineer behind Laoni, my professional brand for AI automation and business systems. Based in Nigeria, I work on growth and automation systems and consider remote projects. I build the systems behind
            everyday business operations: orders and payments, lead follow-up,
            sales pipelines, and internal workflows that keep teams moving.
          </p>
          <p className="t-body  mt-5 text-muted">
            At FOC I worked on event operations and CEFA cohort access. In commerce,
            I connected ordering and payment confirmation so kitchen staff can act on the same record.
          </p>
          <p className="t-body  mt-5 text-muted">
            My focus is the unglamorous part: idempotency, error paths,
            credential handling, and making sure the system still knows what to
            do at 2am when an API breaks.
          </p>
          <p className="t-body  mt-5 text-muted">
            I came to this from agriculture, a degree in pasture and range
            management, which is less of a detour than it sounds. Both are
            systems work: inputs, cycles, constraints you do not control, and
            outcomes that only show up over time. I also teach it. I run a
            cohort-based automation programme and built the platform it runs on.
          </p>
          <p className="t-body mt-5 text-muted">Explore my <Link prefetch={false} href="/work" className="link-underline">engineering case studies</Link>, <Link prefetch={false} href="/services" className="link-underline">automation services</Link> or <Link prefetch={false} href="/contact" className="link-underline">professional contact details</Link>.</p>
        </div>

        <div>
          <div>
            <Image
              src="/work/headshot.jpg"
              alt="Olawale Emmanuel Olaonipekun"
              width={860}
              height={1075}
              className="w-full"
              sizes="(max-width: 1023px) 100vw, 42vw"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="t-h2">Engineering work and professional profiles</h2>
        <p className="t-body mt-4 max-w-[65ch] text-muted">My public n8n Production Playbook documents practical patterns for webhook verification, reconciliation, credential rotation, backups and incident recovery. It is a technical resource, not a claim that every client system is certified.</p>
        <a href={publicPlaybook} className="link-underline mt-5 inline-block">Read the public engineering playbook on GitHub</a>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {professionalProfiles.map(profile => <li key={profile.name}><a href={profile.url} className="link-underline">{profile.name}</a></li>)}
        </ul>
      </section>

      <section className="-mx-6 mt-24 border-y border-rule px-6 py-20 md:-mx-8 md:mt-32 md:px-10 md:py-28">
        <div>
          <div className="mb-14">
            <h2 className="t-h2">How I work</h2>
            <span className="mt-6 block h-px w-full bg-rule" aria-hidden="true" />
          </div>
        </div>

        <ol className="grid gap-x-16 gap-y-0 md:grid-cols-2">
          {process.map((p) => (
            <li key={p.n}>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-b border-rule py-8">
                <span className="t-index text-[var(--color-accent)]">{p.n}</span>
                <span>
                  <span className="t-h2 block">{p.t}</span>
                  <span className="t-body  mt-2 block text-muted">{p.b}</span>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
