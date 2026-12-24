import { pathToFileURL } from "node:url";

const ROOT = "https://laoni.ng";
export const REQUIRED = ["/", "/about", "/services", "/contact", "/work", "/resume", "/insights", "/industries", "/solutions"];
const MINIMUM_PAGES = 41;
const MAX_PAGES = 150;
const CONCURRENCY = 4;

function tags(html, name) {
  return [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(match => {
    const attrs = {};
    for (const m of match[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4];
    }
    return attrs;
  });
}

function verifyHtml(url, body, headers) {
  const canonicals = tags(body, "link").filter(a => a.rel?.toLowerCase().split(/\s+/).includes("canonical"));
  if (canonicals.length !== 1 || new URL(canonicals[0].href).href !== url.href) throw Error("Incorrect canonical URL");
  const robots = tags(body, "meta").filter(a => ["robots", "googlebot", "bingbot", "oai-searchbot"].includes(a.name?.toLowerCase()));
  const blocked = s => /(?:^|[\s,:;])(?:noindex|none)(?:$|[\s,;])/i.test(s ?? "");
  if (robots.some(a => blocked(a.content)) || blocked(headers.get("x-robots-tag"))) throw Error("Public page contains a noindex directive");
  if (!/<h1[\s>]/i.test(body)) throw Error("Missing page heading");
  if (!/<title>[^<]+<\/title>/i.test(body)) throw Error("Missing page title");
  if (!tags(body, "meta").some(a => a.name?.toLowerCase() === "description" && a.content?.trim())) throw Error("Missing meta description");
}

function parseSitemap(body) {
  if (!/<urlset[\s>]/i.test(body)) throw Error("Expected a URL sitemap");
  const urls = [...body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(m => new URL(m[1]));
  if (urls.length < MINIMUM_PAGES || urls.length > MAX_PAGES) throw Error("Unexpected sitemap count: " + urls.length);
  for (const url of urls) {
    if (url.origin !== ROOT || url.username || url.password || url.search || url.hash || !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(url.pathname) || /^\/(?:api|design-preview)(?:\/|$)/.test(url.pathname)) throw Error("Unexpected sitemap URL");
  }
  if (new Set(urls.map(url => url.href)).size !== urls.length) throw Error("Duplicate sitemap URL");
  for (const path of REQUIRED) if (!urls.some(url => url.pathname === path)) throw Error("Missing sitemap page " + path);
  return urls;
}

function verifyRobots(body) {
  const lines = body.split(/\r?\n/).map(line => line.split("#")[0].trim()).filter(Boolean);
  if (!lines.some(l => /^sitemap:\s*https:\/\/laoni\.ng\/sitemap\.xml$/i.test(l))) throw Error("Canonical sitemap missing from robots.txt");
  // Conservative guard: a blanket block in any group warrants review.
  if (lines.some(l => /^disallow:\s*\/(?:\*)?$/i.test(l))) throw Error("Blanket crawler block requires review");
}

export async function checkPortfolio(fetcher = fetch) {
  const failures = [];
  let sitemapCount = 0, checked = 0;
  async function get(path) {
    const url = new URL(path, ROOT);
    const res = await fetcher(url, { redirect: "manual", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "LaoniPortfolioHealth/2.0" } });
    if (res.status !== 200) throw Error("HTTP " + res.status);
    return { url, body: await res.text(), headers: res.headers };
  }
  async function verify(path, check) {
    checked++;
    try { return await check(await get(path)); }
    catch (error) { failures.push({ path, reason: error instanceof Error ? error.message : "Request failed" }); }
  }
  await verify("/robots.txt", ({body}) => verifyRobots(body));
  const urls = await verify("/sitemap.xml", ({body}) => parseSitemap(body));
  sitemapCount = urls?.length ?? 0;
  const pages = urls?.map(url => url.pathname) ?? REQUIRED;
  for (let i = 0; i < pages.length; i += CONCURRENCY) {
    await Promise.all(pages.slice(i, i + CONCURRENCY).map(path => verify(path, ({url, body, headers}) => verifyHtml(url, body, headers))));
  }
  failures.sort((a,b) => a.path.localeCompare(b.path));
  return { ok: failures.length === 0, checked, sitemapCount, failures };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await checkPortfolio();
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exitCode = 1;
}
