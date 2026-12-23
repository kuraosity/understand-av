# UnderstandAV 13 · Editorial and launch review

December 22, 2026 | Private Astro build

## Recommendation

Finish the production checks below before turning on ad placements. The review covers the local package. It does not establish AdSense approval, search rankings, legal compliance, or the configuration of the live account.

## What passed

- The build checked 45 HTML files, including the 404 page. All 44 public URLs were reachable through internal links. Unique titles, descriptions, canonical URLs, Article schema associations, local file targets, search records, and article covers passed the existing checks. The sitemap uses the public URLs.
- All 30 guide bodies include contextual links and external references. Counting Markdown links to other guides yielded 104 links. Every guide now receives at least one contextual link.
- The source review sampled the destination of each primary reference. Four returned an error or a challenge page during retrieval. The stage plot, AV introduction, feedback, and IMAG guides now point to Musicians Institute, Yamaha, Shure, and Ross Video resources. This check did not validate every sentence, external hyperlink, or current equipment specification.
- All 30 workshops passed desktop and mobile Chromium tests. The glossary lists 26 terms even without JavaScript on the generated Astro page. Search and filtering run locally. The single-file preview requires JavaScript.
- Production simulations covered both consent service settings. Intercepted requests tested site behavior without contacting live Google services. The preview intentionally omits those scripts.

## Before release

1. Confirm that Kuraosity is still the correct publisher identity, that the contact inbox is monitored, and that the published privacy and editorial policies reflect actual operations. Review any relevant commercial relationships. Review the most consequential technical claims with a qualified practitioner. Keep the educational exercises separate from site-specific safety approval.
2. Verify the production deployment environment. Production indexing requires CONTEXT=production and PUBLIC_LAUNCH other than no. Check that canonical URLs resolve to the preferred HTTPS origin. Inspect the live robots.txt, sitemap.xml, and ads.txt. Submit the sitemap and inspect representative guide pages in Search Console. Publish the Astro build through the existing site workflow. Do not publish the standalone HTML preview.
3. Check the publisher ID against AdSense. The ads field in guide metadata is not an Auto ads exclusion. The production CMP flag can load Google's publisher script. Confirm actual Auto ads settings and exclusions in the account. Inspect placements near calculators, filters, downloads, navigation, and form controls on a phone before enabling ads. Keep interactive areas free of obstructive or misleading placements.
4. Check the live consent messages, advertising choices, regional opt-outs, and analytics requests in fresh sessions. Test acceptance, refusal, and withdrawal. Check that typed worksheet values never appear in analytics or advertising requests. Recheck the site's disclosures if new integrations change data handling.
5. Review AdSense Sites and Policy Center for the actual account status. In Search Console, track indexing and query performance before adding more pages. Prioritize original demonstrations, independent technical review, and better explanations of recurring reader questions.

## Official reading

- [Google AdSense site readiness](https://support.google.com/adsense/answer/7299563?hl=en)
- [Google Search guidance for helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google publisher content policy](https://support.google.com/publisherpolicies/answer/11112688?hl=en)
- [Google ad interference policy](https://support.google.com/publisherpolicies/answer/11035030?hl=en)
