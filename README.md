# Understand AV v0.2.0 | Setup

## Local review

Open the separate Preview HTML in Chrome. For the real site, use Node 24 in the extracted GitHub package root. Run `npm ci`, then `npm run dev`. Run `npm run build` for checked static output in dist. Run `node preview.mjs` after a build to regenerate the offline file. Keep preview.html out of Git. The included graphics are prebuilt. Optional regeneration with art.mjs uses sharp from the installed Astro dependencies.

## GitHub and Netlify

1. Create a private empty repository named understand-av. Extract the GitHub archive. Commit its contents including dotfiles and package-lock.json to main, with package.json at the repository root. Keep credentials out of Git.
2. Import that repository into Netlify. Select main, use npm run build and publish dist. The included netlify.toml sets these defaults. Leave PUBLIC_LAUNCH unset for staging. The Deploy ZIP contains the prebuilt staging output for an optional manual deploy. Use the repository for ongoing updates.
3. Check the temporary URL, images, menu, search, real 404 response and mobile browser behavior. Noindex discourages indexing but does not restrict access. Use access controls if staging must be private.
4. Before launch review all six articles, references, publication dates, brand rights, public email, editorial disclosure, terms and privacy notice. Confirm current hosting, logging, retention and any Cloudflare cookies. Verify the deployed network requests and storage in a fresh browser.
5. Add understandav.com and www to Netlify, choosing the apex as primary. Keep Cloudflare authoritative. Export existing DNS records before editing. Use the domain-specific targets shown by Netlify, initially DNS-only for web records. Preserve mail and verification records. Check HTTPS and single-host redirects before changing indexing.
6. Set PUBLIC_LAUNCH=yes only for the production build when approved. Rebuild from source. Verify the public HTML no longer contains noindex, staging remains excluded, and /sitemap.xml and /robots.txt resolve. Verify Search Console ownership and submit the sitemap. To roll back restore the prior Netlify deploy.

## Publish

Duplicate a Markdown file in src/guides. Set a unique ID, descriptive slug, valid date, category key and label, byline, credit, source URL, two related slugs and draft flag. Keep one featured guide. A new category needs a matching public WebP. Check the featured story, categories and links after rebuilding. Each category needs published content. Do not put sensitive material in drafts.

## Privacy release

This build has analytics off unless BOTH UAV_ANALYTICS=enabled and UAV_GA_ID=your actual GA4 measurement ID are supplied at build time in Netlify production (CONTEXT=production). Only the exact HTTPS origin https://understandav.com can activate it. The indexing flag PUBLIC_LAUNCH is independent. Do not add any extra Google snippet. To disable, remove UAV_ANALYTICS and rebuild. The offline file demonstrates the choices without loading Google.

Before activation, verify the live domain and inspect cookies and storage from the deployed host. Confirm the operator, vendor handling, applicable regions, retention periods, privacy rights and opt-out channels. Review the notice and provider settings with counsel as needed. Configure GA4 retention, review data sharing, turn off unwanted enhanced measurement and advertising features. Never place private information in URLs. Review the policy whenever data use changes and change the preference key version to invalidate earlier choices.

With a test property, check a fresh browser before choosing, after rejection, after acceptance and after withdrawal. Check browser Network for Google tag and collection requests. Expect none before consent or on rejection. Check cookies, expiry, cross-tab behavior, repeat visits and GA4 DebugView or Realtime after voluntary acceptance. Confirm withdrawal suppresses further collection after reload. Check the Netlify address separately. No ad scripts are included. Review Google-certified CMP requirements before adding AdSense.

Run npm run build and node preview.mjs. For optional local tests install Python Playwright and Chromium and run python consent-test.py from the project root. The test intercepts public requests locally. It uses a simulated tag and does not verify Google's own behavior.

References
- https://developers.google.com/tag-platform/security/concepts/consent-mode
- https://support.google.com/analytics/answer/11397207
- https://support.google.com/adsense/answer/13554116
