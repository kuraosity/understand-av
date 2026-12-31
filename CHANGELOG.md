# 2.26.1 | Release 45 | Code Batch 31B

The polls page: the bear stays in his spot.

The quiz: no empty space under a question on phones, and no blank band at the top of the page. Each question names the guide it comes from, unless that gives the answer away. Thirty questions that were too short to follow now set the scene. Missed questions come back after question ten and say which one they are. How It Works explains scores, replays, and badges.

Pictures: a new page, Using Our Pictures (/image-use/), linked in the footer. Every ImageObject on the site now has license and acquireLicensePage, which Search Console asked for.

The homepage has more room between sections.

# 2.26.0 | Release 44 | Code Batch 31A

Today’s Poll is on the homepage, under the quiz question. The next poll in the list comes up each day, and a tap on an answer votes. Guests are asked to sign in, and their answer waits for them. See All Polls opens the polls page (src/lib/TodayPoll.astro, public/today-poll.js). public/poll-kit.js holds what both share.

My Votes shows how many polls you’ve answered and offers the next one.

Fixes: the bear on the polls page stays his full size after a vote, and the card fits what’s in it. Lines no longer run together in How to Project from a Balcony, What Changes When You Add Cameras, and the confidence monitor guide, and check.mjs looks for that now. The page trail at the top of guides no longer starts a line with a slash.

# 2.25.0 | Release 43 | Code Batch 30A

Twenty new guides, each with a tool, a cover, quiz questions, and named sources: lighting for cameras, dark clothes on a black backdrop, camera focus and exposure, projecting from a balcony, air walls, ways to call a show, cue-to-cue, who runs the show, crew headsets, floor plans, room layouts, a speaker ready room, crew schedules, the tech table, trade show AV, booth sound, booth power, trade show move-in, show floor stages, and digital signs. That makes 108 guides.

Two learning paths. Call a Show has the Cue Ready badge, and Run a Trade Show Booth has the Booth Ready badge. That makes eleven of each.

Polls (/polls/): ten questions, one vote per account, results once ten people have voted. My Votes is private, inside the profile. The page says it’s just for fun and isn’t a survey. account/firestore.rules has new rules for votes, and they have to be pasted into Firebase before this batch goes live. The page stays out of search and has no ads until there are results.

Two downloads: a cue sheet with a strike checklist, and a booth AV planner.

How to Call a Show has a clearer title, a tool called Call the Show Live, and a script to read from. Presenter guides cover confidence monitors, monitor speakers, and timers people will follow.

Twenty-six guides and the careers page have new sections or links: risers, light from overhead, uplights and back lights, heads in the beam, sightlines, exits, and what changes when cameras come in.

Every guide links at least one claim to its source, right where the claim is. The end of each guide lists them all. YEARLY-CHECK.md has the new pages with fire, power, sound, and venue rules.

Every shared picture now states its size and has a description, and guide pictures name Understand AV as the maker in the page data. check.mjs keeps both there.

# 2.24.0 | Release 42 | Code Batch 29A

Guides offer to save progress right after something worth saving: a solved tool, both Quick Check answers, or Save for later (public/invite.js). One offer at a time, only for guests, and never over the page. Not now hides them for a week. The offers open Create an Account, with Google first. Daily totals count which offer led to a sign-in.

Learning paths no longer list the badge levels. The Badge Case shows how to reach the next one.

The disclaimer beside tools is the same size on every guide.

# 2.23.0 | Release 41 | Code Batch 28A

Four new guides, each with a tool: How to Make an Event Accessible, How to Set Up Live Captions, How to Choose a Captioning System, and Working with Captioners and Sign Language Interpreters. Captions and Hearing Assistance and Event Wi-Fi go deeper. How to Call a Show covers the first time on a headset.

A ninth learning path, Welcome Every Guest, with the Guest Ready badge. A fourteenth download, the Event Access Checklist (art/downloads/access.py).

Power, rigging, stage, and interpretation guides name the source for each rule. Where good sources disagree, the number is gone. In-House AV compares the two choices without leaning either way.

Find Your Starting Point (/start/): three quick questions, then a learning path with its badge, three guides, and a link to save the plan in a free account (public/start.js, public/start-plan.js). The homepage button, the menu, Learning Paths, All Guides, and the profile follow the plan. It’s saved on the device as uav.start.v1 and travels with an account. The visit counter keeps daily totals of each answer, never who gave it. Privacy explains all of it.

Someone’s reason for coming changes the plan: a planner, a speaker, and a helper see different guides on the same topic, and one line says why. Planners and speakers see the guides before the hands-on path. The account comes last. Totals count how often each group opens the plan and signs in.

Badge Case: each earned badge can be shared from a phone or saved as a picture on a computer.

Every page says the site is for education only and not to scale, and asks people to check their plans with their venue or AV partner. Terms opens with the full version (/terms/#education). check.mjs keeps it there.

32 guides that had one source now have two or more. YEARLY-CHECK.md lists the pages with rules, pay, dates, or screen steps to look at each January.

Careers in AV: a small area with four pages (src/careers, src/lib/careers.ts), linked from the footer and the crew guides. It isn’t a topic, so it has no badge or quiz.

Long lists show a few cards at a time. Topic pages sort their guides into groups (src/lib/topics.ts), and Downloads and the homepage’s learning paths use the same buttons and arrows. Topic pages show three tools and four questions, with a link to the rest.

On phones, the homepage shows its main button before the picture, and the learning paths sit two across. The quiz is in the phone menu, and the quiz and badges are on the Learning Paths page. Guides say how many more sections they have.

# 2.22.0 | Release 40 | Code Batch 27A

The site’s contact address is info@understandav.com. If the contact form can’t send, its email link goes to feedback@ for corrections, website issues, and topic ideas, and to info@ for the rest.

Understand AV Updates: people can sign up for email at the top of the footer and on Downloads. They confirm by email, get a welcome from info@ right away, a note from feedback@ after three days, and a three-question quiz after eight. Every email after the first has an Unsubscribe link (netlify/shared/mail.mjs, public/updates.js). The sign-up box stays hidden until RESEND_API_KEY and MAIL_ADDRESS are set in Netlify.

The Privacy page covers Resend, email forwarding, and the updates.
- The footer has four groups: Learn, Play, Topics, and About.
- Guides end with one next step, then related guides and practice. Topic pages show their tools and group their questions.
- Downloads, Learning Paths, Games, About, and Contact line up and lose their leftovers.

# 2.21.0 | Release 39 | Code Batch 26A

The quiz card on the homepage and the Games page is only the day’s question in large type and three answers. The picture, letters, and outlines are gone.

Gaff Roll steers faster, and beating a show leads straight to the next one. Saved progress carries over.

# 2.20.0 | Release 38 | Code Batch 25A

Two guides with a tool each: How to Mic a Panel Discussion, and Why Your Laptop and Screen Don’t Match. The microphone guide has a short part on phantom power.

Ten guides link to a second source, each one read before it was added. More links lead to the guides that were hard to find.

The quiz card on the homepage and the Games page is a white card with a picture from the question’s guide and three answers (src/lib/QuizBanner.astro). Buttons and cards no longer underline their words when someone points at them. Links inside sentences still do.

In the Badge Case, a badge nobody has started shows only its name. On phones, Downloads lists each file as a short row.

# 2.19.0 | Release 37 | Code Batch 24A

Every guide answers two exact questions people search for, in a row called Common Questions (src/lib/asked.ts). They don’t repeat the questions on the topic pages.

Sources are easier to see. The line under each guide’s title gives the number of sources and links to a list at the end, which names every outside page the guide links to (src/lib/sources.ts). The structured data lists them, too.

The footer, the About page, and the structured data say plainly what Understand AV is. About has a short table: what it covers, what’s here, who it’s for, and what it costs.

Each morning, netlify/functions/tell-bing.mjs tells Bing which pages changed, through IndexNow. It compares dist/page-marks.json, made by check.mjs, with the copy it kept the day before.

Phones get a smaller first picture on the homepage, and three topic pictures are lighter. Bing Webmaster Tools is verified by public/BingSiteAuth.xml and a tag in the homepage’s head. Leave both in place.

# 2.18.0 | Release 36 | Code Batch 23A

Twelve professional guides: How to Troubleshoot Any AV System, AV Networks for Beginners, Gain Structure, Wireless Channel Plans, Teleprompters, Media Servers, Projection Mapping, Testing and Looking After Gear, Rigging Plans, Big Show Power, Stages in the Round, and Live Interpretation. Each has its own picture (art/pro.py), a hands-on tool, five quiz questions, and a Go Deeper section with the numbers behind it. The tools share their shapes through public/play-art.js.

Run a Big Show is the eighth learning path, with the Show Ready badge, six games, a final show called Arena Night, and an elephant with a gold radio for a profile picture.

Ten older guides have a Go Deeper section, too: feedback, wireless mics, event power, LED walls, projectors, DMX, mixing, streaming, PA systems, and IMAG.

Every guide shows its level: Basics, Working Crew, or Professional (src/lib/depth.ts). All Guides can be filtered by level.

The Tools page has four drawings that change as you move their sliders: what fills a circuit, why the back speakers wait, what a lens changes, and how wide a blended picture is. They’re for learning, and they say so.

Three new downloads: a microphone and channel list, a wireless channel sheet that points out channels that clash, and a troubleshooting checklist with a fault log (art/downloads/pro.py).

Badges stay blank until someone earns them, everywhere they appear. The weekly challenge no longer has an outline that made it look selected.

Guides and paths that cover power tell people to leave electrical work to a qualified electrician. Learning paths now check every step for overhead equipment when they choose their note.

The weekly challenge has six more to rotate through, for 31 in all.

The tools in the new guides are quick to learn. They show when you’re close, and none of them needs math.

The quiz has a new look. Its banner on the homepage and the Games page asks a question, which changes each day, and an answer there starts the round (src/lib/QuizBanner.astro). Ten stage lights show progress. The results show the stage that was lit, what the score did for a badge, one button for the next step, and every missed question with its answer.

About and Contact open with a picture, the homepage shows a preview of each download, and the buttons at the top of a guide sit in one row.

Gaff Roll is updated to its maker’s latest version. Speed and size both count now, and there are cable nests, trap doors, and feedback to steer around. Saved progress carries over. Its page has the new rules.

# 2.17.0 | Release 35 | Code Batch 22A

The homepage stage is fully lit from the moment the page appears. Nothing fades in. The first picture is now made from the first frame of the moving stage (art/hero.cjs), so the change from one to the other can’t be seen. Computers and phones that can keep up show sixty pictures a second instead of thirty.

The control desk is centered, its color keys are there from the start, and House lights and Showtime sit in one switch.

On phones and upright tablets, the headline sits at the top, over the stage.

The big button says Start learning, or Keep learning with a link to the next step for anyone who has started a path.

The House lights button works again. A style for another card had been changing the size and color of the whole opening.

The site describes itself as Understand AV everywhere. The contact address is unchanged.

Badges go above Gold now. Platinum takes a perfect run on the tough show or the quiz, and one more level opens a week later. Badges already earned stay as they are. A new metal comes up on the page the moment it’s won.

Learning path cards show each badge in gold, so people can see what they’re playing for. The Badge Case shows the next step for each badge and the next rank. Topic medals are called topic badges.

The homepage went from eight sections to five: Where to Start, Now You Try with the quiz, Learning Paths, Take a Break, and Free Planning Resources. The cartoons moved to All Guides.

Every guide has a button at the top that goes straight to its game. Learning paths ask about signing in only after the first finished step. Each path opens with one line that says what it teaches. The Google titles and descriptions for the homepage and Learning Paths lead with learning by playing.

The Instagram, YouTube, and Facebook icons sit in the middle of their circles on the homepage on phones.

Six new guides: Sound for a Wedding or Party, How to Set Up a Meeting Room for a Video Call, AV for Outdoor Events, Stages, Truss, and Drape, How Lighting Cues Work, and Gobos and Haze. Each has its own picture, a game, and five quiz questions, and the guides around them link to them. The glossary has twelve new terms.

In the new games, the question sits above the picture. The wedding, video call, and outdoor games share one file, public/play-place.js: a picture, three spots, and one that works.

Concerts is a new topic with its own badge, and Run a Concert is the seventh learning path, with the Concert Ready badge, six games, a final show called Festival Night, and a gold wolf for a profile picture. The eight guides: How a Concert Comes Together, Types of Concerts and What Each One Needs, How to Read an Artist Rider, How Concert Speakers Work, How Performers Hear Themselves, How Concert Lighting Works, How Stage Effects Stay Safe, and How Festival Changeovers Work. Each has a picture, a game, and five quiz questions. The glossary has twelve more terms. The covers are drawn by art/concerts.py.

Every guide links to the glossary now. All Guides ends with a link to request a guide, which opens the contact form with the topic already picked.

Every guide, learning path, and topic page with equipment overhead says it’s for education only, not to scale, and not a rigging plan, and that only qualified riggers should hang equipment. The build fails if a new page leaves it out.

Tables fit phones now. A table with three columns or more used to run past the right edge on 41 guides. Short ones fit as they are, and in the others each row is a small card with the column names inside. Computers and tablets show the same tables as before.

Each learning path ends with Keep Going: three guides to try next. They aren’t steps, so nobody’s progress or badges change.

# 2.16.0 | Release 34 | Code Batch 21A | December 29, 2026

There’s a sixth learning path, Stream an Event, with the Stream Ready badge and a new profile picture. It has six games: frame the shot, send good sound home, make the stream fit on the internet line, fix a video guest’s picture, catch the wrong word in the captions, and pack the backup. The path ends with a live stream of your own, and a tougher one for Gold.

Four new guides: Cameras for Live Events, Good Sound for a Live Stream, Remote Speakers at an Event, and How to Record an Event. Each has its own picture, a game, a Quick Check, and five quiz questions.

Two new cartoons: why the live stream is behind the room, and why the stream sounds different.

The live streaming and captions guides open with their new games. The older calculators are still there, under Go Deeper. The live streaming guide also explains why viewers are a few seconds behind.

The Learn page, the homepage, and the Badge Case show six paths evenly.

Google’s AdSense code is now written directly in the head of every public page, right after the privacy defaults, instead of being added by a script. The build checks for it on every page. The site’s netlify.app address sends everyone to understandav.com.

The menu at the top is shorter: Guides, Learn, Tools, and Games, a search button, and a picture for My Profile. Downloads moved into the Guides menu, and badges are on the Learn page. Both stay in the phone menu and the footer.

A live stream checklist joins the downloads. Nine guides, the Contact page, and three game pages have new sections. The Video page links to Stream an Event, and My Profile lines up twelve badges on phones.

# 2.15.0 | Release 33 | Code Batch 20A | December 28, 2026

There’s a fifth learning path, Plan an Event, with the Event Ready badge and a new profile picture. It has six games: count the microphones, walk the venue, cover every room, write a clear request, read the small print, and do the last check. They also open the six guides they belong to, with the older calculators underneath.

Six more cartoons: why the mic cuts out, why a video guest hears an echo, why black bars appear, why two lights copy each other, why a longer cable doesn’t work, and why one person can’t cover three rooms.

Every guide has a Quick Check, two questions with instant answers. It’s optional and doesn’t count toward badges. Every guide now has at least four quiz questions.

Six guides are rewritten in a friendlier voice, and the example conference that was split across six guides is gone. Its useful parts moved into the guides and the new path.

The homepage stage loads faster, with smaller pictures.

The games have a new look on the homepage and the Games page. One big poster plays a short, silent clip, and bright tiles switch between games. A different game goes first each day, or the one you’ve already started, with your best score.

Deleting an account moved into Manage Account, under Close Your Account.

The footer shows Instagram, YouTube, and Facebook as icons.

# 2.14.0 | Release 32 | Code Batch 19A | December 28, 2026

Every guide picture now shows the equipment somewhere it belongs: on a stage, in a meeting room or ballroom, at a loading dock, or on a wooden table with a room behind it. The plain white and gray backgrounds are gone. Several pictures were also corrected. Side screens show what the camera sees, mixers and projectors stand on tables and carts, chairs are the right size for the screen, and the cost guide’s picture no longer shows prices.

Each topic has its own accent color, from the new color style guide: yellow for Audio, orange for Video, teal for Lighting, green for Production, purple for Event Planning, and the site’s blue for Fundamentals. They appear as small dots, lines, icons, and pale boxes. Buttons, links, the logo, and the hero stay as they were.

Badges are one system now. Solving a guide’s tool finishes the guide, so the Mark as Finished button is gone. Guides already marked stay finished. A badge or rank never drops once it’s earned, even when new guides arrive. Silver takes five guides and a passed quiz (7 of 10). Gold takes seven guides and a 9. Rank counts each finished guide, passed quiz, and finished path once.

The Badge Case has its own page at /badges/, with a link in the header, the menu, and the footer. It shows every badge, how to earn the next level, all seven ranks, and the badge you’re closest to, with one button to work on it. The glossary moved into the Guides menu on laptops.

After each win, a tool or quiz shows what it added to your medal and rank, and one button for the next game. Finished guides have a check in every list.

My Profile shows guides finished, quizzes passed, paths finished, and badges earned. Start Over is at the bottom.

Every badge says what it stands for, on the learning paths, in the Badge Case, and beside the badge. Someone who earns one can save it as a picture, with the skills they practiced.

The footer links to Understand AV on Instagram and YouTube.

One clear next step after everything. Solving a tool shows a large button for the next unsolved one. A guide ends with one main suggestion and two small ones, and skips guides already finished. A quiz ends with the guide that covers the first question missed, or another topic’s quiz if nothing was missed.

Truck Pack is the fourth game. Pack road cases into a truck, drive it down a wild road, and sling the gear onto the stage, over 12 levels. It has its own page, a card beside the other games, saving with an account, and numbers on My Profile.

Room Flip is the fifth game. Send crew from room to room and flip a whole venue to your color, over 60 levels in six venues. It has everything Truck Pack has: a page, a card, saving, and numbers on My Profile.

Rug Roll is updated. Team modes are Red vs. Blue: a line-up shows both teams before the round, your team stays on screen, and the results name the winning team.

White Balance in Mini Golf: patches of grass hid the cup on holes 5 and 18. Every cup now sits just above the grass and glows. All 72 were checked by picture.

On the homepage, the light across “Explained” now starts from the spot it is first drawn in and picks up speed gently. Before, it jumped a few seconds after the page opened.

Gaff Roll is updated to its maker’s latest version. One size rule decides what breaks, each power-up explains itself once, every show has three stars, and the sounds are softer. Saved progress carries over. Its page has the new rules.

# 2.13.0 | Release 31 | Code Batch 18A | December 28, 2026

“Explained” on the homepage is lit by the stage. Two soft beams cross the word, in the color picked on the desk. It adds no new files, stops with the pause button, and stays a still gradient for people who ask for less motion.

The homepage links to each guide only once.

Clicking your picture or My Profile in the header opens a small panel with your picture, name, rank, numbers, and shortcuts.

Games has its own page and its own place in the header, where Quiz was. The quiz is still on the Learn and Tools pages and in the menu and footer. Mini Golf, Gaff Roll, and Rug Roll are together, with short answers to common questions.

My Profile has a My Games section with numbers for all three games, and a table by course, show, or mode.

The homepage shows a weekly challenge that changes by itself every Monday. The list has 26 weeks and then starts again.

Every page and game says who made it. A Credits page and licenses.txt list the tools and fonts used, and the Terms page explains what visitors may do with the site’s work.

Three new guides, each with its own cover, drawing, game, and quiz questions: How to Connect a Laptop to a Projector or TV, How to Set Up a Projector, and How to Run a Sound Check. LED Walls vs. Projection is half as long and starts with your room. The glossary has three new terms: Lens shift, Mirror and extend, and Talkback.

# 2.12.0 | Release 30 | Code Batch 17A | December 28, 2026

My Profile has a new design. A card at the top shows the picture, name, and rank. Below it are four numbers (guides, tools, badges, and best quiz score), what to do next beside Read Later, one badge case for every badge, the topics as cards, and all three games. Someone new sees three easy first wins in place of the numbers.

Run the Screens is the fourth learning path: size a screen, run the cable, fix No Signal, fit the slides, hide the notes, and run the big screen, then Meeting Day. Two of its games are new. It earns the Screen Ready badge and a fox with a gold camera.

The badges are redrawn so each one is easy to tell apart. Every learning path has its own shape, its own blue, and its name on a ribbon. Topic medals are coins with a blue ribbon. My Profile shows them in a dark case, with paths and medals on separate shelves.

Every badge now has three levels: Bronze, Silver, and Gold. Finishing a path earns Bronze, a final show with no wrong turns earns Silver, and a new tough show earns Gold. Three guides earn a Bronze medal, every guide and the quiz earn Silver, and a quiz score of 9 or 10 earns Gold. The end of each guide shows its topic's medal filling in.

Six more guides open with a small game: stage lighting, uplighting, PA systems, stage plots, slide sizes, and confidence monitors. Their 3D rooms and planners are one tap below.

Four new lighting guides, each with its own cover, drawing, game, and quiz questions: Types of Stage Lights, How to Focus Stage Lights, How to Light a Small Church or School Stage, and How to Run a Follow Spot. The Lighting topic now has eight guides.

Seventeen older guides are shorter and more practical. Fourteen are rewritten and three are trimmed. Their tools, exercises, downloads, and addresses are the same.

Sixteen new drawings show the main idea of a guide at a glance, such as how to hold a microphone, the three controls on a mixer, and what goes up first at load-in. art/diagrams.mjs draws them all. Each one has a second layout for phones, so nothing is cut off.

Mini Golf has a fourth course, Wavelength: 18 holes across six tropical islands where the water moves, for 72 holes in all. Every course is now open from the start, and each card shows its level and par: Patch Bay (easy, 64), White Balance (medium, 72), Dry Run (hard, 87), and Wavelength (expert, 90). Holes inside a course still open one at a time, and finishing a course suggests the next. Later courses download only when picked, so the game starts with less to load. Saved scores carry over. Its cover picture is new.

Gaff Roll is updated with its maker’s newest version: Tape Rush, coin lines, gear that sticks to the roll, a taped line at your best distance, and richer graphics. Saved progress carries over. Its cover picture is new.

Rug Roll is the third game under Take a Break. Steer a googly-eyed roll, flatten a toy town, and beat computer rivals in five modes. It has its own page, card, footer link, search entry, and place on My Profile, and it saves to an account like the others. The game cards now sit three in a row, and they are shorter on phones.

The glossary has four new words: Ballyhoo, Changeover, Douser, and Iris. Lighting words now link to the new guides.

# 2.11.0 | Release 29 | Code Batch 16A | December 27, 2026

The site now keeps its own count of visits, separate from Google Analytics. It uses no cookies, saves nothing on the visitor’s device, and keeps only daily totals: pages opened, phone or computer, the kind of place visits came from, and tools, quizzes, guides, path steps, games, and downloads. Declining analytics or using Global Privacy Control turns it off. The privacy page, cookie page, and analytics notice explain it. The admin page can show the totals.

Signing in is faster. The birthday question is gone, and the first screen is Continue with Google or email. Keep me signed in is ticked by default. Unticked, the visit ends when the browser closes: the next page signs out and clears that person’s progress from the device, after saving it to their account.

Google blocks its sign-in inside apps such as Instagram and TikTok. There, the window puts email first and offers a link to open in a browser.

Guests see a short sign-in line where there is something to keep: on the learning paths, after a first step, when a badge is earned, and after a quiz. Nobody has to sign in to play or earn a badge.

Edit Profile, on My Profile: pick one of 13 characters, one of five backgrounds, and an optional name. Three more characters open with the learning path badges. Only that person sees it. It works as a guest and follows an account to every device.

Invite others, in the footer, on Learning Paths, and on My Profile, opens a phone’s share menu or copies the link on a computer. The top menu and the phone menu now have Learn.

# 2.10.0 | Release 28 | Code Batch 15A | December 27, 2026

My Profile, at /profile/: guides saved for later, finished guides by topic, best quiz scores, solved tools, and progress in both games. It works as a guest and stays on the device. For people who sign in, all of it is now saved to their account along with their game progress, so it follows them to other devices. The Firebase rules stay the same. The page is kept out of search engines and the sitemap, and shows no ads.

Every guide has a Save for later button near the top and a Mark as finished button at the end (public/keep.js). A finished guide leaves the Read Later list. When someone is signed in, the header button now says My Profile. Sign out and Delete my account are under Account settings on that page.

The homepage has one picture section under the hero in place of Where to Start and Explore by Topic. On a computer, pointing at a topic changes the large picture and shows a guide to start with and a game to try. On phones and tablets, the topics are picture tiles. Under it, new visitors see where to start, and readers who have saved or finished a guide see where they left off (public/home.js).

My Profile opens with one suggestion for what to read next, the same one the homepage gives. Each topic opens to its guides in order, with a check mark on the finished ones and its quiz at the end.

The Privacy, Cookies, Terms, and About pages describe what is saved. The Production and Audio topic pictures show their equipment in full.

Six new guides, each with its own picture, hands-on tool, quiz questions, and search words: How to Mix Sound, Wireless Microphones, Your First Day on a Crew, Load-In and Load-Out, Event Wi-Fi, and Presenting on Stage. That makes 45. The glossary has nine new terms.

Learning Paths, at /learn/: Run Sound for a Small Event and Join a Show Crew. Each path is six quick games on one page, two fast choices after each game, and a last challenge that takes about a minute. Reading the guides is optional. People can start anywhere, and everything works as a guest. The badge says it is for learning and isn’t a professional certification. The paths are in src/lib/paths.ts, the page is public/learn.js, and the last challenge is public/play-final.js. Two games were made for the paths, public/play-cover.js and public/play-marks.js. Finished steps are saved under uav.learn.v1 on the device, and in the account for people who sign in.

Guides that belong to a path link back to their step. The homepage, the footer, the Guides menu, and My Profile link to the paths. My Profile is in the phone menu for everyone, and in the computer header once something is saved. Search finds more everyday words.

Every picture was checked against how the equipment looks and gets built. In Stage Lighting, the front lights now hang in front of the lectern, seen from the side. In Stage Plot and the lighting room, floor monitors face the person on stage. The plug goes straight into the DI box, the power plug has its ground pin, the power strip has outlets, the preview button on the switcher is green, the earpiece cord lies on the table, the desk stand is straight, and a case stacked on another one has no wheels.

The learning paths and My Profile hold their layout while they load. Each path opens at the reader’s next step straight away, with room held for the game (src/lib/tool-heights.ts). The Learning Paths page names every game, and each card names its badge. The Audio and Production pages link to their path. Guides on a path have one less link at the end. On phones, the homepage guides are short rows.

My Profile shows a rank, from First Day to Technical Director, with a block for every tool, guide, topic quiz, or path step on the way to the next one. The Tools page shows the same rank. A learning path badge fills in one piece for each step, then the middle for the last challenge. Finishing a step now lands on the next one. Mini Golf and Gaff Roll stay separate, for a break any time.

Guides, quiz scores, and finished badges have a Share button (public/share.js). A phone opens its share sheet, and a computer copies the link. The homepage, Quiz, Tools, Downloads, and Learning Paths pages each have their own picture for shared links, drawn by art/share.cjs. The homepage and My Profile now bring people back to the learning path they were on. A game played as a path step counts toward a rank once. The list of sections beside a guide no longer overlaps its cover picture on laptops.

A third learning path, Light a Stage, has six quick games and a final show called Curtain Up. Three games are new: Light the Host (public/play-light.js), Paint the Wall (public/play-wash.js), and Share the Power (public/play-circuit.js). They belong to the path, so they don’t count on the crew pass. On My Profile, each topic icon is now a medal. Its ring gains a piece for every finished guide and one for the topic’s quiz, and it turns gold when the ring is full.

# 2.9.0 | Release 27 | Code Batch 14A | December 27, 2026

Eight guide pictures corrected after a full-size check of all 39. Show Calling has a cue sheet, a cue light, and a headset plugged into a belt pack with Call, Talk, and volume. AV Technician and Run of Show have a headset that rests on the table. The clip-on microphone plugs into its transmitter pack. LED Walls vs. Projection and Projection Screen Size show a cloth projection screen on a frame. The middle stage light hangs from a truss, and the power box has outlets with slots. The scenes are in art/covers.py, with the new equipment in art/kit.py. Run of Show keeps its earlier render, with only the headset area replaced from art/rooms.py.

Each topic page has a short introduction above its guides and three mistakes to avoid below them (src/lib/topic-notes.ts). The About page explains who the site is for, what is here, how a guide is made, and what we don’t do. The Show Calling guide adds a sample cue sheet, what the belt pack buttons do, cue lights, and a headset check before doors open.

On phones, the “In this guide” bar shows the name of the section again when you reach the rows at the end of a guide.

Gaff Roll is updated to its maker’s latest version, with new slingshots and tapes to work up to, power-ups that improve, and crew ranks. Saved progress carries over.

# 2.8.0 | Release 26 | Code Batch 13A | December 26, 2026

Every page has a Sign in button in the header, or in the menu on phones and tablets. It says Account for people who are signed in. Both games have the same button on their start screen, and phones and tablets now save to the account during play. The build adds this to the games (account/into-games.mjs), so the game files stay exactly as their maker sent them.

Gaff Roll is updated to its maker’s latest version, with a look at the stage before the first roll, a camera button, and a clearer progress bar. Saved progress carries over.

Netlify scans for secret keys, and the public Firebase key looks like one. That stopped the 12A deploy, so netlify.toml now allows that one key. The scan stays on for everything else.

# 2.7.0 | Release 25 | Code Batch 12A | December 26, 2026

A new guide, How to Hold and Use a Microphone (src/guides/how-to-use-a-microphone.md): five habits, distances for each kind of microphone, lectern, clip-on, and headset tips, a sound check, and a table of quick fixes. It has its own 3D cover and a hands-on tool, Fix the Bear’s Mic (public/play-mic.js), with four short rounds and no sound. The bear drawings are cast-talk.svg and cast-unheard.svg.

Choosing a Microphone for a Speaker opens with a table, Which Microphone Should I Pick?, and is shorter. Four new quiz questions, one new answer on the Audio page, and links between the microphone and feedback guides.

Both games can save progress to an optional account, with Google or an email and password (public/account.js, notes in account/README.md). Guests play exactly as before and nothing is sent. Progress from two devices is combined, people can sign out or delete their account, and accounts are for ages 13 and over. The Privacy, Cookies, and Terms pages explain it. Neither game file changed.

The old Patch Bay files, public/patch-bay/ and public/patch-bay-cover.webp, are no longer part of the site. AV Mini Golf replaced them in 11A.

# 2.6.0 | Release 24 | Code Batch 11A | December 26, 2026

The glossary grows from 145 terms to 222, with 25 new lighting terms, 20 audio, 20 video, and 12 production. Each has a plain meaning, a tip, and a link to a guide. Twenty-four terms have a small drawing (src/lib/term-art.ts). A new table, Words People Mix Up, compares ten pairs. The introduction is shorter, so the search box sits higher on the page. HDMI and SDI have clearer meanings. Two new quiz questions. Visitors no longer see the total number of terms.

Gaff Roll is updated to its maker’s latest version, with new skies and scenery, clearer scores, a streak counter, and new result cards. Saved progress carries over.

Patch Bay is now part of AV Mini Golf, with two new courses, Dry Run and White Balance: 54 holes in all. The game moves to /mini-golf/, the old Patch Bay addresses lead there, and saved scores carry over.

The games have their own section on the homepage, Take a Break, with a Play button on each card. The button says Keep Playing when the device has saved progress (public/games.js). Tools and Quiz show the same section, and each game’s page links to the other game. The sample questions on the Quiz page line up with their arrows again.

# 2.5.0 | Release 23 | Code Batch 10A | December 26, 2026

Three guides rewritten in plainer words. What Is AV? has six sections instead of 11, covers sound, video, and lighting in turn, and links each one to the guides that go further. How Does a PA System Work? and Stage Lighting for Speakers and Panels have seven sections each instead of 13 and 14. The PA guide now names every kind of speaker, compares line arrays with regular speakers, and explains front of house, gain, fader, and master. The lighting guide names the common lights and gear, and lights one speaker and then a panel.

Each guide has a new picture: a small event with its six main parts numbered (public/av-room.webp), a room with every kind of speaker numbered (public/pa-parts.webp), and one lectern under front, side, back, and all three lights (public/lit-*.webp). They come from art/guides.py. The numbers are page text over the picture, so they stay readable on phones.

Nine new quiz questions. Sixteen glossary terms now lead to the section that explains the word. Links to the old sections open the section that covers the same idea. Tables with two columns fit a phone without sliding sideways.

Gaff Roll, our second full game: launch a roll of tape through four shows, smash the gear, and spend coins on upgrades. It has its own page at /gaff-roll/, opens in place on computers, and fills the screen on phones and tablets. In full screen on a computer, a slim bar above the game leads back to the page. The homepage and Tools page show both games side by side. It is linked from the footer and search, with notes on the privacy and cookies pages. The game file is exactly as its maker sent it. Patch Bay is unchanged.

# 2.4.0 | Release 22 | Code Batch 9A | December 25, 2026

Patch Bay is easier to find and nicer to play. The homepage has a banner for it (src/lib/GolfLink.astro, shared with the Tools and Quiz pages). Every full-window view of the game has a Back to Website button: on the title screen, in the top bar during play, and on the result. In full screen on a computer, it returns to the page and the game carries on.

On the game's page, the open game ends above the analytics notice, scrolls into place under the menu, and leaves the Full screen button in view with its label centered. In the game: hole names are easier to read over the scenery, Map and Scores dim while the ball is rolling, the bear's words no longer cover the ball on most small phones, and on a phone held sideways the buttons stack down the right edge and the title and result fit without scrolling.

The homepage's Where to Start line now invites readers to pick whatever interests them.

# 2.3.0 | Release 21 | Code Batch 8A | December 25, 2026

Patch Bay, our first full game: 18 holes of 3D mini golf built from AV gear. It has its own page at /patch-bay/, opens in place on computers, and fills the screen on phones and tablets. Scores stay on the visitor's device. It is linked from the footer, the Tools page, the Quiz page, and search, with notes on the privacy and cookies pages. The game file is as its maker sent it, apart from three small edits: a link back to the site on the title screen, the current logo blue, and a white logo on the truck at hole 17.

The sample questions on the Quiz page show on computers again. The homepage stage ends above the analytics notice while the notice is open, so the lighting desk stays in reach.

# 2.2.0 | Release 20 | Code Batch 7A | December 25, 2026

The homepage opens on the full stage, edge to edge. The room starts dark, the lights come up, the beams drift slowly and lean a little toward the cursor, and the picture on the video wall never stops moving. Watch it for a while. The wall changes color slowly, and six buttons on the desk change the color of the overhead lights. New shades of blue across the site: a brighter blue for links and buttons, and midnight for the footer and the Now You Try band. The bear is one size in every cartoon and card. The bear is now the star of the six cartoons and the games, with a calm, curious face. He replaces the yellow speaker character. Outside the cartoons and games he stays an Easter egg on the page-not-found screen and a perfect quiz score.

Calmer pages. Tools and Guides open with four picks and a View All button, then show nine cards at a time with arrows, page numbers, topic buttons, and swiping on phones. Cards change in place (public/browse.js), and the back button returns to the same cards. Every link stays in the page. The homepage has three cartoons and three guides at a time.

One look for each job. Guide covers, topics, and the homepage stage are 3D renders. All 38 tool cards are now flat drawings in one style (toolArt in src/lib/stories.js). The two never share a row. The homepage runs in three parts: learn, play, use.

Tidier pages. Guides show the answer, the first section, and the tool. Later sections are rows that open in place, six at a time. Topic questions work the same way, and the glossary shows one letter at a time. The words stay in the page for search engines, printing, and visitors without JavaScript. Links to a closed row open it. Styles are in src/styles/tidy.css.

The logo is off section headings and the Crew Pass. On a page it shows in the header and footer only.

Two new guides with games: No Signal? and AV Cables by Picture. Twelve connector drawings, made by art/plugs.mjs. Six new glossary terms and seven new quiz questions. Glossary terms now lead to guides that use the word.

# 2.1.0 | Release 19 | Code Batch 6A | December 24, 2026

One logo everywhere. The browser tab, Google icon, crew pass, section marks, footer, and 3D rooms now use the exact mark from the header, all drawn from public/logo.js. LOGO.md tracks every place it shows. New header and menu: Guides opens to the six topics, a starting point, and all guides, and the section you’re in stays highlighted. Search now covers guides, tools, downloads, glossary terms, and pages, understands everyday questions, and offers a way on when nothing matches. Every guide ends with the next guide in reading order, a quiz on the same topic, and another tool. Phones get a contents row inside guides and shorter lists. All Guides and Tools can be filtered by topic. Fixed the contents list sliding over the last pictures on guide pages. Clearer titles and descriptions for Google. Second picture story: Why Can I See Dots on the LED Wall? No change to page addresses, ads, consent, or analytics.

Five new cartoons, six drawings each: LED walls, white balance, event power, signal flow, and show calling. All six now have a homepage row called Ever Wonder Why?

Three tools are now games: Run the Big Screen (video switchers), How Big Can You Go? (screen size), and Get Out of the Light! (projection). Every guide with two tools now shows the game first, and the calculator or 3D room waits under Go deeper. Fixed mistakes in twelve guides, added a short checklist to the venue walkthrough, and the planner path on the homepage now starts with show day.

# 2.0.0 | Release 18 | Code Batch 5A | December 24, 2026

The homepage shows the entire stage: both speaker stacks, every light, and the full control desk. The light switch now sits under the picture. The AV Quiz is new, with 121 questions from the guides, its own page, and a menu link. The two sound games are now picture quizzes, and nothing on the site plays sound. First picture story: Why Does the Mic Squeal?, six drawings with two characters, in the feedback guide. Glossary grown to 139 terms. Nine downloads instead of three, all redesigned: run of show, stage plot and input list, venue walkthrough, power worksheet, crew call sheet, conference checklist, budget worksheet, two quotes side by side, and request for proposal. The Downloads page has a picture of each file. The four guides about prices and proposals now explain how each choice works instead of suggesting one, with a short education note, and the Terms page says the same. The bear appears only on the page-not-found screen and for a perfect quiz score. No change to page addresses, ads, consent, or analytics.

# 1.9.0 | Release 17 | Code Batch 4A | December 24, 2026

One brand across the whole site: signal blue, beam blue, and white on every page, tool, 3D room, cover, and download. Colors live in src/styles/brand.css and the build stops if another color appears. New guide layout with a contents rail, diagrams, and Keep Reading cards. Six new guides with tools: Live Streaming, Hybrid Events, Power for Events, Video Switchers (3D), Crew Headsets and Show Calling, and Captions and Hearing Assistance. White homepage with a framed stage. Wider layout for laptops and large monitors: the homepage fills the screen, with moving stage beams and sound meters that have a pause button, and guides use larger tools, diagrams, and tables. New event-space covers for 14 guides and the Event Planning topic. A small logo in each 3D room. The header stays in view, Topics opens a menu, Back to Top reaches the top, and a tool opened from another page names its guide. One hover, press, and focus style for all cards, buttons, and fields. Picture descriptions on every guide cover and in link previews, and cover images listed in the sitemap. The address /guides/ now leads to All Guides. No change to existing page addresses, consent, or advertising settings. New logo: a U made of two signal arcs around a dot, in one color. It replaces the old mark in the header, browser tab, 3D rooms, pictures, and checklist. The small mark above headings now matches it.

Tools upgrade in the same batch. Nine new hands-on tools, quick rounds in five guides, and a challenge in the other 22. Sound is optional, off by default, and made in the browser. A crew pass on the Tools page shows progress and is saved only on the visitor’s device (uav.crew.v1). Number boxes have plus and minus buttons. Tool links no longer make the page jump while a tool loads. Privacy and cookie pages updated. No change to page addresses, ads, consent, or analytics.

# 1.8.0 | Release 16 | Code Batch 3A | December 24, 2026

Two new 3D tools: uplighting and stage plot. Six short guides expanded with tables, worked examples, and wording to copy: In-House AV, Confidence Monitor, Equipment Checklist, Stage Plot, Request for Proposal, and AV Budget. New printable example stage plot. No change to page addresses, consent, or advertising.

# 1.7.0 | Release 15 | December 24, 2026

New homepage with a rendered stage and a lights switch. A short answer at the top of all 30 guides. Added explanations for HDMI and SDI, stage lighting angles, screen size, LED distance, projector brightness, DI boxes, wireless microphones, speaker types, feedback, DMX cabling, and mixers. 24 new glossary terms. New 3D artwork for every guide and topic. Updated look for the four 3D rooms. Simpler Tools and All Guides pages. Site photographs removed.

# 1.5.0 | Code Batch 9 | December 22, 2026

Twelve new illustrated guides, three planning downloads, guide title case, topic filters, archive sorting, print styles and full search results. No change to consent or advertising configuration.

# 1.4.0 | Code Batch 8 | December 22, 2026

Original guide covers, improved navigation, editorial standards, accessible diagrams and seven expanded guides. Includes Batch 7.

# 1.3.0 | Code Batch 7 | December 22, 2026

Six linked conference examples, task navigation, topic libraries and contextual reading links. Existing URLs and consent configuration retained.

# 1.2.0 | Code Batch 6 | December 21, 2026

Removed the header analytics prompt. Added consent status checks, compact fallback controls, revised privacy disclosures, guide navigation, six expanded guides and a simplified homepage. Tested with intercepted Google services. Verify real consent and ad delivery separately in production.

# 1.1.0 | December 21, 2026

Optional GA4 with independent analytics controls, footer-based withdrawal, four denied consent defaults, production-only Google loading from the head and a cross-origin referrer policy. Centralized categories, pillars, on-demand local search, breadcrumbs, structured data, sitemap dates, and automated validation. Existing 18 guides and all public routes retained.

# 1.0.0 | December 21, 2026

18 guides across six topics, production indexing, local full-text search, revised navigation and editorial pages. Existing Google loader and ads.txt retained.

# Understand AV V0.3.0 | Google consent preparation

Adds a dedicated cookie policy, expanded privacy disclosures, publisher verification meta tag and ads.txt. Removes the custom analytics banner and replaces its loader with a production-only, opt-in AdSense tag. Default Google tag and GA4 are disabled. No ad units or paid services added. No article changes. The legacy analytics preference is cleared without altering third-party consent cookies.

Checks: 21 static pages passed. Browser tests intercepted the Google script and verified the default-disabled state, activation only on the exact primary domain, inactive Netlify origin, policy navigation and legacy preference cleanup. Tests did not measure actual Google consent, advertising, approval, vendor behavior or legal compliance. Live Google messages must be published and tested separately. The offline preview is for policy review and does not display Google messages.

Verify the publisher ID and disabling Auto ads directly in AdSense before setting UAV_GOOGLE_CMP=enabled.
