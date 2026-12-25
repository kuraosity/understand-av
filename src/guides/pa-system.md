---
id: AV002
cat: audio
label: Audio
slug: pa-system
title: "How Does a PA System Work?"
desc: "Follow a voice from the microphone to the back row. Learn what each part of a PA system does, then aim a speaker in 3D to cover the seats."
source: "Yamaha, PA Beginners Guide: Speakers"
url: "https://usa.yamaha.com/audio/portable-pa/explore/pa-beginners-guide/equipments/speaker.html"
author: Understand AV
date: "2026-12-21"
updated: "2026-12-25"
draft: false
featured: false
related: [audio-mixers, led-vs-projection, stage-lighting]
credit: Understand AV
ads: false
---
A public address system takes a sound, turns it into an electrical signal, adjusts and amplifies that signal, and turns it back into sound for listeners. Think about a presenter speaking at a lectern.

## Mains, Subwoofers, and Delay Speakers

A quote may list several kinds of speakers. Each has its own job.

<figure class="dia"><p class="dia-t">From a Voice to the Back Row</p><ol class="path"><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>Microphone<small>Picks up the voice</small></li><li class="wire">Small signal</li><li class="dev key"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8M6.5 13h3M10.5 10h3M14.5 14h3"/></svg>Mixer<small>Balances the sound</small></li><li class="wire">Line level</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M8 12h7M12.5 9.5 15 12l-2.5 2.5"/></svg>Amplifier<small>Adds power</small></li><li class="wire">Strong signal</li><li class="dev"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="14.5" r="3.5"/><circle cx="12" cy="7" r="1.2"/></svg>Speaker<small>Makes it loud</small></li></ol><figcaption>Many event speakers have the amplifier built in. The order stays the same.</figcaption></figure>

- **Mains** cover most of the audience, usually from each side of the stage.
- **Subwoofers** play only the lowest notes. Music and video need them. Speech usually doesn’t.
- **Front fills** are small speakers on the stage edge for the first rows, which the mains may miss.
- **Delay speakers** sit partway down a long room, so the back rows hear clearly without making the front too loud.
- **Monitors** point at the people on stage.

Delay speakers get their name from a small timing change. Sound moves at about 1,130 feet per second, or close to one foot each millisecond. A speaker 60 feet from the stage has to wait about 53 milliseconds. Without that wait, people hear every word twice. [QSC explains the setup](https://support.qsc.com/en_US/sound-advice/sound-advice-%7C-using-delay-loudspeakers-in-a-venue) in more detail.

## Read a Coverage Specification from the Audience

A loudspeaker’s coverage angles describe its directional pattern. [Yamaha’s DZR specifications](https://mea.yamaha.com/en/audio/portable-pa/products/speakers/dzr/) list different vertical angles for models with the same nominal horizontal coverage. Check the orientation of the actual cabinet before applying those figures to a seating plan.

Imagine a listener 5 m straight ahead of a loudspeaker and another 5 m forward but 3 m to the side. The second listener is about 31 degrees off the centerline in plan view. For a symmetrical 60-degree horizontal pattern, that puts the listener near the nominal edge. The sound does not abruptly stop there. [Yamaha’s explanation of nominal coverage](https://usa.yamaha.com/business/audio/products/software-apps/commercial-installation-solutions-speaker-calculator/) compares off-axis levels at equal distance.

The second seat is also farther away. To separate angle from distance, compare two positions on an arc centered on the loudspeaker. Then return to the actual seats to hear the combined effect. Reflections, other speakers, and the vertical angle still matter.

If the center is clear and the outer aisle misses consonants, record the seating section and the test phrase. Ask the system technician to review coverage before increasing the level for everyone. Treat this exercise as a listening plan. It cannot establish safe sound levels, mounting positions, or rigging requirements.

## Follow the Voice

The microphone picks up the voice. At the mixer, the operator adjusts the incoming level and sends that channel to the main output. There may be separate mixes for a recording or a stage monitor. A good recording alone does not tell you that the room mix is working.

An amplifier supplies power for the loudspeaker. A powered loudspeaker has its own amplifier. A passive speaker relies on a separate amplifier. A rental list that includes speakers without a separate amplifier line may already include amplification inside the cabinets.

## Trace a Missing Signal

Imagine the lectern microphone is silent but walk-in music plays through the room speakers. The speakers are reproducing at least one source. Before changing the master level, have the operator check the lectern channel.

- Does its input meter respond when someone speaks?
- Is the channel muted or assigned to a different output?
- Does the main output meter change with the voice?

The first point where the expected signal disappears narrows the search. Meter locations differ between consoles, so check which stage each meter represents.

## Test with Speech

Have someone read a sentence at presentation volume while a second person listens at the front, side, and back. Ask them to repeat a name or number. Music can sound impressive even when listeners struggle to understand words.


## Separate a Coverage Issue from a Source Issue

Ask a colleague to repeat a sentence containing a date and a room number. Have listeners near the front, at the side, and at the back write down what they heard. Repeat with a second microphone at the same position.

If every listener misses the number on one microphone only, compare the two input channels. If one seating area misses both versions, mark that location on a floor plan for the system technician. Increasing the entire room level may make the front rows uncomfortable while leaving the problem unresolved. Check the [signal path](/guides/signal-flow/) again after any change.

## Map a Small Meeting System

Consider a training room with two powered speakers, one wireless handheld, a laptop, and a small mixer. The trainer says the video plays, the audience hears music and the microphone works. The person recording the session reports that the presenter disappears whenever the video starts. Work through the system one destination at a time.

~~~text
Handheld → receiver → mixer input 1
Laptop audio       → mixer inputs 3 and 4

Mixer main output  → powered speakers
Mixer recording mix → recorder
~~~

The receiver belongs on the drawing because its meter and its output tell you different things. A receiver can show a wireless connection while its audio output is muted. A mixer can show input activity while the recording mix receives no contribution from that channel. Each arrow is a place where the expected signal can change.

Ask the operator to label the recording feed on the console and on the recorder. If the recorder takes a copy of the main mix, a room fader move may change the recording. If it takes a separate mix, the recording can be missing a channel even while the room sounds fine. Trace the actual connection before assuming either arrangement.

## Gain, Fader, and Master in Plain English

Input gain sets the level entering a channel at the input stage. The channel fader controls that source’s contribution to a mix. A master control adjusts the combined output of its assigned mix. The exact signal path varies by mixer, particularly when separate sends are involved.

Suppose the trainer starts quietly, then projects across the room during a demonstration. Test both voices. If the loud demonstration distorts at the input, reducing the master simply delivers a quieter version of the damaged sound. Have the operator check the input stage with the loudest realistic passage and leave room for variation.

Now suppose the input is clean and the microphone is easy to hear until the music begins. Listen to each source separately, then together. The practical change might be to lower the music under speech. Raising the master changes both sources together. It does little to improve the difference between them.

## Use the Meters as a Sequence

A meter is evidence from one point on the route. Consult the mixer documentation to find out whether it measures before or after a mute, fader, or processing stage. A signal visible before a mute can remain visible while the channel is silent in the room.

| What you observe | First check | Useful comparison |
| --- | --- | --- |
| Receiver audio moves, mixer input stays quiet | Output routing and selected mixer input | Confirm the channel label at both ends |
| Mixer input moves, main output does not | Mute, group, and main assignment | Compare a working speech channel |
| Room hears speech, recorder misses it | Recording send and selected recorder input | Listen to a short recorded sample |
| One speaker is quiet for every source | That output route and speaker status | Compare the same speech on the other side |

Keep a known working source available during the test. If the operator changes the source, the cable, and the destination at once, a successful result is hard to interpret. Record one change and one observation at a time. Leave system wiring and powered equipment changes to the assigned technician.

## When Only the Recording Is Wrong

Return to the training room. Ask the speaker to count from one to five, then start the video while the speaker continues counting. Record the sequence and play it back away from the room sound. First establish whether the numbers vanish, become difficult to distinguish, or sound distorted.

If the words disappear cleanly at the same instant every time, check the playback cue. Does it recall a mixer scene that mutes the speaking channel or changes the recording feed? If the numbers remain faintly audible, compare playback and speech levels in the recording mix. If the combination sounds rough, inspect the recorder input for overload. These are three different investigations prompted by the same complaint.

Repeat after the fix with both sources active. Save the test file separately from the deliverable so the next operator can recognize the intended balance.

## Write Down What Each Listener Needs

A room system, a remote call, and a recording may need three different balances. For a local audience, the trainer’s natural voice may contribute a great deal. The recording gets none of that direct sound unless a microphone captures it. The remote guest also needs questions from attendees and should generally be kept out of their own return feed.

A useful handoff lists the sources expected at each destination. Mark the trainer and the laptop for all three. Put the guest in the room and recording feeds. Leave the guest out of the feed going back to the guest. Then ask someone at each destination to confirm the result.

## Make a Repeatable Listening Test

Pick three seats and record their locations. Ask listeners to write down an unfamiliar short sentence rather than asking if the system sounds good. Try a sentence with easily confused words or numbers. Repeat at normal presentation level once the audience is seated if the program allows.

If the same area struggles during every test, document the seating location, and whether the listeners heard an echo, a muffled voice, or too little level. A technician can use those distinctions to investigate coverage. If the trainer regularly turns away while using a lapel mic, repeat the test with a different [microphone style](/guides/microphone-choice/) before changing the whole system.

For instrument inputs, trace the connection through a [DI box](/guides/di-box/).

## Words You’ll Hear

- **[Front of house (FOH)](/guides/av-glossary/#term-front-of-house-foh):** the mixing position in the audience, or the sound the audience hears.
- **[Line array](/guides/av-glossary/#term-line-array):** a tall column of speakers hung as one unit to cover a large room.
