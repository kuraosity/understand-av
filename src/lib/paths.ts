// Learning paths. Each one is a small story: someone says yes to a job, gets ready for it step by step, and then does it.
// People play first. Every step opens a quick game on the page, then asks for two fast choices from the job. Reading the guide is optional.
// Keep it light: a question fits on one line or two, an answer is about five words, and the reason is one short sentence.
// The choices practice what the last challenge asks for, so keep them in step with public/play-final.js.
import {posts} from './content'
import {minutes} from './guide-list'
import {tools,questions as toolQuestions} from './workshops'
import {PIECES} from '../../public/levels.js'
// The moment, the right move, the tempting one, and why.
type Ask=[string,string,string,string]
// Guide, name of the step, one line about it, and the choices.
type Step=[string,string,string,Ask[]]
export type Path={slug:string,title:string,short:string,search:string,desc:string,intro:string,badge:string,means:string,tone:string,can:string[],steps:Step[],final:{name:string,text:string},cover:string,art:string}
export const paths:Path[]=[
 {slug:'run-sound',title:'Run Sound for a Small Event',short:'Run Sound',search:'How to Run Sound for a Small Event, Step by Step',cover:'how-to-mix-sound',badge:'Sound Ready',means:'You know how to run sound for a small event.',tone:'audio',
  desc:'Learn to run sound for a small event in six quick games: speakers, microphones, feedback, wireless, and mixing. Free for beginners, with no sign-up.',
  intro:'Saturday’s awards dinner needs someone on sound. You said yes.',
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
 {slug:'join-a-crew',title:'Join a Show Crew',short:'Join a Crew',search:'Join a Show Crew: Free Path for Beginners',cover:'first-day-on-a-crew',badge:'Crew Ready',means:'You know what to do on your first day with a crew.',tone:'production',
  desc:'Get ready for your first event crew job in six quick games: coiling, cables, stage directions, load-in, cues, and headsets. Free, with no sign-up.',
  intro:'Thursday, 7 a.m., loading dock. It’s your first show.',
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
 {slug:'light-a-stage',title:'Light a Stage',short:'Light a Stage',search:'How to Light a Stage: Free Path for Beginners',cover:'stage-lighting',badge:'Lights Ready',means:'You know how to light a small stage.',tone:'lighting',
  desc:'Learn to light a stage in six quick games: front and back light, wall color, shadows, cameras, power, and DMX. Free for beginners, with no sign-up.',
  intro:'Friday’s talent show needs someone on lights. Your hand went up.',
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
 {slug:'run-the-screens',title:'Run the Screens',short:'Run the Screens',search:'How to Run Slides and Screens at an Event, for Free',cover:'video-switchers',badge:'Screen Ready',means:'You know how to run the screens for a meeting.',tone:'video',
  desc:'Learn to run slides and screens at an event in six quick games: screen size, cables, No Signal, slide shape, private notes, and switching. Free, no sign-up.',
  intro:'Tuesday’s company meeting needs someone on screens. You said you’re good with computers.',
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
 {slug:'plan-an-event',title:'Plan an Event',short:'Plan an Event',search:'How to Plan AV for an Event, Step by Step, for Free',cover:'conference-av',badge:'Event Ready',means:'You know how to plan the AV for a conference.',tone:'event-planning',
  desc:'Learn to plan AV for a conference in six quick games: microphones, the venue, breakout rooms, requests, quotes, and the last check. Free, no sign-up.',
  intro:'Your company’s conference is in two months. Three hundred people are coming, and you just said yes to planning it.',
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
 {slug:'stream-an-event',title:'Stream an Event',short:'Stream an Event',search:'How to Live Stream an Event, Step by Step, for Free',cover:'cameras-for-live-events',badge:'Stream Ready',means:'You know how to run a live stream.',tone:'video',
  desc:'Learn to live stream an event in six quick games: camera shots, stream sound, internet, a video guest, captions, and backups. Free, no sign-up.',
  intro:'The room is full, and three hundred more people want to watch from home. Tonight, they’re your audience.',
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
  art:'<rect x="24" y="40" width="52" height="33" rx="6" fill="#ffffff"/><path d="M44 48l15 8.5-15 8.5z" fill="#0843b3"/><circle cx="50" cy="32" r="4" fill="#ffffff"/><path d="M41 31a9 9 0 0 1 18 0M33.5 30a16.5 16.5 0 0 1 33 0" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round"/>'}
]
const guide=(slug:string)=>posts.find(p=>p.slug===slug)!
export const pathSteps=(p:Path)=>p.steps.map(([slug,name,what])=>({slug,name,what,g:guide(slug),min:minutes(guide(slug)),tool:tools[slug],ask:toolQuestions[slug]}))
export const pathQuestions=(p:Path)=>Object.fromEntries(p.steps.map(([slug,,,ask])=>[slug,ask]))
export const pathData=paths.map(p=>({slug:p.slug,title:p.title,badge:p.badge,means:p.means,can:p.can,final:p.final.name,cover:p.cover,names:p.steps.map(s=>s[1]),steps:p.steps.map(s=>s[0])}))
export const onPath=(slug:string)=>{for(const p of paths){const i=p.steps.findIndex(s=>s[0]===slug);if(i>=0)return {p,i}}return null}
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
 'stream-an-event':{edge:a=>.93+.07*Math.cos(6*a),tone:'#3f9dff',word:'STREAM'}
}
const arc=(edge:(a:number)=>number,size:number,from:number,to:number)=>{const n=Math.round((to-from)/TAU*96);return Array.from({length:n+1},(_,i)=>{const a=from+(to-from)*i/n-Math.PI/2,r=size*edge(a+Math.PI/2);return (50+r*Math.cos(a)).toFixed(1)+' '+(47+r*Math.sin(a)).toFixed(1)}).join('L')}
// A ribbon with folded ends. The medals on My Profile use it too.
export const ribbon=(word:string,fill='#ffbe50',ink='#0f1b36',fold='#c97f1c')=>'<g class="tag"><path class="fold" d="M3 80h16v17H3l5-8.500z" fill="'+fold+'"/><path class="fold" d="M97 80H81v17h16l-5-8.500z" fill="'+fold+'"/><rect class="band" x="10" y="74" width="80" height="18" rx="2.500" fill="'+fill+'"/><text x="50" y="87.200" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+(word.length>11?8.2:word.length>9?9.4:word.length>7?10.5:12)+'" font-weight="800" letter-spacing="'+(word.length>11?.2:.5)+'" fill="'+ink+'">'+word+'</text></g>'
export const badgeArt=(p:Path)=>{
 const {edge,tone,word}=looks[p.slug]
 return '<svg viewBox="0 0 100 100" style="--tone:'+tone+'" aria-hidden="true">'+p.steps.map((_,i,{length:n})=>'<path class="rim" d="M50 47L'+arc(edge,46,i*TAU/n,(i+1)*TAU/n)+'Z"/>').join('')+
 '<path class="face" d="M'+arc(edge,37.5,0,TAU)+'Z" fill="'+tone+'"/><path class="shine" d="M'+arc(edge,37.5,-TAU/8,TAU*3/8)+'Z" fill="#ffffff" opacity=".13"/><path d="M'+arc(edge,33.5,0,TAU)+'Z" fill="none" stroke="#ffffff" stroke-width="1" opacity=".5"/><g transform="translate(9.500 2.500) scale(.81)">'+p.art+'</g>'+ribbon(word)+'</svg>'
}

// A topic medal: a coin in a ring. The rules in public/levels.js say how many pieces the ring has, so it stays the same as a topic grows.
export const medalArt=(t:{key:string,label:string,icon:string},n=PIECES)=>'<svg class="medal" viewBox="0 0 100 100" aria-hidden="true"><circle class="track" cx="50" cy="45" r="41" pathLength="'+n+'"/><circle class="got" cx="50" cy="45" r="41" pathLength="'+n+'"/><circle class="disc" cx="50" cy="45" r="35"/><path class="shine" d="M25.25 20.25A35 35 0 0 1 74.75 69.75Z"/><circle class="line" cx="50" cy="45" r="31"/><path class="pic" transform="translate(30.5 21.5) scale(1.62)" d="'+t.icon+'"/>'+ribbon(t.key==='event-planning'?'PLANNING':t.label.toUpperCase(),'#0b5ae8','#ffffff','#0843b3')+'</svg>'
