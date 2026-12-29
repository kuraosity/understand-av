---
id: AV037
cat: fundamentals
label: Fundamentals
slug: no-signal
title: "No Signal? Get a Picture on the Screen"
desc: "The laptop is on and the screen says No Signal. Check the input, the plugs, and the display setting, in that order. Then follow the picture."
source: "Microsoft, Troubleshoot external monitor connections in Windows"
url: "https://support.microsoft.com/en-us/windows/troubleshoot-external-monitor-connections-in-windows-5b46f4a4-9634-06bb-7622-f960facdfd49"
author: Understand AV
date: "2026-12-25"
draft: false
featured: false
related: [av-cables, hdmi-vs-sdi, signal-flow]
credit: Understand AV
ads: false
---
The first speaker plugs in, and the big screen says No Signal. It’s one of the most common hiccups at any event, and the fix is often small. The message only means that the screen is on and waiting, and that nothing is reaching the input it’s listening to.

## Three Checks to Try First

<figure class="dia"><p class="dia-t">Start at the Screen and Walk Back</p><ol class="path"><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="12" rx="1"/><path d="M12 16v4M8 20h8"/></svg>Screen<small>Right input?</small></li><li class="wire hdmi">Plug pushed in?</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Adapter<small>If there is one</small></li><li class="wire hdmi">Plug pushed in?</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>Laptop<small>Awake and sharing?</small></li></ol><figcaption>Each check takes a few seconds. Change one thing at a time, and give the screen a moment to react.</figcaption></figure>

1. **Match the input.** Look at the socket the cable goes into, such as HDMI 1. Then use the Input or Source button until the screen shows the same name.
2. **Push in every plug.** Unplug each end and plug it back in, [adapters](/guides/av-glossary/#term-dongle) included. HDMI is held in by friction, so it can look connected and still be loose.
3. **Tell the laptop to share.** On Windows, hold the Windows key and press P, then choose Duplicate or Extend. On a Mac, open System Settings and choose Displays.

<p class="tip">Duplicate shows the same picture on both screens. Extend makes the big screen a second desktop, so it may show only wallpaper until you move your slides there.</p>

## What Is the Screen Telling You?

| What you see | What it suggests | Try next |
| --- | --- | --- |
| “No Signal” with an input name | The screen works and is waiting | Compare that name with the socket the cable is in |
| Nothing at all, and no light | The screen may be off | Check its power switch, plug, and wall outlet |
| Wallpaper, but no slides | The laptop is set to Extend | Choose Duplicate, or move the slides across |
| Slides work, but one movie is black | The movie may be copy protected | Test a clip you made yourself |
| The picture flickers or drops out | A loose plug, or a cable that can’t keep up | Reseat both ends, then swap the cable |
| “Unsupported” or “Out of range” | [The laptop is sending a format the screen can’t show](/guides/edid-explained/) | Choose a lower resolution, such as 1920 × 1080 |

## The Adapter Is a Suspect Too

Many laptops have only USB-C sockets, so a small adapter does the work of turning USB-C into HDMI. Not every USB-C socket sends video. [Dell’s guide to USB-C](https://www.dell.com/support/kbdoc/en-us/000141328/displayport-over-usb-type-c) says to look for a DisplayPort logo beside the socket. A Thunderbolt mark is another good sign.

If the laptop has two USB-C sockets, try the other one. If you’re using a hub or a dock, take it away and connect the screen directly. Both [Microsoft](https://support.microsoft.com/en-us/windows/troubleshoot-external-monitor-connections-in-windows-5b46f4a4-9634-06bb-7622-f960facdfd49) and [Apple](https://support.apple.com/en-us/102501) suggest this, because it removes a possible cause in one move.

Plugs that fit aren’t always a match. An adapter made for HDMI to USB-C may not work in the other direction. [AV Cables by Picture](/guides/av-cables/) shows what each plug looks like and what it carries.

## Still Dark? Split the Problem in Half

Now stop guessing and test one piece at a time. Swapping something you know works tells you more than changing five settings.

1. Connect the laptop to a different screen. If that works, the laptop is fine.
2. Connect a different laptop to the big screen. If that works, the screen and its cable are fine.
3. Swap the cable. Then swap the adapter.
4. Restart the laptop with everything connected.

Say a guest laptop works on the small monitor at the control desk but stays dark on the ballroom screen. The laptop has passed its test. The fault is somewhere after it, such as the long cable, a converter, or the switcher. The [signal flow guide](/guides/signal-flow/) shows how to follow the rest of the path.

## When a Switcher Is in the Middle

At a larger event, the laptop feeds a [video switcher](/guides/video-switchers/) instead of the screen. That adds two questions.

- **Does the switcher see the laptop?** Its preview screen shows each source in a small box. If the box is dark, look between the laptop and the switcher.
- **Is the laptop the one that’s live?** The laptop may be ready while a different source is on the big screen. Ask the operator before you touch anything.

If there’s a converter in the path, check that it has power and that its label matches the direction you need. [HDMI vs. SDI](/guides/hdmi-vs-sdi/) covers converters and picture formats.

## Stop It from Happening Again

Most of these surprises can be found before the doors open. [How to Connect a Laptop to a Projector or TV](/guides/connect-laptop-to-projector/) has the full routine.

- Test every speaker’s laptop in the room, with its own adapter and its own charger.
- Play a video with sound, and watch it from the seats.
- Turn off sleep mode and notifications.
- Keep a spare cable and a spare adapter at the lectern.
- Label the input on the screen and on the cable, so the next person knows they match.

Keep a holding slide ready on a second laptop. If something fails during the show, the audience sees a title while the crew works. The [run of show](/guides/run-of-show/) is a good place to write down who makes that switch.

Still stuck? [AV troubleshooting](/guides/av-troubleshooting/) has a method that works on any system, not only screens.
