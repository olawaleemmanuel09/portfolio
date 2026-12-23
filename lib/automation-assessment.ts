export const workflows = [
  { label: "Lead follow-up and CRM", pilot: "Route new enquiries into one pipeline, assign an owner and review follow-up reminders.", metric: "Time to first response and enquiries followed up" },
  { label: "Customer enquiries and WhatsApp", pilot: "Answer a limited set of common questions and hand ambiguous requests to a person.", metric: "Response time and successful human handoffs" },
  { label: "Orders, payments and reconciliation", pilot: "Connect order records to confirmed payment events and flag mismatches for review.", metric: "Unmatched payments and manual reconciliation time" },
  { label: "Internal operations and reporting", pilot: "Automate one recurring report or approval workflow with a visible exception queue.", metric: "Manual processing time and outstanding exceptions" },
  { label: "Another process", pilot: "Map the current process and choose one repeatable, low-risk step to test.", metric: "Baseline processing time and error rate" },
] as const;

export const frequencies = ["Daily", "Weekly", "Monthly or less", "Not sure yet"] as const;
export const readiness = ["Documented and repeatable", "Mostly repeatable, with exceptions", "Still changing or not documented"] as const;

export function prepareAssessment(workflow: number, frequency: number, process: number, context: string) {
  const selected = workflows[workflow];
  if (!Number.isInteger(workflow) || !selected || !Number.isInteger(frequency) || !frequencies[frequency] || !Number.isInteger(process) || !readiness[process] || typeof context !== "string" || context.length > 1000) return null;
  const nextStep = process === 2 ? "Document the workflow and exceptions before committing to automation." : selected.pilot;
  return {
    nextStep,
    metric: selected.metric,
    message: [
      "Automation assessment",
      "Workflow: " + selected.label,
      "Frequency: " + frequencies[frequency],
      "Process readiness: " + readiness[process],
      "Current tools / problem: " + (context.trim() || "To be discussed"),
      "Suggested next step: " + nextStep,
      "Measure: " + selected.metric,
    ].join("\n"),
  };
}
