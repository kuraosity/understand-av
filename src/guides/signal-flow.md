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
updated: "2026-12-30"
draft: false
featured: false
related: [di-box, what-is-av, pa-system, slide-size]
credit: Understand AV
ads: false
flow: Source / Route / Output
---
A signal flow diagram is a map. It shows where every sound and picture starts, what it passes through, and where it ends up. It takes ten minutes to draw, and it can save a show.

## Draw One in Five Steps

Use a pencil. It’s going to change.

1. **Write down where things end up.** Every screen and every speaker, on the right side of the page.
2. **Write down where they start.** Every microphone, laptop, and camera, on the left.
3. **Put the boxes in the middle.** The mixer, the switcher, and anything else a cable passes through.
4. **Join them up.** Draw one line for each cable. Put an arrow on it, and use blue for picture and black for sound.
5. **Label the ends.** “Laptop to input 3” is useful. “Video” isn’t.

Starting from the end is the trick. It’s how you spot the screen nobody planned a cable for.

## One Laptop, Two Paths

Look for the places where a line splits. This laptop feeds the room and a recording.

<figure class="dia"><p class="dia-t">One Laptop, Two Destinations</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Laptop<small>Video clip</small></li><li class="wire">Sound</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Splits the signal</small></li><li class="wire">Room send</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.2"/></svg>Speakers<small>In the room</small></li><li class="wire hdmi">Record send</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>Recorder<small>A separate path</small></li></ol><figcaption>The mixer splits the sound. If the room is fine and the recording is silent, look at the second path.</figcaption></figure>

If the room sounds fine and the recording is silent, the laptop is fine. So is the cable into the mixer. The problem has to be after the split. You just skipped half the work.

While you draw, write down how strong each signal is. A microphone sends a tiny one, called **mic level**. A laptop or player sends a much stronger one, called **line level**. [Shure’s guide](https://content-files.shure.com/publications/educationalPublications/en/audio-systems-guide-for-meetings-and-conferences.pdf) explains what happens when they’re swapped: a player in a mic input overloads it, and a microphone in a line input can barely be heard.

## Tracing a Fault from the Last Working Point

When something goes wrong, don’t start swapping cables. Put your finger on the map.

1. Find the last place that still works.
2. Look at the next step after it.
3. Change one thing, and check again.
4. If it didn’t help, put it back.

| What you notice | What it tells you |
| --- | --- |
| One screen works, the other’s black | The laptop is fine. Look after the split. |
| Both screens are black | Look before the split: the laptop, its cable, the switcher input |
| The mixer’s meter moves, but the room is silent | Sound is getting in. Look at the outputs and the speakers. |
| The meter doesn’t move | Sound isn’t getting in. Look at the microphone and its cable. |

For a black screen, start with the [quick checks](/guides/no-signal/).

## Let the Map Save You Twice

- **Before the show,** use it as a packing list. Every line is a cable, and every arrowhead needs the right plug.
- **At setup,** tick each line when you’ve tested it. Don’t only check that the light is on. Play a video with speech, and listen.
- **During the show,** tape it to the desk. A person who’s never seen the room can follow it.

## Practice on Your Own TV

You already own a small AV system. Draw it, and you’ll have done every step above.

1. On the right, write the TV’s screen and its speakers. If you have a soundbar, write that too.
2. On the left, write what plays: a streaming stick, a game console, or a cable box.
3. Draw a line for each cable, and note which HDMI socket it uses.
4. Look at the sound. Does it stop at the TV, or carry on to the soundbar?

Now test your map. Your show has a picture and no sound. Which part would you check first, and which can you skip? The streaming stick is sending a picture, so its cable is working. Start with the volume, then follow the sound from the TV to the soundbar.

## Keep It Useful

Match the names on the map to the tape on the cables. When something moves, change the map while you’re standing there. Write the date on it, so nobody trusts an old one.

You don’t need special software. A clear photo of a neat pencil drawing is enough for most rooms. [Yamaha’s introduction](https://www.yamaha.com/US/houseofworship/downloadables/Audio-System-How-to-Guides/Basic-Audio.pdf#page=2) shows more examples for sound.

Once you can follow the path, you can find what’s broken on it. [AV troubleshooting](/guides/av-troubleshooting/) shows you how to do it in a few tests.

## Words You’ll Hear

- **[Stage box](/guides/av-glossary/#term-stage-box):** a box on stage that collects microphone cables and sends them to the mixer together.
- **[Patch](/guides/av-glossary/#term-patch):** to connect one thing to another, or the list of what’s connected.
- **[Input list](/guides/av-glossary/#term-input-list):** a table of every microphone and source, and where it plugs in.
