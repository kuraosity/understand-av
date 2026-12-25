---
id: AV014
cat: video
label: Video
slug: imag
title: "When Does a Conference Need IMAG?"
desc: "IMAG shows live video of the speaker on the big screens. Learn when a conference needs it, and why the picture can run behind the voice."
source: "Ross Video, Mosaic video processing for IMAG"
url: "https://www.rossvideo.com/products/production-switchers/mosaic/"
author: Understand AV
date: "2026-12-21"
updated: "2026-12-25"
draft: false
featured: false
related: [confidence-monitor, led-vs-projection, stage-lighting, run-of-show]
credit: Understand AV
ads: false
flow: Camera / Mix / Screen
---
Image magnification, often shortened to IMAG, shows a live camera picture on a display for people in the room. Start with a specific visual detail. Does the last row need to see the presenter’s facial expression, a small object in their hands, or the figures in a spreadsheet?

## Read a Delay Measurement in Context

The camera sees a presenter tap the lectern. The audience sees the tap on the wall a moment later. To compare those moments, record a short test with the physical action and its screen image in the same shot. Step through the recording and count the frames between them. Use the test recording’s actual capture rate for the calculation.

<figure class="dia"><p class="dia-t">From the Stage to the Big Screen</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 11 6-3v8l-6-3"/></svg>Camera<small>Films the stage</small></li><li class="wire">SDI</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h2M11 10h2M16 10h2M6 14h2M11 14h2M16 14h2"/></svg>Switcher<small>Picks the shot</small></li><li class="wire">Program</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Processor<small>Fits the screen</small></li><li class="wire">Video</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></svg>Side screen<small>Shows it live</small></li></ol><figcaption>Each step adds a little delay. The tool shows how to measure it.</figcaption></figure>

For example, six frames at 120 frames per second represent about 50 milliseconds. Six frames at 30 frames per second represent 200 milliseconds. A report that says only “six frames late” leaves the production lead guessing.

[Ross Video discusses processing latency in IMAG systems](https://www.rossvideo.com/products/production-switchers/mosaic/). A processor specification covers only part of the route. Repeat the test through the actual camera, switcher, processor, and display. If an alternate path changes the result, record what changed alongside the measurement.

Treat this as a rehearsal estimate. Recording cadence and screen refresh can shift the apparent first frame. It measures picture delay relative to the stage action. To assess lip sync, listen to the room audio while watching the presenter from an audience seat.

## Run a Back-Row Test

Have someone stand in the planned speaking area and demonstrate a typical gesture. Sit at the rear and then at the outer edge of the seating. Write down which information is lost. A wide shot that shows the whole stage may add little if attendees already see the stage clearly.

For a product demonstration, try a close view of the presenter’s hands. If the important detail is a software menu, send the laptop output directly. A camera aimed at the laptop screen introduces an extra step and may make small labels harder to read.

## Plan Three Moments on One Screen

Suppose you have one central screen and a presenter introducing a new device.

1. During the welcome, show a medium shot of the speaker.
2. As the presenter says “watch the latch,” cut to the detail camera. Confirm the device is in frame before taking that shot.
3. When the comparison chart appears, switch to the full slide. Keep it visible long enough to follow the explanation.

With two independent outputs you might keep the chart on one side and the camera on the other. Test both seating extremes before relying on that split. Two screens carrying the same output cannot show independent views without a routing change.

## Ask What Else Is Included

Check camera positions against seating, ask who calls the cuts and review lighting on the camera feed. Watch a speaker’s lips while listening to the room sound for distracting delay. Ask separately about recording, permissions, and delivery. A live image in the room alone gives you no saved program.

Add the three picture changes to your [run of show](/guides/run-of-show/) so camera and graphics operators can rehearse together.

## Rehearse a Handoff between Slides and Camera

A presenter walks through a chart, points to a small figure, then turns to interview a guest. At the switcher, the temptation is to follow the person as soon as they move. Listen for the last reference to the chart.

| Spoken cue | Room screens | Camera operator |
| --- | --- | --- |
| “Look at the last column” | Hold the chart | Frame the guest |
| “How did your team do it?” | Take the guest once framed | Hold through the opening answer |
| “Let’s go back to that number” | Return to the chart | Prepare the two-person shot |

Decide what stays on screen if the camera is still moving when the question starts. A prepared title slide can cover the transition. Give the caller the slide number and rehearse that fallback once. Check the result from an outside seat where the nearest screen and the stage are in different directions.

<p class="tip">A word you’ll hear: <a href="/guides/av-glossary/#term-ptz-camera"><b>PTZ camera</b></a>. It means a camera that pans, tilts, and zooms by remote control.</p>
