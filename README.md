# Portfolio — Olawale Emmanuel Olaonipekun

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, GSAP, Lenis.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

## Security notes

- `.env.local` holds the Resend key and is covered by `.gitignore` (`.env*`).
  It must never be committed.
- The contact endpoint checks the request origin, requires a JSON content type,
  applies a best-effort per-instance limit of three messages per IP per ten minutes, strips control characters
  from every field, and never returns the provider's error text to the browser.
- Security headers, including a content security policy, are set in
  `next.config.ts` and apply to every route.
- `poweredByHeader` is off, so the stack is not advertised in responses.

On serverless hosting the in-memory limit resets on cold starts and is independent per instance. Configure a shared platform rate limit before relying on a global quota.

## Make the contact form send

Three steps, about five minutes. Until they are done the form tells visitors to
email you directly rather than failing silently.

1. Sign up at resend.com with the address you want enquiries to arrive at.
   Free tier sends 100 emails a day, which is far more than a portfolio needs.
2. Create an API key: Resend dashboard, API Keys, Create.
3. Add two environment variables.

   Locally, create `.env.local`:
   ```
   RESEND_API_KEY=re_your_key_here
   CONTACT_TO=olawaleemmanuel100@gmail.com
   ```

   On Vercel: Project, Settings, Environment Variables. Add the same two, then
   redeploy. Environment variables are only read at build and request time, so
   an existing deployment will not pick them up until it is redeployed.

### The one gotcha

Without your own domain, Resend only lets you send **to the address you
registered with**. That is fine here, since every message goes to you. When you
buy a domain, verify it in Resend and set `CONTACT_FROM` to an address on it.

### Checking it works

Submit the form on your own site. The message arrives from
`onboarding@resend.dev` with the sender's address set as reply-to, so hitting
reply goes straight back to them. If nothing arrives, check the Vercel function
logs: every failure path logs a line beginning `[contact]`.

## Where things are

- `app/globals.css` — tokens, type scale, motion. Type classes carry no
  layout: measure is set at the point of use with `measure-read` and
  `measure-wide`.
- `app/fonts/Archivo-var.woff2` — variable font, weight 100–900, width 62–125
- `lib/data/projects.ts` — every project. Add or edit projects here, never in
  components.
- `components/sections/` — page sections
- `components/motion/` — SmoothScroll (Lenis + GSAP), Reveal, MaskLines,
  Parallax, PageTransition
- `lib/animations/` — `useReveal` (enter once) and `useActive` (active while in
  the middle band of the viewport, which is what drives the work list on mobile)

## Search and sharing

Set `SITE_URL` to the public production origin before building to generate canonical URLs, the sitemap and social image links for that domain. It defaults to https://laoni.ng. The previous Vercel hostname redirects to the canonical domain.

## Analytics and search measurement

Vercel Web Analytics is enabled for the portfolio. The production-only integration accepts aggregate page views on `https://laoni.ng`, excludes previews and internal routes, and strips query strings and fragments. No custom events or contact-form contents are sent to analytics. The existing Hobby plan has a shared capped events allowance; no paid add-ons are required for this setup.

Review the previous 7 and 28 days in Vercel Analytics (production environment, canonical hostname), Google Search Console and Bing Webmaster Tools. Track visitors, top landing pages, referral sources, search impressions, clicks, click-through rate, indexed pages and actual verified enquiries from the contact inbox separately. Contact-page traffic measures interest, not completed enquiries. Record missing data as unavailable rather than zero. AI citation data is available only when the relevant search platform reports it; do not infer citation counts from crawler access or IndexNow acceptance.


## Production maintenance

Run `node --test tests/public-health.test.mjs` for the monitor's offline regression tests, then `node scripts/check-public-health.mjs` for the read-only live audit. The monitor checks canonical URL, title, description, heading, noindex directives, sitemap contents and the robots sitemap declaration across every public sitemap URL. It expects at least 41 public pages (the December 2026 launch baseline); change the threshold deliberately if pages are intentionally retired. It never submits contact forms or requests external sitemap origins.

The **Public portfolio health** GitHub workflow is configured for daily checks at 06:17 UTC (07:17 Lagos time) once merged to the default branch, with manual runs from Actions. GitHub can delay scheduled runs; treat this as a daily audit, not an immediate incident alert or external uptime SLA. A failed run reports the affected route and reason. Check the Actions run and configure account-level failure notifications if desired. No extra secrets, runtime dependencies, or paid monitoring service are needed.

### Release checklist

- Before merging UI changes: check the Vercel preview (including mobile form behavior), test the intended routes, and verify public evidence and customer privacy.
- After a production release: run the production health workflow; confirm the canonical site, sitemap and direct enquiry link. Run a clearly labelled test submission only when authorized, then verify delivery in the owner inbox. A successful GET does not certify mail delivery.
- Weekly: review search performance and actual qualified enquiries using the respective owner dashboards. Keep private analytics and contact records outside public repository commits.
- Monthly: review public project descriptions, statistics, client permission and evidence dates. Update CEFA metrics from a verified source, not from assumptions. Review dependencies and unresolved deployment issues.
- If a failure occurs: inspect the affected path and Vercel logs, reproduce on production, and compare with the previous deployment. Use the Vercel rollback procedure only after verifying the target and receiving appropriate release authorization. Do not alter DNS or disable crawler/preview protection as a shortcut.

## Deploying

Push to GitHub, import the repo on Vercel, add the two environment variables,
deploy. Use Vercel as the production host. Do not publish a second indexable copy of the portfolio.
