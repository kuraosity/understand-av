---
id: AV028
cat: lighting
label: Lighting
slug: dmx-lighting
title: "What Is DMX Lighting and How Does It Work?"
desc: "Read a lighting patch, calculate address ranges and trace a fixture that responds to the wrong control."
source: "ETC, DMX512 information"
url: "https://support.etcconnect.com/ETC/Getting_Started_with_ETC_and_FAQ/DMX512-Info"
author: Understand AV
date: "2026-12-22"
draft: false
featured: false
related: [stage-lighting, uplighting, color-temperature]
credit: Understand AV
ads: false
---
DMX512 carries lighting control values from a controller to devices such as stage lights. A universe contains up to 512 control slots. A single fixture may use several consecutive slots for functions such as intensity, color and movement.

## Read a fixture schedule

Suppose three fixtures each use a six-channel mode. The first starts at address 1 and uses 1 through 6. The second starts at 7 and uses 7 through 12. The third starts at 13 and ends at 18.

The last occupied address is the start address plus the channel count minus one. A six-channel fixture starting at 508 would end at 513, beyond this universe. Choose an available range that fits or allocate the fixture to another universe.

## Find an unexpected response

Imagine the second fixture changes color when you fade the first. Compare the universe, address and mode on each fixture against the console patch. If the first unit is actually in an eight-channel mode, its last two addresses overlap the planned range for the second.

Two identical fixtures intentionally set to the same address and mode can follow the same values. That may be fine for a pair of matching uplights. It prevents an independent fade on just one of them.

## Hand over the patch

List the fixture location, model, mode, universe and start address. During rehearsal, have the lighting operator bring up each position separately and compare it with the drawing. Save a copy after any changes so that tomorrow’s crew can reproduce the [stage look](/guides/stage-lighting/).
