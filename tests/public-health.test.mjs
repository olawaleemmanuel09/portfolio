import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPortfolio } from "../scripts/check-public-health.mjs";

const root = "https://laoni.ng";
const paths = ["/", "/about", "/services", "/contact", "/work", ...Array.from({length:23}, (_, i) => "/test-" + i)];
function mock(url) {
  if (url.pathname === "/robots.txt") return new Response("Sitemap: " + root + "/sitemap.xml");
  if (url.pathname === "/sitemap.xml") return new Response("<urlset>" + paths.map(p => "<url><loc>" + root + p + "</loc></url>").join("") + "</urlset>");
  return new Response('<link rel="canonical" href="' + url.href + '"><h1>Example</h1>');
}
test("health check accepts a consistent public site", async () => {
  const result = await checkPortfolio(mock);
  assert.deepEqual(result, {ok:true, checked:7, sitemapCount:28, failures:[]});
});
test("health check reports outage, canonical drift and indexing blocks", async () => {
  const result = await checkPortfolio(url => {
    if (url.pathname === "/about") return new Response("", {status:503});
    if (url.pathname === "/services") return new Response('<link rel="canonical" href="https://wrong.example/"><h1>Example</h1>');
    if (url.pathname === "/contact") return new Response('<link rel="canonical" href="' + url.href + '"><h1>Example</h1>', {headers: {"x-robots-tag":"noindex"}});
    return mock(url);
  });
  assert.equal(result.ok, false);
  assert.equal(result.failures.length, 3);
});
test("health check reports a missing sitemap and network error", async () => {
  const result = await checkPortfolio(url => {
    if (url.pathname === "/") throw Error("DNS resolution failed");
    if (url.pathname === "/sitemap.xml") return new Response("<urlset></urlset>");
    return mock(url);
  });
  assert.equal(result.ok, false);
  assert.equal(result.failures.length, 2);
});
