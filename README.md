# Understand AV v0.1.0 | Setup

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

## Measurement later

Ads and analytics are absent. Before adding GA4, review applicable notices and consent requirements. Plan default-off optional tracking, a clear refusal option and withdrawal controls. Test accept, refuse, reload and withdrawal with network and storage inspection. Verify no duplicate tags and no personal information in events. Review ad consent separately before AdSense. This release has no consent banner or advertising integration.
