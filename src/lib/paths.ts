// Learning paths. Each one is a small story: someone says yes to a job, gets ready for it step by step, and then does it.
// Learning paths. Each one gets someone ready for one job, step by step, and then they do it. Say plainly what a path teaches, because the first line is also what sells it.
// Keep it light: a question fits on one line or two, an answer is about five words, and the reason is one short sentence.
// The choices practice what the last challenge asks for, so keep them in step with public/play-final.js.
import {posts} from './content'
import {minutes} from './guide-list'
import {tools,questions as toolQuestions} from './workshops'
import {extras,PIECES} from '../../public/levels.js'
// The moment, the right move, the tempting one, and why.
type Ask=[string,string,string,string]
// Guide, name of the step, one line about it, and the choices.
type Step=[string,string,string,Ask[]]
// "more" is three guides to read after the path. They aren't steps, so they never change anyone's progress.
export type Path={slug:string,title:string,short:string,search:string,desc:string,intro:string,badge:string,means:string,tone:string,can:string[],steps:Step[],final:{name:string,text:string},cover:string,art:string,more:string[]}
export const paths:Path[]=[
 {slug:'run-sound',more:['wedding-sound','sound-check','audio-mixers'],title:'Run Sound for a Small Event',short:'Run Sound',search:'How to Run Sound for a Small Event, Step by Step',cover:'how-to-mix-sound',badge:'Sound Ready',means:'You know how to run sound for a small event.',tone:'audio',
  desc:'Learn to run sound for a small event in six quick games: speakers, microphones, feedback, wireless, and mixing. Free for beginners, with no sign-up.',
  intro:'Set up the speakers, choose the right mics, and stop a squeal before the room notices.',
  can:['Name each speaker and say what it’s for','Choose a microphone and coach the person using it','Stop a squeal in seconds','Keep three voices and a film under control'],
  steps:[
   ['pa-system','Follow the Sound','Which seats can’t hear?',[
    ['The front row hears mumbles. What’s missing?','Front fills','More volume','They sit between the speakers, not in front of them.'],
    ['The back can’t hear. The front says it’s too loud.','Add a speaker halfway back','Turn everything up','Volume changes the whole room at once.']]],
   ['microphone-choice','Pick the Right Mic','Five people. Which one fits?',[
    ['The host will hold a trophy and an envelope.','Give them a headset','Give them a handheld','Both hands are already full.'],
    ['You can prepare one spare. Which one?','A handheld','A headset','Anyone can grab it in a second. No fitting needed.']]],
   ['how-to-use-a-microphone','Coach the Speaker','Where should they hold it?',[
    ['The mayor holds the mic down by the belt.','“Hold it closer”','Turn it up','Closer beats louder. Turning it up invites a squeal.'],
    ['A guest wants to test the mic.','“Say your first line”','“Give it a tap”','You’re setting the level for a voice, not a thump.']]],
   ['feedback','Stop the Squeal','Find it. Fix it. Fast.',[
    ['It squeals! You have one second.','Pull that fader down','Switch everything off','One fader stops it. Everyone else stays on.'],
    ['It only rings when the host walks into the aisle.','They’re in front of a speaker','The battery is low','Now the mic hears the speaker directly.']]],
   ['wireless-microphones','Tame the Wireless','Give each one its own space.',[
    ['It worked at five. Now the room is full, and it cuts out.','Raise the receiver','Turn up the fader','Bodies weaken radio. Get it above their heads.'],
    ['You switch on mic 2, and mic 1 goes fuzzy.','They share a channel','They need new batteries','Every mic needs its own channel.']]],
   ['how-to-mix-sound','Mix a Small Show','One clear voice at a time.',[
    ['The host’s meter hits red.','Turn down the gain','Turn down the master','Red means too much is coming in. Fix it there.'],
    ['The film is next.','Mute the stage mics','Turn up the master','Now nobody whispers over the movie.']]]],
  final:{name:'Show Night',text:'It’s Saturday. Everything happens at once.'},
  art:'<path d="M33 57V48a17 17 0 0 1 34 0v9" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><rect x="27" y="50" width="13" height="21" rx="6" fill="#ffffff"/><rect x="60" y="50" width="13" height="21" rx="6" fill="#ffffff"/><path d="M46 61v3M50 57v11M54 60v5" stroke="#7ccaff" stroke-width="3" stroke-linecap="round"/>'},
 {slug:'join-a-crew',more:['stages-truss-drape','av-technician','outdoor-events'],title:'Join a Show Crew',short:'Join a Crew',search:'Join a Show Crew: Free Path for Beginners',cover:'first-day-on-a-crew',badge:'Crew Ready',means:'You know what to do on your first day with a crew.',tone:'production',
  desc:'Get ready for your first event crew job in six quick games: coiling, cables, stage directions, load-in, cues, and headsets. Free, with no sign-up.',
  intro:'Know what to pack, how to coil a cable, and what to say on headset before your first day.',
  can:['Pack the right things and arrive at the right time','Coil a cable so it lies flat','Find stage left without thinking','Answer a cue on headset'],
  steps:[
   ['first-day-on-a-crew','Coil a Cable','Over, under. Over, under.',[
    ['6:50 a.m. Nobody has noticed you.','Find the crew chief','Start unloading','Say it’s your first call. They’ll pair you up.'],
    ['“Plug in the main power.” You’ve never been trained.','Say so','Do it carefully','Power is for trained people. Speaking up is part of the job.']]],
   ['av-cables','Know Your Cables','What plugs in where?',[
    ['“Grab me an XLR!”','The round one with three pins','The flat one with cut corners','The flat one is HDMI.'],
    ['A guitar cable fits the big speaker. Use it?','No, find a speaker cable','Yes, it fits','It’s too thin for that much power, and it can overheat.']]],
   ['stage-plot','Find Stage Left','Whose left is it, anyway?',[
    ['You’re in the seats. Where’s stage right?','On your left','On your right','It’s the performer’s right, and they’re facing you.'],
    ['The drawing shows four chairs. The stage has five.','Ask which drawing is newest','Take one away','One of them is out of date.']]],
   ['load-in-and-load-out','Build the Room','What goes in first?',[
    ['Chairs arrive while the lights are going up.','Keep them out of the way','Set them out now','Nobody works under a lift.'],
    ['Packing up, you find a broken light.','Set it aside with a note','Pack it with the rest','Or the next crew finds it on show day.']]],
   ['run-of-show','Follow the Plan','What do you say next?',[
    ['The video is set for 9:05. The host is still talking.','Wait for the last words','Play it at 9:05','Talks run long. The words are the cue.'],
    ['You get a new schedule. And the old one?','Get rid of it','Keep both','You’d read the wrong one in the dark.']]],
   ['show-calling','Call a Cue','Hit three cues on time.',[
    ['You need someone at the stage. What do you say?','“Head to the stage”','“Go to the stage”','“Go” starts a cue. Save that word.'],
    ['You answered the standby. A minute goes by.','Stay ready','Do it now','The caller is waiting for the right moment.']]]],
  final:{name:'Show Day',text:'It’s Thursday. Everything happens at once.'},
  art:'<path d="M31 59a19 19 0 0 1 38 0" fill="#ffffff"/><path d="M45 38h10v18h-10z" fill="#7ccaff"/><rect x="26" y="58" width="48" height="8" rx="4" fill="#ffffff"/>'},
 {slug:'light-a-stage',more:['lighting-cues','lighting-for-cameras','black-backdrop'],title:'Light a Stage',short:'Light a Stage',search:'How to Light a Stage: Free Path for Beginners',cover:'stage-lighting',badge:'Lights Ready',means:'You know how to light a small stage.',tone:'lighting',
  desc:'Learn to light a stage in six quick games: front and back light, wall color, shadows, cameras, power, and DMX. Free for beginners, with no sign-up.',
  intro:'Light a face, color a wall, and keep shadows off the screen.',
  can:['Light a face so everyone can see it','Paint a wall with smooth color','Keep stray light and shadows off the screen','Plan the power and give each light its address'],
  steps:[
   ['stage-lighting','Light the Host','Front, back, or side?',[
    ['The host wears black in front of a black curtain.','Add back light','Add more front light','A bright edge makes them stand out.'],
    ['Someone moved a chair. Now that face is dark.','Put it back on its mark','Turn up every light','The light is aimed at the tape, not the chair.']]],
   ['uplighting','Paint the Wall','Color it from the floor.',[
    ['The wall has dark gaps.','Move the lights closer together','Turn them all up','Brighter lights still leave gaps.'],
    ['Blue looks great on the wall. What about faces?','Keep it off them','Add some there too','Plain white light looks best on skin.']]],
   ['led-vs-projection','Dodge the Shadow','Who’s blocking the picture?',[
    ['The stage lights are up, and the movie looks faded.','Aim them off the screen','Turn them up','Stray light turns black into gray.'],
    ['You’re checking the screen for stray light. Show which slide?','A dark one','A white one','White hides it. Dark shows it.']]],
   ['color-temperature','Match the Camera','Why is everyone orange?',[
    ['One face looks orange. The other looks blue.','Match the two lights','Change the camera','The camera can only match one of them.'],
    ['When do you set the camera to white?','Under the show lights','Before the lights go up','Match the light you’ll use on Friday.']]],
   ['event-power','Share the Power','Will it trip the breaker?',[
    ['Catering wants to plug in next to your lights.','Find them another circuit','Let them share','One coffee urn can fill most of a circuit.'],
    ['The power strip has two empty outlets.','Add up the watts first','Fill them both','More outlets doesn’t mean more power.']]],
   ['dmx-lighting','Light the Rig','Give each light its number.',[
    ['Two lights keep copying each other.','They share an address','They share a plug','Give each one its own start address.'],
    ['This light starts at 1 and uses 10 channels. And the next?','It starts at 11','It starts at 10','Channels 1 through 10 are taken.']]]],
  final:{name:'Curtain Up',text:'It’s Friday. Everything happens at once.'},
  art:'<path d="M34 27h34" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/><path d="M58 27v10" stroke="#ffffff" stroke-width="4.5"/><g transform="rotate(30 58 38)"><path d="M50 54h16l11 26H39z" fill="#7ccaff"/><rect x="50" y="31" width="16" height="13" rx="4" fill="#ffffff"/><path d="M50 40h16l3 10H47z" fill="#ffffff"/></g>'},
 {slug:'run-the-screens',more:['projector-setup','projecting-from-a-balcony','imag'],title:'Run the Screens',short:'Run the Screens',search:'How to Run Slides and Screens at an Event, for Free',cover:'video-switchers',badge:'Screen Ready',means:'You know how to run the screens for a meeting.',tone:'video',
  desc:'Learn to run slides and screens at an event in six quick games: screen size, cables, No Signal, slide shape, private notes, and switching. Free, no sign-up.',
  intro:'Pick a screen the back row can read, fix “No Signal,” and keep private notes private.',
  can:['Choose a screen the back row can read','Fix “No Signal” without panicking','Show slides with nothing cut off','Keep private things off the big screen'],
  steps:[
   ['projection-screen-size','Size the Screen','Can the back row read it?',[
    ['The back row is squinting.','Use a bigger screen','Make it brighter','Brighter doesn’t make small words bigger.'],
    ['A bigger screen won’t fit under the ceiling.','Make the words bigger','Hang it lower','Hang it lower and heads block the bottom.']]],
   ['hdmi-vs-sdi','Run the Cable','Which one goes the distance?',[
    ['The laptop works at your desk, but not across the ballroom.','The cable is too long','The laptop is too old','HDMI is for short runs. SDI goes much farther.'],
    ['People keep stepping on the laptop cable.','Move it and tape it down','Buy a thicker one','One tug can pull HDMI out, and the screen goes dark.']]],
   ['no-signal','Wake the Screen','Five dark screens. Why?',[
    ['The screen says “No Signal.” Is it broken?','No, it’s on and waiting','Yes, swap it','It has power. It just can’t find a picture.'],
    ['How do you keep the laptop from falling asleep mid-talk?','Turn off sleep mode','Keep tapping a key','Do it before doors open, and plug in the charger.']]],
   ['slide-size','Fit the Slides','What gets cut off?',[
    ['The logo looks squashed.','Someone stretched the slide','The logo file is broken','Stretching bends everything, even faces.'],
    ['An older deck shows up. The talk is in ten minutes.','Show it with bars','Redo every slide','Bars are fine. A rushed redo breaks things.']]],
   ['confidence-monitor','Hide the Notes','Who sees what?',[
    ['The speaker keeps turning around to read the screen.','Put a screen in front of them','Ask them to stop','Now they can face the crowd.'],
    ['The laptop came unplugged. You plug it back in. What next?','Check who sees the notes','Start the next slide','The screens can trade places.']]],
   ['video-switchers','Run the Big Screen','What should the crowd see?',[
    ['The next camera is still moving.','Wait until it’s steady','Cut to it now','A wobbly picture looks like a mistake.'],
    ['You need ten seconds to find a file.','Show the event logo','Show your desktop','Nobody needs to see your folders.']]]],
  final:{name:'Meeting Day',text:'It’s Tuesday. Everything happens at once.'},
  art:'<rect x="26" y="31" width="48" height="31" rx="5" fill="#ffffff"/><rect x="31" y="36" width="38" height="21" rx="2" fill="#0843b3"/><path d="M46 41l10 5.500-10 5.500z" fill="#7ccaff"/><path d="M50 62v8M39 71h22" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>'},
 {slug:'plan-an-event',more:['air-walls','event-power','presenting-on-stage'],title:'Plan an Event',short:'Plan an Event',search:'How to Plan AV for an Event, Step by Step, for Free',cover:'conference-av',badge:'Event Ready',means:'You know how to plan the AV for a conference.',tone:'event-planning',
  desc:'Learn to plan AV for a conference in six quick games: microphones, the venue, breakout rooms, requests, quotes, and the last check. Free, no sign-up.',
  intro:'Count the mics, walk the venue, and compare quotes for a conference with four rooms.',
  can:['Count the microphones a session needs','Spot problems before event day','Give every room the help it needs','Tell if two quotes cover the same work'],
  steps:[
   ['conference-av','Count the Mics','Who needs one?',[
    ['A guest joins by video. Who should hear them?','Everyone in the room','Only the host','Send the call to the room’s speakers.'],
    ['The laptop is on stage until 10:15. Room B needs it at 10:10.','Bring a second laptop','Walk faster','It can’t be in two places at once.']]],
   ['venue-walkthrough','Walk the Venue','Five things are wrong.',[
    ['Which seat do you try first?','The worst one','The best one','If that seat works, they all do.'],
    ['The dock opens at 7:00. Catering has the elevator until 7:30.','Book your own time','Hope they’re quick','Get it in writing before the day.']]],
   ['breakout-rooms','Cover Every Room','Two people, four rooms.',[
    ['The clicker stops in Room D. Help is ten minutes away.','Use the arrow keys','Wait for help','The talk goes on while they wait.'],
    ['Which room keeps a technician the whole time?','The live video call','The biggest room','A live call can’t be left alone.']]],
   ['av-rfp','Write the Request','Say what you mean.',[
    ['You don’t know which speakers to ask for.','Say how many must hear','Copy last year’s list','Describe the room. They’ll pick the gear.'],
    ['One company asks a good question. Who gets the answer?','Every company','Only that one','With the same facts, the plans are easier to compare.']]],
   ['compare-av-quotes','Read the Small Print','What did they leave out?',[
    ['One quote doesn’t mention recording.','Ask them about it','Assume it’s included','“Not mentioned” isn’t a yes.'],
    ['You said yes, and now the plan has changed.','Put the change in writing','Tell them on the day','Crews call that a change order.']]],
   ['conference-av-equipment-checklist','Check the Room','Ready, or not yet?',[
    ['Doors open in 20 minutes.','Stop changing things','Update the laptop','A late change is a new problem.'],
    ['Four rooms, and one adapter that fits them all.','Get one for each room','Carry it around','All four rooms start at once.']]]],
  final:{name:'Conference Day',text:'It’s the big day. Everything happens at once.'},
  art:'<rect x="29" y="29" width="42" height="46" rx="6" fill="#ffffff"/><path d="M29 43V35a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v8z" fill="#7ccaff"/><path d="M40 24v9M60 24v9" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M39 58l8 8 14-15" fill="none" stroke="#0843b3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'},
 {slug:'stream-an-event',more:['hybrid-events','camera-focus-and-exposure','video-call-room'],title:'Stream an Event',short:'Stream an Event',search:'How to Live Stream an Event, Step by Step, for Free',cover:'cameras-for-live-events',badge:'Stream Ready',means:'You know how to run a live stream.',tone:'video',
  desc:'Learn to live stream an event in six quick games: camera shots, stream sound, internet, a video guest, captions, and backups. Free, no sign-up.',
  intro:'Choose the shots, send clear sound, and keep the stream going when something fails.',
  can:['Choose a camera shot that tells the story','Give viewers sound they can follow','Fit the stream on the internet you have','Keep going when something fails'],
  steps:[
   ['cameras-for-live-events','Frame the Shot','What does the director want?',[
    ['The speaker starts walking to the left. Where does the space go?','On the left','On the right','Leave room in front of them.'],
    ['Three new people walk on at once.','Cut to the wide shot','Zoom in on one','Wide always works when you’re not sure.']]],
   ['live-stream-sound','Send It Home','Help him hear the show.',[
    ['The room mic is up while the host talks. How does she sound at home?','Far away','Closer','Bring it down until people clap.'],
    ['The words arrive before the lips move.','Delay the sound','Speed up the picture','You can only make the early one wait.']]],
   ['live-streaming','Make It Fit','One line. Everyone wants it.',[
    ['The venue says it has “100 Mbps.” What do you ask?','Is that the upload speed?','How many people have it?','The fast number is usually the download.'],
    ['The test looks great at noon, in an empty room.','Test again with guests there','Call it done','Three hundred phones change things.']]],
   ['remote-speakers','Fix the Guest’s Picture','What would you ask her to do?',[
    ['She’s in Berlin. You sent “10:00.” What’s missing?','The time zone','The date of the party','Ten o’clock comes at a different time there.'],
    ['Her call drops in the middle of a sentence.','Phone her','Send an email','That’s why you asked for her number.']]],
   ['captions','Catch the Wrong Word','Read along with the host.',[
    ['The guest’s last name is hard to spell.','Send it to the captioner','Leave it out','Names are the first thing to go wrong.'],
    ['The captions cover the bottom of a chart.','Move the captions up','Turn them off','Somebody is counting on them.']]],
   ['record-an-event','Pack the Backup','Which three would you bring?',[
    ['The recording is on one card. The talk is over.','Copy it before you pack','Put it in your pocket','Small cards are very good at getting lost.'],
    ['The camera is plugged into the wall. Pack a battery?','Yes, always','No need','Somebody will unplug it to charge a phone.']]]],
  final:{name:'You’re Live',text:'The red light is on. People are watching from everywhere.'},
  art:'<rect x="24" y="40" width="52" height="33" rx="6" fill="#ffffff"/><path d="M44 48l15 8.5-15 8.5z" fill="#0843b3"/><circle cx="50" cy="32" r="4" fill="#ffffff"/><path d="M41 31a9 9 0 0 1 18 0M33.5 30a16.5 16.5 0 0 1 33 0" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/>'},
 {slug:'run-a-concert',more:['concert-crew','types-of-concerts','gobos-and-haze'],title:'Run a Concert',short:'Run a Concert',search:'How to Run a Concert, Step by Step, for Free',cover:'concert-lighting',badge:'Concert Ready',means:'You know how a concert runs, from the rider to the last song.',tone:'concerts',
  desc:'Learn how to run a concert in six quick games: the artist rider, speakers, stage monitors, lighting, safe effects, and a fast changeover. Free, no sign-up.',
  intro:'Read the rider, reach the back row, light the songs, and swap two bands in minutes.',
  can:['Compare an artist’s rider with what the venue has','Aim speakers at every row and time a delay tower','Give performers a mix they can play to','Know when to say go, and when to hold'],
  steps:[
   ['artist-riders','Check the Rider','Find what doesn’t match.',[
    ['The rider is dated three years ago.','Ask for the latest one','Work from this one','They may have a new drummer, a new desk, and no more tuba.'],
    ['They need 40 feet of stage. You have 32.','Call them now','Tell them on the day','They can change the plan today. They can’t at load-in.']]],
   ['concert-speakers','Aim the Speakers','Reach the front and the back.',[
    ['The front row can only hear the drums.','Add front fills','Turn up the main speakers','The mains are passing over their heads.'],
    ['People by the tower hear everything twice.','Set the tower’s delay','Turn the tower off','It’s playing before the stage sound gets there.']]],
   ['stage-monitors','Build the Mix','What does each one need?',[
    ['The singer points at the drums, then down.','Less drums','More singer','Hands talk on a loud stage. Learn them at sound check.'],
    ['A guitarist took out one earpiece.','Add some crowd mics','Turn the other one up','They miss the room. One ear isn’t safe at high volume.']]],
   ['concert-lighting','Light the Song','Save something for the end.',[
    ['It’s the quiet verse.','Light just the singer','Turn everything on','The chorus needs somewhere to go.'],
    ['The band adds an extra chorus. You’re running live.','Stay with them','Go to the next song','That’s the good thing about running it by ear.']]],
   ['stage-effects','Go or Hold?','Look before you press.',[
    ['You asked if it’s clear. Nobody answered.','Hold','Go','No answer is a no.'],
    ['The wind picks up, and confetti is next.','Skip it','Fire it sooner','It would land everywhere except the crowd.']]],
   ['festival-changeovers','Beat the Changeover','What can you finish early?',[
    ['The next drummer is waiting backstage.','Build the kit now','Wait for the stage','Put it on wheels, and it rolls on ready.'],
    ['Three minutes left, and no time for a sound check.','Do a line check','Skip it all','Make sure every line works. Mix during the first song.']]]],
  final:{name:'Festival Night',text:'Two bands, one stage, and a field full of people.'},
  art:'<path d="M22 24h56v8H22z" fill="#ffffff"/><path d="M38 34L24 66h20zM62 34L76 66H56z" fill="#ffd27a" opacity=".85"/><path d="M50 34L42 66h16z" fill="#7ccaff"/><path d="M25 32v14M75 32v14" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><rect x="24" y="64" width="52" height="8" rx="3" fill="#ffffff"/>'},
 {slug:'run-a-big-show',more:['projection-mapping','teleprompters','stages-in-the-round'],title:'Run a Big Show',short:'Run a Big Show',search:'How to Run a Big Show, Step by Step, for Free',cover:'media-servers',badge:'Show Ready',means:'You know what a big show needs, and which questions to ask.',tone:'production',
  desc:'Learn how big shows work in six quick games: rigging plans, power, wireless channels, wide screens, clean sound, and fast troubleshooting. Free, no sign-up.',
  intro:'Read the ceiling plan, balance the power, fill a giant screen, and find a fault fast.',
  can:['Spot what’s missing on a rigging plan','Share a show’s power across three legs','Find room for five wireless mics','Track down a fault in a few quick tests'],
  steps:[
   ['rigging-plan','Check the Plan','What would you ask about?',[
    ['The venue moved one point by two feet.','Ask the engineer','Hang it and see','Moving a point changes what every point carries.'],
    ['Two people have two different plans.','Go by the newest date','Go by the neatest one','That’s why every plan needs a date.']]],
   ['big-show-power','Balance the Legs','Share out the big loads.',[
    ['Leg A is at 95 amps. Leg C is at 40.','Move a load to Leg C','Leave it alone','Spread out, nothing runs close to its limit.'],
    ['The big power cable needs connecting.','Call the electrician','Do it yourself','That job always belongs to a qualified electrician.']]],
   ['wireless-frequency-plan','Find the Clear Channels','Where does each mic fit?',[
    ['A TV crew walks in with six wireless mics.','Get their channels first','Let them turn on','Every new mic makes extra signals.'],
    ['Your mics are spaced perfectly evenly.','Change the spacing','Leave it, it’s tidy','Even gaps put the extra signals right on a mic.']]],
   ['media-servers','Blend the Screens','Make the seam disappear.',[
    ['The middle of the screen looks too bright.','Fade the overlap','Turn both projectors down','One fades out while the other fades in.'],
    ['The designer asks what size to make the video.','Send the exact pixels','Say “really wide”','A video in the wrong size gets stretched or cropped.']]],
   ['gain-structure','Set the Levels','Loud enough, with no hiss.',[
    ['It’s loud enough, but there’s a lot of hiss.','Turn the gain up, then the speakers down','Turn everything up','More signal at the start means less hiss at the end.'],
    ['The first meter keeps hitting red.','Lower the mic gain','Lower the speakers','The sound was already harsh before it got there.']]],
   ['av-troubleshooting','Find the Bad Part','Eight parts, one fault.',[
    ['No sound, and eight parts in the chain.','Test the middle first','Swap everything','One test rules out half of it.'],
    ['You fixed it. What’s left?','Write down what it was','Forget about it','The next crew will thank you.']]]],
  final:{name:'Arena Night',text:'A full house, four trucks, and one very wide screen.'},
  art:'<path d="M20 24h60v7H20z" fill="#ffffff"/><path d="M31 31v9M69 31v9" stroke="#ffffff" stroke-width="4"/><rect x="21" y="39" width="58" height="24" rx="3" fill="#7ccaff"/><path d="M50 41.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500-5.900-3.100-5.900 3.100 1.200-6.500-4.800-4.600 6.600-.900z" fill="#ffffff"/><rect x="26" y="67" width="48" height="7" rx="3" fill="#ffffff"/>'},
 {slug:'welcome-every-guest',more:['captions','live-interpretation','presenting-on-stage'],title:'Welcome Every Guest',short:'Welcome Guests',search:'How to Make an Event Accessible, Step by Step',cover:'captioners-and-interpreters',badge:'Guest Ready',means:'You know how to set up a room so more people can take part.',tone:'event-planning',
  desc:'Learn to welcome every guest in six quick games: the venue, Wi-Fi, seating, captions, and interpreters. Free, no sign-up.',
  intro:'Walk the room, get everyone online, and make sure the words reach every seat.',
  can:['Spot what would shut someone out','Decide which devices need a cable','Keep live captions running','Give an interpreter light, space, and a clear view'],
  steps:[
   ['venue-walkthrough','Walk the Venue','What would a guest notice?',[
    ['The entrance has six steps.','Find the step-free way in','Put up a bigger sign','Then tell guests about it before they arrive.'],
    ['A guest asks for a seat near the captions.','Save it, with a clear view','“Sit anywhere you like”','Check the view from that chair yourself.']]],
   ['event-wifi','Get Everyone Online','Who gets the cable?',[
    ['The captions run on one laptop.','Give it a cable','Put it on guest Wi-Fi','If it drops, the words stop.'],
    ['You’re testing the Wi-Fi at noon. The room is empty.','Leave plenty to spare','Call it a pass','A full room is a much harder test.']]],
   ['accessible-events','Open the Doors','Six things to fix.',[
    ['A speaker who uses a wheelchair is on at noon.','Have the ramp in place','Plan to lift the chair','Carrying someone isn’t safe, and it isn’t welcoming.'],
    ['The band wants a strobe light.','Leave it out, or tell guests first','Make it quick','Flashing can set off a seizure for some people.']]],
   ['choose-captions','Choose the Captions','What should you ask?',[
    ['A guest asked for a live captioner.','Book one','Turn on automatic captions','They told you what works.'],
    ['You’re comparing two caption companies.','Try both with your own speakers','Watch their videos','Your names and your room are the test.']]],
   ['live-captions-setup','Keep the Words Moving','Where did they stop?',[
    ['The captions say “[Inaudible].”','Check the microphone','Restart the screen','The captioner is telling you something.'],
    ['The laptop will sit still for an hour.','Turn off sleep mode','Close the lid','Nobody came to see a screen saver.']]],
   ['captioners-and-interpreters','Set the Stage','Who goes where?',[
    ['The room goes dark for a video.','Keep the interpreter’s light on','Turn off everything','They’re still working.'],
    ['Someone wants to put a plant by the interpreter.','Keep it plain and clear','Add two','A busy background hides the hands.']]]],
  final:{name:'Doors Open',text:'Every seat is taken, and everyone should be able to follow along.'},
  art:'<path d="M33 27h34v48H33z" fill="#ffffff"/><path d="M33 27l22 7v47l-22-6z" fill="#7ccaff"/><circle cx="50" cy="56" r="3" fill="#0843b3"/><path d="M22 75h11M67 75h11" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M50 15v5M35 18l2.500 4.300M65 18l-2.500 4.300" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>'},
 {slug:'call-a-show',more:['lighting-cues','follow-spot','load-in-and-load-out'],title:'Call a Show',short:'Call a Show',search:'How to Call a Show, Step by Step',cover:'show-calling',badge:'Cue Ready',means:'You know how to call a show on headset.',tone:'production',
  desc:'Learn to call a show in six quick games: who does what, headsets, the plan, standby and go, rehearsals, and timing. Free, no sign-up.',
  intro:'Put on the headset, warn the crew, and say “go” at the right second.',
  can:['Say who runs what on show day','Send a message to the right people','Warn a crew, then call the cue','Choose what to rehearse when time is short'],
  steps:[
   ['who-runs-the-show','Find Your People','Who do you ask?',[
    ['A winner is waiting in the wings. Who sends them on?','The stage manager','The show caller','The caller gives the cue. The stage manager is beside the person.'],
    ['The opening feels slow. Who decides?','The show director','The technical director','How it feels to the audience is the director’s call.']]],
   ['crew-headsets','Talk to the Right People','Who needs to hear this?',[
    ['The camera team is chatting during the speech.','Give them their own channel','Turn your headset off','They need to talk. You need a quiet channel.'],
    ['You need to take your headset off.','Say “off headset” first','Slip away quietly','Now nobody waits for an answer from you.']]],
   ['run-of-show','Follow the Plan','What happens next?',[
    ['The applause runs long. When does the video start?','After the agreed words','At the printed time','The cue belongs to the words, not the clock.'],
    ['Playback hasn’t answered your standby.','Ask again','Call it anyway','No answer means not ready.']]],
   ['show-calling','Call a Cue','Say the word at the right second.',[
    ['Which one is right?','“Lights 12, go”','“Go, lights 12”','Go comes last, because everyone moves when they hear it.'],
    ['You’ve been on standby for five minutes. What now?','Stand everyone down','Keep them waiting','People can’t stay ready forever. Warn them again later.']]],
   ['cue-to-cue','Twenty Minutes to Rehearse','What’s worth the time?',[
    ['You have ten minutes on stage. What do you run?','The opening','The longest speech','It has the most changes, and everyone sees it.'],
    ['Someone new sees a loose cable near the dancers.','They call “hold”','They wait for a break','Anyone can stop a rehearsal.']]],
   ['ways-to-call-a-show','Follow the Right Thing','Words, music, or cameras?',[
    ['A song has forty light changes in three minutes.','Let the music’s clock run them','Call every one','Nobody can say “go” that fast.'],
    ['The director says “ready three.” You’re on camera three.','Hold your shot steady','Start moving','“Take three” comes next, and you’ll be live.']]]],
  final:{name:'The Opening Session',text:'Four hundred people are seated, and the crew is waiting for your voice.'},
  art:'<path d="M27 47a23 23 0 0 1 46 0" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/><rect x="21" y="45" width="13" height="23" rx="6" fill="#7ccaff"/><rect x="66" y="45" width="13" height="23" rx="6" fill="#7ccaff"/><path d="M28 68c0 9 7 12 14 12" fill="none" stroke="#ffffff" stroke-width="4.500" stroke-linecap="round"/><circle cx="45" cy="80" r="4.500" fill="#ffffff"/><path d="M44 45l17 10.500-17 10.500z" fill="#ffffff"/>'},
 {slug:'run-a-booth',more:['led-pixel-pitch','captions','room-layouts'],title:'Run a Trade Show Booth',short:'Run a Booth',search:'Trade Show AV: Run a Booth, Step by Step',cover:'trade-show-av',badge:'Booth Ready',means:'You know how to run AV at a trade show booth.',tone:'event-planning',
  desc:'Learn trade show AV in six quick games: screens, sound limits, power and internet, move-in, small stages, and signs. Free, no sign-up.',
  intro:'Plan the booth, order the power, keep the neighbors happy, and open on time.',
  can:['Choose a screen that makes people stop','Keep your sound inside your own booth','Order the right power and internet','Set up a booth in an order that works'],
  steps:[
   ['trade-show-av','Plan the Booth','What does each one need?',[
    ['Your best video depends on the voice in it. The hall is loud.','Add captions','Add a bigger speaker','People will read it from the aisle.'],
    ['You have room for one thing. Guests keep walking past.','A screen facing the aisle','A second counter','Nobody can visit a booth they didn’t notice.']]],
   ['booth-sound','Keep the Neighbors Happy','Can your guests hear? Can the neighbors?',[
    ['Your guests can’t hear, and your neighbor can.','Move the speaker closer','Turn it up','Closer to your guests is farther from everyone else.'],
    ['The show says 85 decibels. What else do you ask?','Where you’ll measure it','Who chose the number','One foot away and at the aisle are very different.']]],
   ['booth-power','Fill In the Order Form','What does it need?',[
    ['There’s an outlet on the wall behind you. It isn’t on your order.','Ask before you use it','Plug in quickly','On a show floor, power is something you order.'],
    ['Your demo needs the internet, and it can’t fail.','A wired line, and an offline copy','The hall’s Wi-Fi','If one stops, you still have the other.']]],
   ['trade-show-move-in','Build the Booth','What goes in first?',[
    ['The carpet’s down, and the power cable isn’t.','Lift the carpet now','Run it over the top','Nobody should have to step over it for three days.'],
    ['An empty case is behind your wall.','Label it for storage','Leave it there','It comes back when the show closes.']]],
   ['show-floor-stage','Speakers or Headphones?','How will people follow along?',[
    ['The stage next to yours starts at the same time.','Give your guests headphones','Start louder','Now everyone hears the talk they chose.'],
    ['Your presenter wants to rehearse at 7 a.m.','Do it once the hall is open','That’s perfect','An empty hall is quiet. The show won’t be.']]],
   ['digital-signs','Fix the Sign','Can you read it as you walk by?',[
    ['Your sign has nine lines.','Keep three','Make it scroll','People won’t stop to wait for line nine.'],
    ['Your talk moved to 2:30.','Change the sign first','Tell the first guest you see','A wrong sign is worse than no sign.']]]],
  final:{name:'Opening Day',text:'The hall opens in ten minutes, and there’s already a line at the door.'},
  art:'<path d="M22 34h56v9a7 7 0 0 1-14 0a7 7 0 0 1-14 0a7 7 0 0 1-14 0a7 7 0 0 1-14 0z" fill="#ffffff"/><path d="M26 28h48l4 7H22z" fill="#7ccaff"/><path d="M27 53v25M73 53v25" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><rect x="35" y="55" width="30" height="18" rx="3" fill="#ffffff"/><path d="M47 59.500l8 4.500-8 4.500z" fill="#0843b3"/><path d="M22 79h56" stroke="#7ccaff" stroke-width="6" stroke-linecap="round"/>'}
]
const guide=(slug:string)=>posts.find(p=>p.slug===slug)!
export const pathSteps=(p:Path)=>p.steps.map(([slug,name,what])=>({slug,name,what,g:guide(slug),min:minutes(guide(slug)),tool:tools[slug],ask:toolQuestions[slug]}))
export const pathQuestions=(p:Path)=>Object.fromEntries(p.steps.map(([slug,,,ask])=>[slug,ask]))
export const pathData=paths.map(p=>({slug:p.slug,title:p.title,badge:p.badge,means:p.means,can:p.can,final:p.final.name,cover:p.cover,names:p.steps.map(s=>s[1]),steps:p.steps.map(s=>s[0])}))
// Some guides are a step in two paths. The guide points to the first one, unless another fits it better.
const home:Record<string,string>={'show-calling':'call-a-show'}
export const onPath=(slug:string)=>{for(const p of [...paths.filter(p=>p.slug===home[slug]),...paths]){const i=p.steps.findIndex(s=>s[0]===slug);if(i>=0)return {p,i}}return null}
// The badges. Each path has its own shape and its own blue, with its name on a ribbon.
// The rim has one piece for each step, starting at the top. The middle and the ribbon light up after the last challenge.
const TAU=2*Math.PI
// How far the edge sits from the middle at each angle
const poly=(n:number,turn:number,soft:number)=>(a:number)=>{const k=TAU/n,t=(((a+turn)%k)+k)%k-k/2;return soft*Math.cos(k/2)/Math.cos(t)*1.05+(1-soft)}
const looks:Record<string,{edge:(a:number)=>number,tone:string,word:string}>={
 'run-sound':{edge:a=>.965+.035*Math.cos(12*a),tone:'#0b5ae8',word:'SOUND'},
 'join-a-crew':{edge:poly(6,0,.8),tone:'#0a1a40',word:'CREW'},
 'light-a-stage':{edge:a=>.93+.07*Math.cos(8*a),tone:'#0843b3',word:'LIGHTS'},
 'run-the-screens':{edge:poly(4,Math.PI/4,.6),tone:'#3f9dff',word:'SCREENS'},
 'plan-an-event':{edge:poly(5,0,.72),tone:'#0b5ae8',word:'EVENT'},
 'stream-an-event':{edge:a=>.93+.07*Math.cos(6*a),tone:'#3f9dff',word:'STREAM'},
 'run-a-concert':{edge:poly(8,0,.75),tone:'#0843b3',word:'CONCERT'},
 'run-a-big-show':{edge:a=>.95+.05*Math.cos(10*a),tone:'#0b5ae8',word:'BIG SHOW'},
 'welcome-every-guest':{edge:a=>.94+.06*Math.cos(5*a),tone:'#0843b3',word:'WELCOME'},
 'call-a-show':{edge:a=>.955+.045*Math.cos(9*a),tone:'#3f9dff',word:'CUES'},
 'run-a-booth':{edge:poly(6,Math.PI/6,.66),tone:'#0b5ae8',word:'BOOTH'}
}
const arc=(edge:(a:number)=>number,size:number,from:number,to:number)=>{const n=Math.round((to-from)/TAU*96);return Array.from({length:n+1},(_,i)=>{const a=from+(to-from)*i/n-Math.PI/2,r=size*edge(a+Math.PI/2);return (50+r*Math.cos(a)).toFixed(1)+' '+(47+r*Math.sin(a)).toFixed(1)}).join('L')}
// A ribbon with folded ends. The medals on My Profile use it too.
export const ribbon=(word:string,fill='#ffbe50',ink='#0f1b36',fold='#c97f1c')=>'<g class="tag"><path class="fold" d="M3 80h16v17H3l5-8.500z" fill="'+fold+'"/><path class="fold" d="M97 80H81v17h16l-5-8.500z" fill="'+fold+'"/><rect class="band" x="10" y="74" width="80" height="18" rx="2.500" fill="'+fill+'"/><text x="50" y="87.200" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+(word.length>11?8.2:word.length>9?9.4:word.length>7?10.5:12)+'" font-weight="800" letter-spacing="'+(word.length>11?.2:.5)+'" fill="'+ink+'">'+word+'</text></g>'
// level draws it as earned. Without one, it is empty, and the page fills it in.
export const badgeArt=(p:Path,level=0)=>{
 const {edge,tone,word}=looks[p.slug],x=extras(level,false,'art'+level),on=level?' on':''
 return '<svg viewBox="0 0 100 100" style="--tone:'+tone+(x?';'+x.style:'')+'"'+(level?' class="lit" data-level="'+level+'"':'')+' aria-hidden="true">'+(x?x.back:'')+p.steps.map((_,i,{length:n})=>'<path class="rim'+on+'" d="M50 47L'+arc(edge,46,i*TAU/n,(i+1)*TAU/n)+'Z"/>').join('')+
 '<path class="face'+on+'" d="M'+arc(edge,37.5,0,TAU)+'Z" fill="'+tone+'"/><path class="shine" d="M'+arc(edge,37.5,-TAU/8,TAU*3/8)+'Z" fill="#ffffff" opacity=".13"/><path d="M'+arc(edge,33.5,0,TAU)+'Z" fill="none" stroke="#ffffff" stroke-width="1" opacity=".5"/><g transform="translate(9.500 2.500) scale(.81)">'+p.art+'</g>'+ribbon(word)+(x?x.front:'')+'</svg>'
}

// A topic badge: a coin in a ring. The rules in public/levels.js say how many pieces the ring has, so it stays the same as a topic grows.
export const medalArt=(t:{key:string,label:string,icon:string},n=PIECES)=>'<svg class="medal" viewBox="0 0 100 100" aria-hidden="true"><circle class="track" cx="50" cy="45" r="41" pathLength="'+n+'"/><circle class="got" cx="50" cy="45" r="41" pathLength="'+n+'"/><circle class="disc" cx="50" cy="45" r="35"/><path class="shine" d="M25.25 20.25A35 35 0 0 1 74.75 69.75Z"/><circle class="line" cx="50" cy="45" r="31"/><path class="pic" transform="translate(30.5 21.5) scale(1.62)" d="'+t.icon+'"/>'+ribbon(t.key==='event-planning'?'PLANNING':t.label.toUpperCase(),'#0b5ae8','#ffffff','#0843b3')+'</svg>'
