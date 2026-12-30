// Five quick situations from the guide. Every answer says why.
import {game,steps,shuffle} from './play-kit.js'
import {mics} from './visuals.js'
const MIC=['Handheld','Lavalier','Headset']
const NET=['Own cable','Staff Wi-Fi','Guest Wi-Fi']
const box=(k,c)=>'<svg viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" fill="#f1f7ff"/>'+k+'</svg>',arcs=(x,y,c)=>'<g fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"><path d="M'+(x-11)+' '+(y-12)+'a16 16 0 0 1 22 0M'+(x-22)+' '+(y-24)+'a32 32 0 0 1 44 0"/></g><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/>'
const LINES=[box('<path d="M0 44H44" stroke="#0b5ae8" stroke-width="9"/><rect x="40" y="26" width="42" height="36" rx="6" fill="#0f1b36"/><rect x="80" y="32" width="18" height="24" rx="3" fill="#c2e0ff" stroke="#7488a6" stroke-width="3"/><path d="M84 38h10M84 44h10M84 50h10" stroke="#ffbe50" stroke-width="3"/>'),box(arcs(42,58,'#0b5ae8')+'<rect x="76" y="42" width="26" height="20" rx="4" fill="#0f1b36"/><path d="M81 42v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#0f1b36" stroke-width="5"/>'),box(arcs(38,58,'#0b5ae8')+[74,94].map(x=>'<rect x="'+x+'" y="30" width="16" height="30" rx="4" fill="#0f1b36"/><rect x="'+(x+3)+'" y="34" width="10" height="20" fill="#7ccaff"/>').join(''))]
const pic=k=>box(k)
const WHO=[pic('<path d="M36 34a24 24 0 0 1 48 0" fill="none" stroke="#0f1b36" stroke-width="7"/><rect x="28" y="32" width="15" height="24" rx="6" fill="#0b5ae8"/><rect x="77" y="32" width="15" height="24" rx="6" fill="#0b5ae8"/><path d="M36 56c0 12 10 14 20 14" fill="none" stroke="#0f1b36" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="70" r="5" fill="#0f1b36"/>'),
 pic('<path d="M0 0h44c0 24-10 44-22 62H0z" fill="#0b5ae8"/><path d="M12 0c0 24-4 44-12 58M30 0c0 20-6 40-16 58" stroke="#0843b3" stroke-width="4" fill="none"/><path d="M0 64h120v16H0z" fill="#ffbe50"/><path d="M56 44h34m-10-11l12 11-12 11" fill="none" stroke="#0f1b36" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'),
 pic('<path d="M60 10l9 18 20 3-14 14 3 20-18-9-18 9 3-20-14-14 20-3z" fill="#ffbe50"/>'),
 pic('<rect x="26" y="22" width="68" height="46" rx="6" fill="#0b5ae8"/><path d="M26 38h68M44 22v46M76 22v46" stroke="#7ccaff" stroke-width="4"/><path d="M48 22v-8h24v8" fill="none" stroke="#0f1b36" stroke-width="6" stroke-linejoin="round"/>')]
const CLOCK=[WHO[0],
 pic('<path d="M46 60V22l34-8v38" fill="none" stroke="#0b5ae8" stroke-width="6" stroke-linejoin="round"/><ellipse cx="38" cy="60" rx="10" ry="8" fill="#0b5ae8"/><ellipse cx="72" cy="53" rx="10" ry="8" fill="#0b5ae8"/>'),
 pic('<rect x="22" y="24" width="50" height="34" rx="6" fill="#0f1b36"/><path d="M74 34l22-10v34L74 48z" fill="#0b5ae8"/><circle cx="36" cy="34" r="5" fill="#ff5a50"/>'),
 pic('<path d="M24 62h72" stroke="#0f1b36" stroke-width="7" stroke-linecap="round"/><rect x="42" y="38" width="36" height="22" rx="8" fill="#3cd296"/><path d="M60 8v20m-9-9l9 10 9-10" fill="none" stroke="#0b5ae8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')]
const FOUR='.picks.pics{grid-template-columns:repeat(4,1fr)}@media(max-width:600px){.picks.pics{grid-template-columns:1fr 1fr}}'
const seat=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="9" height="8" rx="2" fill="#0b5ae8"/>'
const bar='<rect x="34" y="6" width="52" height="8" rx="3" fill="#0f1b36"/>'
const ring=(x,y,half)=>'<circle cx="'+x+'" cy="'+y+'" r="11" fill="#7ccaff"/>'+(half?[20,55,90,125,160]:[0,60,120,180,240,300]).map(a=>'<circle cx="'+(x+17*Math.cos(a*Math.PI/180)).toFixed(1)+'" cy="'+(y+17*Math.sin(a*Math.PI/180)).toFixed(1)+'" r="3.500" fill="#0b5ae8"/>').join('')
const ROOM=[pic(bar+[0,1,2,3].flatMap(r=>[0,1,2,3,4].map(c=>seat(27+c*15,26+r*14))).join('')),
 pic(bar+[0,1,2].map(r=>'<rect x="22" y="'+(24+r*20)+'" width="76" height="6" rx="2" fill="#7ccaff"/>'+[0,1,2,3,4].map(c=>seat(24+c*16,32+r*20)).join('')).join('')),
 pic(bar+ring(36,48,true)+ring(84,48,true)),
 pic('<path d="M34 18v50h52V18" fill="none" stroke="#7ccaff" stroke-width="9" stroke-linejoin="round"/>'+[0,1,2].map(i=>seat(14,20+i*17)+seat(97,20+i*17)).join('')+[0,1,2].map(i=>seat(38+i*17,77)).join(''))]
const POWER=[pic('<rect x="30" y="20" width="60" height="50" rx="12" fill="#ffffff" stroke="#0b5ae8" stroke-width="6"/><path d="M50 34v12M70 34v12" stroke="#0f1b36" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="56" r="4" fill="#0f1b36"/>'),
 pic('<path d="M74 52a26 26 0 1 1-24-34 21 21 0 0 0 24 34z" fill="#ffbe50"/><path d="M80 22v14M73 29h14M94 48v10M89 53h10" stroke="#0b5ae8" stroke-width="4" stroke-linecap="round"/>'),
 pic('<rect x="36" y="22" width="48" height="44" rx="7" fill="#0b5ae8"/><path d="M46 34v14M53 34v14M60 34v14M67 34v14M74 34v14" stroke="#ffffff" stroke-width="3.500"/><rect x="50" y="54" width="20" height="12" fill="#0f1b36"/><path d="M60 66v16" stroke="#0f1b36" stroke-width="6"/>'),
 pic('<rect x="28" y="28" width="58" height="34" rx="7" fill="#ffffff" stroke="#0f1b36" stroke-width="5"/><rect x="88" y="38" width="7" height="14" rx="3" fill="#0f1b36"/><rect x="34" y="34" width="34" height="22" rx="3" fill="#2fb57c"/>')]
const BOOTH=[pic('<rect x="22" y="14" width="76" height="48" rx="5" fill="#0f1b36"/><rect x="27" y="19" width="66" height="38" fill="#0b5ae8"/><path d="M53 28l18 10-18 10z" fill="#ffffff"/><path d="M60 62v16M42 80h36" stroke="#0f1b36" stroke-width="6" stroke-linecap="round"/>'),
 pic('<rect x="38" y="22" width="44" height="30" rx="4" fill="#0f1b36"/><rect x="42" y="26" width="36" height="22" fill="#7ccaff"/><rect x="24" y="54" width="72" height="9" rx="3" fill="#0843b3"/><rect x="32" y="63" width="56" height="20" fill="#0b5ae8"/>'),
 pic('<path d="M32 44a28 28 0 0 1 56 0" fill="none" stroke="#0f1b36" stroke-width="7"/><rect x="25" y="42" width="16" height="26" rx="7" fill="#0b5ae8"/><rect x="79" y="42" width="16" height="26" rx="7" fill="#0b5ae8"/>'),
 pic('<path d="M60 14v14M44 28h32l12 26H32z" fill="#0f1b36" stroke="#0f1b36" stroke-width="5" stroke-linejoin="round"/><path d="M36 60h48M42 70h36M48 80h24" stroke="#ffbe50" stroke-width="6" stroke-linecap="round"/>')]
const LISTEN=[pic('<rect x="38" y="12" width="44" height="66" rx="8" fill="#0f1b36"/><circle cx="60" cy="30" r="8" fill="#7ccaff"/><circle cx="60" cy="56" r="14" fill="#7ccaff"/>'),BOOTH[2],
 pic('<rect x="20" y="20" width="80" height="48" rx="6" fill="#0f1b36"/><rect x="26" y="26" width="68" height="36" fill="#0b5ae8"/><path d="M34 46h52M42 55h36" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>')]
const SETS={
 'room-layouts':{title:'Set the Room',intro:'Six events, one ballroom. How would you set it?',win:'Every seat has a reason.',same:['Rows of chairs','Rows of tables','Half-round tables','A U of tables'],icons:ROOM,plain:true,total:6,style:FOUR,rounds:[
  ['A keynote for as many people as the room can hold.',0,'No tables, and everyone faces forward.'],
  ['A training day. Everyone brings a laptop.',1,'They need a surface to write on, and power nearby.'],
  ['Dinner, then speeches and awards.',2,'The seats nearest the stage stay empty, so nobody has their back to it.'],
  ['Fifteen managers and one presenter, talking all morning.',3,'They can see each other, and the screen goes at the open end.'],
  ['A panel, then questions from the floor.',0,'Add two aisles, so a crew member can get a microphone to anyone.'],
  ['A software class with exercises.',1,'Tape down the power cables before the tables go in.'],
  ['Lunch with a short film.',2,'Everyone can eat and watch without turning around.'],
  ['A workshop where people discuss as a group.',3,'It’s easy to talk across the middle.']]},
 'support-presenters':{title:'Look After a Speaker',intro:'She’s on in fifteen minutes. What would you do?',win:'She walked on smiling.',total:6,rounds:[
  ['Her slides are on her own laptop.','Load them on the show computer, and check them together',['Plug in her laptop and hope','Ask her to skip the slides'],'Fonts, videos, and sizes can change between computers.'],
  ['It’s time to put the clip-on mic on her jacket.','Tell her what you’re doing, and ask first',['Clip it on while she’s talking','Do it on stage'],'Offer to let her do it, too.'],
  ['She’s never been on this stage.','Walk it with her for one minute',['Send her a map','Tell her it’s easy'],'In, the mark, the clicker, the screen, and out.'],
  ['“How long do I have?”','“You end at 10:25”',['“Plenty of time”','“We’ll wave at you”'],'An end time is easier to follow than a length.'],
  ['“What if the screen goes dark?”','“Keep talking. We’ll already be fixing it.”',['“That never happens”','“Stop, and wait”'],'Now it won’t feel like an emergency.'],
  ['She’s in the wings, looking at her feet.','Say hello, and tell her everything’s ready',['Look at your phone','Tell her how many people came'],'One calm face helps more than any advice.'],
  ['The clicker stops working.','Move the slides from the desk',['Run on stage with a new one','Let her walk back and forth'],'She only has to say “next, please.”'],
  ['She’s finished, and she’s walking off.','Turn off the pack, then take the mic',['Let her go to lunch with it on','Take it back tomorrow'],'Nobody wants the room to hear what she says next.']]},
 'trade-show-av':{title:'Plan the Booth',intro:'Six booths, six goals. What does each one need?',win:'Nothing extra, and nothing missing.',same:['A big screen facing the aisle','A small screen on a counter','Headphones','A couple of small lights'],icons:BOOTH,plain:true,total:6,style:FOUR,rounds:[
  ['Nobody’s stopping. They need to see what we do from far away.',0,'A short video, with the words on the screen.'],
  ['We want to show one person at a time how the software works.',1,'Two or three people can stand close and see.'],
  ['Our product makes music, and the booth next door is a bank.',2,'Your guest hears everything. The bank hears nothing.'],
  ['The product looks gray and flat on the shelf.',3,'Aim them at the shelf, and away from the screen.'],
  ['We’ve got a great ten-second clip.',0,'Let it loop, with no gap.'],
  ['Guests want to try the app themselves.',1,'Put it at a height that works for people sitting down, too.'],
  ['Our film has a voice in it, and the hall is loud.',2,'Or add captions, and skip the sound.'],
  ['Our team’s faces are in shadow.',3,'One light from each side, a little above the eyes.']]},
 'booth-power':{title:'What Does It Need?',intro:'You’re filling in the order form. Choose one for each.',win:'The order’s in, and nothing’s forgotten.',same:['A normal outlet','An outlet that’s on all night','A wired internet line','Nothing. It has a battery'],icons:POWER,plain:true,total:6,style:FOUR,rounds:[
  ['A TV that plays a video from a USB drive.',0,'No internet needed. The video’s already there.'],
  ['A small fridge with samples in it.',1,'If the power goes off at night, so does the fridge.'],
  ['A live demo that can’t fail.',2,'Hall Wi-Fi is shared by everyone. Keep an offline copy, too.'],
  ['A wireless clicker.',3,'Pack a spare battery.'],
  ['Three clip-on lights.',0,'Add up the watts, and put them on the same drawing.'],
  ['Tablets that charge after closing.',1,'Ask if the power stays on when the hall goes dark.'],
  ['A video call with the head office at noon.',2,'Noon is when the Wi-Fi is busiest.'],
  ['A flashlight for looking under the counter.',3,'Charge it before you leave home.']]},
 'show-floor-stage':{title:'Speakers or Headphones?',intro:'You’re on a noisy show floor. How will people follow along?',win:'They heard you, and the hall didn’t.',same:['Small speakers, close by','Headphones for everyone','Captions on the screen'],icons:LISTEN,plain:true,total:6,rounds:[
  ['A five-minute demo for people walking past.',0,'Nobody has to stop and put anything on.'],
  ['Two stages, side by side, at the same time.',1,'Each guest hears one of them.'],
  ['A video with nobody presenting it.',2,'People can follow it from the aisle.'],
  ['A thirty-minute class, right beside a loud booth.',1,'Close to the ear beats louder in the room.'],
  ['Twelve people around a table, trying a product.',0,'They’re close. Keep it low.'],
  ['A guest says he can’t hear well, even close up.',2,'Offer a headset as well. Different things help different people.'],
  ['The neighbors have complained twice today.',1,'The sound stops being theirs to hear.']]},
 'who-runs-the-show':{title:'Who Do You Ask?',intro:'Six things come up on show day. Who’s the right person?',win:'You know who runs what.',same:['Show caller','Stage manager','Show director','Technical director'],icons:WHO,plain:true,total:6,style:FOUR,rounds:[
  ['The lights, the video, and the music all have to change on the same word.',0,'One voice, one “go.”'],
  ['The next speaker is missing, and she’s on in five minutes.',1,'They look after everyone beside the stage.'],
  ['The opening feels slow. Should the blackout be shorter?',2,'How it feels to the audience is the director’s call.'],
  ['We’re short one projector, and the truck leaves at six.',3,'Equipment, crew, and what goes on the truck.'],
  ['The standby has been given. Who says “go”?',0,'Nobody moves until they do.'],
  ['The winner is standing in the wings. Who sends them on?',1,'They hear the cue on headset and send the person out.'],
  ['Can this stage hold a car? The client is asking.',3,'They’ll check it with the venue and a qualified engineer.'],
  ['Should the CEO walk on from the left or through the audience?',2,'That’s about what the audience sees.']]},
 'ways-to-call-a-show':{title:'Who Has the Timing?',intro:'Six moments from six shows. What do you follow?',win:'You can work any kind of show.',same:['The show caller','The music’s clock','The video director','You decide'],icons:CLOCK,plain:true,total:6,style:FOUR,rounds:[
  ['The keynote ends, and three teams have to change at once.',0,'Several teams, one moment: wait for “go.”'],
  ['Forty light changes in a three-minute song, the same every night.',1,'Nobody can say “go” that fast. The clock runs with the song.'],
  ['You’re on camera two. When do you go live?',2,'Listen for “ready two,” then “take two.”'],
  ['The band starts a song nobody programmed.',3,'You play the lights along with them. That’s busking.'],
  ['You’re running a small meeting alone, and the next video is coming up.',3,'No headset, same habit. Get it ready early, then press.'],
  ['A play. The lights fade on the last word of the scene.',0,'In a theater, that’s the stage manager or a deputy.'],
  ['The tour’s video wall changes on every drum hit.',1,'The clock lands it in the same place each time.'],
  ['The panel is talking. Who picks the close-up?',2,'They’re watching every camera at once.']]},
 'event-wifi':{title:'Who Gets the Cable?',intro:'Six things want to be online. Think about what happens if each one drops.',win:'The show stays online.',same:NET,icons:LINES,plain:true,total:6,style:'.picks.pics button{white-space:nowrap}@media(max-width:600px){.picks.pics button{font-size:14px;letter-spacing:-.03em}}',rounds:[
  ['The laptop that sends the live stream',0,'If it drops, everyone watching from home loses the show.'],
  ['A guest speaker who joins by video call',0,'The whole room waits if the call freezes. Give it a cable.'],
  ['Three hundred phones in the audience',2,'They share the guest Wi-Fi, away from anything the show needs.'],
  ['Tablets at the check-in table',1,'They move around and use very little. Keep them off the busy guest network.'],
  ['The crew’s laptops, for the schedule and messages',1,'Useful, but the show goes on if one drops for a moment.'],
  ['The slide laptop, because the deck opens from a website',0,'Give it a cable, and keep a copy saved on the laptop too.']]},
 'microphone-choice':{title:'Pick the Mic',intro:'Five moments from a show day. Choose the microphone you’d hand over first.',win:'You’re ready for the mic table.',same:MIC,rounds:[
  ['A trainer demonstrates a product with both hands and turns around constantly.',2,'A headset stays next to the mouth on every turn, and both hands stay free.'],
  ['Audience questions are next. A runner will carry the mic from person to person.',0,'Nothing passes along a row faster than a handheld.'],
  ['A speaker stands at the lectern in a suit and wants the mic to be hard to notice.',1,'With little movement, a lavalier gives a clean look. Test it on the outfit first.'],
  ['The host’s wireless mic goes silent during the welcome. What do you grab?',0,'A tested spare handheld near the stage is the fastest fix.'],
  ['A fitness coach will jump, stretch, and talk for 20 minutes.',2,'A fitted headset moves with the head, so the voice stays even.'],
  ['A guest walks up to say thanks for 30 seconds and hand the stage back.',0,'There’s no time for a fitting. Hand it over, then take it back.'],
  ['An interview for the camera. Two people sit still in armchairs.',1,'Seated speakers barely move, and a lavalier leaves their hands free.']]},
 'di-box':{title:'Plug In the Band',intro:'Five musicians walk up to your stage box. Tell each one what to plug into.',win:'The stage is patched.',rounds:[
  ['An electric bass with no battery. The stage box is 60 ft away.','Active DI',['Passive DI','One long guitar cable'],'A quiet bass suits an active DI. A long guitar cable would add noise and lose high notes.'],
  ['A keyboard with strong outputs.','Passive DI',['A vocal microphone','A longer keyboard cable'],'Strong sources suit a passive DI, and it needs no power.'],
  ['A laptop hums as soon as its charger is plugged in.','Press ground lift on the DI',['Turn the laptop up','Swap the speakers'],'Ground lift breaks the loop that causes many hums.'],
  ['Your active DI is connected, but nothing comes out.','Turn on phantom power',['Turn up the room speakers','Press ground lift'],'An active DI needs power, usually 48 volts sent up the cable from the mixer.'],
  ['An acoustic guitar with a passive piezo pickup.','Match the pickup’s impedance first',['Any DI with a pad','A headphone adapter'],'The wrong load changes the tone of a passive piezo. Check the specs before you plug in.'],
  ['The loud parts sound distorted, even with the room fader down.','Use the pad on the DI',['Pull the fader lower','Turn on more speakers'],'The input is too hot. A fader can’t undo distortion that’s already there.'],
  ['A stereo piano patch, and the player wants both sides.','Two channels',['One channel, turned up','One channel with a pad'],'Stereo needs a direct channel for the left and one for the right.']]},
 'run-of-show':{title:'You’re Calling the Show',intro:'Five things happen on headset. What do you say next?',win:'The crew would follow you.',rounds:[
  ['The host starts the last paragraph before the video.','“Stand by, video 12”',['“Video 12, go”','“Is anyone ready?”'],'The warning comes first. It gives the operator time to get ready.'],
  ['You called standby. Playback hasn’t answered.','“Playback, confirm video 12”',['“Video 12, go”','“Skip the video”'],'No answer means not ready. Ask again before the cue line arrives.'],
  ['The host finishes the agreed phrase and playback is ready.','“Video 12, go”',['“Stand by, video 12”','“Okay, whenever you like”'],'Go is the word that starts the change. Keep it out of every other sentence.'],
  ['The applause runs 20 seconds longer than planned.','Wait for the phrase',['Go at the planned time','Cut to the next session'],'The cue belongs to the words, not to the clock.'],
  ['Playback says the video won’t load, 30 seconds before the cue.','Hold the slide and signal the host',['Go anyway','Turn the screen off'],'The holding slide covers you while the host uses the backup line.'],
  ['A cue just landed perfectly. What now?','Look ahead to the next line',['Take a break','Repeat the cue'],'While one change happens, a caller is already reading the next one.'],
  ['The host skips the cue phrase and pauses.','Call the video in the pause',['Stay silent','Play it over the next sentence'],'Agree on this in rehearsal: if the phrase is missed, the caller picks the pause.']]},
 'hdmi-vs-sdi':{title:'Get a Picture on Screen',intro:'Five screens stay black. Choose the first thing to try.',win:'The screens are on.',rounds:[
  ['The switcher takes SDI and sits 200 ft from an HDMI laptop.','Converter by the laptop, then SDI',['One 200 ft HDMI cable','Converter at the switcher'],'Keep HDMI short and let SDI cover the distance.'],
  ['Someone tripped on a cable and the picture vanished.','Check the HDMI plug',['Replace the laptop','Change the resolution'],'HDMI is held in by friction. SDI connectors twist and lock.'],
  ['The laptop sends 1080p60. The switcher only takes 1080p50.','Set the laptop to 1080p50',['Try a thicker cable','Swap the projector'],'A converter that changes the plug may leave the timing alone. Match the formats.'],
  ['A streaming movie is black through the converter. Slides look fine.','Use a clip that isn’t protected',['Buy a longer cable','Restart the projector'],'Some movies are locked and won’t pass through a converter.'],
  ['The converter label says SDI to HDMI. Your laptop has HDMI.','Swap it for HDMI to SDI',['Turn it around','Add a second one behind it'],'Many converters work in one direction only. Read the label on both ends.'],
  ['The converter has no lights on.','Plug in its power supply',['Raise the brightness','Update the laptop'],'Most converters need power. Pack the supply with the box.'],
  ['The laptop works on a small HDMI monitor, but not on the switcher.','Test the converter next',['Replace the laptop','Reinstall the slides'],'The monitor proves the laptop works. The rest of the route is still untested.']]}
}
// The lavalier picture shows a jacket rubbing the mic. These rounds use it without the noise marks.
const ICON=[mics[0],mics[2].replace(/<path d="M89[^>]*>/,''),mics[1]]
// Term sprint for the glossary, built from the list on the page.
const terms=()=>{
 const all=[...document.querySelectorAll('.term-list li')].map(li=>{const name=li.querySelector('strong,b')?.textContent.trim().replace(/[.:]$/,''),t=li.textContent,cut=t.indexOf('—');return {name,dept:(t.match(/· (\w+) —/)||[])[1],def:cut>0?t.slice(cut+1).trim().split(/(?<=[.!?])\s/).reduce((d,x)=>d.length<42?(d+' '+x).trim():d,''):''}}).filter(x=>x.name&&x.def.length>15&&!x.def.toLowerCase().includes(x.name.toLowerCase().replace(/\s*\(.*/,'')))
 return all.length<12?null:{title:'Term Sprint',intro:'Eight definitions from the list above. Pick the term that fits.',win:'You speak AV.',total:8,rounds:shuffle(all).slice(0,8).map(a=>[a.def,a.name,shuffle(all.filter(b=>b.name!==a.name).sort((x,y)=>(y.dept===a.dept)-(x.dept===a.dept)).slice(0,6)).slice(0,2).map(b=>b.name),''])}
}
export const mount=(host,box,slug)=>rounds(host,()=>slug==='av-glossary'?terms():SETS[slug])
// Runs one set. A round is [question, answer, wrong answers, why, picture]. Sets with `same` keep the same buttons every
// round, so their rounds are [question, position of the answer, why, picture]. `draw` fills the picture, before and after.
export function rounds(host,make){
 let set=make();if(!set)return host.remove()
 const total=set.total||5,ask=!!set.total&&set.title==='Term Sprint',icons=set.icons||ICON
 const ui=game(host,{title:set.title,intro:set.intro,kick:set.kick||'Quick rounds',
  style:`.card{padding:22px 20px 20px}.q{min-height:3.1em;font-size:clamp(20px,2.8vw,24px);line-height:1.4;letter-spacing:-.025em;font-weight:650;text-wrap:pretty}.picks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}.picks button{min-height:64px;padding:12px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);line-height:1.3;opacity:1}.picks button:active:enabled{scale:1;translate:0 3px;border-bottom-width:2px;margin-bottom:3px}.picks button:disabled{background:var(--white);color:var(--slate)}.picks svg{display:block;width:100%;max-width:150px;margin:2px auto 10px;border-radius:8px;background:var(--mist)}.picks.pics button{padding:12px}
.picks button.yes{background:var(--signal);border-color:var(--deep);color:var(--white)}.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}@media(max-width:600px){.picks{grid-template-columns:1fr}.picks.pics{grid-template-columns:repeat(3,1fr);gap:8px}.picks.pics button{padding:8px 4px;font-size:15px}.card{padding:18px 16px 16px}}`+(set.style||''),
  html:'<div class="board card">'+(set.scene||'')+'<div class="ask"><p class="q"></p><div class="picks'+(set.same?' pics':'')+'"></div></div></div><div class="row"><div class="steps"></div><button type="button" class="main next" hidden>Next</button></div>'})
 const {$,say}=ui,picks=$('.picks')
 let deck,marks=[],row=0
 const deal=()=>{
  const r=deck[marks.length],right=set.same?set.same[r[1]]:r[1]
  const names=set.same||(right.startsWith('Spot ')?[right,...r[2]].sort():shuffle([right,...r[2]]))
  $('.q').textContent=ask?'“'+r[0]+'”':r[0];$('.next').hidden=true;ui.unwin()
  picks.replaceChildren(...names.map((n,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=set.same?icons[i]:'';b.append(n);b.onclick=()=>answer(b,n,right,r);return b}))
  set.draw?.(ui,r,false)
  steps($('.steps'),marks,total)
  say(ask?'Which term is it?':'What’s your call?',row>1?row+' in a row so far.':'')
 }
 const answer=(b,n,right,r)=>{
  const ok=n===right,why=set.same?r[2]:r[3];row=ok?row+1:0;marks.push(ok?'ok':'miss')
  picks.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.lastChild.textContent===right)x.className='yes'});if(!ok)b.className='nope'
  set.draw?.(ui,r,true)
  steps($('.steps'),marks,total)
  const score=marks.filter(m=>m==='ok').length,over=marks.length===total,need=Math.ceil(total*.8)
  const quiet=/^[“]/.test(right)||set.plain,answered=ask?right:set.same?(set.plain?right:'the '+right.toLowerCase()):quiet?right:'“'+right+'”'
  say(ok?(row>2?'Yes. '+row+' in a row':'Yes'):'Not quite. '+(/^\d+$/.test(right)?'It’s '+right:quiet&&!set.same?right:'It’s '+answered),why||(ok?right+' it is.':'Search the list above to see the full entry.'),!ok)
  $('.next').hidden=false;$('.next').textContent=over?'Play again':'Next'
  if(over&&score>=need)ui.win(set.win,score+' of '+total+' right.')
  else if(over)say(score+' of '+total+' this time',(why?why+' ':'')+'Get '+need+' right to finish this one.')
  $('.next').focus({preventScroll:true})
 }
 const begin=()=>{set=make()||set;deck=shuffle(set.rounds).slice(0,total);marks=[];row=0;deal()}
 $('.next').onclick=()=>{marks.length===total?begin():deal();picks.firstChild.focus({preventScroll:true})}
 begin()
}
