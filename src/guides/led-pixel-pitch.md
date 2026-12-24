---
id: AV026
cat: video
label: Video
slug: led-pixel-pitch
title: "LED Wall Pixel Pitch Explained"
desc: "Why you can see dots on an LED wall, and how far back the picture looks smooth. Learn pixel pitch with a short cartoon and a hands-on tool."
source: "Planar, pixel pitch and viewing distance"
url: "https://www.planar.com/blog/2025/what-is-pixel-pitch-and-why-does-it-matter/"
author: Understand AV
date: "2026-12-22"
updated: "2026-12-24"
draft: false
featured: false
related: [slide-size, projection-screen-size, led-vs-projection]
credit: Understand AV
ads: false
---
Pixel pitch measures the distance from the center of one LED pixel to the center of the next, usually in millimeters. At the same physical width, a smaller pitch gives the designer more pixels to work with.

## How Close Can People Sit?

There’s no single rule, so use two simple checks.

- **Nearest seat.** One meter of distance for each millimeter of pitch is a [common minimum](https://europe.4wall.com/help/help-led-wall-viewing-distance-n-102). A 2.5 mm wall suggests a front row at least 2.5 m (about 8 ft) away.
- **Smooth picture.** Multiply the pitch by 10 to get a distance in feet. [Planar uses this shortcut](https://www.planar.com/media/439462/understanding-viewing-distance.pdf). A 2.5 mm wall looks smooth from about 25 ft.

Between those two distances the picture works, but some people may notice the dots. Small text needs a finer pitch than video does. Look at the wall in person before you order.

## Build the Canvas before You Export

[Planar’s explanation of pixel pitch](https://www.planar.com/blog/2025/what-is-pixel-pitch-and-why-does-it-matter/) describes the center-to-center spacing between neighboring pixels. For a first estimate, divide the active width in millimeters by the pitch in millimeters. For the final artwork, use the cabinet map.

Imagine a supplier offers 500 mm square cabinets with 192 pixels per side. Eight across and four high give you a 4 × 2 m wall (about 13.1 × 6.6 ft) with a 1,536 × 768 canvas. That’s a 2:1 image. A 16:9 slide fitted to the full height occupies about 1,365 pixels across. Decide who will design the remaining space before anyone exports a deck.

Add a fifth row in the calculator. The wall now has 960 pixels of height. A centered 16:9 slide uses 864, leaving 48 pixels above and below. Ask the designer to show both layouts with the same slide.

Ask the processor operator for the active image rectangle and its position in the incoming feed. Send a test image with numbered corners and a circle. Missing numbers suggest cropping. An oval suggests unequal scaling. Check the [slide dimensions](/guides/slide-size/) before revising every graphic.

## Compare Two Walls of Equal Size

Take a hypothetical 4.8-meter by 2.7-meter wall. Convert those dimensions to 4,800 by 2,700 millimeters before dividing by pitch.

- At 2.5 mm, the grid is 1,920 by 1,080 pixels.
- At 3 mm, the grid is 1,600 by 900 pixels.

Both surfaces have the same shape. A 1,920 by 1,080 slide can map directly to the first grid if the processor is set accordingly. On the second, a full-screen slide needs scaling. A thin line may soften even when the text looks fine.

## Ask for the Cabinet Map

Pitch labels can be rounded. Ask the supplier for the pixel dimensions of one cabinet and the number across and down. Eight cabinets across at 240 pixels each give a width of 1,920 pixels. Confirm whether any of that area belongs to side graphics or a camera window.

## Handing the Canvas to a Designer

For this wall, specify a full-canvas background at 1,536 × 768 pixels. A centered presentation leaves about 85 pixels per side. Keep sponsor names out of those narrow margins unless you have checked them from the back row. A continuous color or texture is easier to align across both edges.

Send the processor operator a test image with the four corners labeled. Confirm the mapping before anyone builds an entire deck around it.

## Test from Both Ends

From the nearest seat, inspect faces, gradients, and the gaps between pixels. From the back, ask someone to read a chart label. If the label is physically too small, increasing the pixel count alone won’t make it larger.

If the event includes [camera coverage](/guides/imag/), record the wall behind a presenter with the planned camera and lens. Look for distracting patterns in playback before approving the background.
