"use client";

import { useState } from "react";
import ContactForm from "@/components/sections/ContactForm";
import { workflows, frequencies, readiness, prepareAssessment } from "@/lib/automation-assessment";

const fieldClass = "t-body border-b border-rule bg-transparent py-2 outline-none focus:border-[var(--color-accent)]";

export default function AutomationAssessment() {
  const [brief, setBrief] = useState<ReturnType<typeof prepareAssessment>>(null);
  function prepare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const index = (name: string) => {
      const value = data.get(name);
      return typeof value === "string" && value !== "" ? Number(value) : -1;
    };
    setBrief(prepareAssessment(index("workflow"), index("frequency"), index("process"), String(data.get("context") ?? "")));
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <form method="post" action="/assessment" className="grid content-start gap-7" onSubmit={prepare}>
        <Choice name="workflow" label="What do you want to improve?" disabled={brief !== null} options={workflows.map(w => w.label)} />
        <Choice name="frequency" label="How often does this work happen?" disabled={brief !== null} options={frequencies} />
        <Choice name="process" label="How established is the process?" disabled={brief !== null} options={readiness} />
        <div className="grid gap-2">
          <label htmlFor="context" className="t-small text-muted">Current tools and problem (optional)</label>
          <textarea id="context" name="context" disabled={brief !== null} rows={4} maxLength={1000} className={fieldClass} placeholder="For example, leads arrive via WhatsApp but follow-ups are recorded manually." />
        </div>
        <p className="t-small text-muted">Leave out passwords, customer details and confidential business information.</p>
        <button type="submit" disabled={brief !== null} className="t-small w-fit border border-ink px-7 py-3 disabled:opacity-50">Prepare project brief</button>
        {brief && <button type="button" className="t-small w-fit link-underline" onClick={() => setBrief(null)}>Edit assessment (clears the contact form)</button>}
        <noscript><p className="t-small text-muted">JavaScript is needed for this assessment. You can <a href="/contact" className="underline">contact Olawale directly</a>.</p></noscript>
      </form>
      <section className="border-t border-rule pt-6" aria-label="Assessment result">
        {brief ? <>
          <div role="status">
            <h2 className="t-h2">Suggested starting point</h2>
            <p className="t-body mt-4">{brief.nextStep}</p>
            <p className="t-small mt-3 text-muted">Measure: {brief.metric}</p>
          </div>
          <h2 className="t-h2 mt-10">Discuss your project</h2>
          <p className="t-small my-5 text-muted">Review and edit your brief before you send it. Nothing has been submitted yet.</p>
          <ContactForm source="assessment" initialNeed="Automating an existing process" initialMessage={brief.message} />
        </> : <>
          <h2 className="t-h2">Start with a practical pilot</h2>
          <p className="t-body mt-4 text-muted">You will get a suggested next step and a metric to track. The brief is prepared in your browser and only emailed if you choose to send it.</p>
        </>}
      </section>
    </div>
  );
}

function Choice({ name, label, options, disabled }: { name: string; label: string; options: readonly string[]; disabled: boolean }) {
  return <div className="grid gap-2">
    <label htmlFor={name} className="t-small text-muted">{label}</label>
    <select name={name} id={name} defaultValue="" required disabled={disabled} className={fieldClass}>
      <option value="" disabled>Select an option</option>
      {options.map((option, index) => <option key={option} value={index}>{option}</option>)}
    </select>
  </div>;
}
