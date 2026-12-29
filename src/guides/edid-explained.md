---
id: AV084
cat: fundamentals
label: Fundamentals
slug: edid-explained
title: "Why Your Laptop and Screen Don’t Match"
desc: "The cable is fine, but the picture is wrong or missing. Learn how a screen tells a laptop what it can show, and what to do when they disagree."
source: "Extron, Understanding EDID"
url: "https://media.extron.com/public/download/files/articles/understandingedid.pdf"
author: Understand AV
date: "2026-12-29"
draft: false
featured: false
related: [no-signal, hdmi-vs-sdi, video-switchers]
credit: Understand AV
ads: false
---
Every plug is in. Every light is on. The laptop works at the desk, and the big screen says “Unsupported.” When that happens, the cable usually isn’t to blame. The laptop is sending a picture the screen can’t show.

## A Quick Conversation

When you plug in, the screen speaks first. It sends the laptop a short list of the pictures it can show. That list is called **[EDID](/guides/av-glossary/#term-edid)**. The laptop reads it and picks something from the list.

<figure class="dia"><p class="dia-t">Before the Picture Appears</p><ol class="steps"><li><b>Plug in</b>The laptop notices a screen.</li><li><b>Read the list</b>The screen says what it can show.</li><li><b>Pick one</b>The laptop chooses a size and speed.</li><li><b>Send it</b>The picture appears.</li></ol><figcaption>It takes a second or two. Unplugging too early starts it again.</figcaption></figure>

Most days it works and you never think about it. Trouble starts when the list goes missing, or when a box in the middle passes along the wrong one.

## Two Numbers Have to Match

A picture format is mostly two things.

- **Size** is how many dots it has. **1080p** means 1920 × 1080. **4K** at an event usually means 3840 × 2160, which is four times as many dots.
- **Speed** is how many pictures a second. In the United States that’s usually 60 for laptops. Much of the world’s video gear runs at 50.

People write them together. **1080p60** means 1080p at 60 pictures a second. A screen that takes 1080p60 won’t always take 1080p50, even though the size is the same.

## What You See, and What It Means

| On the screen | What’s probably wrong | Try this first |
| --- | --- | --- |
| “Unsupported” or “Out of range” | The size or speed isn’t on the screen’s list | Set the laptop to 1080p60 |
| Black, but the laptop sees a second screen | A box in the middle can’t take this format | Check what the switcher expects |
| Fine on one screen, black on the other | The two screens can’t show the same thing | Pick a format both can take |
| A small or blurry picture | The laptop chose a low size because it had no list | Unplug, count to ten, and plug in again |

Nothing at all, not even a message? Start with [No Signal](/guides/no-signal/).

## Fix It in This Order

1. **Ask what the gear wants.** Look in the switcher’s or screen’s menu, or ask the video operator.
2. **Set the laptop to match.** On Windows, open Settings, System, Display. Size is on that page, and speed is under Advanced display. On a Mac, open System Settings and choose Displays.
3. **Start again in order.** Turn on the screen first, then any box in the middle, then plug in the laptop.
4. **Try it without the box.** Connect the laptop straight to a screen. If it works, the box is the problem.
5. **Use a scaler.** It’s the answer when the laptop can’t change.

<p class="tip">1080p60 is the safest first guess at an event in the United States. Nearly every projector, screen, and switcher can take it.</p>

## Converter or Scaler?

They look alike, and they do different jobs.

- **A converter** changes the plug. HDMI goes in and SDI comes out, but the picture inside stays the same.
- **A [scaler](/guides/av-glossary/#term-scaler)** changes the picture. It takes almost any size or speed and gives the screen the one it wants.

Many event switchers have scalers inside, so mixed laptops just work. Small ones may not, or may have them on only a few inputs. See [how video switchers work](/guides/video-switchers/).

## One Laptop, Two Screens

A splitter sends one picture to two screens. It doesn’t make two different pictures. So if one screen is 4K and the other is 1080p, send 1080p, because that’s the best one both can show.

Pulse-Eight, which makes video switching equipment, [describes the same trap](https://support.pulse-eight.com/support/solutions/articles/30000053208-edid-what-it-is-and-how-to-manage-it). Send 4K through a box that can’t shrink it, and the 1080p screen shows nothing.

## Avoid It Next Time

- Agree on one format for the whole show, and write it on the [signal flow diagram](/guides/signal-flow/).
- Tell presenters a week ahead: “Please set your laptop to 1080p.”
- Test every laptop on the show system, not on a spare monitor.
- Keep a scaler in the kit for the laptop nobody expected.

## Go Deeper: Teaching the Box What to Say

On a big show, dozens of laptops come and go. If each one read a different list, the picture would jump every time someone switched.

So the crew saves one list inside the switcher and shows it to every laptop. Each laptop thinks it’s connected to the same screen all day. This is called **EDID management**.

If someone says “lock the EDID at 1080p60,” that’s what they mean. The laptops all send the same thing, and changes happen without a flash of black.
