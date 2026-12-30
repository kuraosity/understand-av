---
id: AV034
cat: video
label: Video
slug: video-switchers
title: "Video Switchers Explained"
desc: "A video switcher picks what the audience sees. Learn program, preview, cuts, and fades, then switch a live show yourself in 3D."
source: "Blackmagic Design, Getting Started with ATEM Mini"
url: "https://www.blackmagicdesign.com/products/atemmini/gettingstarted"
author: Understand AV
date: "2026-12-24"
updated: "2026-12-30"
draft: false
featured: false
related: [hdmi-vs-sdi, imag, live-streaming]
credit: Understand AV
ads: false
---
A video switcher takes in several pictures, such as two cameras and a slide computer, and sends one of them to the screen. The person running it decides what the audience sees at every moment. The buttons look complicated, but most of the job uses only a few of them.

## Program and Preview

<figure class="dia"><p class="dia-t">Many Pictures In, One Picture Out</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 11 6-3v8l-6-3"/></svg>Cameras<small>One or more</small></li><li class="wire">SDI</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h2M11 10h2M16 10h2M6 14h2M11 14h2M16 14h2"/></svg>Switcher<small>You choose here</small></li><li class="wire">Program</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></svg>Screen<small>What people see</small></li></ol><figcaption>Every source goes into the switcher. In this basic setup, the program picture goes to the screen, the stream, and the recorder.</figcaption></figure>

**Program** is the picture the audience sees right now. Its button lights red. **Preview** is the picture you’re getting ready. On many switchers its button lights green. In the tool here, preview says Next.

On bigger switchers, the crew member at the desk [keeps one hand on the preview row and the other on Cut and Auto](https://www.provideocoalition.com/imag-101-part-2/).

The safe habit is always the same:

1. Choose the next picture on **preview**.
2. **Look at it.** Is it the right slide? Is the camera in focus?
3. Press **Cut** or **Auto** to send it to the screen.

Preview gives you a chance to catch a mistake while nobody else can see it.

## Cut or Fade?

- **Cut** changes the picture instantly. It’s the best choice for most of a show, especially [between cameras](/guides/cameras-for-live-events/).
- **Auto** runs a timed transition, usually a short dissolve from one picture to the other. It suits a change of mood, such as going into a video or a closing slide.

A long fade between two cameras can look like a mistake. When you aren’t sure, cut.

## What Else a Switcher Does

| Feature | What it does | Typical use |
| --- | --- | --- |
| Picture in picture | Puts a small picture over a larger one | A speaker in the corner of the slides |
| Key | Lays graphics over the picture | A name and title at the bottom of the screen |
| Still store | Holds saved images | A logo to show if a computer fails |
| Aux output | Sends a different picture to another screen | Slides for the [confidence monitor](/guides/confidence-monitor/) while the audience sees a camera |
| Multiview | Shows every source on one monitor | Seeing all your choices at once |

## Choose the Right Size

Count your sources first. Two cameras, one slide computer, one backup computer, and one video player make five inputs. Leave a spare.

Then check three things:

- **Connectors.** Small switchers use HDMI. Larger rooms use SDI, which runs farther. Read [HDMI vs. SDI](/guides/hdmi-vs-sdi/) before you order cables.
- **Formats.** Some switchers convert each input to match the show. Others need every source set the same way.
- **Outputs.** The big screen, the stream, and the recorder may each need one.

## How to Follow a Live Show

- Keep the [run of show](/guides/run-of-show/) beside the switcher and stay one step ahead on preview.
- When a speaker says “on this slide,” show the slide. When they step away and tell a story, show the camera.
- Never cut to a camera that is moving, unless you planned it.
- Keep a clean logo or holding slide on one button. It’s your safe place if a computer freezes.
- If the wrong picture goes out, fix it calmly with one cut. The audience forgets quickly.

<p class="tip">Before the doors open, press every source once and look at the big screen, not only your own monitor.</p>

## Practice without Any Equipment

In the [tool on this page](#workshop), a host talks and you choose the picture. First you tap and it goes live. Then you get the next picture ready before anyone sees it. Last, you decide between a cut and a fade. Open the full desk under it when you want to see how the buttons look on a switcher.

## Words You’ll Hear

- **[Multiviewer](/guides/av-glossary/#term-multiviewer):** one screen that shows the operator every source at once.
- **[Tally light](/guides/av-glossary/#term-tally-light):** a small lamp that shows which camera is live.
- **[Lower third](/guides/av-glossary/#term-lower-third):** a name and title near the bottom of the picture.
- **[Scaler](/guides/av-glossary/#term-scaler):** a device that changes a picture’s size or format to suit a screen.
