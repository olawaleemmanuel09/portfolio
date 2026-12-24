import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const origin = "https://laoni.ng";
export const key = "5c7c30b44b9756da71eec406e926bc2c";
export const keyLocation = origin + "/" + key + ".txt";

export function parseSitemap(xml) {
  const urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => {
    const u = new URL(m[1].replaceAll("&amp;", "&"));
    if (u.origin !== origin || u.search || u.hash || u.username || u.password ||
      !/^\/(?:about\/?|contact\/?|resume\/?|(?:services|work|insights|industries|solutions)(?:\/[a-z0-9-]+)?\/?)?$/.test(u.pathname)) {
      throw new Error("Unexpected sitemap URL: " + u.href);
    }
    return u.href;
  });
  if (!urls.length || urls.length > 1000) throw new Error("Unexpected sitemap size");
  return [...new Set(urls)];
}

export function selectUrls(urls, files, all = false) {
  if (all || files.some(f => f === "public/" + key + ".txt" ||
      /^(components\/|lib\/seo\.ts$|lib\/site\.ts$|app\/layout\.tsx$|app\/globals\.css$|next\.config\.|app\/sitemap\.ts$)/.test(f))) return urls;
  const prefixes = new Set();
  for (const f of files) {
    if (/^app\/(page\.tsx|design-preview\/)/.test(f)) prefixes.add("/");
    for (const route of ["about", "contact", "resume", "services", "work", "insights", "industries", "solutions"]) {
      if (f.startsWith("app/" + route + "/")) prefixes.add("/" + route);
    }
    if (/^lib\/data\//.test(f) || /^public\/work\//.test(f)) {
      prefixes.add("/"); prefixes.add("/work"); prefixes.add("/services"); prefixes.add("/insights"); prefixes.add("/industries"); prefixes.add("/solutions");
    }
  }
  return urls.filter(value => {
    const path = new URL(value).pathname.replace(/\/$/, "") || "/";
    return [...prefixes].some(prefix => path === prefix || (prefix !== "/" && path.startsWith(prefix + "/")));
  });
}

export async function submit({ files = [], all = false, fetcher = fetch } = {}) {
  const request = (url, options = {}) => fetcher(url, { redirect: "error", signal: AbortSignal.timeout(20000), ...options });
  const keyRes = await request(keyLocation);
  if (!keyRes.ok || (await keyRes.text()).trim() !== key) throw new Error("Production key is not available");
  const siteRes = await request(origin + "/sitemap.xml");
  if (!siteRes.ok) throw new Error("Production sitemap failed: " + siteRes.status);
  const urlList = selectUrls(parseSitemap(await siteRes.text()), files, all);
  if (!urlList.length) return { submitted: 0 };
  const res = await request("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "laoni.ng", key, keyLocation, urlList }),
  });
  if (![200, 202].includes(res.status)) throw new Error("IndexNow rejected submission: HTTP " + res.status);
  return { submitted: urlList.length, status: res.status };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = process.argv.includes("--all");
  const files = all ? [] : execFileSync("git", ["diff", "--name-only", "HEAD^", "HEAD"], { encoding: "utf8" }).split(/\r?\n/).filter(Boolean);
  if (!all && !files.some(f => /^(app\/|components\/|lib\/|public\/|next\.config\.)/.test(f))) {
    console.log("No public site changes; skipping IndexNow.");
  } else {
    console.log(await submit({ files, all }));
  }
}
