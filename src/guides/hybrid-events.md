---
id: AV032
cat: event-planning
label: Event Planning
slug: hybrid-events
title: "AV for Hybrid Events"
desc: "Why remote guests hear an echo, or nothing at all. See how sound and video travel in both directions at a hybrid event, and what to test first."
source: "Comrex, Mix-Minus and Eliminating Echo"
url: "https://www.comrex.com/wp-content/uploads/2018/01/Mix-Minus-and-eliminating-Echo.pdf"
author: Understand AV
date: "2026-12-24"
updated: "2026-12-30"
draft: false
featured: false
related: [live-streaming, audio-mixers, breakout-rooms]
credit: Understand AV
ads: false
---
A hybrid event has people in the room and people joining from somewhere else. A one-way stream lets the remote group watch. A hybrid event lets them take part, so sound and video have to travel in both directions.

## Four Paths, Not One

<figure class="dia"><p class="dia-t">What Goes Out and What Comes Back</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Room mics<small>Speaker and audience</small></li><li class="wire">In</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Builds each mix</small></li><li class="wire">Both ways</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Call computer<small>Runs the meeting</small></li><li class="wire hdmi">Internet</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M10 7.5v5l4-2.5zM8 20h8"/></svg>Remote guest<small>Hears and speaks</small></li></ol><figcaption>The mixer is the meeting point. It sends the room to the remote guest and brings the remote voice back to the room.</figcaption></figure>

Check each path by itself:

1. The **room hears** the remote guest through the speakers.
2. The **remote guest hears** every microphone in the room, including audience questions.
3. The **room sees** the remote guest on a screen.
4. The **remote guest sees** the speaker and the slides.

If you record the session, the [recording](/guides/record-an-event/) is a fifth path. It needs both the room and the remote voices.

## Why Remote Guests Hear Themselves

Sound takes a moment to cross the internet. If the mixer sends a remote guest’s own voice back to them, they hear it again a fraction of a second later. It’s very hard to keep talking over your own echo.

The fix is a **[mix-minus](/guides/av-glossary/#term-mix-minus)**. The audio operator builds a mix with everything in the room, minus the remote guest’s own voice, and sends that to the call. With two separate remote guests on two separate calls, each one gets their own mix.

A remote guest can cause an echo too. If they use laptop speakers, their microphone may pick up the room and send it back. Ask every remote speaker to wear headphones or earbuds. [What to send them before the day](/guides/remote-speakers/) covers the rest.

To find which guest is causing it, use [this test from Shure](https://www.shure.com/en-US/insights/how-to-fix-echo-and-calibrate-meeting-room-audio). Keep talking while each person on the call mutes, one at a time. When the echo stops, the person who just muted is the source.

<p class="tip">“Everything except yourself.” That’s all a mix-minus is.</p>

## Give the Remote Audience a Person

People online can’t catch the moderator’s eye. Name one person in the room to watch the chat, read questions aloud, and speak up when remote sound or slides stop. That person shouldn’t also be running audio or video.

| Job | What they watch | When they step in |
| --- | --- | --- |
| Remote host | Chat and raised hands | A question is waiting, or viewers report a problem |
| Audio operator | The mix sent to the call | A room microphone is missing online |
| Video operator | The picture sent to the call | Slides or camera stop updating |

## Make the Room Work for Both Groups

- **Repeat the question.** If an audience member has no microphone, remote guests hear silence. The same goes for [a panel](/guides/panel-microphones/).
- **Put the remote guest’s face near the speaker’s eye line.** A [confidence monitor](/guides/confidence-monitor/) works well for this.
- **Send slides directly** into the call instead of pointing a camera at the screen.
- **Allow for delay.** Leave a pause after asking the remote guest a question.
- **Use a wired connection** for the call computer, and check the speed with the [streaming tool](/guides/live-streaming/#workshop).

## A Ten-Minute Test

Have a colleague join from outside the building with headphones on. Then:

1. Speak into every room microphone. Can they hear each one?
2. Ask them to count to ten. Does the room hear it clearly, with no ringing?
3. Ask if they heard an echo while counting.
4. Play a video with sound. Do they hear it, or only see it? A [separate mix for the stream](/guides/live-stream-sound/) usually fixes that.
5. Record two minutes and play it back. Are both sides on the recording?

Do this with the actual call link on show day. A test link can have different settings.
