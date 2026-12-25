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
updated: "2026-12-25"
draft: false
featured: false
related: [stage-lighting, uplighting, color-temperature]
credit: Understand AV
ads: false
---
DMX512 carries lighting control values from a controller to devices such as stage lights. A universe contains up to 512 control slots. A single fixture may use several consecutive slots for functions such as intensity, color, and movement.

## How the Lights Connect

DMX runs in one line. A cable goes from the controller to the first light, from that light to the second, and so on.

<figure class="dia"><p class="dia-t">One Line, Light to Light</p><ol class="path"><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Controller<small>Sends the values</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 1<small>Address 1</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 2<small>Address 13</small></li><li class="wire">DMX</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8l2 8H6zM12 12v3M7 20l5-5 5 5"/></svg>Light 3<small>Then a terminator</small></li></ol><figcaption>Connect each light to the next one. Finish the line with a terminator.</figcaption></figure>

- **Use DMX cable.** The standard connector has five pins, though many smaller lights use three. A microphone cable may fit, but it isn’t made for this signal and can cause flicker.
- **Stop at 32 devices** on one line. After that, add a splitter.
- **Don’t split the line with a Y cable.** Use a powered splitter instead.
- **Finish with a terminator.** This small plug goes in the last light and stops the signal from bouncing back.

[ENTTEC’s guide](https://support.enttec.com/dmx/dmx-basics/dmx-termination-when-the-120-ohm-resistor-matters) explains when the terminator matters. If lights flicker at random, check the cables and the terminator before you change any addresses.

## Check the Patch before the Fixtures Arrive

[ETC’s DMX glossary](https://www.etcconnect.com/WebDocs/Apps/MosaicRecordApp/Content/DMX%20Record%20Help/C-Reference/3.1.0-DMXGlossary.htm) describes a universe of 512 control channels. A fixture’s footprint is the number of addresses its selected mode occupies. Read that number from the model’s channel chart. The number of physical lights alone won’t tell you how much room is left.

Suppose an operator reserves addresses 1–24 for existing equipment. Starting at 25 leaves 488 slots. Forty 12-channel fixtures fit with eight slots to spare. Switch those same fixtures to a 16-channel mode and only 30 fit in the remaining range.

Try 14 channels instead. Fixture 34 ends at address 500, leaving 12 slots. Fixture 35 needs 14, so it cannot fit entirely within this universe.

Before assigning a second universe, verify the console output, the node port, and the fixture mode against the patch. The calculator assumes a continuous free block. It cannot detect reservations or inspect a connected rig. See [ETC’s troubleshooting notes](https://support.etcconnect.com/ETC/Getting_Started_with_ETC_and_FAQ/DMX512-Info) for physical network issues.

## Read a Fixture Schedule

Suppose three fixtures each use a six-channel mode. The first starts at address 1 and uses 1 through 6. The second starts at 7 and uses 7 through 12. The third starts at 13 and ends at 18.

The last occupied address is the start address plus the channel count minus one. A six-channel fixture starting at 508 would end at 513, beyond this universe. Choose an available range that fits or allocate the fixture to another universe.

## Find an Unexpected Response

Imagine the second fixture changes color when you fade the first. Compare the universe, address, and mode on each fixture against the console patch. If the first unit is actually in an eight-channel mode, its last two addresses overlap the planned range for the second.

Two identical fixtures intentionally set to the same address and mode can follow the same values. That may be fine for a pair of matching uplights. It prevents an independent fade on just one of them.

## When a Fixture Changes Mode

Forty fixtures beginning at address 25 use addresses 25–504 in 12-channel mode. Switch them all to 14-channel mode and only 34 complete fixtures fit in the same remaining space. The last of those ends at 500. Twelve slots remain, two short of the next fixture.

Document the mode alongside each start address. If the remaining six fixtures move to another universe, confirm its output assignment and available range before repatching.

## Hand Over the Patch

List the fixture location, model, mode, universe, and start address. During rehearsal, have the lighting operator bring up each position separately and compare it with the drawing. Save a copy after any changes so that tomorrow’s crew can reproduce the [stage look](/guides/stage-lighting/).

## Words You’ll Hear

- **[DMX address](/guides/av-glossary/#term-dmx-address):** the first channel a light listens to.
- **[Moving head](/guides/av-glossary/#term-moving-head):** a light that turns and tilts by remote control, so it uses many channels.
