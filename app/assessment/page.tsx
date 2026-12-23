import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import AutomationAssessment from "@/components/sections/AutomationAssessment";

export const metadata: Metadata = pageMetadata("/assessment", "Business Automation Assessment | Laoni", "Identify a business workflow to automate, choose a measurable pilot, and prepare a project brief for AI automation engineer Olawale Emmanuel Olaonipekun.");

export default function Assessment() {
  return <div className="mx-auto max-w-[1180px] px-6 pb-24 pt-28 md:px-8 md:pt-36">
    <h1 className="t-display max-w-[18ch]">Find the right place to start automating.</h1>
    <p className="t-body mt-8 max-w-[65ch] text-muted">Describe a repetitive workflow in your business. I will help you identify a practical first step, without promising savings or a solution before understanding your process.</p>
    <div className="mt-14"><AutomationAssessment /></div>
    <p className="t-small mt-16 text-muted">Prefer to explore first? <Link href="/services" className="link-underline">Browse services</Link> or <Link href="/insights/automation-readiness" className="link-underline">read the readiness guide</Link>.</p>
  </div>;
}
