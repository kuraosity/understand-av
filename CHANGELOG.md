# Understand AV v0.2.0 | Privacy release

Based on the original 28-file source archive. Added Privacy settings across the site, a conditional GA4 loader, a revised privacy notice, no-referrer policy, an interactive offline demo and browser tests. No Google ID, advertising or production indexing enabled in the default build.

Verified both the default build and a production configuration using a dummy ID. All 20 pages passed the static checks. Chromium tests covered the offline demo, inactive controls and GPC across the site, rejection and reload, consent and mock tag loading, withdrawal across tabs, simulated cookie removal, expired and invalid choices and unavailable local storage. No live GA4, hosting, legal or AdSense certification testing.

For the GitHub update archive, extract and upload all contents together from inside the extracted folder to the repository root on main. Confirm the src/pages and public paths. The existing six Markdown files and images remain untouched. After Netlify deploys check the footer and /privacy/ in a private window.
