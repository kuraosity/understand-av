# Understand AV 1.2.0

Independent Kuraosity publication for event planners and technicians. Node 24, Astro, Netlify. Run npm ci, npm run build and npm test. Netlify publishes dist. Run node preview.mjs after a local nonproduction build to create a single-file offline edition. Keep preview.html out of Git.

Production pages allow indexing when Netlify CONTEXT is production unless PUBLIC_LAUNCH=no. All other builds and the 404 are noindex. The production sitemap lives at /sitemap.xml and only lists canonical public URLs. The primary origin is https://understandav.com.

UAV_GOOGLE_CMP=enabled enables the guarded advertising loader in the page head. Google manages regional advertising messages and Auto ads. Netlify serves a cross-origin-compatible Referrer-Policy. Analytics uses the single existing GA4 measurement ID G-RET23VR5ZG. Analytics is available only on the canonical production origin unless UAV_ANALYTICS=disabled. Enable Google's consent mode for advertising and analytics in the European regulations settings and verify both published messages. Google controls analytics permission where applicable. Only an explicit not-applicable response permits the small local opt-in. Missing or unconfigured signals leave Analytics off. The footer lets visitors check or restrict tracking. Declining or withdrawing disables GA4. There are no manual ad slots. Keep Auto ads off during the AdSense review and until advertising consent and opt-out functionality are verified. Do not install the separate GTM container.

Run npm test for simulated consent and local search tests following a build. Run CHROME=/path/to/chromium python consent-test.py with Python Playwright for browser integration tests under interception. These tests do not validate Google's live responses or establish legal compliance.

## Publishing
src/lib/topics.ts owns the public topic routes and pillar guide assignments. src/lib/content.ts validates guide metadata and composes category and related lists. Search fetches one local JSON index only when opened. No search query is sent to a search service.

Copy a Markdown file under src/guides. Use a unique ID and slug, quoted ISO publication date, stable category and label, descriptive title and summary, source URL, two or more relevant related slugs (where useful), and explicit draft/featured/ads flags. Set draft=true until reviewed. An optional quoted updated date should reflect a substantive revision. Exactly one published guide is featured. Optional flow uses three short terms separated by spaced slashes. Do not publish empty category pages, fabricated dates, or unverified sources.

Preserve existing article URLs. When adding many pages, implement pagination with crawlable links before lists become unwieldy. Future tools and venue resources should have dedicated routes and published, useful content, with stable IDs separate from the article collection.
