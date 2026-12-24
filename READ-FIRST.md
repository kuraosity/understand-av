# Understand AV | Batch 13
**Development candidate · December 23, 2026 · Planned for 2027**  
Built from UnderstandAV-Batch12.1-Private-Source.zip. The supplied GitHub patch matches that baseline. The live homepage reported github-12.1. Current remote branch, Google approval, account settings and delivery to the destination inbox remain unverified.

## Start here
Open the two standalone HTML previews in a desktop browser. Each works offline with JavaScript. The contact form validates locally and cannot deliver messages in these previews. Compare the homepage, then choose **Size a screen**. In the pilot, change the ceiling from 14 ft to 10 ft, switch between Ballroom and Elevation, and toggle units. The default 12 ft wide image at 16:9 is 6.75 ft high. With a 4 ft bottom, the image top reaches 10.75 ft. A 10 ft ceiling leaves a 0.75 ft conflict. The frame, supports, and mounting allowance require separate checks.

The standard build is the release candidate. The compact homepage, task strip, and venue illustration remain experimental. The environment variable UAV_EXPERIMENT=yes enables them in nonproduction builds only. Deployment needs a separate decision.

## Release changes
- Preserved all public addresses, the article library, consent and analytics controls, and downloads. Kept the scenario destination aligned with the elevator question and added a link to the opening decision.
- All 30 workshops now have a task and a contextual next workshop. The directory filters locally. Search recognizes additional terminology. Guide descriptions, reading dates, and the budget headline were revised.
- Screen and lens calculators now convert lengths on a unit change. Copy controls reuse the existing library. Category thumbnails replace large images in the homepage topic row. Added a fallback icon and corrected the Word template properties.
- Contact covers general questions, technical help, topics, corrections, tool issues, partnerships, and other messages. Correction and issue links prefill the guide address and topic. The subject is fixed to Understand AV. The chosen topic appears inside the notification.

## Release procedure
1. Keep the private source and rollback archives outside GitHub. Save the current repository commit. Extract the GitHub archive outside your working tree. From the repository root run `node /path/to/check-base.mjs` using the extracted checker. It reads the target files without writing them. If any are flagged, compare and merge before proceeding. It checks patch destinations only.
2. Copy the **contents of changes/** into a review branch, keeping the folders intact. The build needs Node 24. Run `npm ci`, `npm run build`, and `npm test`. The patch was rebuilt locally against the saved source. Older private release notes are historical. The private package includes the unpublished finder material and must stay private.
3. For a local standalone preview run `node preview.mjs` after a nonproduction build. On Netlify preserve the current launch, consent, and analytics environment settings. Keep the existing publish folder dist. Verify the latest source, build credits, and rollback commit before publishing.
4. On the **Understand AV** project enable [Netlify form detection](https://docs.netlify.com/manage/forms/setup/) before deployment. After a separately approved production deploy, confirm the form **Understand AV Contact** is detected. In the project's form submission notifications add an [email notification](https://docs.netlify.com/manage/forms/notifications/) scoped to this form and send it to **kuraosity@gmail.com**. The destination is an account setting. No credentials are in the project.
5. Submit a nonconfidential test from a guide and verify receipt, guide address, chosen topic, Reply-To, and ability to respond. Check spam. Keep the email link available. Verify the privacy text and agree a routine for reviewing and deleting stored submissions in Netlify and Gmail. No attachment field or analytics event captures the message.
6. Check desktop and phone consent and advertising behavior, search, downloads, and the Netlify badge. If necessary restore the prior deployment and revert the release commit. Restore from the rollback archive only where the saved baseline matches.

## Validation and limits
- Two successful builds plus a clean overlay rebuild with identical standalone output. 47 HTML files including 404, 46 canonical public addresses, 30 search entries, 30 guide covers, 404 headings. Link, anchor, navigation, vocabulary, consent markup and form checks passed.
- Chromium layout checks covered all 47 pages at 320, 390, 1024 and 1366 px. Workshop suites covered mobile and desktop. Production script ordering covered all 30 workshops and 24 clipboard summaries. Local search, downloads, and intercepted consent tests passed. The pilot passed dedicated 360 and 1240 px tests for conversion, ceiling feedback, reset, filters, and form prefill. Simulated POST failure and retry passed with no external message.
- These tests establish behavior in the tested cases. Full specialist verification of formulas, claim-by-claim source support, accessibility certification, live performance with ads, and delivery remain open. No prices were inferred from private quotes. The original sample budget remains illustrative. No named credentials were added.
- Avoid new calculator URLs until the pilot shows a distinct visitor need. Batch 14 can reuse src/lib/workshops.ts, existing guide anchors, and the same video calculations. Warehouse, equipment logistics, audience sightlines, and the partner directory are deferred.

