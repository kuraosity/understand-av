---
id: AV030
cat: fundamentals
label: Fundamentals
slug: hdmi-vs-sdi
title: "HDMI vs. SDI for Live Events"
desc: "Check an HDMI-to-SDI signal path for converter direction and compatible video formats before connecting the display."
source: "Blackmagic Design, Micro Converter HDMI to SDI 3G technical specifications"
url: "https://www.blackmagicdesign.com/products/microconverters/techspecs/W-CONU-11"
author: Understand AV
date: "2026-12-22"
updated: "2026-12-24"
draft: false
featured: false
related: [av-glossary, signal-flow, slide-size]
credit: Understand AV
ads: false
---
A presentation laptop may offer HDMI while the switcher at the back of the ballroom accepts SDI. Both can carry digital video and audio. They use different signaling, so a connector change alone won’t connect the two systems.

## HDMI vs. SDI at a Glance

| Feature | HDMI | SDI |
| --- | --- | --- |
| Where you see it | Laptops, TVs, and most projectors | Broadcast cameras, switchers, and LED processors |
| Connector | Flat plug held in by friction | Round BNC connector that twists and locks |
| Cable | Many small wires inside | One coaxial cable |
| Usual distance | Short. Many crews stay under about 25 ft (8 m) with ordinary cables. | Long. Good coax can carry 1080p60 about 250 ft (75 m). |
| Copy protection | Some movies and streams are locked and won’t pass through a converter | Doesn’t carry protected content |

The locking connector matters on a stage. Someone can trip on an HDMI cable and pull it out. A BNC connector stays put.

Distance depends on the cable, the picture format, and the equipment. [Belden recommends testing](https://www.belden.com/blog/key-to-video-cable-performance) its common RG6 video cable beyond about 250 ft at 1080p60. Higher formats have a shorter reach. For very long runs, crews use fiber.

## Diagnose the Picture One Connection at a Time

Suppose a guest plugs an HDMI laptop into the lectern. The switcher expects SDI at 1080p50. The laptop works on a nearby HDMI monitor, but the switcher sees nothing. That local test establishes that the laptop can drive one display. It leaves the rest of the route untested.

| Checkpoint | Evidence to collect | Next decision |
| --- | --- | --- |
| Converter | Read the input and output labels on the unit. | Verify that HDMI goes in and SDI comes out. |
| Incoming picture | Read the active output format on the laptop. | Compare resolution, scan type, and frame rate with the converter specification. |
| Switcher | Inspect the format reported at the receiving input. | Check whether that input accepts the incoming timing or has a standards converter. |

[Blackmagic Design’s converter specifications](https://www.blackmagicdesign.com/products/microconverters/techspecs) list directions and formats by model. A list of supported formats does not establish that the device converts between every pair. If the guest is sending 1080p60, try an agreed 1080p50 output before changing the cable run. For a fixed source, verify that a standards converter supports the specific input and output pair.

Save the tested settings with the [signal diagram](/guides/signal-flow/). A technician taking over at lunch should be able to recreate the test without the original laptop.

## Start at the Destination

Write down the switcher input format, then work back toward the laptop. For an SDI input and an HDMI source, choose a converter with HDMI in and SDI out. A unit labeled SDI to HDMI serves the reverse path unless it explicitly supports both directions.

A sample route is laptop, HDMI adapter, HDMI cable, powered HDMI-to-SDI converter, SDI cable, and switcher. If the final display accepts only HDMI, the output end may need another conversion.

## Check the Exact Picture Format

Suppose the show runs at 1080p59.94 and the laptop defaults to a 4K desktop. Check the supported formats for the adapter, converter, and switcher. A converter that changes the signal type may leave resolution and frame rate unchanged. Set a common format or specify a scaler that performs the required conversion.

For a short direct connection to a compatible display, HDMI can simplify the setup. For a longer run through existing SDI infrastructure, verify the installed cable path at the required signal rate. Test the entire route instead of relying on a universal distance limit.

## Rehearse a Source Swap

Play a clip with speech. Confirm picture at the switcher and sound on the intended mixer channel. Switch to the second laptop and back. If the picture returns without audio, check which audio output the computer selected when the adapter reconnected.

Label each converter with its input and output, and include its power supply in the [signal flow diagram](/guides/signal-flow/).
