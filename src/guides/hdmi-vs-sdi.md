---
id: AV030
cat: fundamentals
label: Fundamentals
slug: hdmi-vs-sdi
title: "HDMI vs. SDI for Live Events"
desc: "Map the path from a presentation laptop to a video switcher and check conversion direction, format and sound."
source: "Blackmagic Design, Micro Converter HDMI to SDI 3G technical specifications"
url: "https://www.blackmagicdesign.com/products/microconverters/techspecs/W-CONU-11"
author: Understand AV
date: "2026-12-22"
draft: false
featured: false
related: [av-glossary, signal-flow, slide-size]
credit: Understand AV
ads: false
---
A presentation laptop may offer HDMI while the switcher at the back of the ballroom accepts SDI. Both can carry digital video and audio. They use different signaling, so a connector change alone won’t connect the two systems.

## Start at the destination

Write down the switcher input format, then work back toward the laptop. For an SDI input and an HDMI source, choose a converter with HDMI in and SDI out. A unit labeled SDI to HDMI serves the reverse path unless it explicitly supports both directions.

A sample route is laptop, HDMI adapter, HDMI cable, powered HDMI-to-SDI converter, SDI cable and switcher. If the final display accepts only HDMI, the output end may need another conversion.

## Check the exact picture format

Suppose the show runs at 1080p59.94 and the laptop defaults to a 4K desktop. Check the supported formats for the adapter, converter and switcher. A converter that changes the signal type may leave resolution and frame rate unchanged. Set a common format or specify a scaler that performs the required conversion.

For a short direct connection to a compatible display, HDMI can simplify the setup. For a longer run through existing SDI infrastructure, verify the installed cable path at the required signal rate. Test the entire route instead of relying on a universal distance limit.

## Rehearse a source swap

Play a clip with speech. Confirm picture at the switcher and sound on the intended mixer channel. Switch to the second laptop and back. If the picture returns without audio, check which audio output the computer selected when the adapter reconnected.

Label each converter with its input and output, and include its power supply in the [signal flow diagram](/guides/signal-flow/).
