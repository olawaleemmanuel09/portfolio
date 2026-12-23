# Portfolio conversion and availability monitoring

This milestone is independent of LeadReach. It does not change DNS, enable Vercel Web Analytics, or require external tracking services.

## Enquiry outcomes

Vercel runtime logs contain a fixed JSON metric prefixed with [portfolio-metric]. Filter for this marker in the portfolio project's Logs view and group by source (contact or assessment) and outcome (accepted, provider_rejected, provider_unreachable, not_configured). Accepted means an actual successful Resend API response, not guaranteed inbox delivery or a unique prospect. Honeypot requests and validation failures do not report accepted events. Only validated, throttle-admitted attempts are counted. There are no email addresses, names, answers, IP addresses or URL parameters in the custom metric. Source is a client-supplied category for approximate attribution, not an authenticated identity. No new tracking cookie or public endpoint is introduced.

Use accepted / total recorded outcomes as a delivery acceptance rate (not visitor-to-lead conversion). Check Resend delivery separately. Because Vercel log retention depends on the plan, export only aggregate counts if needed; do not treat logs as a permanent CRM.

## Site availability and crawler health

The workflow public-portfolio-health.yml performs daily read-only checks of the homepage, about, services, contact, work, robots and sitemap. It requires TLS, HTTP 200, canonical pages, visible headings, no noindex response and a sitemap containing at least the original 28 canonical URLs. The 28-page minimum prevents false failures during the transition to 33 pages. It fails the run with route-level diagnostics. It runs at 07:17 UTC (08:17 WAT) after merging to the default branch; manually run from Actions at any time. GitHub Actions notification behavior depends on account/repository notification settings. This is daily monitoring, not instantaneous uptime alerting, and uses runner minutes under the existing GitHub plan. No contact submission or email is sent by the monitor.

Local test: node --test tests/public-health.test.mjs

## Traffic analytics activation gate

The Vercel dashboard currently reports Web Analytics disabled. Before enabling it, confirm team plan, commercial-use suitability, costs and domain health. Vercel's current docs say Hobby has a capped allowance without custom events; Pro analytics events are usage-priced. Use official privacy configuration and avoid sensitive URL parameters, referrers or custom event payloads. After activation, compare page views to accepted enquiry events over the same interval; report an approximate ratio, not a user-level funnel. Current milestone deliberately does not activate usage-priced services.

References:
- https://vercel.com/docs/analytics/quickstart
- https://vercel.com/docs/analytics/privacy-policy
- https://vercel.com/docs/analytics/limits-and-pricing

## Release gates

Check GitHub CI and Vercel preview. Fix DNS validation, verify canonical production routes, then merge the portfolio PR and verify its production deployment. Perform an owner-controlled synthetic contact test only when explicitly approved, and confirm the provider and inbox results. Do not count synthetic messages as customer leads.
