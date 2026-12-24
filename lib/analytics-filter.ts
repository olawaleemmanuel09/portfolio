import type { BeforeSendEvent } from "@vercel/analytics/next";

const canonicalOrigin = "https://laoni.ng";
const publicPage = /^\/(?:about\/?|contact\/?|resume\/?|(?:services|work|insights|industries|solutions)(?:\/[a-z0-9-]+)?\/?)?$/;

// Keep aggregate public page views only. Never forward query strings or fragments.
export function filterAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  if (event.type !== "pageview") return null;
  try {
    const url = new URL(event.url);
    if (url.origin !== canonicalOrigin || url.username || url.password || !publicPage.test(url.pathname)) return null;
    url.search = "";
    url.hash = "";
    return { ...event, url: url.href };
  } catch {
    return null;
  }
}
