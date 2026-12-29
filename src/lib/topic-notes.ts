// The short introduction above the guides on each topic page, and the mistakes listed below them.
// Keep each introduction to two paragraphs, so the guides stay near the top on a phone.
export const topicNotes:Record<string,{lead:string,intro:string[],slips:[string,string][]}>={
fundamentals:{lead:'Start with One Laptop and One Screen',intro:[
 'Almost every event setup is a bigger version of something you already know. A laptop makes a picture and a sound, a cable carries them, and a screen and a speaker show them to people. Add more sources and more screens, and you need something in the middle to choose between them.',
 'So learn the path first. Once you can point to where a signal starts, what it passes through, and where it ends, the equipment names make sense, and you’ll know where to look when a screen goes black.'],slips:[
 ['Changing five things at once','When something stops working, change one thing, then look again. Otherwise you won’t know what fixed it. <a href="/guides/no-signal/">Work through a black screen</a>.'],
 ['Judging a cable by whether it fits','Two cables can look alike and carry different things. A USB-C cable might only charge a laptop. <a href="/guides/av-cables/">See the common cables</a>.'],
 ['Nodding along to a word you don’t know','Crews use a lot of shorthand, and asking is normal. <a href="/guides/av-glossary/">Look it up in the glossary</a>.']]},
audio:{lead:'Good Sound Starts at the Microphone',intro:[
 'People will put up with a dim picture. They won’t stay long if they can’t follow the words. Sound at an event is a chain: a microphone picks up a voice, a mixer sets the level, and loudspeakers carry it to every seat.',
 'The first link matters most. A microphone close to the mouth gives the rest of the system something clear to work with, and no mixer can add back what the microphone missed. Start with how the whole system fits together, then learn the microphone in your hand.'],slips:[
 ['Turning up the volume to fix a quiet talker','That also raises the room noise and can start a squeal. Move the microphone closer first. <a href="/guides/how-to-use-a-microphone/">See how close to hold it</a>.'],
 ['Standing in front of the speakers with a microphone','The microphone hears itself, and the sound loops. Keep speakers in front of the person talking. <a href="/guides/feedback/">See what causes feedback</a>.'],
 ['Forgetting the laptop','A video in a slide deck needs a sound connection too, not only a picture. <a href="/guides/di-box/">See how a laptop joins the mixer</a>.']]},
video:{lead:'Work Back from the Last Row',intro:[
 'A picture that looks huge from the stage can be unreadable from the last row. So most video choices start with the audience: how far away people sit, how bright the room is, and what they need to read.',
 'Those answers lead to the screen, and the screen leads to everything else, from the shape of the slides to the cables behind the stage. Once cameras or a second laptop join in, a video switcher chooses what everyone sees.'],slips:[
 ['Building the slides before asking about the screen','Slides in a different shape from the screen leave empty bars at the sides or the top. <a href="/guides/slide-size/">Match the slide size first</a>.'],
 ['Judging a projector in a dark, empty room','Turn on the lights you’ll use during the event, then look again. <a href="/guides/led-vs-projection/">Compare projection and LED walls</a>.'],
 ['Testing the stream on the office internet','Test from the room, on the same connection, at the same time of day. <a href="/guides/live-streaming/">Check your numbers</a>.']]},
lighting:{lead:'Light the Face, Then the Room',intro:[
 'Stage lighting has one main job at a conference: people should be able to see the speaker’s face. Lights from the front do that. A light from behind separates the speaker from the background, and color on the walls sets the mood.',
 'Do them in that order. A room full of color with a dark face at the lectern looks unfinished, in person and on camera. When a camera is involved, the color of the white light matters too, because a camera notices a mix that your eyes adjust to.'],slips:[
 ['Lighting the lectern and forgetting the walk','Speakers wander. Check every spot where someone will stand, not only the lectern. <a href="/guides/stage-lighting/">Plan the light for each spot</a>.'],
 ['Spilling light on the projection screen','Stray light washes out the picture. Trim each light so it stops before the screen, then check from the back row. <a href="/guides/how-to-focus-stage-lights/">Learn to focus a light</a>.'],
 ['Mixing warm and cool light on one face','The camera can only match one of them. <a href="/guides/color-temperature/">See what a mismatch looks like</a>.']]},
production:{lead:'Everyone Works from the Same Page',intro:[
 'The equipment gets the attention, but a show runs on paper and timing. The crew needs to know what goes where, what happens next, and who gives the word. Three things cover most of it: a stage plot, a run of show, and one person calling cues.',
 'If you’re new to a crew, start with what a technician does through the day. Then learn to read those documents, because on site someone will hand you one and expect you to follow it.'],slips:[
 ['Working from an old version','Put a date and a version number on every page, and collect the old ones. <a href="/guides/run-of-show/">Build a run of show</a>.'],
 ['Skipping the changeovers in rehearsal','Speeches rarely go wrong. The two minutes between them do. Practice those. <a href="/guides/stage-plot/">Draw what moves on a stage plot</a>.'],
 ['Talking on the headset during a standby','Someone may be waiting to hear “go.” <a href="/guides/show-calling/">Learn the headset calls</a>.']]},
concerts:{lead:'Know the Show, Then the Gear',intro:[
 'Concerts use the same parts as any event: microphones, speakers, lights, screens, and people who know when to press go. What changes is the size, the speed, and how closely it all follows the music.',
 'Start with who does what and how the day runs. Then see what each kind of show needs, from a club with two speakers to a festival with six bands on one stage. The parts that hang, burn, or carry a lot of power always belong to trained people.'],slips:[
 ['Opening the rider on show day','Read it weeks ahead, and answer every line in writing. <a href="/guides/artist-riders/">See what’s inside one</a>.'],
 ['Turning up the monitors every time someone asks','A loud stage leads to a squeal. Turn something else down first. <a href="/guides/stage-monitors/">Build a better mix</a>.'],
 ['Using every light in the first song','Save the biggest look for the biggest moment. <a href="/guides/concert-lighting/">Light the shape of the song</a>.']]},
'event-planning':{lead:'Start with the Agenda, Not the Equipment',intro:[
 'You don’t need to know equipment to plan it well. You need a clear picture of the day: which rooms run at once, who speaks, what they show, and who joins from somewhere else. Each answer points to something the room needs.',
 'Write that down first, then walk the venue with it in your hand. The room decides a lot, from how tall a screen can be to where the power is. After that, a written request lets every provider answer the same question.'],slips:[
 ['Asking only how many microphones','Ask who needs to talk at the same time. A panel with audience questions needs more than a list of speakers suggests. <a href="/guides/conference-av/">Plan it room by room</a>.'],
 ['Visiting the venue without measuring','Photos hide low ceilings, columns, and chandeliers. Bring a tape measure. <a href="/guides/venue-walkthrough/">Take the checklist</a>.'],
 ['Leaving captions and hearing assistance until the end','They need equipment, people, and time to test. Ask early what guests need. <a href="/guides/captions/">See the options</a>.']]}
}
