import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPortfolio, REQUIRED } from "../scripts/check-public-health.mjs";

const root = "https://laoni.ng";
const paths = [...REQUIRED, ...Array.from({length:41-REQUIRED.length}, (_,i) => "/test-"+i)];
const xml = entries => "<urlset>" + entries.map(p => "<url><loc>" + p + "</loc></url>").join("") + "</urlset>";
const html = url => '<title>Example</title><meta content="Useful description" name="description"><link href="'+url.href+'" rel="canonical"><h1>Example</h1>';
function mock(url) {
  if (url.pathname === "/robots.txt") return new Response("User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: "+root+"/sitemap.xml");
  if (url.pathname === "/sitemap.xml") return new Response(xml(paths.map(p => root+p)));
  return new Response(html(url));
}
test("checks every canonical sitemap page, robots and sitemap", async () => {
  assert.deepEqual(await checkPortfolio(mock), {ok:true, checked:43, sitemapCount:41, failures:[]});
});
test("detects outages, canonical drift, missing descriptions and noindex", async () => {
  const result = await checkPortfolio(url => {
    if (url.pathname === "/about") return new Response("", {status:503});
    if (url.pathname === "/services") return new Response(html(new URL("https://wrong.example/")));
    if (url.pathname === "/contact") return new Response(html(url), {headers: {"x-robots-tag":"googlebot: noindex"}});
    if (url.pathname === "/test-0") return new Response(html(url)+'<meta content="none" name="robots">');
    if (url.pathname === "/work") return new Response(html(url).replace('<meta content="Useful description" name="description">',""));
    return mock(url);
  });
  assert.equal(result.ok,false);
  assert.equal(result.failures.length,5);
});
test("a malformed sitemap still checks core pages and never fetches external URLs", async () => {
  for (const invalid of ["https://example.com/",root+"/api/contact",root+"/test-0",root+"/work?x=y"]) {
    const result = await checkPortfolio(url => {
      assert.equal(url.origin,root);
      if (url.pathname === "/sitemap.xml") return new Response(xml([...paths.map(p=>root+p),invalid]));
      return mock(url);
    });
    assert.equal(result.ok,false);
    assert.equal(result.checked,REQUIRED.length+2);
  }
});
test("detects blanket crawler block and network failures", async () => {
  const result = await checkPortfolio(url => {
    if (url.pathname === "/robots.txt") return new Response("Disallow: /\nSitemap: "+root+"/sitemap.xml");
    if (url.pathname === "/") throw Error("DNS failure");
    return mock(url);
  });
  assert.equal(result.failures.length,2);
});
test("flags an unexpected sitemap regression", async () => {
  const result = await checkPortfolio(url => url.pathname === "/sitemap.xml" ? new Response(xml(paths.slice(0,40).map(p=>root+p))) : mock(url));
  assert.equal(result.ok,false);
  assert.match(result.failures[0].reason,/Unexpected sitemap count/);
});
