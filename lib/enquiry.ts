export type EnquiryContext = { path: string; label: string; need?: string };

export const timeframes = [
  { value: "exploring", label: "Exploring options" },
  { value: "soon", label: "Within a month" },
  { value: "quarter", label: "Within three months" },
  { value: "flexible", label: "Flexible / not decided" },
];

export function contactHref(path: string) {
  return /^\/(?:services|work|insights|industries|solutions)(?:\/[a-z0-9-]+)?$/.test(path)
    ? "/contact?from=" + encodeURIComponent(path)
    : "/contact";
}

export function resolveEnquiryContext(value: unknown, catalog: readonly EnquiryContext[]) {
  if (typeof value !== "string" || value.length > 160) return undefined;
  return catalog.find(item => item.path === value);
}

export function enquiryTimeframe(value: unknown) {
  return timeframes.find(item => item.value === value)?.label ?? "";
}
