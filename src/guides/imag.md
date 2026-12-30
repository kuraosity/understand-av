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
updated: "2026-12-30"
draft: false
featured: false
related: [confidence-monitor, led-vs-projection, stage-lighting, run-of-show]
credit: Understand AV
ads: false
flow: Camera / Mix / Screen
---
At a big show, you often watch the screen more than the stage. That live picture has a name: IMAG, short for image magnification. Say it “EYE-mag.” It puts the back row a few feet from the speaker’s face.

## When Do You Need It?

Sit in the last row and look at someone on the stage.

- **You can’t read their face?** You need it.
- **They’ll hold up something small, or demonstrate with their hands?** You need it, even in a medium room.
- **You can see fine, and the talk is mostly slides?** You can skip it. Spend the screen space on slides.

There’s no exact distance. Judge it from the seat, not from the headcount.

## What It Takes

<figure class="dia"><p class="dia-t">From the Stage to the Big Screen</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 11 6-3v8l-6-3"/></svg>Camera<small>Films the stage</small></li><li class="wire">SDI</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h2M11 10h2M16 10h2M6 14h2M11 14h2M16 14h2"/></svg>Switcher<small>Picks the shot</small></li><li class="wire">Program</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Processor<small>Fits the screen</small></li><li class="wire">Video</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></svg>Side screen<small>Shows it live</small></li></ol><figcaption>Each step adds a little delay. The tool shows how to measure it.</figcaption></figure>

You need someone on the camera and someone choosing the shot. That’s also [the smallest crew a video trade site lists](https://www.provideocoalition.com/imag-101-part-2/): a director who works the switcher, and camera operators. You also need good light on the face, because a camera shows every shadow. A remote-controlled camera lets one person run several.

IMAG isn’t a recording. If you want to keep the video, [plan the recording](/guides/record-an-event/) too.

## Speaker or Slides?

If you have one screen, take turns. If you have two or three, you can show both.

| What’s happening | Show |
| --- | --- |
| The speaker walks on | The speaker |
| They tell a story | The speaker |
| They say “look at this chart” | The slide. Hold it until they finish with it. |
| They pick something up | A close shot of their hands |
| A question from the audience | The person asking, then the speaker |
| You’re not sure | The slide, while you get the next shot ready |

Give people time to read. Cutting away from a chart too early is the most common mistake.

<p class="tip">Before the audience arrives, sit in the last row while someone reads aloud on stage. If you watch them and not the screen, the screen may be too small, too dark, or too far to one side.</p>

## Why the Lips Don’t Match

Every box in the chain takes a moment, so the picture runs a little behind the voice. A small delay goes unnoticed. A bigger one looks like a badly dubbed film, and the closest seats notice it most.

- Turn off extra picture processing on the screens and the camera.
- Use as few converters as you can.
- Ask for “low latency” settings on the switcher and the LED processor.

To check it, film the stage and the screen together on a phone while someone claps. Step through the video and count the frames between the clap and the clap on screen. At 60 frames per second, six frames is a tenth of a second.

## Look Good on a Giant Screen

- Frame from the chest up. Leave a little space above the head.
- Keep the camera at eye level. Too low, and you’re looking up someone’s nose. [More on shots and camera spots](/guides/cameras-for-live-events/).
- Move slowly, and only between shots if you can. The same trade site asks for [slow and steady moves while a camera is live](https://www.provideocoalition.com/imag-101-part-2/), and quick ones when it isn’t.
- Don’t show a shot of the screen itself. You’ll get a tunnel of screens.
- Warn the speaker. Fine stripes shimmer, and [a few other things](/guides/presenting-on-stage/) do too.

## Rehearse These Three

1. The walk from the side of the stage to the lectern.
2. The change from slide to face and back.
3. What goes on screen if the camera fails. A title slide is perfect.

Put the big changes in your [run of show](/guides/run-of-show/), so the camera and the slides follow the same plan.

## Go Deeper: Count the Frames

Every box in the picture’s path takes time, and crews count it in frames. At 60 frames a second, one frame is about 17 milliseconds. A typical chain might look like this:

| Step | Frames |
| --- | --- |
| Camera | 1 |
| Switcher | 1 |
| Screen processor | 2 |
| LED wall | 1 |
| **Total** | **5, or about 83 milliseconds** |

Sound is slow, too. In 83 milliseconds, it travels about 94 feet. So for someone sitting 94 feet from the speakers, the late sound and the late picture arrive together. In the front row, the lips are behind.

That’s why the front of the room notices first. Count your own boxes, take out any you don’t need, and ask what each one adds.

## Words You’ll Hear

- **[PTZ camera](/guides/av-glossary/#term-ptz-camera):** a camera that pans, tilts, and zooms by remote control.
- **[Latency](/guides/av-glossary/#term-latency):** the delay between something happening and you seeing or hearing it.
- **[Program](/guides/av-glossary/#term-program):** the picture that’s on the screens right now.
