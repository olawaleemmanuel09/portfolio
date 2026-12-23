// Only bounded, non-identifying categories may be written to operational logs.
export type ContactSource = "assessment" | "contact";
export type ContactOutcome = "accepted" | "provider_rejected" | "provider_unreachable" | "not_configured";

export function contactSource(value: unknown): ContactSource {
  return value === "assessment" ? "assessment" : "contact";
}

export function contactMetric(source: ContactSource, outcome: ContactOutcome) {
  return { event: "portfolio_contact", source: contactSource(source), outcome };
}

export function logContactMetric(source: ContactSource, outcome: ContactOutcome) {
  // A successful provider acceptance is not a guarantee of inbox delivery.
  console.info("[portfolio-metric]", JSON.stringify(contactMetric(source, outcome)));
}
