// Learning paths. Each one is a small story: someone says yes to a job, gets ready for it step by step, and then does it.
// People play first. Every step opens a quick game on the page, then asks for two fast choices from the job. Reading the guide is optional.
// Keep it light: a question fits on one line or two, an answer is about five words, and the reason is one short sentence.
// The choices practice what the last challenge asks for, so keep them in step with public/play-final.js.
import {posts} from './content'
import {minutes} from './guide-list'
import {tools,questions as toolQuestions} from './workshops'
// The moment, the right move, the tempting one, and why.
type Ask=[string,string,string,string]
// Guide, name of the step, one line about it, and the choices.
type Step=[string,string,string,Ask[]]
export type Path={slug:string,title:string,short:string,search:string,desc:string,intro:string,badge:string,can:string[],steps:Step[],final:{name:string,text:string},cover:string,art:string}
export const paths:Path[]=[
 {slug:'run-sound',title:'Run Sound for a Small Event',short:'Run Sound',search:'How to Run Sound for a Small Event, Step by Step',cover:'how-to-mix-sound',badge:'Sound Ready',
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
 {slug:'join-a-crew',title:'Join a Show Crew',short:'Join a Crew',search:'Join a Show Crew: Free Path for Beginners',cover:'first-day-on-a-crew',badge:'Crew Ready',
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
 {slug:'light-a-stage',title:'Light a Stage',short:'Light a Stage',search:'How to Light a Stage: Free Path for Beginners',cover:'stage-lighting',badge:'Lights Ready',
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
  art:'<path d="M34 27h34" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/><path d="M58 27v10" stroke="#ffffff" stroke-width="4.5"/><g transform="rotate(30 58 38)"><path d="M50 54h16l11 26H39z" fill="#7ccaff"/><rect x="50" y="31" width="16" height="13" rx="4" fill="#ffffff"/><path d="M50 40h16l3 10H47z" fill="#ffffff"/></g>'}]
const guide=(slug:string)=>posts.find(p=>p.slug===slug)!
export const pathSteps=(p:Path)=>p.steps.map(([slug,name,what])=>({slug,name,what,g:guide(slug),min:minutes(guide(slug)),tool:tools[slug],ask:toolQuestions[slug]}))
export const pathQuestions=(p:Path)=>Object.fromEntries(p.steps.map(([slug,,,ask])=>[slug,ask]))
export const pathData=paths.map(p=>({slug:p.slug,title:p.title,badge:p.badge,final:p.final.name,cover:p.cover,names:p.steps.map(s=>s[1]),steps:p.steps.map(s=>s[0])}))
export const onPath=(slug:string)=>{for(const p of paths){const i=p.steps.findIndex(s=>s[0]===slug);if(i>=0)return {p,i}}return null}
// A round badge with scalloped edges, drawn with the middle picture of its path.
// The rim comes in six pieces, one for each step, starting at the top.
const edge=Array.from({length:12},(_,i)=>{const a=i*Math.PI/6-Math.PI/2,b=a+Math.PI/12,c=a+Math.PI/6,f=(r:number,t:number)=>(50+r*Math.cos(t)).toFixed(1)+' '+(50+r*Math.sin(t)).toFixed(1);return [f(42,a),'Q'+f(53,b)+' '+f(42,c)]})
const rim=Array.from({length:6},(_,i)=>'<path class="rim" d="M50 50L'+edge[2*i][0]+edge[2*i][1]+edge[2*i+1][1]+'Z"/>').join('')
export const badgeArt=(p:Path)=>'<svg viewBox="0 0 100 100" aria-hidden="true">'+rim+'<circle class="face" cx="50" cy="50" r="35" fill="#0b5ae8"/>'+p.art+'</svg>'
