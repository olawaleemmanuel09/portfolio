import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { get as httpGet } from "node:http";
import { setTimeout as delay } from "node:timers/promises";

const origin = "http://127.0.0.1:3197";
let server;
before(async () => {
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3197"], {
    env: { ...process.env, VERCEL: "", RESEND_API_KEY: "", CONTACT_TO: "" },
    stdio: "ignore",
  });
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw Error("Review server exited");
    if (await fetch(origin).then(r => r.ok).catch(() => false)) return;
    await delay(100);
  }
  throw Error("Review server failed to start");
});
after(() => server?.kill());

test("sitemap pages render with a single heading and canonical link", async () => {
  const sitemap = await (await fetch(origin + "/sitemap.xml")).text();
  const pages = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(match => new URL(match[1]));
  assert.ok(pages.some(url => url.pathname === "/work/cefa"));
  for (const url of pages) {
    const response = await fetch(origin + url.pathname);
    assert.equal(response.status, 200, url.pathname);
    const html = await response.text();
    assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, url.pathname);
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url.href);
    assert.doesNotMatch(html, /Six systems in production|Software Engineer/i);
  }
});

test("landing page and job case distinguish role, flagship and workflow editions", async () => {
  const home = await (await fetch(origin)).text();
  assert.match(home, /AI Engineer — Growth &amp; Automation Systems/);
  assert.match(home, /Business problems\./);
  assert.match(home, /Working systems\./);
  assert.match(home, /I connect AI, APIs and business workflows to solve operational problems/);
  assert.doesNotMatch(home, /class="studio-explorer"|class="studio-lab"|class="studio-about"/);
  assert.match(home, /CEFA learning platform/);
  assert.doesNotMatch(home, /ONE VERIFIED SNAPSHOT|No inflated reach/);
  assert.match(home, /Business systems/);
  assert.match(home, /Selected projects/);
  assert.match(home, /Engineering lab/);
  assert.match(home, /How I work/);
  assert.match(home, /Discuss your project/);
  assert.match(home, /My projects/);
  assert.match(home, /database snapshot, 24 December 2026/);
  assert.match(home, /href="\/work\/cefa"/);
  assert.match(home, /v2-scene-photo/);
  const job = await (await fetch(origin + "/work/ai-job-scraper")).text();
  for (const evidence of ["seven job-source branches", "archived", "10-node", "Adzuna", "inactive", "seven-node classroom", "one We Work Remotely RSS feed"]) {
    assert.ok(job.includes(evidence), evidence);
  }
});

test("stage filter keeps the case studies and collection links in sync", async () => {
  const html = await (await fetch(origin + "/work?stage=capstone")).text();
  assert.match(html, /href="\/work\/smartbook-ai"/);
  assert.doesNotMatch(html, /href="\/work\/cefa"|href="#systems"/);
});

test("contact rejects invalid requests and falls back without sending mail", async () => {
  async function post(body, headers) {
    return fetch(origin + "/api/contact", { method: "POST", headers, body });
  }
  const headers = { origin, "content-type": "application/json" };
  assert.equal((await post("{}", {})).status, 403);
  assert.equal((await post("{}", { ...headers, origin: "https://example.org" })).status, 403);
  assert.equal((await post("null", headers)).status, 400);
  assert.equal((await post("{}", headers)).status, 400);
  const response = await post(JSON.stringify({name:"Review",email:"review@example.com",message:"Synthetic review message"}), headers);
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /email me directly/);
  // Invalid requests cannot consume address quotas; untrusted forwarded
  // addresses cannot create fresh quota buckets on a standalone Node server.
  for (let i = 0; i < 8; i++) {
    assert.equal((await post("{}", { ...headers, "x-forwarded-for": "198.51.100." + i })).status, 400);
  }
  const valid = JSON.stringify({name:"Review",email:"review@example.com",message:"Synthetic review message"});
  for (let i = 0; i < 2; i++) {
    assert.equal((await post(valid, { ...headers, "x-forwarded-for": "198.51.100." + i })).status, 503);
  }
  const limited = await post(valid, { ...headers, "x-forwarded-for": "198.51.100.99" });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "600");
});

test("case studies preserve semantic chapter navigation and evidence boundaries", async () => {
  for (const slug of ["cefa", "ai-job-scraper", "web-ordering-and-payments"]) {
    const html = await (await fetch(origin + "/work/" + slug)).text();
    assert.match(html, /aria-label="Case-study chapters"/);
    assert.match(html, /href="#case-challenge"/);
    assert.match(html, /id="case-visual-evidence" aria-labelledby="case-visual-evidence-title"/);
    assert.match(html, /href="#case-results"/);
    assert.match(html, /id="case-system"/);
    assert.match(html, /class="case-cinema-response/);
    assert.match(html, /WHAT THE EVIDENCE ACTUALLY SUPPORTS/);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  }
  const ce = await (await fetch(origin + "/work/cefa")).text();
  for (const number of ["130", "10", "245"]) assert.match(ce, new RegExp(">"+number+"<"));
  const job = await (await fetch(origin + "/work/ai-job-scraper")).text();
  assert.match(job, /Archived project capture/);
  assert.match(job, /one We Work Remotely RSS feed/);
});

function jsonLd(html) {
  return [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
}

test("search metadata is unique, canonical and source-consistent across all 43 pages", async () => {
  const xml = await (await fetch(origin + "/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map(match => new URL(match[1]));
  assert.equal(urls.length, 43);
  assert.ok(urls.every(url => url.origin === "https://laoni.ng"));
  const titles = new Set(), descriptions = new Set();
  for (const url of urls) {
    const html = await (await fetch(origin + url.pathname)).text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, url.pathname);
    assert.ok(!titles.has(title), title);
    assert.ok(!descriptions.has(description), url.pathname);
    titles.add(title);
    descriptions.add(description);
    // Next normalizes URL serialization (notably a bare origin versus "/").
    // Compare resolved URLs, not raw attribute order or serialization.
    const ogTag = [...html.matchAll(/<meta\b[^>]*>/g)]
      .map(match => match[0])
      .find(tag => /\bproperty="og:url"/.test(tag));
    const ogUrl = ogTag?.match(/\bcontent="([^"]+)"/)?.[1];
    assert.ok(ogUrl, "Missing Open Graph URL: " + url.pathname);
    assert.equal(new URL(ogUrl).href, url.href, url.pathname);
    assert.ok(html.includes('name="twitter:card"'), url.pathname);
    if (url.pathname.startsWith("/work/")) {
      const graph = jsonLd(html).flatMap(item => item["@graph"] ?? []);
      const article = graph.find(item => item["@type"] === "Article");
      const person = graph.find(item => item["@type"] === "Person");
      assert.equal(article?.mainEntityOfPage, url.href);
      assert.equal(article?.author["@id"], person?.["@id"]);
      assert.ok(article?.headline && article?.description, url.pathname);
    }
  }
});

test("professional identity and crawler policy are explicit without invented reviews", async () => {
  const home = await (await fetch(origin)).text();
  const about = await (await fetch(origin + "/about")).text();
  const homeGraph = jsonLd(home).flatMap(item => item["@graph"] ?? []);
  const aboutGraph = jsonLd(about).flatMap(item => item["@graph"] ?? []);
  const person = homeGraph.find(item => item["@type"] === "Person");
  assert.equal(person?.name, "Olawale Emmanuel Olaonipekun");
  assert.equal(aboutGraph.find(item => item["@type"] === "ProfilePage")?.mainEntity["@id"], person["@id"]);
  assert.ok(person.alternateName.includes("Olaonipekun Olawale"));
  const brand = homeGraph.find(item => item["@type"] === "Organization");
  const website = homeGraph.find(item => item["@type"] === "WebSite");
  assert.equal(brand?.name, "Laoni");
  assert.equal(brand?.founder["@id"], person["@id"]);
  assert.equal(website?.publisher["@id"], brand["@id"]);
  assert.equal(website?.url, "https://laoni.ng/");
  assert.match(about, /the AI engineer behind Laoni/);
  // Native fetch may normalize the Host header to the connection URL.
  // Send an explicit HTTP Host header to exercise Next’s host-based rule.
  const old = await new Promise((resolve, reject) => {
    const req = httpGet(origin + "/work/cefa?ref=migration", {
      headers: { Host: "olawaleolaonipekun.vercel.app" },
    }, response => {
      response.resume();
      resolve({ status: response.statusCode, location: response.headers.location });
    });
    req.on("error", reject);
  });
  assert.equal(old.status, 308);
  assert.equal(old.location, "https://laoni.ng/work/cefa?ref=migration");
  const robots = await (await fetch(origin + "/robots.txt")).text();
  assert.match(robots, /User-Agent: OAI-SearchBot/i);
  assert.match(robots, /Disallow: \/api\//i);
  assert.match(robots, /Sitemap: https:\/\//i);
});

test("contact rejects oversized bodies, non-JSON and cross-origin requests without sending mail", async () => {
  const headers = { origin, "content-type": "application/json" };
  const response = await fetch(origin + "/api/contact", {
    method: "POST", headers, body: JSON.stringify({ message: "x".repeat(40000) }),
  });
  assert.equal(response.status, 413);
  const unsupported = await fetch(origin + "/api/contact", {
    method: "POST", headers: { origin, "content-type": "text/plain; application/json" }, body: "{}",
  });
  assert.equal(unsupported.status, 415);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
});

test("all canonical HTML and representative public resources have security headers", async () => {
  for (const path of ["/", "/about", "/work/cefa", "/contact", "/robots.txt", "/sitemap.xml", "/work/headshot.jpg"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(response.headers.get("x-frame-options"), "DENY", path);
    assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/, path);
    assert.match(response.headers.get("permissions-policy") ?? "", /camera=\(\)/, path);
  }
});

test("trusted-address and bounded throttle regression", async () => {
  const { clientAddress, createContactThrottle } = await import("../lib/contact-throttle.ts");
  const forged = new Headers({ "x-forwarded-for": "198.51.100.1", "x-real-ip": "198.51.100.2", "x-vercel-forwarded-for": "198.51.100.3" });
  assert.equal(clientAddress(forged, false), "unknown");
  assert.equal(clientAddress(forged, true), "198.51.100.3");
  assert.equal(clientAddress(new Headers({ "x-vercel-forwarded-for": "invalid" }), true), "unknown");
  let time = 0;
  const limit = createContactThrottle(500, 3, 600000, () => time, 1000);
  for (let i = 0; i < 500; i++) assert.equal(limit("synthetic-" + i), false);
  assert.equal(limit("new-visitor"), false, "A full map must not deny new visitors");
  assert.equal(limit("new-visitor"), false);
  assert.equal(limit("new-visitor"), false);
  assert.equal(limit("new-visitor"), true);
  time = 600001;
  assert.equal(limit("new-visitor"), false);
});

test("rotating addresses cannot reset the independent aggregate provider budget", async () => {
  const { createContactThrottle } = await import("../lib/contact-throttle.ts");
  let time = 0;
  const limit = createContactThrottle(5, 3, 600000, () => time, 30);
  let accepted = 0;
  for (let i = 0; i < 1000; i++) {
    if (!limit("synthetic-" + (i % 6))) accepted++;
  }
  assert.equal(accepted, 30);
  assert.equal(limit("new-visitor"), true);
  time = 600001;
  assert.equal(limit("new-visitor"), false);
});

test("launch discovery schema and preview isolation", async () => {
  const archive = await (await fetch(origin + "/work")).text();
  const graph = jsonLd(archive).flatMap(item => item["@graph"] ?? []);
  const list = graph.find(item => item["@type"] === "ItemList");
  assert.equal(list?.numberOfItems, 17);
  assert.equal(list?.itemListElement.length, 17);
  assert.equal(new Set(list.itemListElement.map(item => item.url)).size, 17);
  const caseGraph = jsonLd(await (await fetch(origin + "/work/cefa")).text()).flatMap(item => item["@graph"] ?? []);
  const crumbs = caseGraph.find(item => item["@type"] === "BreadcrumbList");
  assert.equal(crumbs?.itemListElement.length, 3);
  assert.match(crumbs.itemListElement[2].item, /\/work\/cefa$/);
  const preview = await fetch(origin + "/design-preview");
  assert.match(preview.headers.get("x-robots-tag") ?? "", /noindex/);
  const api = await fetch(origin + "/api/contact", {method:"POST"});
  assert.match(api.headers.get("cache-control") ?? "", /no-store/);
  assert.match(api.headers.get("x-robots-tag") ?? "", /noindex/);
  const home = await fetch(origin);
  assert.doesNotMatch(home.headers.get("content-security-policy") ?? "", /upgrade-insecure-requests/, "HTTP lab must not upgrade asset requests");
});

test("service landing pages connect the brand, evidence and contact path", async () => {
  const services = ["ai-automation", "whatsapp-automation", "crm-sales-automation", "custom-business-software", "ai-agents"];
  const home = await (await fetch(origin)).text();
  const index = await (await fetch(origin + "/services")).text();
  assert.match(home, /href="\/services"/);
  for (const slug of services) {
    const path = "/services/" + slug;
    assert.ok(index.includes('href="' + path + '"'));
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const graph = jsonLd(html).flatMap(item => item["@graph"] ?? []);
    const service = graph.find(item => item["@type"] === "Service");
    const brand = graph.find(item => item["@type"] === "Organization");
    assert.ok(service?.name && service?.description, path);
    assert.equal(service.provider["@id"], brand?.["@id"], path);
    assert.equal(service.url, "https://laoni.ng" + path);
    assert.match(html, /href="\/contact"/);
    const cases = [...new Set([...html.matchAll(/href="(\/work\/[a-z0-9-]+)"/g)].map(match => match[1]))];
    assert.equal(cases.length, 3, path);
    for (const casePath of cases) assert.equal((await fetch(origin + casePath)).status, 200, casePath);
  }
  assert.equal((await fetch(origin + "/services/not-a-service")).status, 404);
});

test("insights are linked, attributable, canonical and grounded in existing services and case studies", async () => {
  const index = await (await fetch(origin + "/insights")).text();
  const home = await (await fetch(origin)).text();
  assert.match(home, /href="\/insights"/);
  for (const slug of ["what-to-automate-first", "whatsapp-automation-for-business", "reliable-ai-agents-for-business", "business-automation-cost", "hire-n8n-automation-engineer"]) {
    const route = "/insights/" + slug;
    assert.ok(index.includes('href="' + route + '"'));
    const response = await fetch(origin + route);
    assert.equal(response.status, 200);
    const html = await response.text();
    const graph = jsonLd(html).flatMap(item => item["@graph"] ?? []);
    const article = graph.find(item => item["@type"] === "Article");
    assert.equal(article?.author["@id"], graph.find(item => item["@type"] === "Person")?.["@id"]);
    assert.equal(article?.mainEntityOfPage, "https://laoni.ng" + route);
    assert.match(html, /href="\/contact"/);
    const links = [...new Set([...html.matchAll(/href="(\/(?:work|services)\/[a-z0-9-]+)"/g)].map(m => m[1]))];
    assert.equal(links.length, 3);
    for (const link of links) assert.equal((await fetch(origin + link)).status, 200);
  }
  assert.equal((await fetch(origin + "/insights/nonexistent")).status, 404);
});

test("service, insights and case links carry context into the canonical contact page", async () => {
  for (const [path, expected] of [["/services/ai-agents", "AI assistants and agents"], ["/insights/whatsapp-automation-for-business", "WhatsApp business automation"], ["/work/cefa", "CEFA cohort platform"], ["/insights/business-automation-cost", "AI workflow automation"], ["/insights/hire-n8n-automation-engineer", "AI workflow automation"]]) {
    const page = await (await fetch(origin + path)).text();
    const destination = "/contact?from=" + encodeURIComponent(path);
    assert.ok(page.includes('href="' + destination + '"'), path);
    const response = await fetch(origin + destination);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes('name="source"') && html.includes('value="' + path + '"'), path);
    assert.ok(html.includes(expected), path);
    assert.match(html, /rel="canonical" href="https:\/\/laoni\.ng\/contact"/);
  }
  const bad = await (await fetch(origin + "/contact?from=" + encodeURIComponent("https://external.invalid/"))).text();
  assert.doesNotMatch(bad, /name="source"/);
  assert.match(bad, /Choose a topic/);
});

test("industry and solution pages have unique canonical content, evidence and contextual conversion paths", async () => {
  const groups = { industries: ["real-estate","hospitality","professional-services","education"], solutions: ["whatsapp-enquiry-routing","crm-lead-follow-up","appointment-reminders"] };
  const home = await (await fetch(origin)).text();
  const xml = await (await fetch(origin + "/sitemap.xml")).text();
  for(const [kind, slugs] of Object.entries(groups)) {
    assert.ok(home.includes('href="/'+kind+'"'));
    const index = await (await fetch(origin+"/"+kind)).text();
    for(const slug of slugs) {
      const path = "/"+kind+"/"+slug;
      assert.ok(index.includes('href="'+path+'"'));
      assert.ok(xml.includes("https://laoni.ng"+path+"</loc>"));
      const response = await fetch(origin+path);
      assert.equal(response.status,200,path);
      const html = await response.text();
      assert.ok(html.includes("Relevant project evidence"));
      assert.match(html,/href="\/work\/[a-z0-9-]+"/);
      assert.match(html,/href="\/services\/[a-z0-9-]+"/);
      assert.match(html,/"@type":"Service"/);
      const dest = "/contact?from="+encodeURIComponent(path);
      assert.ok(html.includes('href="'+dest+'"'),path);
      const contact = await (await fetch(origin+dest)).text();
      assert.ok(contact.includes('name="source"') && contact.includes('value="'+path+'"'),path);
    }
    assert.equal((await fetch(origin+"/"+kind+"/invalid-slug")).status,404);
  }
});
