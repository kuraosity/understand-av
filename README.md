# Understand AV 1.5.0

Independent Kuraosity publication for event planners and technicians. Node 24, Astro, Netlify. Run npm ci, npm run build and npm test. Netlify publishes dist. Run node preview.mjs after a local nonproduction build to create a single-file offline edition. Keep preview.html out of Git.

Production pages allow indexing when Netlify CONTEXT is production unless PUBLIC_LAUNCH=no. All other builds and the 404 are noindex. The production sitemap lives at /sitemap.xml and only lists canonical public URLs. The primary origin is https://understandav.com.

UAV_GOOGLE_CMP=enabled enables the guarded advertising loader in the page head. Google manages regional advertising messages and Auto ads. Netlify serves a cross-origin-compatible Referrer-Policy. Analytics uses the single existing GA4 measurement ID G-RET23VR5ZG. Analytics is available only on the canonical production origin unless UAV_ANALYTICS=disabled. Enable Google's consent mode for advertising and analytics in the European regulations settings and verify both published messages. Google controls analytics permission where applicable. Only an explicit not-applicable response permits the small local opt-in. Missing or unconfigured signals leave Analytics off. The footer lets visitors check or restrict tracking. Declining or withdrawing disables GA4. There are no manual ad slots. Keep Auto ads off during the AdSense review and until advertising consent and opt-out functionality are verified. Do not install the separate GTM container.

Run npm test for simulated consent and local search tests following a build. Run CHROME=/path/to/chromium python consent-test.py with Python Playwright for browser integration tests under interception. These tests do not validate Google's live responses or establish legal compliance.

## Publishing
src/lib/topics.ts owns the public topic routes and pillar guide assignments. src/lib/content.ts validates guide metadata and composes category and related lists. Search fetches one local JSON index only when opened. No search query is sent to a search service.

Copy a Markdown file under src/guides. Use a unique ID and slug, quoted ISO publication date, stable category and label, descriptive title and summary, source URL, two or more relevant related slugs (where useful), and explicit draft/featured/ads flags. Set draft=true until reviewed. An optional quoted updated date should reflect a substantive revision. Exactly one published guide is featured. Provide a unique 1280 by 720 WebP at public/SLUG-cover.webp before publishing. Do not publish empty category pages, fabricated dates, or unverified sources.

Preserve existing article URLs. When adding many pages, implement pagination with crawlable links before lists become unwieldy. Future tools and venue resources should have dedicated routes and published, useful content, with stable IDs separate from the article collection.

## Cover artwork
All 30 article covers are original vector compositions authored for Understand AV with code assistance in covers.mjs, rendered with sharp. No stock images, venue photographs or third-party product artwork are included in the covers. Files use the guide slug plus -cover.webp. The committed WebP files are used directly by Astro. Node and sharp are needed only to regenerate the artwork with node covers.mjs. Review new illustrations at thumbnail and full size.

## Headline style
Use publication title case for guide titles. Capitalize the first and last words, nouns, pronouns, adjectives, verbs (including Is and Do), adverbs and major words in hyphenated compounds. Lowercase articles, coordinating conjunctions, short prepositions, infinitive to and vs. in the middle. Preserve technical spelling and acronyms. Use sentence case for instructional subheadings. Set the title once in the guide metadata. Keep published slugs stable.

## Editorial release 08

Use the Oxford comma throughout site copy. Cite technical claims near the relevant passage using the original source. Clearly distinguish worked examples from equipment specifications and venue requirements. Recheck claims when hardware, firmware, or regional rules change.

Build with Node 24 and npm ci, npm run build, npm test, and node preview.mjs. Run workshop-test.py with Python Playwright and CHROME set to Chromium. The five workshops are local exercises. They do not save inputs.

## Release 09
Open the Audio category to access the five new exercises. The silent fader model assumes unity sends, a fixed input, and no additional processing. The seat model calculates a horizontal angle only. The other three exercises use fictional rehearsal situations. All five work locally and save no answers. Run audio-test.py and workshop-test.py after regenerating preview.html. The standalone preview excludes live advertising and analytics.

## Release 10
The Video category links to six new local workshops. Verify the example signal formats and lens limits against the selected hardware before use. The aspect ratio preview uses a centered fit or fill on a 1920 × 1080 canvas. The delay tool uses the recording capture rate. Run video-test.py alongside audio-test.py and workshop-test.py after rebuilding the offline preview.

## Release 11
Lighting and Production link to five new workshops. The swatches, wall drawing, and stage layout are illustrative. Fixture spacing is a preliminary estimate. The shift handoff uses page memory only. Run stage-test.py along with audio-test.py, video-test.py, and workshop-test.py after building the preview. Set CHROME to the path of a local Chromium executable.

## Release 12
The Event Planning category links to seven planning worksheets plus the existing conference brief. Examples use fictional USD amounts with a flat labor rate. The worksheets do not save or send inputs. Test with planning-test.py after generating the preview, then run stage-test.py, audio-test.py, video-test.py, and workshop-test.py with CHROME set to the local browser executable.

## Release 13
See RELEASE-13.md for editorial findings and live checks. After generating the preview, run fundamentals-test.py with the existing workshop tests. The searchable glossary enhances a static list, so keep the first unordered list in av-glossary.md reserved for terms.
