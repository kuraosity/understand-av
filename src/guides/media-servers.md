---
id: AV072
cat: video
label: Video
slug: media-servers
title: "Media Servers and Extra-Wide Screens"
desc: "That giant screen across the stage is often several projectors working as one. Learn how blending, canvases, and media servers fit together."
source: "Dataton, WATCHOUT Edge Blending"
url: "https://docs.dataton.com/guide/watchout/devices/edge-blending.html"
author: Understand AV
date: "2026-12-29"
updated: "2026-12-30"
draft: false
featured: false
related: [led-vs-projection, slide-size, video-switchers]
credit: Understand AV
ads: false
---
A laptop can fill one screen. A stage-wide picture, with a video in the middle and slides on each side, needs a **[media server](/guides/av-glossary/#term-media-server)**: a powerful computer that plays pictures and video across many screens and keeps them together.

## One Big Canvas

The team starts by drawing the whole picture on one wide page, called the **[canvas](/guides/av-glossary/#term-canvas)**. Then the media server cuts it up and sends each projector or LED wall its own piece.

Inside the canvas are smaller boxes, often called windows. One holds the slides, one holds the live camera, and the background moves behind them.

## Why the Pictures Overlap

If two projectors only touch edge to edge, you’ll see a line or a gap. So each one shines a little way into the next one’s picture.

That overlap is twice as bright, so the server fades one picture out while the other fades in. It’s called **[edge blending](/guides/av-glossary/#term-edge-blending)**. Done well, nobody can tell where one ends. Some projectors can do it without a server. Epson’s manual has you [pick the edge, set how wide the blend is, and choose a gradient](https://files.support.epson.com/docid/cpd6/cpd61218/source/adjustments/tasks/multi_projector_tasks/multi_projector_edge_blending.html).

<figure class="dia"><p class="dia-t">Two Projectors, One Picture</p><ol class="path"><li class="dev">Left picture<small>Fades out at its right edge</small></li><li class="wire">Overlap</li><li class="dev key">Right picture<small>Fades in at its left edge</small></li></ol><figcaption>An overlap of about 10 to 20 percent of the width gives the fade enough room.</figcaption></figure>

LED walls don’t need this. Their panels sit side by side with no overlap. A wrapped building does, and [projection mapping](/guides/projection-mapping/) uses the same trick.

## What the Slides Team Needs to Know

- **The exact canvas size,** in pixels. Send it early, before anyone designs.
- **Where the windows are.** Draw a simple map with the size of each one.
- **Where the seams are.** Keep faces and small text away from the overlap.
- **What format to send.** Ask the media server operator, and test one file that day.

A normal slide is 16 wide by 9 tall. Stretch it across a wide canvas and everyone looks squashed. Make a wide design, or put normal slides in a window.

## Always Have a Second One

Big shows run two media servers with the same files, in step with each other. If the first one stops, the operator switches to the second. Copy every late change to both.

## Words You’ll Hear

- **Output:** One feed from the server to a projector, LED wall, or screen.
- **Preset or look:** A saved layout, such as “slides left, camera right.”
- **Test pattern:** A grid with numbers that shows every edge and corner.

## Go Deeper: Work Out the Canvas

Add up the projector widths, then take away one overlap for each seam.

Three projectors, each 1,920 pixels wide, with an overlap of 384 pixels (20 percent):

1. Three widths: 3 × 1,920 = 5,760
2. Two seams: 2 × 384 = 768
3. Canvas width: 5,760 − 768 = **4,992 pixels**

The height stays at one projector’s height, 1,080. So the designer gets one page, 4,992 by 1,080, and a map of the two seams.

<p class="tip">Ask for the test pattern first, before any pretty pictures. If the grid lines are straight and the numbers are in order, the rest is easy.</p>
