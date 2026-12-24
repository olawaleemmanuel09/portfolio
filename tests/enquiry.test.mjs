import test from "node:test";
import assert from "node:assert/strict";
import { contactHref, resolveEnquiryContext, enquiryTimeframe } from "../lib/enquiry.ts";
const catalog = [{ path: "/services/ai-agents", label: "AI assistants", need: "AI assistants" }, { path: "/work/cefa", label: "CEFA" }];
test("context links carry only a public internal route", () => {
  assert.equal(contactHref("/industries/real-estate"), "/contact?from=%2Findustries%2Freal-estate");
  assert.equal(contactHref("/solutions/appointment-reminders"), "/contact?from=%2Fsolutions%2Fappointment-reminders");
  assert.equal(contactHref("/services/ai-agents"), "/contact?from=%2Fservices%2Fai-agents");
  for (const bad of ["https://unknown.example/", "//evil.example", "/api/contact", "/work/cefa?email=x", "/work/cefa#secret", "/services/../private"]) assert.equal(contactHref(bad), "/contact");
});
test("context must match the actual catalog; repeated or injected values are ignored", () => {
  assert.deepEqual(resolveEnquiryContext("/services/ai-agents", catalog), catalog[0]);
  for (const bad of [undefined, ["/work/cefa"], "/services/nonexistent", "https://example.com/", "/work/cefa\nBCC: other", {}]) assert.equal(resolveEnquiryContext(bad, catalog), undefined);
});
test("optional timeframe only accepts defined choices", () => {
  assert.equal(enquiryTimeframe("soon"), "Within a month");
  assert.equal(enquiryTimeframe("tomorrow\nBCC: someone"), "");
  assert.equal(enquiryTimeframe(undefined), "");
});
