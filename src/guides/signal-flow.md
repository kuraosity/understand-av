---
id: AV008
cat: fundamentals
label: Fundamentals
slug: signal-flow
title: "How to Draw an AV Signal Flow Diagram"
desc: "Draw the path from each source to every screen and speaker. A simple signal flow diagram helps you find a missing picture or sound fast."
source: "Yamaha, Basic audio signal flow"
url: "https://www.yamaha.com/US/houseofworship/downloadables/Audio-System-How-to-Guides/Basic-Audio.pdf#page=2"
author: Understand AV
date: "2026-12-21"
updated: "2026-12-25"
draft: false
featured: false
related: [di-box, what-is-av, pa-system, slide-size]
credit: Understand AV
ads: false
flow: Source / Route / Output
---
Take a blank sheet and draw a box for each place a person expects to hear or see something. For a training session that might be the wall display, the instructor’s desk monitor, and the room speakers. Working backwards from those boxes exposes missing connections faster than listing every cable in the equipment case.

## Separate What the Room Hears from What Gets Recorded

[Yamaha’s introduction to signal flow](https://www.yamaha.com/US/houseofworship/downloadables/Audio-System-How-to-Guides/Basic-Audio.pdf#page=2) follows sound from the source through the system. On a conference desk, draw a second line wherever the signal splits. A working loudspeaker proves only that its own path works.

<figure class="dia"><p class="dia-t">One Laptop, Two Destinations</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Laptop<small>Video clip</small></li><li class="wire">Sound</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Splits the signal</small></li><li class="wire">Room send</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.2"/></svg>Speakers<small>In the room</small></li><li class="wire hdmi">Record send</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>Recorder<small>A separate path</small></li></ol><figcaption>The mixer splits the sound. If the room is fine and the recording is silent, look at the second path.</figcaption></figure>

For a rehearsal, put a spoken count on a presentation laptop. Ask the room operator to listen in the audience while a second person records ten seconds. Play the recording back through headphones. If it contains speech from the lectern but no count, the recorder captured at least one source. Follow the laptop channel into the recording mix before replacing the recorder.

On the [audio mixer](/guides/audio-mixers/), check the send assignment and where that send taps the channel. Consult the desk manual for mute and fader behavior. Document which controls affect both destinations so the next operator can adjust room volume without accidentally changing the recording.

## Draw Two Paths from One Laptop

Suppose a teacher runs a video with spoken instructions. In this example a switcher sends picture to both displays and separates the audio for a mixer. Check that the actual model supports those outputs.

- Picture travels from laptop to switcher input 1, then from outputs A and B to wall and desk.
- Sound travels from the same input to the switcher audio output, mixer channels 5 and 6, main mix, and powered speakers.
- The teacher’s microphone enters mixer channel 1. It shares only the final part of the sound path with the laptop.

Write a short test beside each destination. “Video visible” is incomplete for the desk if the teacher also needs a countdown.

## Tracing a Fault from the Last Working Point

The wall picture is good but the desk is blank. The laptop has produced a usable image on one path. Check the desk input selection and the assignment of output B before changing laptop settings. A global change could interrupt the working picture.

Now imagine both screens work and the teacher is audible, but the video is silent. Play a known spoken clip. Does the laptop send sound to the connected device? Does the mixer show activity on channels 5 and 6? Compare that observation to the [PA signal path](/guides/pa-system/).

If a screen says No Signal, start with the [quick checks](/guides/no-signal/) before you trace the rest.

## Labeling an AV Signal Flow Diagram

When a backup laptop moves to input 3, mark that change while everyone is still in the room. Write the time and the initials of the person who checked each destination. A replacement operator should be able to point to the last working route without unplugging anything.

## What a Working Room Mix Proves

A presenter plays a video. The room hears the soundtrack, but the recording contains only speech. Draw a fork at the mixer and label one branch “room” and the other “record.” Hearing the soundtrack confirms the shared path up to that fork if both feeds use the same input.

Check the playback channel’s send to the recording mix, then the output patch, recorder input, and recorded file. Play back a short test with speech and video together. A moving meter alone cannot tell you which source it represents.

## Mark the Split before You Start Troubleshooting

Use this sketch for the two-display example above. Each branch names the output you can ask a colleague to check.

<figure class="route"><figcaption>Laptop → switcher input 1</figcaption>
<ul><li>Output A → wall display</li><li>Output B → desk display</li><li>Audio out → mixer 5/6 → main mix → speakers</li></ul></figure>

Suppose the instructor sees a countdown at the desk but expects the slide. That screen has power and receives a picture. Ask the operator which source is assigned to output B. Check the agreed destination list before changing anything. A countdown might be exactly what the next speaker requested.

Write the intended picture beside each output and update it when the room changes sessions. “B to desk” identifies the cable. “B to desk, slides for workshop, countdown for keynote” also tells the next operator what success looks like.

<p class="tip">A word you’ll hear: <a href="/guides/av-glossary/#term-stage-box"><b>Stage box</b></a>. It means a box on stage that collects microphone cables and sends them to the mixer together.</p>
