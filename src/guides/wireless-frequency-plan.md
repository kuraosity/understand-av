---
id: AV077
cat: audio
label: Audio
slug: wireless-frequency-plan
title: "How to Plan Wireless Channels for a Big Show"
desc: "Two wireless mics can create a third signal that ruins another one. Learn how crews scan, plan, and test dozens of wireless channels."
source: "Shure, All About Wireless Intermodulation"
url: "https://www.shure.com/en-US/insights/all-about-wireless-intermodulation-distortion"
author: Understand AV
date: "2026-12-29"
draft: false
featured: false
related: [wireless-microphones, stage-monitors, concert-crew]
credit: Understand AV
ads: false
---
Four [wireless mics](/guides/wireless-microphones/) are easy. Forty, plus earpieces and crew headsets, need a plan. On a big show, one person looks after every wireless device in the building. The job is called **[frequency coordination](/guides/av-glossary/#term-frequency-coordination)**.

## Start with a List

Write down everything that sends a signal through the air: microphones, in-ear monitors, crew headsets, camera links, and anything the band or a guest brings. For each one, note the model, the range it can tune to, and who’s using it.

The one nobody mentioned is the one that causes trouble. Ask visiting crews and TV teams early.

## See What’s Already There

TV stations use some of the same space, and they’re different in every city. So:

1. Look up which TV channels are on the air at the venue’s address.
2. Scan the room when you arrive, with everyone else’s gear switched on.
3. Scan again just before doors. Things change.

## Why Even Spacing Goes Wrong

Two transmitters close together can create extra signals that nobody turned on. It’s called **[intermodulation](/guides/av-glossary/#term-intermodulation)**, or “intermod.” The strongest ones land the same distance away on each side.

<figure class="dia"><p class="dia-t">Two Mics, Four Signals</p><ol class="path"><li class="wire">517 extra</li><li class="dev key">518<small>Mic 1</small></li><li class="dev key">519<small>Mic 2</small></li><li class="wire">520 extra</li></ol><figcaption>The mics are 1 MHz apart, so the extras are 1 MHz away on each side. Don’t put a third mic at 520.</figcaption></figure>

Space your mics evenly, like 518, 519, and 520, and every extra lands on another mic. Uneven gaps let the extras fall where nobody’s listening.

## Let the Software Do It

Nobody works out forty channels by hand. The makers’ coordination software takes your list, your scan, and the TV channels, and finds a set that fits. For a few mics from one maker, the built-in groups do the same job.

Keep mics and in-ear transmitters in separate blocks, with a gap between them.

## Test Everything Together

One mic at a time proves very little. Turn on every transmitter, spread them out as they’ll be in the show, and listen to each receiver.

Then turn off one mic at a time and look at its receiver. It should go quiet. If it still shows a strong signal, something else is on that channel.

## During the Show

- Keep two or three tested spare channels, written at the top of the plan.
- Give a copy to sound, monitors, video, and the stage manager.
- Label every pack with its name and channel.
- Nobody changes a channel without telling the person in charge.

## Know the Rules

Every country decides which ranges you can use, and they change. In the United States, most wireless microphones now work below 608 MHz. Big productions can apply to the FCC for a license that gives them more protection. Check the [FCC’s wireless microphone page](https://www.fcc.gov/wireless/bureau-divisions/broadband-division/wireless-microphones) before you buy or rent.

<a class="continue" download="av-wireless-sheet.xlsx" href="/av-wireless-sheet.xlsx">Download the wireless channel sheet (Excel)</a>

## Go Deeper: Find the Extras

For two channels, A and B, the two strongest extras are:

- Twice A, minus B
- Twice B, minus A

With mics at 518.0 and 519.4:

1. 2 × 518.0 − 519.4 = **516.6**
2. 2 × 519.4 − 518.0 = **520.8**

So a third mic at 520.8 is a bad choice, and so is anything very close to it. Many makers suggest staying at least a quarter of a megahertz away. Three mics make nine of these extras, and ten mics make hundreds. That’s why we have software.

<p class="tip">Put transmitters down apart from each other. A pile of live packs on one table makes far more extras than the same packs on ten people.</p>
