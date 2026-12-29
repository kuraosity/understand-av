---
id: AV028
cat: lighting
label: Lighting
slug: dmx-lighting
title: "What Is DMX Lighting and How Does It Work?"
desc: "DMX lets one desk control many lights. Learn how channels, addresses, and universes work, then set the address on a dark light and turn it on."
source: "ETC, DMX512 information"
url: "https://support.etcconnect.com/ETC/Getting_Started_with_ETC_and_FAQ/DMX512-Info"
author: Understand AV
date: "2026-12-22"
updated: "2026-12-28"
draft: false
featured: false
related: [lighting-cues, stage-lighting, uplighting]
credit: Understand AV
ads: false
---
One person at a desk can control a hundred lights. DMX is how. It sends every light a list of numbers, many times a second, and each light listens only for its own.

## Think of It as Mailboxes

A DMX line has 512 mailboxes, called **channels**. Each one holds a number from 0 to 255. A light needs a few mailboxes in a row: one for brightness, one for red, one for green, and so on.

<figure class="how"><img src="/dmx-strip.svg" width="1200" height="330" loading="lazy" alt="Three lights share one DMX line. Each uses 12 channels. Light 1 starts at 1, light 2 at 13, and light 3 at 25. The rest of the 512 channels are free."/></figure>

The first mailbox a light uses is its **address**. These lights use 12 channels each, so the second one starts at 13 and the third at 25. All 512 together are called a **universe**. When you run out, you start another.

## How the Lights Connect

A cable goes from the desk to the first light, from that light to the second, and so on.

<figure class="dia"><p class="dia-t">One Line, Light to Light</p><ol class="path"><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Controller<small>Sends the values</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 1<small>Address 1</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 2<small>Address 13</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 3<small>Then a terminator</small></li></ol><figcaption>Connect each light to the next one. Finish the line with a terminator.</figcaption></figure>

- **Use DMX cable.** The standard plug has five pins, though many smaller lights use three. A microphone cable may fit, but it isn’t made for this signal and can cause flicker.
- **Stop at 32 devices** on one line. After that, add a splitter.
- **Don’t use a Y cable** to split the line. Use a powered splitter instead.
- **Finish with a terminator.** This small plug goes in the last light and stops the signal from bouncing back.

## Set Up a Light in Four Steps

1. **Pick a mode.** The menu on the light offers a few, such as 6 or 12 channels. Fewer channels are simpler. More give you finer control.
2. **Set the address.** Take the last light’s address and add its number of channels. Light 1 starts at 1 and uses 12, so light 2 starts at 13.
3. **Tell the desk.** Choose the same light, the same mode, and the same address. This is called the patch.
4. **Turn it up.** Bring up one light at a time and check that the right one answers.

Write the address on a piece of tape on the light. You’ll want it when the light is 20 feet in the air.

## When a Light Misbehaves

| What happens | Look here first |
| --- | --- |
| One light does nothing | Power, then its address, then its mode |
| Two lights copy each other | They have the same address. For a matching pair, that’s fine. |
| A light turns the wrong color | The mode on the light and the mode on the desk don’t match |
| Every light after one point is dead | The cable or the light at that point |
| Lights flicker at random | A bad cable, a microphone cable, or no terminator |

## Will It All Fit?

Multiply the number of lights by the channels each one uses. Forty lights at 12 channels need 480, so they fit in one universe with 32 to spare. Switch them to 14 channels and they need 560, which doesn’t fit.

A light can’t be split across two universes. If the last one would run past 512, move the whole light to the next universe.

## Hand It Over

Leave a list for the next person: where each light hangs, what it is, its mode, its universe, and its address. Save the show file, and keep a copy somewhere other than the desk.

[ETC’s DMX notes](https://support.etcconnect.com/ETC/Getting_Started_with_ETC_and_FAQ/DMX512-Info) and [ENTTEC’s page on terminators](https://support.enttec.com/dmx/dmx-basics/dmx-termination-when-the-120-ohm-resistor-matters) go deeper.

## Go Deeper: What’s on the Wire

A DMX cable carries one long list, over and over: channel 1, channel 2, and so on to 512. A full list goes out about 44 times a second, which is why fades look smooth.

Lights don’t answer back. Each one waits for its own numbers and ignores the rest. That explains a few everyday rules:

- **Nothing tells you a light missed its cue.** You have to look at it.
- **The last light needs a terminator.** It’s a small plug that stops the signal from bouncing back along the cable.
- **Up to 32 lights share a line.** After that, use a splitter, which gives you fresh lines to work with.
- **DMX cable isn’t mic cable.** The plugs can look alike, but mic cable can make long lines flicker.

Need more than 512 channels? You add another list, called a universe. Large shows send dozens of them over a [network](/guides/av-networks/).

## Words You’ll Hear

- **[DMX address](/guides/av-glossary/#term-dmx-address):** the first channel a light listens to.
- **[Universe](/guides/av-glossary/#term-universe):** one group of 512 channels.
- **[Terminator](/guides/av-glossary/#term-terminator):** a small plug that ends the line.
- **[Moving head](/guides/av-glossary/#term-moving-head):** a light that turns and tilts by remote control, so it uses many channels.
