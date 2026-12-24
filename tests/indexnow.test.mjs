import test from "node:test";
import assert from "node:assert/strict";
import { key, keyLocation, parseSitemap, selectUrls, submit } from "../scripts/indexnow.mjs";
const urls = ["https://laoni.ng/", "https://laoni.ng/about", "https://laoni.ng/services", "https://laoni.ng/services/ai-agents", "https://laoni.ng/work/cefa", "https://laoni.ng/insights", "https://laoni.ng/insights/what-to-automate-first"];
const xml = "<urlset>" + urls.map(x=>"<url><loc>"+x+"</loc></url>").join("") + "</urlset>";
test("canonical production URLs only", () => {
  assert.deepEqual(parseSitemap(xml), urls);
  for (const x of ["https://evil.example/", "https://laoni.ng/api", "https://laoni.ng/about/invalid", "https://laoni.ng/api/send", "https://laoni.ng/design-preview", "https://laoni.ng/about?x=1"]) {
    assert.throws(() => parseSitemap("<loc>"+x+"</loc>"));
  }
});
test("scope route changes and skip unrelated files", () => {
  assert.deepEqual(selectUrls(urls, ["app/about/page.tsx"]), [urls[1]]);
  assert.deepEqual(selectUrls(urls, ["app/services/[slug]/page.tsx"]), urls.slice(2,4));
  assert.deepEqual(selectUrls(urls, ["app/insights/[slug]/page.tsx"]), urls.slice(5));
  assert.deepEqual(selectUrls(urls, ["README.md"]), []);
  assert.deepEqual(selectUrls(urls, ["components/layout/Footer.tsx"]), urls);
});
test("verify key and sitemap, submit only selected canonical pages", async () => {
  const calls=[];
  const fetcher=async(url,opts)=>{
    calls.push({url,opts});
    if(url===keyLocation) return new Response(key);
    if(url.endsWith("/sitemap.xml")) return new Response(xml);
    return new Response(null,{status:202});
  };
  assert.deepEqual(await submit({files:["app/about/page.tsx"],fetcher}), {submitted:1,status:202});
  assert.deepEqual(JSON.parse(calls[2].opts.body).urlList,[urls[1]]);
});
test("never submit if production key fails", async () => {
  await assert.rejects(submit({all:true, fetcher:async()=>new Response("bad")}), /key/);
});
test("reject nonaccepted IndexNow statuses", async () => {
  await assert.rejects(submit({all:true,fetcher:async(url)=>url===keyLocation?new Response(key):url.endsWith("/sitemap.xml")?new Response(xml):new Response(null,{status:403})}), /403/);
});

test("industry and solution URLs are accepted and scoped for IndexNow", () => {
  const extra = ["https://laoni.ng/industries","https://laoni.ng/industries/real-estate","https://laoni.ng/solutions","https://laoni.ng/solutions/crm-lead-follow-up"];
  assert.deepEqual(parseSitemap(extra.map(x=>"<loc>"+x+"</loc>").join("")), extra);
  assert.deepEqual(selectUrls(extra, ["app/industries/[slug]/page.tsx"]), extra.slice(0,2));
  assert.deepEqual(selectUrls(extra, ["app/solutions/[slug]/page.tsx"]), extra.slice(2));
  assert.deepEqual(selectUrls(extra, ["lib/data/acquisition.ts"]), extra);
});
