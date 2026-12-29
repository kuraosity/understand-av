// Five quick situations from the guide. Every answer says why.
import {game,steps,shuffle} from './play-kit.js'
import {mics} from './visuals.js'
const MIC=['Handheld','Lavalier','Headset']
const NET=['Own cable','Staff Wi-Fi','Guest Wi-Fi']
const box=(k,c)=>'<svg viewBox="0 0 120 80" aria-hidden="true"><rect width="120" height="80" fill="#f1f7ff"/>'+k+'</svg>',arcs=(x,y,c)=>'<g fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round"><path d="M'+(x-11)+' '+(y-12)+'a16 16 0 0 1 22 0M'+(x-22)+' '+(y-24)+'a32 32 0 0 1 44 0"/></g><circle cx="'+x+'" cy="'+y+'" r="5" fill="'+c+'"/>'
const LINES=[box('<path d="M0 44H44" stroke="#0b5ae8" stroke-width="9"/><rect x="40" y="26" width="42" height="36" rx="6" fill="#0f1b36"/><rect x="80" y="32" width="18" height="24" rx="3" fill="#c2e0ff" stroke="#7488a6" stroke-width="3"/><path d="M84 38h10M84 44h10M84 50h10" stroke="#ffbe50" stroke-width="3"/>'),box(arcs(42,58,'#0b5ae8')+'<rect x="76" y="42" width="26" height="20" rx="4" fill="#0f1b36"/><path d="M81 42v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#0f1b36" stroke-width="5"/>'),box(arcs(38,58,'#0b5ae8')+[74,94].map(x=>'<rect x="'+x+'" y="30" width="16" height="30" rx="4" fill="#0f1b36"/><rect x="'+(x+3)+'" y="34" width="10" height="20" fill="#7ccaff"/>').join(''))]
const SETS={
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
