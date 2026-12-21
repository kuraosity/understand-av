# Understand AV 1.0.0

Independent Kuraosity publication for event planners and technicians. Node 24, Astro, Netlify. Run npm ci and npm run build. Publish dist. Run node preview.mjs after a local nonproduction build for the single-file offline edition. Keep that file out of Git. Use npm run dev to edit locally.

Production pages allow indexing when Netlify CONTEXT is production unless PUBLIC_LAUNCH is no. All other builds and the 404 are noindex. The production sitemap lives at /sitemap.xml. Confirm your production primary host is https://understandav.com.

UAV_GOOGLE_CMP must equal enabled at production build time for choices.js to request the Google AdSense loader on the primary origin. Google controls regional messages and Auto ads through your dashboard. This build has no GA4 tag, ad slots or custom consent dialog. Do not turn on Auto ads until consent and opt-out controls have been tested. Run CHROME=/path/to/chromium python consent-test.py with Python Playwright installed to check the loader under interception. This cannot validate Google's responses or legal compliance.

To publish another guide copy a Markdown file under src/guides. Use a unique ID and slug, ISO date, category and label, descriptive title and summary, relevant reference and related slugs. Set featured false, draft true until reviewed. Optional flow uses three short terms separated by spaced slashes. Verify dates, technical instructions, references and disclosures before publishing.
