import type { Metadata } from "next";
import { pageMetadata, shortName } from "@/lib/seo";
import ContactForm from "@/components/sections/ContactForm";
import { resolveEnquiryContext } from "@/lib/enquiry";
import { enquiryCatalog, enquiryNeeds } from "@/lib/enquiry-catalog";

export const metadata: Metadata = pageMetadata("/contact", "Contact | " + shortName, "Contact Olawale Olaonipekun about AI automation engineering, CRM integrations, remote roles and custom business systems.", "/work/headshot.jpg");

const channels = [
  { label: "Email", value: "olawaleemmanuel100@gmail.com", href: "mailto:olawaleemmanuel100@gmail.com" },
  { label: "GitHub", value: "olawaleemmanuel09", href: "https://github.com/olawaleemmanuel09" },
  { label: "LinkedIn", value: "olawale-olaonipekun", href: "https://www.linkedin.com/in/olawale-olaonipekun-0505303b4" },
  { label: "X", value: "@LaoniAI", href: "https://x.com/LaoniAI" },
];

export default async function Contact({ searchParams }: { searchParams: Promise<{ from?: string | string[] }> }) {
  const context = resolveEnquiryContext((await searchParams).from, enquiryCatalog);
  return (
    <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
      <h1 className="t-display max-w-[16ch]">
        Tell me what needs building.
      </h1>

      <div className="mt-20 grid gap-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] lg:gap-24">
        <ContactForm needs={enquiryNeeds} context={context} />

        <aside>
          <p className="t-body prose-justify text-muted">
            For business projects, describe the process, the tools you already use and the outcome you want. For engineering roles, include the team and role. I work with clients remotely and in Nigeria.
          </p>

          <dl className="mt-10">
            {channels.map((c) => (
              <div key={c.label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-b border-rule py-4">
                <dt className="t-small text-muted">{c.label}</dt>
                <dd className="t-small">
                  <a href={c.href} className="group relative inline-block max-w-full [overflow-wrap:anywhere]" target="_blank" rel="noreferrer">
                    {c.value}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-[400ms] [transition-timing-function:var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          <p className="t-small mt-10 text-muted">
            Lagos, Nigeria. West Africa Time, and I keep hours that overlap
            Europe and the US east coast.
          </p>
        </aside>
      </div>
    </div>
  );
}
