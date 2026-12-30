// Find Your Starting Point: the three questions, and the plan that fits the answers. The page, the homepage, My Profile, and the Badge Case all use this file.
// The answers stay on this device. account.js saves them to an account when someone signs in, and count.js adds them to the day's totals with nothing about who answered.
export const ASK=[
 ['why','What Brings You Here?',[['event','I’m helping at an event'],['plan','I’m planning an event'],['speak','I’m speaking or presenting'],['job','I want to work in AV'],['crew','I already work in AV'],['learn','I’m learning, for class or for fun']]],
 ['level','How Much AV Have You Done?',[['new','None yet'],['some','I’ve helped a few times'],['lots','I do it all the time']]],
 ['topic','What Do You Want to Learn First?',[['sound','Sound'],['light','Lights'],['screens','Screens and slides'],['stream','Live streaming'],['crew','Working on a crew'],['plan','Planning an event'],['concerts','Concerts'],['any','Pick one for me']]]
]
// Each topic: its learning path, then guides for someone new, someone who has helped, and someone who does it all the time.
const PLANS={
 sound:['run-sound','pa-system how-to-use-a-microphone feedback','sound-check wireless-microphones how-to-mix-sound','gain-structure wireless-frequency-plan panel-microphones'],
 light:['light-a-stage','stage-lighting types-of-stage-lights uplighting','how-to-focus-stage-lights color-temperature lighting-cues','dmx-lighting gobos-and-haze concert-lighting'],
 screens:['run-the-screens','connect-laptop-to-projector projection-screen-size no-signal','projector-setup video-switchers confidence-monitor','media-servers led-pixel-pitch projection-mapping'],
 stream:['stream-an-event','live-streaming event-wifi cameras-for-live-events','live-stream-sound remote-speakers record-an-event','hybrid-events imag av-networks'],
 crew:['join-a-crew','av-technician first-day-on-a-crew load-in-and-load-out','who-runs-the-show crew-headsets cue-to-cue','av-troubleshooting big-show-power rigging-plan'],
 plan:['plan-an-event','conference-av venue-walkthrough accessible-events','event-power av-rfp captions','compare-av-quotes breakout-rooms live-interpretation'],
 concerts:['run-a-concert','concert-crew types-of-concerts stage-plot','stage-monitors concert-speakers festival-changeovers','artist-riders concert-lighting stage-effects'],
 basics:['run-sound','what-is-av av-cables signal-flow','hdmi-vs-sdi edid-explained av-troubleshooting','av-networks av-troubleshooting media-servers']
}
// "Pick one for me" goes by the reason they came.
const PICK={event:'sound',plan:'plan',speak:'screens',job:'crew',crew:'crew',learn:'basics'}
// The same topic means different things to different people. These guides come first, two for each level: none yet, a few times, all the time.
// Planners need to know what to ask for. Speakers need to know what happens to them on stage.
const FIRST={
 plan:{
  sound:'microphone-choice conference-av-equipment-checklist|panel-microphones venue-walkthrough|compare-av-quotes panel-microphones',
  light:'venue-walkthrough stage-lighting|uplighting lighting-for-cameras|stages-truss-drape compare-av-quotes',
  screens:'projection-screen-size led-vs-projection|slide-size confidence-monitor|imag led-pixel-pitch',
  stream:'live-streaming event-wifi|remote-speakers captions|hybrid-events choose-captions',
  crew:'av-technician event-av-cost|run-of-show in-house-av|compare-av-quotes breakout-rooms',
  plan:'conference-av venue-walkthrough|event-av-cost av-rfp|compare-av-quotes breakout-rooms',
  concerts:'types-of-concerts artist-riders|outdoor-events artist-riders|stage-effects big-show-power'
 },
 speak:{
  sound:'how-to-use-a-microphone presenting-on-stage|microphone-choice feedback|panel-microphones sound-check',
  light:'presenting-on-stage stage-lighting|teleprompters color-temperature|teleprompters stages-in-the-round',
  screens:'presenting-on-stage connect-laptop-to-projector|confidence-monitor teleprompters|teleprompters imag',
  stream:'remote-speakers video-call-room|remote-speakers live-stream-sound|hybrid-events teleprompters',
  crew:'presenting-on-stage av-technician|run-of-show confidence-monitor|show-calling run-of-show',
  plan:'presenting-on-stage conference-av|venue-walkthrough run-of-show|breakout-rooms accessible-events',
  concerts:'how-to-use-a-microphone types-of-concerts|stage-monitors sound-check|stage-monitors stages-in-the-round'
 },
 // Helpers go straight to their topic. On these three, that means the hands-on part.
 event:{stream:'cameras-for-live-events live-stream-sound|video-switchers event-wifi|av-networks video-switchers',crew:'first-day-on-a-crew av-cables|stage-plot run-of-show|run-of-show big-show-power',plan:'run-of-show load-in-and-load-out|stage-plot sound-check|show-calling av-troubleshooting'},
 // One guide about the work itself, then their topic
 job:'av-technician|first-day-on-a-crew|show-calling',crew:'signal-flow|gear-testing|av-troubleshooting',learn:'what-is-av|signal-flow|av-networks'
}
// One more place to look, by the reason they came
export const ALSO={event:['/downloads/','Free checklists for the day'],plan:['/downloads/','Free planning files'],speak:['/guides/presenting-on-stage/','Tips for speaking on stage'],job:['/careers/','See the jobs in AV'],crew:['/tools/','Tools and calculators'],learn:['/quiz/','See what you know already']}
export const ok=a=>!!a&&typeof a==='object'&&ASK.every(([k,,list])=>list.some(([id])=>id===a[k]))
export function plan(a){
 const topic=a.topic==='any'?PICK[a.why]:a.topic,at=['new','some','lots'].indexOf(a.level),[path,...levels]=PLANS[topic],sets=levels.map(s=>s.split(' '))
 return {
  // Someone who runs shows all the time gets the big show, where it covers their topic, and not the first steps.
  // Someone who already plans events gets the path about access. Someone who has helped on a crew a few times can learn to call the show.
  path:a.level==='lots'&&topic==='plan'?'welcome-every-guest':a.level==='some'&&topic==='crew'&&a.why!=='plan'?'call-a-show':a.level==='lots'&&['sound','screens','crew','basics'].includes(topic)&&!['plan','speak'].includes(a.why)?'run-a-big-show':path,
  // What fits their reason, then their own level, the levels after it, and the ones before it
  guides:[...new Set([...first(a.why,topic,at),...sets.slice(at),...sets.slice(0,at)].flat())],
  why:reason(a,topic),
  // Planners and speakers came for answers, not to run the gear, so their guides come before the hands-on path.
  read:a.why==='speak'||a.why==='plan'&&topic!=='plan'
 }
}
function first(why,topic,at){const f=FIRST[why];const list=typeof f==='string'?f:f[topic];return list?list.split('|')[at].split(' '):[]}
// One plain line that says why these were chosen, so the answers visibly did something
const YOU={event:'You’re helping at an event',plan:'You’re planning an event',speak:'You’re speaking or presenting',job:'You want to work in AV',crew:'You already work in AV',learn:'You’re here to learn'}
const LEVEL={new:'AV is new to you',some:'you’ve done a little AV before',lots:'you know your way around'}
const ABOUT={sound:'sound',light:'lighting',screens:'screens and slides',stream:'streaming',crew:'crew work',plan:'event planning',concerts:'concerts',basics:'how AV fits together'}
function reason(a,topic){
 const t=ABOUT[topic],who=YOU[a.why]+(a.why==='crew'?'':', and '+LEVEL[a.level])+'. '
 if(a.why==='plan')return who+(topic!=='plan'?'Here’s '+t+' from the planner’s side: what to ask for and what to check.':a.level==='lots'?'Start with comparing quotes and making room for every guest.':'Start with what to ask for and what to check.')
 if(a.why==='speak')return who+'Here’s what helps you on stage, plus what to know about '+t+'.'
 if(a.why==='job')return who+(topic==='crew'?'Here’s what the work is like, and what to learn first.':'Here’s a look at the job, then '+t+'.')
 if(a.level==='lots')return who+'We skipped the basics and went further into '+(topic==='basics'?'how systems connect':t)+'.'
 return who+(a.why==='event'?'Here’s what you’ll use on the day, starting with '+t+'.':'Here’s a good way into '+t+'.')
}
// Everything a plan can name, so the build can check that each page exists
export const used=()=>({paths:[...Object.values(PLANS).map(p=>p[0]),'run-a-big-show','welcome-every-guest','call-a-show'],guides:[...Object.values(PLANS).flatMap(p=>p.slice(1)),...Object.values(FIRST).flatMap(f=>typeof f==='string'?f:Object.values(f))].join(' ').split(/[ |]/),also:Object.values(ALSO).map(x=>x[0])})

const KEY='uav.start.v1'
export const mine={
 get(){try{const v=JSON.parse(localStorage.getItem(KEY));return ok(v)?v:null}catch{return null}},
 set(a){try{localStorage.setItem(KEY,JSON.stringify({why:a.why,level:a.level,topic:a.topic,t:Date.now()}))}catch{return false}dispatchEvent(new Event('uav-progress'));return true},
 // A dated blank, so another device doesn't bring the old answers back
 clear(){try{localStorage.setItem(KEY,JSON.stringify({t:Date.now()}))}catch{}dispatchEvent(new Event('uav-progress'))},
 plan(){const a=this.get();return a&&plan(a)}
}
