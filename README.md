# Understand AV 1.9.0

Independent publication for event planners and technicians. Node 24, Astro, Netlify. Run npm ci, npm run build and npm test. Netlify publishes dist. Run node preview.mjs after a local nonproduction build to create a single-file offline edition. Keep preview.html out of Git.

Production pages allow indexing when Netlify CONTEXT is production unless PUBLIC_LAUNCH=no. All other builds and the 404 are noindex. The production sitemap lives at /sitemap.xml and only lists canonical public URLs. The primary origin is https://understandav.com.

UAV_GOOGLE_CMP=enabled enables the guarded advertising loader in the page head. Google manages regional advertising messages and Auto ads. Netlify serves a cross-origin-compatible Referrer-Policy. Analytics uses the single existing GA4 measurement ID G-RET23VR5ZG. Analytics is available only on the canonical production origin unless UAV_ANALYTICS=disabled. Enable Google's consent mode for advertising and analytics in the European regulations settings and verify both published messages. Google controls analytics permission where applicable. Only an explicit not-applicable response permits the small local opt-in. Missing or unconfigured signals leave Analytics off. The footer lets visitors check or restrict tracking. Declining or withdrawing disables GA4. There are no manual ad slots. Keep Auto ads off during the AdSense review and until advertising consent and opt-out functionality are verified. Do not install the separate GTM container.

Run npm test for simulated consent and local search tests following a build. Run CHROME=/path/to/chromium python QA/consent-test.py with Python Playwright for browser integration tests under interception. These tests do not validate Google's live responses or establish legal compliance.

## Publishing
src/lib/topics.ts owns the public topic routes and pillar guide assignments. src/lib/content.ts validates guide metadata and composes category and related lists. Search fetches one local JSON index only when opened. No search query is sent to a search service.

Copy a Markdown file under src/guides. Use a unique ID and slug, quoted ISO publication date, stable category and label, descriptive title and summary, source URL, two or more relevant related slugs (where useful), and explicit draft/featured/ads flags. Set draft=true until reviewed. An optional quoted updated date should reflect a substantive revision. Exactly one published guide is featured. Provide a unique 1280 by 720 WebP at public/SLUG-cover.webp before publishing. Do not publish empty category pages, fabricated dates, or unverified sources.

Preserve existing article URLs. When adding many pages, implement pagination with crawlable links before lists become unwieldy. Future tools and venue resources should have dedicated routes and published, useful content, with stable IDs separate from the article collection.

## Cover artwork
The 58 guide covers, six topic pictures, and the homepage stage are our own 3D renders. The Blender scenes are in the art folder: art/covers.py draws one cover per guide slug, art/diagrams.mjs draws the flat teaching pictures, art/rooms.py draws the event-space covers, art/scene.py draws the stage, art/guides.py draws the pictures inside the What Is AV, PA, and lighting guides, and art/kit.py holds the shared equipment. art/carpet.py makes the wave carpet and must run before rooms.py. If a guide appears in both files, rooms.py is the current one. In covers.py, SET names the place each cover happens in, and place() and desk() in kit.py build it. park() in rooms.py makes the grass, trees, and sky for outdoor covers. Never leave equipment in empty white space. Small things sit on the wooden table, with art/bg-room.jpg or art/bg-stage.jpg behind them. Those two are blurred renders of the bg-room and bg-stage covers. feed-lectern.png is the camera picture on the imag side screens. Check each cover for size, direction, and what plugs into what. Run them from the art folder with the bpy Python package, for example: python covers.py name=di-box out=di-box.png res=1280x720 spp=20. Export each cover to public/SLUG-cover.webp at 1280 by 720 and public/SLUG-card.webp at 480 by 270. Topic pictures are 1600 by 900 with a 640 by 360 thumb. covers.mjs and art.mjs drew the earlier flat artwork and are no longer used. The scenes show equipment only.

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

## Release 14
Four workshops open as 3D rooms: public/screen-3d.js, public/pa-3d.js, public/throw-3d.js, and public/light-3d.js. The scenes show equipment and seats only, never figures of people. public/visuals.js draws the pictures for the practice tools, and public/bear.svg is the mascot. The bear is an Easter egg. He appears on the page-not-found screen and inside the ring for a perfect quiz score, always at 112px, and check.mjs enforces this. Keep him off guides, covers, and tools. art/bear.svg is the version without the circle. They share public/room3d.js and a bundled subset of three.js in public/three.js (MIT License). The engine loads only when a room opens, on the homepage after the page is idle, or on phones after the first touch. Browsers without WebGL fall back to screen-room.js and pa-room.js.

Picture stories are cartoons that explain one idea in six pictures, starting with the microphone feedback guide. The drawings and captions are in src/lib/stories.js, the player is public/story.js, and the look is src/styles/story.css. Renders show the equipment. Cartoons explain why it does what it does, and they stay inside guides.

## Release 15
The homepage opens on a rendered stage with a House lights and Showtime switch. The second picture loads only when someone uses the switch. Styles for this release are in src/styles/stage.css, which loads last. Each guide needs a short answer in src/lib/quick.ts, and the build stops if one is missing. The four 3D rooms open on their own on wide screens and from a picture on phones. Site photographs were removed in favor of our own renders.

## Release 16
Code Batch 3A. The uplighting and stage plot tools now open as 3D rooms: public/uplight-3d.js and public/plot-3d.js, mounted by public/stage-lab.js. That makes six 3D rooms. Pool overlap in the uplighting tool is a teaching model and not a brightness calculation. public/stage-plot-example.svg is the printable example in the stage plot guide.

## Release 17
Brand colors are defined once in src/styles/brand.css. Use the names, such as var(--signal), in styles. check.mjs fails the build when a style, tool, or drawing file uses any other color. Candle light and warm stage light inside 3D scenes are listed there as natural colors. The six event tools are in public/event-lab.js, and public/switch-3d.js draws the video switcher room. Guides can include a diagram with <figure class="dia">. See video-switchers.md for the path style, event-power.md for bars, and show-calling.md for steps.

Topic colors. Each topic has a solid, a tint, and a word color in src/styles/brand.css, and src/styles/topics.css says where they show. Put data-tone with the topic key on an element to give it that topic’s colors. Use the solid for dots, lines, and icon tiles, the tint for pale boxes, and the word color for small labels. Never put them on buttons, links, the logo, the hero, photos, or badges, and always keep the topic’s name beside the color.

Every guide needs a one-sentence picture description in src/lib/covers.ts. The build uses it as the image description and in link previews, and stops if one is missing. Update it when a cover changes. The build also lists each cover in sitemap.xml.

After the page loads, public/stage-live.js draws moving beams, sound meters, and the picture on the video wall over public/home-still.webp (home-phone-still.webp on phones). public/home-wall.webp is the shape of the wall with the lectern and chairs cut out, from scene.py mask=1. public/stage-lights.js runs the lights buttons and turns the header white after the stage. The look is in src/styles/hero.css. Left and right lights mirror each other, and a mouse nudges them by a few degrees at most. The wall goes around a color wheel every two minutes (wheel and LAP in stage-live.js). The six color buttons set the overhead lights (gels in the same file) and stay pressed until the visitor picks another or leaves. The home pictures show the whole stage with nothing cropped. They come from art/scene.py view=home and art/stage.py, and scene.py prints the light and meter positions that stage-live.js uses. The stage-show and stage-house pictures belong to the show-calling tool. It never loads with reduced motion or with data saver on. It stops when the stage is out of view, and visitors can pause it. It also moves two beams through the word “Explained” and passes on the desk’s color; src/styles/hero.css shapes them. CHROME=/path/to/chromium node QA/word-test.cjs checks it.

Hover, press, and header behavior live in src/styles/feel.css. Add new cards and buttons to its lists instead of writing separate hover rules. The header height is the --bar value there, and section links use it so they land below the header. The small scripts for the header and gliding links are at the end of public/reader.js. Motion is off for visitors who ask for less.

Hands-on tools. public/play.js runs on every guide with a tool. It adds either a hands-on tool (public/play-*.js) or a challenge, and never changes the original tool below it. Shared parts are in public/play-kit.js. After changing a share picture’s words, run node art/share.cjs. Nothing on the site plays sound, and the build stops if a script tries to. To add a hands-on tool, write public/play-name.js with a mount function, add it to GAMES in public/play.js, and add the same line to playFile in src/pages/[...path].astro. Keep ads away from these tools, and never reward an ad view or click.

Profiles. public/avatars.js draws the characters and public/me.js holds the choice and the Edit Profile window. A new learning path needs a new character with earn set to its slug. Run QA/me-test.cjs.

Visit counts. public/count.js sends what happened to netlify/functions/count.mjs, which saves it in Netlify Blobs with no address, browser, or time. netlify/functions/count-tidy.mjs adds finished days into totals every night. netlify/functions/totals.mjs gives the totals to the admin page, only for the owner’s Google sign-in. To count something new, dispatch a uav-done event and allow its name in netlify/shared/counts.mjs. If what’s counted changes, update Visit Counts on the privacy page. Run QA/count-test.mjs and QA/count-page.cjs.

Learning paths. src/lib/paths.ts holds each path: its steps, two choices per step, and the last challenge. Play comes first, so keep every line short. public/learn.js opens one game at a time on the path page, using the same files as the guides, and public/play-final.js is the last challenge. A new path needs its steps to have a game in PLAY in learn.js, and a show in SHOWS in play-final.js. List a game in OWN in learn.js if it was made only for a path, so it isn’t counted as that guide’s own tool. After adding a path, add its picture to art/share.cjs and run QA/tool-heights.py. A badge is for fun and never called a certificate. Test with python QA/learn-test.py while dist is served on port 8640.

Badges and ranks. public/levels.js holds every rule and number: ranks, levels, and what each one takes. public/progress.js is the only place that works out what someone has finished and earned, and every page asks it. public/case.js shows badges on /badges/, My Profile, and topic pages, and public/gains.js shows what was gained after a win or a quiz. Solving a guide’s tool finishes the guide. Nobody can mark one by hand. Once earned, a badge or rank is saved in uav.badges.v1 and never drops. The arcade games don’t count.

Adding to them. A new guide joins its topic’s badge, the totals, and Up Next by itself once it has a tool. A new topic in src/lib/topics.ts gets its badge by itself. A new path needs a badge, a sentence, a profile picture, and a last challenge, and check.mjs stops the build if one is missing. To add a level above Gold, add its name to LEVELS and its rule in public/levels.js, and its color to the metal rules in src/styles/learn.css. To add a rank, add a line to RANKS and an emblem in public/rank-art.js. Test with node QA/next-test.cjs keeping badges.

The metals above Gold. Platinum is a perfect run: the tough show with no wrong turns, or 7 guides and a 10 on the topic quiz. The last level opens a week after Platinum (REST in public/levels.js) and asks for one more perfect run: the encore, four moments mixed from both shows, or another 10. The site doesn’t promote it: only someone with Platinum sees it, as a plain next step. QA/metal-test.cjs checks that. Cards show each badge in gold until someone starts that path.

What badges mean. In src/lib/paths.ts, means is the one sentence each badge stands for, and can lists the skills. Keep both true to what the games practice. public/badge-picture.js draws the picture someone can save. Badges are for learning and fun, never a certification.

The next step. public/next.js picks one thing to do next from /guides.json, in reading order, and skips what the reader finished. play-kit.js uses it for the button after a solved tool, and the end of a guide uses it once the reader has finished something. First-time readers get the suggestion already in the page. Test it with node QA/next-test.cjs.

Pictures teach too. Before adding a render or drawing, check it against the equipment itself: which way it faces, what plugs into what, how it hangs, and how it stacks.

Downloads. The ten files are built by three scripts in art/downloads: sheets.py (Excel), words.cjs (Word), and sheets_pdf.py (fillable PDF). previews.py makes the pictures on the Downloads page from PDF copies of each file. After changing an Excel file, open and save it, or recalculate it, so previews show the totals. List a new file in src/lib/downloads.ts and in downloads14 in check.mjs, and link to it from one guide.

Money pages. Event AV Cost, Compare AV Quotes, AV RFP, and In-House AV explain how pricing and proposals work. They don't tell anyone what to spend, buy, or sign. Keep sample figures labeled as made up, describe what each choice changes, and leave the choice to the reader.

The AV Quiz. Questions live in src/lib/quiz.ts. The build checks the answers, reasons, and guide links. python QA/quiz-test.py plays it on a laptop and a phone.

AV Mini Golf, with four courses, easiest first: Patch Bay, White Balance, Dry Run, and Wavelength. The game is in public/mini-golf/play/: index.html, plus one script and one picture for each later course, which download only when someone picks that course. To update the game, run node QA/install-golf.mjs with the one-file version its maker sends. Do not copy that file in by hand: the script removes its test buttons, splits off the courses, opens every course from the start, and keeps tips away from money. Holes inside a course still open one at a time. The game fills the window, has no site header or consent script, and is marked noindex, so check.mjs skips it. Its page on the site is /mini-golf/, and netlify.toml sends the old /patch-bay/ addresses there: words in src/lib/golf.ts, styles in src/styles/golf.css. On a computer, public/golf.js opens the game in place and adds Full Screen. On phones and tablets, Play is a plain link to the full-window game. node QA/golf-test.mjs dry-run sends simulated players through one course. Use patch-bay, white-balance, dry-run, or wavelength, and add a hole number at the end to test one hole. node QA/golf-play-test.cjs plays the game in a browser. Scores stay in local storage under av-golf:patch-bay, av-golf:white-balance, av-golf:dry-run, and av-golf:wavelength, and av-golf:course remembers the last course. Do not rename these, or players lose their scores. If the game stores anything new, update the cookies page. No ads run on the game page. When ads are added, keep them below the How to Play notes, at least 150 pixels from the game, and put breaks between holes in the game itself through Google's H5 Games Ads program.

Gaff Roll, the tape rolling game. The whole game is one file: public/gaff-roll/play/index.html, exactly as its maker sent it. To update the game, replace that file. It is set up like AV Mini Golf: its page is /gaff-roll/, words are in src/lib/gaff.ts, the banner is src/lib/GaffLink.astro, and public/gaff.js opens the game in place on a computer. It shares golf.css and adds src/styles/gaff.css. netlify.toml, not the game file, tells search engines to skip the full-window copy. Coins and progress stay in local storage under uav.gaff.v1. If the game stores anything new, update the cookies page. node QA/gaff-test.cjs plays a roll on a computer, a tablet, and a phone. No ads run on the game page. The notes on ads for AV Mini Golf apply here too, with breaks between rolls.

Rug Roll, the rug rolling game. The whole game is one file: public/rug-roll/play/index.html, exactly as its maker sent it. To update the game, replace that file. It is set up like Gaff Roll and shares public/gaff.js and gaff.css: its page is /rug-roll/, words are in src/lib/rug.ts, and the card and banner are src/lib/RugLink.astro. Rounds, wins, and settings stay in local storage under uav.rugroll.v1. If the game stores anything new, update the cookies page and merge() in public/account.js. Its sound is on when a round starts, so its page says so. The cover picture is a scene from the game. node QA/rug-test.cjs plays a round on a computer and a phone.

Truck Pack, the truck packing game. The built game is one file: public/truck-pack/play/index.html, exactly as its maker sent it. To update the game, replace that file. It is set up like Rug Roll: its page is /truck-pack/, words are in src/lib/truck.ts, and the card and banner are src/lib/TruckLink.astro. Progress stays in local storage under uav.truckpack.v1. If the game stores anything new, update the cookies page and merge() in public/account.js. If a level is added or renamed, update public/game-stats.js and the words on its page. Its sound is on when it starts. Adding #test to the address lets node QA/truck-test.cjs run it by hand.

Room Flip, the room takeover game. The built game is one file: public/room-flip/play/index.html, exactly as its maker sent it. To update the game, replace that file. It is set up like Truck Pack: its page is /room-flip/, words are in src/lib/flip.ts, and the card and banner are src/lib/FlipLink.astro. Progress stays in local storage under uav.roomflip.v1. If the game stores anything new, update the cookies page and merge() in public/account.js. If a venue is added or renamed, update public/game-stats.js and src/lib/flip.ts. Its sound is on when it starts.

Take a Break, the section on the homepage, Tools, and Quiz with a card for each game: src/lib/GolfLink.astro, src/lib/GaffLink.astro, and src/lib/RugLink.astro. public/games.js changes Play to Keep Playing when the device has saved progress. It reads each game’s entries in local storage, so if a game changes how it saves, check this file.

After changing a tool, run npm run build, CHROME=/path/to/chromium python QA/tool-heights.py, and npm run build again so pages hold the right space. Then run python QA/play-test.py, which plays every tool to the end.

## Release 19
Code Batch 6A. The logo has one source, public/logo.js. LOGO.md explains how to change it and lists every place it shows. The build stops if a copy is out of date or a new place isn't on the list.

Cartoons. Six guides have one, and the homepage row called Ever Wonder Why? links to each. Its pictures come from art/story-cards.mjs. Run "node art/story-cards.mjs" after changing a scene listed there, or the build stops.

One tool at a time. When a guide has a game, public/play.js hides the calculator or 3D room behind a Go deeper button. The three new games are play-switch.js, play-size.js, and play-beam.js. Their pictures (public/shot-*.webp and cast-*.svg) come from art/story-cards.mjs too.

Navigation. The header, both menus, and the search box are in src/components/SiteHeader.astro, and their look is in src/styles/nav.css, which loads last. Topics live in src/lib/topics.ts. The path in each topic is the reading order. It sets the order of every list and the Next guide card at the end of each guide, which leads through all of them once. A new guide must be added to a path, or the build stops.

Search. src/pages/search-index.json.ts lists every guide, tool, download, glossary term, and main page. src/lib/words.ts holds plain words people may type that a guide doesn't use, plus the title each guide shows in Google. Add both for a new guide. Page headings don't change when a Google title does. npm test runs everyday searches against the built index.

Lists that show a few cards at a time. Wrap the cards in .browse with data-size (cards per page) and data-noun, and put them in .browse-grid. public/browse.js does the rest, and new guides add pages by themselves. Test with node QA/browse-test.cjs while dist is served on port 8640.

Connector pictures. art/plugs.mjs draws public/plug-*.svg. Run node art/plugs.mjs after a change.

The bear. He is drawn in src/lib/stories.js for the cartoons and games, in three sizes listed there as BEAR: cartoon for every scene and card, close when his face fills a camera shot, and file for the loose drawings the games place. Any other size stops the build. On the homepage video wall his head floats past every 30 seconds and winks (cast-head.svg and cast-wink.svg, one size). Run node art/story-cards.mjs after a change. The badge public/bear.svg is separate and stays an Easter egg on 404 and a perfect quiz.

Rows that open in place. The page template turns every h2 after the first section of a guide into a row. keepOpen in src/pages/[...path].astro holds more sections open for a guide that needs it. Test with node QA/rows-test.cjs while dist is served on port 8640.

Tool card pictures. Each tool has a drawing in toolArt in src/lib/stories.js, named after its guide. Run node art/story-cards.mjs after adding or changing one.
