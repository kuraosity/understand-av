---
id: AV012
cat: audio
label: Audio
slug: feedback
title: "How to Prevent Microphone Feedback"
desc: "Why microphones squeal, and how to stop it. See how mic and speaker positions cause feedback, then find the problem in a quick picture quiz."
source: "Shure, How to Control Feedback in a Sound System"
url: "https://www.shure.com/en-US/insights/how-to-control-feedback-in-a-sound-system"
author: Understand AV
date: "2026-12-21"
updated: "2026-12-30"
draft: false
featured: false
related: [pa-system, how-to-use-a-microphone, microphone-choice]
credit: Understand AV
ads: false
flow: Mic / Speaker / Mic
---
A presenter sounds fine at the lectern. They take three steps toward the audience, and a note starts to ring. The microphone is hearing itself. Its sound comes out of a speaker, goes back into the mic, and gets louder on every trip around.

## Fix It in This Order

1. **Turn down** the microphone that’s ringing.
2. **Move it closer** to the mouth. The voice gets louder, so the system can come down.
3. **Keep it behind the speakers.** The main speakers should be in front of the microphone and pointed away from it.
4. **Mute open microphones** that nobody is using. Each one adds to the problem.
5. **Use [EQ](/guides/av-glossary/#term-equalizer-eq) last.** The operator finds the ringing note and turns down only that narrow range.

<figure class="dia"><p class="dia-t">The Loop That Rings</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Microphone<small>Hears the speaker</small></li><li class="wire">In</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Turns it up</small></li><li class="wire">Out</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.2"/></svg>Speaker<small>Plays it back</small></li><li class="wire off">Back into the mic</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Same mic<small>Louder each time</small></li></ol><figcaption>Sound from the speaker gets back into the microphone and goes around again. Break any link and the ringing stops.</figcaption></figure>

Shure’s guide suggests [cutting the ringing note by about 3 dB](https://www.shure.com/en-US/insights/how-to-control-feedback-in-a-sound-system) at a time. EQ helps, but it can’t rescue a microphone that’s standing in front of a speaker.

Monitor engineers work in the same order. A [guide from SoundGirls](https://soundgirls.org/dialing-it-in-part-two-strategies-and-a-suggested-standard-operating-procedure-for-soundcheck/) says to move the stage speaker before you reach for the EQ.

## When It Rings Tells You Why

Notice what changed just before the squeal. That’s usually the answer.

| It rings when | Probably because | Try this |
| --- | --- | --- |
| The host walks around | They’re stepping in front of a speaker | Mark that spot with tape and walk around it. |
| The whole panel is live | There are too many open mics | Mute the ones nobody is using. |
| The room is turned down, but it still rings | A speaker on stage is feeding the mic | Turn down that monitor, not the room. |
| Someone covers the mic with a hand | A covered grille hears sound from every side | Ask them to hold it by the handle. |

## Close to the Mouth Is Half the Fix

Sound fades fast as you move away from it. A mic at chest height gets a weak voice, so the operator has to turn it up, and then it hears the speakers too. Bring the same mic near the mouth and the operator can turn it back down.

Nobody has to shout. [How to Hold and Use a Microphone](/guides/how-to-use-a-microphone/) shows how close is close enough.

## Why a Panel Is Harder Than One Speaker

Every open mic is another ear listening to the speakers. Each time you double the open mics, the system loses about 3 dB of room before it rings. Go from one mic to two, then to four, and that’s 6 dB gone.

So rehearse with everyone. Put all the guests in their chairs, turn on every mic, and have them talk at a normal level. If it only rings with five mics open, a test with one mic won’t warn you.

## Walk the Room before Doors

Take the mic everywhere it will go during the show: the lectern, the front edge, the stairs, and the aisle for questions. Talk the whole way. If a spot starts to ring, turn down and pick another route.

Don’t make it squeal on purpose to find the limit. It’s hard on ears, and it can damage the speakers.

Write down what you found, and add it to the [run of show](/guides/run-of-show/): “Host stays off the left stairs. A runner carries the audience mic.”

## What to Say to the Sound Desk

“The mic is weird” is hard to fix. Say which mic, where, and what happened: “**Blue handheld, front aisle. It rang when the host turned toward the stage.**”

Agree on two things before doors open:

- **A hand signal** that means “stop talking for a second.”
- **A backup plan for questions.** The moderator can repeat each question into their own mic until the aisle mic is back.

If the ringing comes from a speaker on stage, see [how stage monitors work](/guides/stage-monitors/).

## If It Keeps Coming Back

Save the detective work for a break. Go back to the last setup that worked, then change one thing at a time. Move the mic, or swap the mic, or lower the level. If you change all three at once, you won’t know which one fixed it.

Still stuck? Draw where the sound goes. A [signal flow diagram](/guides/signal-flow/) often shows a mic going somewhere nobody meant to send it.

## Go Deeper: Why Closer Works So Well

Every time you halve the distance to a mic, your voice reaches it about 6 decibels louder. The speakers don’t get any louder at all.

| Distance from the mic | Your voice at the mic |
| --- | --- |
| 8 inches | Where we start |
| 4 inches | 6 dB louder |
| 2 inches | 12 dB louder |

That’s 12 dB you can take off the gain, and all of it is extra room before the squeal.

Open mics work the other way. Each time you double the number of open mics, you lose about 3 dB of that room. Eight open mics cost you 9 dB compared with one. That’s why you close the ones nobody is using.
