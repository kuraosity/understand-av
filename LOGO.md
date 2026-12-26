# Where the Logo Appears

There is one logo: two rounded lines and a dot. Its shape is written down once, in `public/logo.js`. Every copy is drawn from that file.

It has two looks, and no others:

- **Blue** on white or light pages.
- **White** on a blue tile, on the dark blue footer, or in the header over the dark homepage stage.

On a page it shows twice: once in the header and once in the footer. Don't add it to headings, cards, or badges.

Don't redraw it, drop the dot, change its color, add a ring, or stretch it.

## To Change the Logo

1. Edit `public/logo.js`.
2. Run `npm run logo`. It redraws every logo file.
3. Run `npm run build`. The build stops if a copy is out of date, if a file has its own copy of the shape, or if a file shows the logo without being on this list.
4. Render the pictures in the last two lists again. The logo is part of those photos, so they can't change by themselves.
5. After the site is live, ask Google to look at the homepage again in Search Console. Google picks its icon from the homepage, on its own schedule.

## Changes by Itself

| Where people see it | File that draws it |
| --- | --- |
| Top of every page | `src/components/SiteHeader.astro` using `public/logo.svg`. `src/styles/hero.css` turns it white over the homepage stage |
| Bottom of every page, and the browser tab | `src/pages/[...path].astro` using `public/logo-white.svg` and `public/favicon.svg` |
| Browser tab, bookmarks, Google results | `public/favicon.ico`, `public/favicon.svg` |
| Phone home screens, and the logo in the site details Google reads | `public/icon.png` |
| The moment you solve a tool | `public/play-kit.js` |
| Signs and slides in the 3D rooms | `public/room3d.js`, used by the speaker, screen, projector, stage plot, video switching, and uplighting rooms |
| Raised logo on the lectern in the lighting room | `public/light-3d.js` |

## Needs Changing by Hand

| Where people see it | File that draws it |
| --- | --- |
| AV Mini Golf: the title screen, hole sign, flags, balls, and signs in the scenery | `public/mini-golf/play/index.html`. The game carries its own copies |
| Gaff Roll: the start screen, the tab icon, and signs and screens in the shows | `public/gaff-roll/play/index.html`. The game carries its own copies |
| Gaff Roll cover picture, partly behind the tape | `public/gaff-roll-cover.webp`, taken from the game’s start screen |

## Needs Rendering Again

Rendered with Blender from `art/rooms.py`, `art/covers.py`, `art/scene.py`, and `art/stage.py`, which use `art/umark.png` and `art/lecmark.png`.

- Guide and topic pictures: `public/av-rfp-cover.webp`, `public/compare-av-quotes-cover.webp`, `public/conference-av-cover.webp`, `public/conference-av-equipment-checklist-cover.webp`, `public/event-av-cost-cover.webp`, `public/event-planning.webp`, `public/hybrid-events-cover.webp`, `public/imag-cover.webp`, `public/in-house-av-cover.webp`, `public/live-streaming-cover.webp`, `public/pa-system-cover.webp`, `public/run-of-show-cover.webp`, `public/what-is-av-cover.webp`
- Their small versions: `public/av-rfp-card.webp`, `public/compare-av-quotes-card.webp`, `public/conference-av-card.webp`, `public/conference-av-equipment-checklist-card.webp`, `public/event-av-cost-card.webp`, `public/event-planning-thumb.webp`, `public/hybrid-events-card.webp`, `public/imag-card.webp`, `public/in-house-av-card.webp`, `public/live-streaming-card.webp`, `public/pa-system-card.webp`, `public/run-of-show-card.webp`, `public/what-is-av-card.webp`
- Stage pictures: `public/home-house.webp`, `public/home-phone.webp`, `public/home-show.webp`, `public/home-still.webp`, `public/play-show.webp`, `public/stage-house.webp`, `public/stage-show.webp`
- Inside a guide, from `art/guides.py`: `public/av-room.webp`, `public/pa-parts.webp`

## Needs a New Screenshot

Pictures of the 3D rooms: `public/light-room.webp`, `public/plot-room.webp`, `public/screen-room.webp`, `public/switch-room.webp`, `public/throw-room.webp`, `public/uplight-room.webp`

## Outside This Site

The build can't check these. Update them by hand if they use the logo: Google Search Console, AdSense, Netlify, GitHub, email signatures, and any social profiles.
