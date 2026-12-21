# 1.0.0 | December 21, 2026

18 guides across six topics, production indexing, local full-text search, revised navigation and editorial pages. Existing Google loader and ads.txt retained.

# Understand AV V0.3.0 | Google consent preparation

Adds a dedicated cookie policy, expanded privacy disclosures, publisher verification meta tag and ads.txt. Removes the custom analytics banner and replaces its loader with a production-only, opt-in AdSense tag. Default Google tag and GA4 are disabled. No ad units or paid services added. No article changes. The legacy analytics preference is cleared without altering third-party consent cookies.

Checks: 21 static pages passed. Browser tests intercepted the Google script and verified the default-disabled state, activation only on the exact primary domain, inactive Netlify origin, policy navigation and legacy preference cleanup. Tests did not measure actual Google consent, advertising, approval, vendor behavior or legal compliance. Live Google messages must be published and tested separately. The offline preview is for policy review and does not display Google messages.

Verify the publisher ID and disabling Auto ads directly in AdSense before setting UAV_GOOGLE_CMP=enabled.
