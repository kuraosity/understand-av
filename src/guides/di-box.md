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
updated: "2026-12-25"
draft: false
featured: false
related: [signal-flow, audio-mixers, pa-system]
credit: Understand AV
ads: false
---
A direct injection box, usually called a DI, takes a source such as a bass guitar and provides a balanced output for the sound system. A typical stage DI feeds a microphone input. Check the actual box and instrument before selecting a cable or input setting.

## Why Not Just Run a Long Cable?

A guitar cable or laptop cable is unbalanced, so it picks up more noise as it gets longer. The signal from many instruments also weakens and loses high notes. A DI box sits next to the source and changes the signal into the balanced kind a microphone cable carries. That cable can then run a long way to the mixer.

<figure class="dia"><p class="dia-t">Where the DI Goes</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 10 6-6M18 3l3 3M13 8c-2-1-4 0-5 2-1.5.5-4 1-4.5 4S5.5 20.5 8.5 20s4-3 4.5-4.5c2-1 3-3 2-5z"/></svg>Instrument<small>Or laptop</small></li><li class="wire hdmi">Short cable</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>DI box<small>Balances the signal</small></li><li class="wire">Long XLR</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Microphone input</small></li></ol><figcaption>Keep the instrument cable short. The balanced cable after the DI can run all the way to the stage box.</figcaption></figure>

**Passive or active?** A passive DI needs no power and suits strong sources such as keyboards and laptops. An active DI needs power, usually 48-volt phantom power sent up the cable from the mixer. It suits quiet sources such as a bass without a battery.

**Stop a laptop buzz.** If you hear a hum when the charger is plugged in, press the ground lift switch on the DI. It breaks the loop that causes many hums. If the box uses phantom power, check its manual, because on some models [lifting the ground also cuts the power](https://www.radialeng.com/di-questions).

## Choose the Input Around the Pickup

Start by asking the player what sits between the pickup and the cable. Two identical-looking acoustic guitars can present different signals if one has a built-in preamp.

[Radial’s JDI Stereo manual](https://www.radialeng.com/wp-content/uploads/2018/03/jdi-stereo-manual.pdf#page=6) discusses how the electrical load on the pickup can change what you hear. A passive piezo pickup deserves particular attention. Check the pickup maker’s recommended input impedance against the DI or preamp specification. The word “active” alone won’t tell you whether the input is suitable.

| Source at the end of the cable | Starting point | What to verify |
| --- | --- | --- |
| Passive bass plugged straight in | High-impedance instrument input or active DI | Compare note attack with the player’s familiar sound. |
| Guitar with a passive piezo | Piezo-compatible preamp or DI | Match the specified load and listen for changes in body tone. |
| Laptop headphone jack | Stereo DI or a USB audio interface | Listen for a buzz with the charger plugged in. |
| Keyboard with powered line outputs | Compatible line inputs or a suitable passive DI | Check peak level and whether the patch needs both channels. |

For an active device, confirm its power requirements in the manual before patching. Use an instrument or line output for this exercise. A loudspeaker output requires equipment specifically rated for that purpose.

## Make the Comparison Fair

Have the musician repeat a quiet phrase and a hard attack through both candidate paths. Match the listening levels before asking which sounds closer to the intended tone. Write down the instrument, output jack, DI model, and pad setting beside the [mixer channel](/guides/audio-mixers/). That note makes a late instrument change much easier to diagnose.

## Follow a Bass Guitar

Connect the instrument to the DI input. If the player needs their own amplifier, a thru socket on a suitable DI can pass the instrument signal to that amp. The balanced output goes to the stage box and on to the console.

This arrangement lets the engineer hear the instrument independently of a microphone on the cabinet. It also means the direct signal may sound different from the amp. Ask the performer which part of the sound matters.

## Decide How Many Channels to Reserve

A keyboard player may use a stereo piano patch. For stereo, plan two direct channels or a stereo DI with two outputs. Label left and right at both ends. For mono, check the instrument manual for a designated mono output and audition the patch with that connection.

If the keyboard already has balanced outputs and the console accepts their level, ask the engineer whether a direct line connection will work.

## Listen before Doors

Have the performer play the loudest passage. If the sound distorts, check where it first becomes distorted, including the instrument output and DI input. A pad on a compatible box can reduce excessive input level. Turning down the room fader cannot undo distortion already present in the source.

Write the final channel count on the [stage plot](/guides/stage-plot/) so the crew can prepare the right number of connections.

## Words You’ll Hear

- **[Balanced audio](/guides/av-glossary/#term-balanced-audio):** a way to send sound over three wires so noise picked up on the way cancels out. That’s what leaves the DI box.
- **[Mic level and line level](/guides/av-glossary/#term-mic-level-and-line-level):** two signal strengths. A DI box brings a stronger source down to the tiny level a microphone input expects.
