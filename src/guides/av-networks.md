---
id: AV079
cat: fundamentals
label: Fundamentals
slug: av-networks
title: "AV Networks for Beginners"
desc: "Sound, video, and lighting now share network cables. Learn what an address is, why a switch matters, and how to fix the common problems."
source: "Audinate, Dante Information for Network Admins"
url: "https://community.extremenetworks.com/zxxfm75553/attachments/zxxfm75553/ExtremeSwitching_VSP_Fabric_Engine/2790/2/Dante-information-for-network-admins.pdf"
author: Understand AV
date: "2026-12-29"
updated: "2026-12-30"
draft: false
featured: false
related: [event-wifi, signal-flow, hdmi-vs-sdi]
credit: Understand AV
ads: false
---
Behind many shows there’s a small computer network. One cable can carry 64 microphones. Another can control every light on the stage. It works a lot like the network at home, with stricter rules.

## Three Parts

- **Devices:** mixers, stage boxes, cameras, media servers, and lights.
- **Cables:** usually Cat 5e or Cat 6, up to about 328 feet (100 meters). Longer runs use fiber.
- **A [switch](/guides/av-glossary/#term-network-switch),** the box in the middle. Everything plugs into it, and it passes each message to the right place.

## Every Device Needs an Address

An **[IP address](/guides/av-glossary/#term-ip-address)** is a device’s number on the network, such as 192.168.1.20. Two rules cover most problems:

1. **No two devices share one.** If they do, both misbehave, and often only sometimes.
2. **The first part has to match.** On a simple network, 192.168.1.20 can talk to 192.168.1.35. It can’t find 192.168.5.35.

Some devices pick an address by themselves. Others need you to type one in. Either way, write it down.

<figure class="dia"><p class="dia-t">Can They Talk?</p><ol class="path"><li class="dev">Mixer<small>192.168.1.20</small></li><li class="wire">Yes</li><li class="dev key">Switch</li><li class="wire">No</li><li class="dev">Stage box<small>192.168.5.35</small></li></ol><figcaption>The third number is different, so the mixer can’t find the stage box. Change it to 1.</figcaption></figure>

## What Travels on It

| Signal | Names you’ll hear | How much space |
| --- | --- | --- |
| Lighting control | sACN, Art-Net | Tiny |
| Sound | [Dante](/guides/av-glossary/#term-dante), AES67 | Small, but it can’t be late |
| Video | [NDI](/guides/av-glossary/#term-ndi) | Large |
| Files and email | | Comes in bursts |

Sound is the fussy one. A web page can arrive half a second late and nobody cares. Late sound is a click or a gap.

## Keep the Show on Its Own

Give the show its own switch and cables. Don’t share them with the guests, the office, or the building’s Wi-Fi. On larger shows, a network technician can split one switch into separate groups, called VLANs, so video can’t crowd out sound.

Use cables for anything that matters. Wi-Fi is fine for a tablet that controls the mixer, as long as the show carries on if the tablet drops out.

## Don’t Make a Loop

Plug both ends of a cable into the same switch and messages can run in circles until nothing gets through. Some switches protect themselves, and many small ones don’t. If everything stops right after someone plugs in a cable, take that cable out.

## When Something’s Missing

1. **Look at the lights** on the switch. No light means no connection, so try another cable.
2. **Check the address.** Is the first part right, and is anyone else using it?
3. **Restart that one device,** not everything.
4. **Ask what changed.** Something usually did.

## Two Networks for Big Shows

Some gear has two network sockets, primary and secondary. Each goes to its own switch with its own cables. If one side fails, the sound keeps going on the other, and nobody hears a thing. Never connect the two sides together.

## Go Deeper: Does It Fit?

A common network link carries 1,000 megabits a second. A Dante sound connection uses about 6, and it can hold up to four channels.

[Biamp’s Dante notes](https://support.biamp.com/General/Networking/Dante) give the limit for sound alone. One 1,000-megabit link can carry 512 channels each way. An older 100-megabit link carries 48.

| What | Each | How many | Total |
| --- | --- | --- | --- |
| Sound, 64 channels | 6 | 16 | 96 |
| Full HD video over NDI | about 130 | 4 | 520 |
| Lighting control | under 1 | 10 | under 10 |
| **Total** | | | **about 626** |

It fits on one link with room to spare. Add four more cameras and it doesn’t, so the video needs a faster link or its own switch.

<p class="tip">Tape a list to the lid of the network case: every device, its address, and the socket it’s plugged into. At 7 a.m. it’s the best page in the building.</p>
