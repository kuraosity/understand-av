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
updated: "2026-12-24"
draft: false
featured: false
related: [pa-system, how-to-use-a-microphone, microphone-choice]
credit: Understand AV
ads: false
flow: Mic / Speaker / Mic
---
A presenter sounds clear at the lectern. Three steps toward the audience and a ringing note appears. The microphone is picking up sound from the loudspeaker, sending it through the system, and picking it up again. If enough of that sound returns at a particular frequency, the ring can grow quickly.

## Fix It in This Order

1. **Turn down** the microphone that’s ringing.
2. **Move it closer** to the mouth. The voice gets louder, so the system can come down.
3. **Keep it behind the speakers.** The main speakers should be in front of the microphone and pointed away from it.
4. **Mute open microphones** that nobody is using. Each one adds to the problem.
5. **Use EQ last.** The operator finds the ringing note and turns down only that narrow range.

<figure class="dia"><p class="dia-t">The Loop That Rings</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Microphone<small>Hears the speaker</small></li><li class="wire">In</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Turns it up</small></li><li class="wire">Out</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.2"/></svg>Speaker<small>Plays it back</small></li><li class="wire off">Back into the mic</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Same mic<small>Louder each time</small></li></ol><figcaption>Sound from the speaker gets back into the microphone and goes around again. Break any link and the ringing stops.</figcaption></figure>

Shure’s guide suggests [cutting the ringing frequency by about 3 dB](https://www.shure.com/en-US/insights/how-to-control-feedback-in-a-sound-system) at a time. EQ helps, but it can’t rescue a microphone that’s standing in front of a speaker.

## Identify the Return Path

A ring that begins only during questions gives you a useful clue. The handheld may have moved, another channel may have opened, or a monitor may now be feeding the mic. [Shure’s feedback guide](https://www.shure.com/en-US/insights/how-to-control-feedback-in-a-sound-system) explains how microphone placement affects feedback.

Reduce the affected level first. During a quiet rehearsal, change one condition at a time at a comfortable level. Never deliberately drive a system into a sustained squeal.

| Observation | Working hypothesis | Next check |
| --- | --- | --- |
| The ring follows a roaming host | The mic enters a loudspeaker’s coverage | Mark the location and test an alternate route. |
| The problem starts when the whole panel goes live | Several open microphones contribute to the loop | Close unused channels and compare normal speech. |
| The house fader comes down but a stage monitor still rings | The monitor has a separate send | Ask the monitor operator to reduce the affected send and confirm its routing. |

Document the microphone, listener position, active outputs, and last change. “Handheld two near the stage-left stairs when monitor B came up” gives the next operator a specific [signal path](/guides/signal-flow/) to investigate.

## How to Stop Microphone Feedback

The audio operator should promptly reduce or mute the affected channel. Have the presenter return to a tested position and wait for a signal before resuming. Avoid deliberately creating a squeal as a demonstration. If you are hosting, agree on a hand signal with the operator before doors open.

## Change the Relationship between Voice and Speaker

A handheld held near the chest may require more amplification than one held consistently near the mouth. Have the presenter repeat the same sentence in a comfortable position while the operator resets the level. [How to Hold and Use a Microphone](/guides/how-to-use-a-microphone/) shows how close to hold it. The goal is more direct voice at the microphone.

Check where the loudspeakers point relative to the presenter. A route that passes directly in front of a loudspeaker deserves special attention. Ask the technician to check microphone pickup patterns and coverage before adjusting equipment placement.

## Rehearse the Actual Panel

Start with the moderator, then bring in each speaking position. A system that behaves with one open microphone may have less margin with several open. Mute unused channels when practical and agree on who will open them for questions.

Record findings in plain language.

- Center mark, clear speech with all panelists seated.
- Stage right stairs, ringing began during the walk. Operator lowered the channel and the presenter returned to center.
- Revised route, presenter stays on stage and a runner brings the audience microphone down the center aisle.

Repeat the revised handoff at normal speaking level. If the problem persists, give the operator the location, open channels, and action that preceded it. A [signal drawing](/guides/signal-flow/) helps separate room sound from an unintended electronic return.

## A Rehearsal Note for the Moderator

If the problem follows a presenter to the stairs, agree on a different route with the stage manager. Put the change in the [run of show](/guides/run-of-show/) so the next operator understands the reason for it.

| Cue | Room host | Sound operator |
| --- | --- | --- |
| Audience questions | Bring the handheld to the first questioner | Confirm the aisle microphone is ready |
| Moderator leaves the stage | Use the rehearsed exit and pause at the marked position | Follow the moderator’s microphone through the transition |


## What to Tell the Sound Desk During a Session

“Mic problem” gives the operator little to work with. A useful report names the microphone, the place, and what changed. For example, “Blue handheld, front aisle, high ring when the host turned toward the stage. It stopped when the channel was muted.”

If you’re the room host, agree on a fallback with the operator before doors open. During a panel, the moderator might repeat questions through a working microphone while the operator checks the audience channel. Tell the moderator who will signal that the handheld is ready again.

Save detailed troubleshooting for a break. Start from the last position that worked and change one condition at a time. A different microphone, a new position, and a level change in the same test make it difficult to know which change helped. Record the result in the [technician’s handoff](/guides/av-technician/).
