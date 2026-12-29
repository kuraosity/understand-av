---
id: AV031
cat: video
label: Video
slug: live-streaming
title: "Live Streaming an Event"
desc: "How to live stream an event: follow the signal from camera to viewer, check the venue’s upload speed, and have a backup ready."
source: "YouTube Help, live encoder settings, bitrates, and resolutions"
url: "https://support.google.com/youtube/answer/2853702"
author: Understand AV
date: "2026-12-24"
updated: "2026-12-29"
draft: false
featured: false
related: [live-stream-sound, cameras-for-live-events, hybrid-events]
credit: Understand AV
ads: false
---
A live stream sends one finished program from the venue to people watching online. It needs clean sound, a picture, and an internet connection that holds steady for the whole show. The connection is the part that most often gets checked too late.

## How a Stream Gets to the Viewer

<figure class="dia"><p class="dia-t">From the Stage to a Viewer</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 11 6-3v8l-6-3"/></svg>Cameras<small>And slides</small></li><li class="wire">Video</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h2M11 10h2M16 10h2M6 14h2M11 14h2M16 14h2"/></svg>Switcher<small>Picks the shot</small></li><li class="wire">Program</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Encoder<small>Makes the stream</small></li><li class="wire">Upload</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 11a3.5 3.5 0 0 0 1 7z"/></svg>Platform<small>Copies it out</small></li><li class="wire hdmi">Internet</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Viewer<small>At home</small></li></ol><figcaption>The encoder turns the finished program into a stream. Everything after it depends on the venue’s upload speed.</figcaption></figure>

The **encoder** can be a small box, a feature built into the switcher, or software on a computer. It squeezes the video into a steady flow of data. The streaming platform receives that one flow and sends a copy to every viewer. That’s why a bigger audience doesn’t need a faster connection at the venue.

Sound takes its own route. The [audio mixer](/guides/audio-mixers/) should send the stream a separate mix, because a music track that fills the room may be too quiet, or too loud, for someone wearing earbuds. Here’s how to get [good sound for a live stream](/guides/live-stream-sound/).

## How Much Upload Speed You Need

Streaming uses **upload** speed, which is often much slower than the download speed a venue advertises. Start with the bitrate of your stream, measured in megabits per second (Mbps). Add anything else that shares the line, such as a backup stream or a video call.

Then leave room. Many crews want a tested upload speed of at least twice the total. A connection that only just fits will stutter when somebody else starts a large upload. Vimeo gives [the same advice about extra room](https://vimeo.com/blog/post/upload-speed-for-streaming), and suggests a network cable instead of Wi-Fi.

<figure class="dia"><p class="dia-t">One 6 Mbps Stream on a 20 Mbps Line</p><ul class="reach"><li style="--w:30%"><b>Your stream <span>6 Mbps</span></b><i></i></li><li class="part" style="--w:10%"><b>Other traffic <span>2 Mbps</span></b><i></i></li><li style="--w:100%"><b>Tested upload speed <span>20 Mbps</span></b><i></i></li><li class="scale" aria-hidden="true"><span>0</span><span>10 Mbps</span><span>20 Mbps</span></li></ul><figcaption>This is an example. The stream and other traffic use 8 of 20 Mbps. The rest is headroom for dips in speed.</figcaption></figure>

Platforms change their recommended bitrates, so look up the current figure for your resolution and frame rate. YouTube keeps a [table of encoder settings](https://support.google.com/youtube/answer/2853702) for this.

## Questions to Ask the Venue

- Can we have a **wired connection** at the control desk? Shared guest Wi-Fi slows down when the audience arrives.
- Is the line **reserved for us**, or do other rooms use it?
- What **upload speed** is promised in writing, and what does it cost?
- Does the network **block** streaming services or ask for a login page?
- Who can we call if it drops during the show?

Run a speed test at the control desk at the same time of day as your event. Run it more than once and plan around the slowest result.

## Plan for the Moment It Fails

| If this fails | Viewers see | What helps |
| --- | --- | --- |
| Venue internet | A frozen picture | A second connection from a different provider, such as a cellular bonding unit |
| Encoder | The stream stops | A spare encoder sending to the platform’s backup address |
| Sound to the stream | A silent picture | One person listening to the stream on headphones all day |
| Platform or login | Nothing at all | A second operator with access to the account |

Always [record in the room](/guides/record-an-event/) as well. If the stream breaks up, you still have a clean copy to post later.

<p class="tip">Ask one person to watch the public stream on a phone that isn’t on the venue network. It’s the only way to see what viewers see.</p>

## Why Viewers Are a Few Seconds Behind

A stream is never quite live. The encoder needs a moment to squeeze the video, the platform needs a moment to copy it, and each phone or computer saves a little before it plays. Together that’s often somewhere from 5 to 30 seconds.

Many platforms have a low-delay setting. It brings home closer to the room, but there’s less saved up when the internet hiccups, so the picture can freeze more often. Use it when viewers take part, and leave it off when they only watch. Either way, wait a little after you ask people at home a question.

## Before You Go Live

<a class="continue" download="av-live-stream-checklist.pdf" href="/av-live-stream-checklist.pdf">Download the live stream checklist (PDF)</a>

1. Send a **private test stream** from the actual desk with the actual cameras.
2. Play a video with music and check that viewers hear it in sync.
3. Confirm you have **permission** to stream the speakers, slides, and music. Platforms can mute or stop a stream over a song.
4. Turn on [captions](/guides/captions/) and check that they appear for viewers.
5. Put up a holding slide with the start time before anyone joins.

If [remote guests](/guides/remote-speakers/) also need to speak, you’re planning a [hybrid event](/guides/hybrid-events/), which adds a return path for their sound.

<p class="tip">A word you’ll hear: <a href="/guides/av-glossary/#term-stream-key"><b>Stream key</b></a>. It means a private code that links an encoder to a streaming page. Guard it like a password.</p>

## Go Deeper: How Much Space Will It Take?

Internet speed is counted in megabits, and files are counted in megabytes. There are 8 bits in a byte. For a stream at 6 megabits per second:

1. In one second: 6 ÷ 8 = **0.75 megabytes**
2. In one hour: 0.75 × 3,600 = 2,700 megabytes, or **2.7 gigabytes**

A six-hour conference is about 16 GB. That’s how much the venue’s internet has to carry, without a break. If you’re using a phone’s connection as a backup, check its data limit first.

Your own recording should be much better quality than the stream, so it needs far more room. At 50 megabits per second, one hour is about 22 GB. Bring twice the space you think you need.
