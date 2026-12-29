---
id: AV024
cat: audio
label: Audio
slug: di-box
title: "What Is a DI Box and When Do You Need One?"
desc: "A DI box connects a guitar, keyboard, or laptop to the mixer without the buzz. Learn when you need one, and trace the signal step by step."
source: "Radial Engineering, JDI questions and answers"
url: "https://www.radialeng.com/product/jdi/faq"
author: Understand AV
date: "2026-12-22"
updated: "2026-12-28"
draft: false
featured: false
related: [signal-flow, audio-mixers, pa-system]
credit: Understand AV
ads: false
---
A DI box is a small metal box that sits between an instrument and the sound system. It turns the signal from a guitar, keyboard, or laptop into one that can travel a long way without picking up noise. The letters stand for direct injection, but everyone just says “DI.”

## Why Not Just Run a Long Cable?

A guitar cable picks up more noise the longer it gets, and many instruments lose their high notes along the way. A microphone cable doesn’t have that problem. It carries a balanced signal, which cancels most of the noise it picks up. A DI box changes the first kind into the second, right next to the instrument.

<figure class="dia"><p class="dia-t">Where the DI Goes</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 10 6-6M18 3l3 3M13 8c-2-1-4 0-5 2-1.5.5-4 1-4.5 4S5.5 20.5 8.5 20s4-3 4.5-4.5c2-1 3-3 2-5z"/></svg>Instrument<small>Or laptop</small></li><li class="wire hdmi">Short cable</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>DI box<small>Balances the signal</small></li><li class="wire">Long XLR</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Microphone input</small></li></ol><figcaption>Keep the instrument cable short. The balanced cable after the DI can run all the way to the stage box.</figcaption></figure>

## Passive or Active?

| | Passive DI | Active DI |
| --- | --- | --- |
| Needs power? | No | Yes. Usually 48 volts sent up the cable from the mixer, called phantom power |
| Best for | Strong signals, such as keyboards and laptops | Quiet signals, such as a bass with no battery |
| If it’s silent | Check the cables | Check that phantom power is on |

## Which One for Which Instrument?

| What’s plugged in | Start with | Then listen for |
| --- | --- | --- |
| Bass with no battery | Active DI | Does it sound like their bass? Ask the player. |
| Bass or guitar with a battery | Passive DI | Any crackle on the loud notes |
| Acoustic guitar with a pickup but no battery | A preamp or DI made for piezo pickups | A thin or harsh sound, which means a poor match |
| Keyboard | Passive DI, two for stereo | Both sides, left and right |
| Laptop headphone jack | Stereo DI | A buzz when the charger is plugged in |

Two acoustic guitars can look the same and need different boxes, because one has a small preamp hidden inside. Ask the player, “Does your guitar take a battery?” That one question saves a lot of guessing. [Radial’s JDI Stereo manual](https://www.radialeng.com/wp-content/uploads/2018/03/jdi-stereo-manual.pdf#page=6) explains why the wrong match changes the tone.

<p class="tip">Never plug the speaker output of an amplifier into a DI box unless the box is rated for it. Use the instrument, or a line output.</p>

## Stop a Laptop Buzz

A laptop hums as soon as its charger goes in. Press the switch marked **ground lift** on the DI. It breaks the loop that causes many hums.

If the box runs on phantom power, check its manual first. On some models, [lifting the ground also cuts the power](https://www.radialeng.com/di-questions).

## Plug In a Bass, Step by Step

1. Turn that channel down at the mixer.
2. Run a short instrument cable from the bass to the DI input.
3. If the player has their own amp, run a second cable from the socket marked **thru** to the amp.
4. Run a microphone cable from the DI to the stage box.
5. If the DI is active, turn on phantom power.
6. Bring the level up while they play.

Now the mixer hears the bass directly, even if the amp on stage is turned down. It may sound cleaner than the amp does. Ask the player which one is “their” sound. Some shows use both, with a mic in front of the amp.

## Stereo Needs Two of Everything

A stereo piano sound uses two sockets on the keyboard, two channels on the DI, two cables, and two channels on the mixer. Label left and right at both ends. If you’re short of channels, look for a socket marked **L/Mono** and use only that one.

Write the final count on the [stage plot](/guides/stage-plot/) so the crew runs the right number of cables.

## If the Loud Parts Sound Rough

Have the player hit the loudest part of the song. If it distorts, turning down the room won’t help, because the sound was already rough when it reached the mixer. Press the **pad** switch on the DI, which makes the signal smaller. Then check the volume on the instrument.

If you’re choosing between two boxes, play the same quiet part and loud part through each, at the same volume. The louder one almost always seems better, even when it isn’t. Then note the winner beside the [mixer channel](/guides/audio-mixers/).

## Words You’ll Hear

- **[Balanced audio](/guides/av-glossary/#term-balanced-audio):** a way to send sound over three wires so noise picked up on the way cancels out. That’s what leaves the DI box.
- **[Mic level and line level](/guides/av-glossary/#term-mic-level-and-line-level):** two signal strengths. A DI box brings a stronger source down to the tiny level a microphone input expects.
