import test from "node:test";
import assert from "node:assert/strict";
import { filterAnalyticsEvent } from "../lib/analytics-filter.ts";

test("canonical public page views are accepted and stripped of query and fragment", () => {
  for (const path of ["/", "/about", "/contact", "/resume", "/services", "/work/cefa", "/insights/reliable-ai-agents-for-business", "/industries", "/industries/real-estate", "/solutions", "/solutions/crm-lead-follow-up", "/insights/business-automation-cost", "/insights/hire-n8n-automation-engineer"]) {
    assert.deepEqual(filterAnalyticsEvent({ type: "pageview", url: "https://laoni.ng" + path + "?email=example%40example.com#private" }),
      { type: "pageview", url: "https://laoni.ng" + path });
  }
});
test("preview, internal, foreign, insecure and invalid URLs are excluded", () => {
  for (const url of ["https://preview.vercel.app/", "https://www.laoni.ng/", "https://laoni.ng/design-preview", "https://laoni.ng/api/contact", "https://laoni.ng/missing", "https://laoni.ng/about/unexpected", "http://laoni.ng/", "https://laoni.ng.evil.example/", "not-a-url"]) {
    assert.equal(filterAnalyticsEvent({ type: "pageview", url }), null);
  }
});
test("custom events are excluded on the Hobby plan", () => {
  assert.equal(filterAnalyticsEvent({ type: "event", url: "https://laoni.ng/contact" }), null);
});
