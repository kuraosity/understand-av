# Understand AV v0.3.0 | Setup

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

## Google Privacy & Messaging

V0.3.0 uses Google as the sole advertising consent manager. The old analytics-only custom preference is retired. GA4 remains off, including if old UAV_ANALYTICS settings remain in Netlify. The publisher ID ca-pub-4028590679673254 was read from the owner's AdSense dashboard screenshot. Verify it against the actual account before activation. The verification meta tag and ads.txt are present; they do not load third-party scripts.

Upload all nine files in the GitHub update archive to the repository root on main. Test the deployed /privacy/, /cookies/ and /ads.txt routes. Before activation review the privacy notice, vendor settings, account identity, and applicable legal obligations. Check that Auto ads are off in the AdSense account and no manual ad units are configured. Publish the two Google messages in Privacy & messaging once the new disclosures are live. Set UAV_GOOGLE_CMP=enabled in Netlify's production environment and rebuild. The Google AdSense tag will load only on https://understandav.com from production builds. Google controls consent and ad serving. Removing the variable and rebuilding disables tag loading. The site retains staging noindex by default. The consent message may depend on site approval and Google serving status.

Test from separate incognito sessions using:
- https://understandav.com/?fc=alwaysshow&fctype=gdpr
- https://understandav.com/?fc=alwaysshow&fctype=ccpa
- https://understandav.com/?fc=alwaysshow&fctype=usnat

Verify acceptance, rejection, manage options, Google's footer revocation and US opt-out links, resulting browser requests and storage, refresh, mobile behavior and actual consent signals. Check vendor list and Global Privacy Control handling. Do not enable ads or analytics until this works. Publishing a CMP message alone does not install the AdSense tag. If Google does not serve messages before approval, investigate the account status and do not claim that consent is functioning. Google handles regional consent links; these must be confirmed on the deployed site. The standalone preview is offline and shows policies only.

Build and smoke tests: npm run build; node preview.mjs. Optional Python Playwright test: CHROME=/path/to/chromium python consent-test.py. All Google requests are intercepted during the local tests. No actual Google CMP behavior is covered.

Official references
- https://support.google.com/adsense/answer/10924669
- https://support.google.com/adsense/answer/10959060
- https://support.google.com/adsense/answer/1348695
- https://support.google.com/adsense/answer/12171612
