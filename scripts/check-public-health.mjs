import { pathToFileURL } from "node:url";

const ROOT = "https://laoni.ng";
const required = ["/", "/about", "/services", "/contact", "/work", "/robots.txt", "/sitemap.xml"];

export async function checkPortfolio(fetcher = fetch) {
  const failures = [];
  let sitemapCount = 0;
  for (const path of required) {
    try {
      const url = new URL(path, ROOT);
      const res = await fetcher(url, { redirect: "manual", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "LaoniPortfolioHealth/1.0" } });
      if (res.status !== 200) throw Error("HTTP " + res.status);
      const body = await res.text();
      if (path === "/robots.txt") {
        if (!body.includes("https://laoni.ng/sitemap.xml")) throw Error("Canonical sitemap missing");
      } else if (path === "/sitemap.xml") {
        const locations = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
        sitemapCount = locations.length;
        if (locations.length < 28 || locations.some(loc => loc.origin !== ROOT) || new Set(locations.map(loc => loc.href)).size !== locations.length) throw Error("Invalid sitemap URLs");
        for (const page of required.slice(0, 5)) {
          if (!locations.some(loc => loc.pathname === page)) throw Error("Missing sitemap page " + page);
        }
      } else {
        const canonical = body.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
        if (!canonical || new URL(canonical).href !== url.href) throw Error("Incorrect canonical URL");
        if (/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(body) || /noindex/i.test(res.headers.get("x-robots-tag") ?? "")) throw Error("Public page blocked from indexing");
        if (!/<h1[\s>]/i.test(body)) throw Error("Missing page heading");
      }
    } catch (error) {
      failures.push({ path, reason: error instanceof Error ? error.message : "Request failed" });
    }
  }
  return { ok: failures.length === 0, checked: required.length, sitemapCount, failures };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await checkPortfolio();
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exitCode = 1;
}
