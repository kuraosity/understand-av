---
id: AV030
cat: fundamentals
label: Fundamentals
slug: hdmi-vs-sdi
title: "HDMI vs. SDI for Live Events"
desc: "HDMI suits short cables. SDI locks in place and reaches much farther. Compare the two for live events and learn which converter goes where."
source: "Blackmagic Design, Micro Converter HDMI to SDI 3G technical specifications"
url: "https://www.blackmagicdesign.com/products/microconverters/techspecs/W-CONU-11"
author: Understand AV
date: "2026-12-22"
updated: "2026-12-28"
draft: false
featured: false
related: [av-glossary, signal-flow, slide-size]
credit: Understand AV
ads: false
---
The laptop at the lectern has HDMI. The switcher at the back of the ballroom has SDI. Both cables carry picture and sound, but they speak different languages, so you need a small box called a converter between them.

## HDMI vs. SDI at a Glance

<figure class="dia"><p class="dia-t">From the Lectern to the Screen</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Laptop<small>At the lectern</small></li><li class="wire hdmi">HDMI</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Converter<small>HDMI in, SDI out</small></li><li class="wire sdi">Long SDI</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h2M11 10h2M16 10h2M6 14h2M11 14h2M16 14h2"/></svg>Switcher<small>At the back</small></li><li class="wire sdi">SDI</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></svg>Screen<small>Or its processor</small></li></ol><figcaption>Keep the HDMI cable short. Put the converter near the laptop and let SDI cover the distance.</figcaption></figure>

| Feature | HDMI | SDI |
| --- | --- | --- |
| Where you see it | Laptops, TVs, and most projectors | Broadcast cameras, switchers, and LED processors |
| Connector | Flat plug held in by friction | Round BNC connector that twists and locks |
| Cable | Many small wires inside | One coaxial cable |
| Usual distance | Short. Many crews stay under about 25 ft (8 m) with ordinary cables. | Long. Good coax can carry 1080p60 about 250 ft (75 m). |
| Copy protection | Some movies and streams are locked and won’t pass through a converter | Doesn’t carry protected content |

<p class="tip">Someone can trip on an HDMI cable and pull it out. A locking SDI connector stays put.</p>

## How Far Can Each Cable Go?

<figure class="dia"><p class="dia-t">How Far Will It Reach?</p><ul class="reach"><li class="hdmi" style="--w:10%"><b>HDMI <span>About 25 ft</span></b><i></i></li><li class="sdi" style="--w:100%"><b>SDI <span>About 250 ft</span></b><i></i></li><li class="scale" aria-hidden="true"><span>0 ft</span><span>125 ft</span><span>250 ft</span></li></ul><figcaption>Typical working distances for a 1080p60 picture, drawn to scale. Your cable and equipment set the actual limit.</figcaption></figure>

The cable, the picture size, and the equipment all matter. [Belden recommends testing](https://www.belden.com/blog/key-to-video-cable-performance) its common RG6 video cable beyond about 250 ft at 1080p60. A 4K picture won’t reach as far. For very long runs, crews use fiber.

## So Which One Should I Use?

- **The screen is close to the laptop.** Use HDMI. It’s one cable and nothing to power.
- **The screen is across the room.** Use a converter by the laptop, then SDI.
- **People will walk near the cable.** SDI is safer, because it locks. Tape it down either way.
- **You’re using professional cameras.** They usually have SDI already.

## Buy the Right Converter

Converters work in one direction, and the label tells you which.

- **HDMI to SDI** goes next to the laptop.
- **SDI to HDMI** goes next to a TV or a projector.

It’s easy to grab the wrong one, since they look the same. Read the label before you leave the shop, and again before you leave the room. Most converters need power, so pack the power supply with the box.

## When the Picture Still Won’t Come Up

The laptop works on a small monitor, but the big screen stays black. That’s good news, because now you know the laptop is fine. Check the rest in order.

1. **Is the converter on?** Look for a light.
2. **Is it facing the right way?** The laptop goes into the side marked HDMI in.
3. **Does the format match?** Look at the laptop’s display settings, then at what the switcher expects.

Number three catches a lot of people. Say the laptop sends 60 frames a second and the switcher wants 50. They [don’t match](/guides/edid-explained/). Everything is plugged in correctly, and nothing appears. A simple converter changes the plug, not the picture, so set the laptop to match. If you can’t change the laptop, you need a **scaler**, which can. [Blackmagic Design lists the formats](https://www.blackmagicdesign.com/products/microconverters/techspecs) each of its converters accepts.

For more first checks, see [No Signal?](/guides/no-signal/). For the other plugs in the case, see [AV Cables by Picture](/guides/av-cables/).

## Try It before the Show

Play a video with someone talking. Check three things: the picture, the sound, and whether the lips match the voice.

Then unplug the laptop, plug in a second one, and switch back. Laptops sometimes forget where to send the sound after a swap. It’s better to find that out now.

Stick a label on each converter that says what goes in and what comes out, and write the working settings on your [signal flow diagram](/guides/signal-flow/). Whoever takes over at lunch will thank you.

## Words You’ll Hear

- **[EDID](/guides/av-glossary/#term-edid):** a message the screen sends back to say which formats it accepts.
- **[HDCP](/guides/av-glossary/#term-hdcp):** the copy protection that can turn a movie black.
- **[NDI](/guides/av-glossary/#term-ndi):** a way to send video over a computer network instead of either cable.
