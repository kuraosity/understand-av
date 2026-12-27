// Mix the Panel: five moments from a small show, on a three-channel mixer. Nothing here makes a sound.
import {game,steps,loop,calm} from './play-kit.js'
const NAMES=['Host','Guest','Video']
// Each channel is [voice, gain, fader, muted]. A level near 68 is clear. Above 82 is too loud.
const ROUNDS=[
 {ask:'Sound check. The host is talking, and the meter barely moves.',more:'Slide the gain up until the loud words touch yellow. Never red.',set:[[46,14,70,false],[0,50,70,true],[0,50,70,true]],talk:0,knob:'gain',
  ok:c=>level(c[0])>=60&&level(c[0])<=80,hint:c=>level(c[0])<60?['Still too soft','The room would hear more hiss than voice. Give it more gain.']:['Too much','It’s in the red, so the loud words will sound rough. Bring it back.'],end:['That’s a healthy level','Leave the gain alone now. From here on, you only use the fader and the mute.']},
 {ask:'The host is talking, and it sounds hollow.',more:'Two other channels are open for no reason. Fix that.',set:[[68,50,70,false],[22,50,70,false],[18,50,70,false]],talk:0,
  ok:c=>!c[0][3]&&c[1][3]&&c[2][3],hint:c=>c[0][3]?['You muted the host','The room just went silent. Bring the host back.']:['Better','One more channel is still open.'],soft:c=>!c[0][3],end:['Clear again','Every open microphone adds a little more of the room. Mute what nobody is using.']},
 {ask:'The guest answers, but quietly.',more:'The back row can’t follow. Raise only what you need.',set:[[0,50,70,false],[54,50,38,false],[0,50,70,true]],talk:1,knob:'fader',
  ok:c=>!c[1][3]&&level(c[1])>=60&&level(c[1])<=80&&c[0][2]<=72&&!c[0][3],hint:c=>c[0][3]?['Leave the host open','They’ll need to jump in with the next question.']:c[0][2]>72?['That’s the host’s fader','The guest is the quiet one. Put the host back.']:c[1][3]?['Now the guest is muted','Unmute them, then use the fader.']:level(c[1])<60?['A bit more','Watch the meter. The voice should sit in the green.']:['Too loud','It’s in the red. Ease it down.'],end:['Now everyone can hear','You moved one fader and left the rest alone.']},
 {ask:'“Let’s watch a short film.”',more:'Nobody should hear whispers over it. Get the channels ready.',set:[[30,50,70,false],[26,50,82,false],[66,50,70,true]],talk:2,
  ok:c=>c[0][3]&&c[1][3]&&!c[2][3],hint:c=>c[2][3]?['The film has no sound yet','Unmute the video channel.']:['Almost','A stage microphone is still open.'],soft:()=>true,end:['Roll the film','Microphones off, video on. Reverse it when the film ends.']},
 {ask:'The guest’s microphone starts to ring!',more:'Act fast. Which one control stops it?',set:[[62,50,70,false],[88,50,82,false],[0,50,70,true]],talk:1,knob:'fader',ring:1,
  ok:c=>!c[0][3]&&(c[1][3]||level(c[1])<=74),hint:c=>c[0][3]?['That’s the host','The host was fine. The ring is on the guest’s channel.']:c[1][2]<82?['Still ringing','A little lower.']:['Still ringing','Pull down the fader on the channel that’s ringing.'],end:['The ring stops','Lower that one microphone first, then find the cause. It’s usually too close to a speaker.']}]
const level=([src,gain,fader,mute])=>mute||!src?0:Math.max(3,Math.min(100,src+(gain-50)*.8+(fader-70)*.8))
export function mount(host){
 const ui=game(host,{title:'Mix the Panel',intro:'A host, a guest, and a short film. Keep one clear sound in the room at a time.',
  style:`.desk{padding:6px 18px}.ch{display:grid;grid-template-columns:92px 1fr 104px;gap:6px 18px;align-items:center;padding:16px 0;border-top:1px solid #4a5a75}.ch:first-child{border:0}.ch b{font-size:19px;letter-spacing:-.02em}.ch b small{display:block;min-height:20px;font-size:14px;font-weight:600;letter-spacing:0;color:#7ccaff}
.meter{position:relative;height:16px;border-radius:5px;overflow:hidden;background:linear-gradient(90deg,#3cd296 0 78%,#ffbe50 78% 84%,#ff5a50 84%)}.meter i{position:absolute;inset:0 0 0 auto;width:100%;background:#4a5a75}.meter::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 9px,var(--ink) 9px 12px)}
.ch label{font-size:14px;color:#c2e0ff}.ch input{height:40px}.ch input::-webkit-slider-runnable-track{background:#7488a6}.ch input::-moz-range-track{background:#7488a6}.ch input:disabled{opacity:.45;cursor:default}.ch button{min-height:48px;padding:8px 10px;border:2px solid #7488a6;border-radius:12px;background:none;color:var(--white)}.ch button[aria-pressed=true]{background:#b4401f;border-color:#b4401f}.ch button:disabled{opacity:.6}
@media(hover:hover){.ch button:enabled:hover{background:var(--slate);border-color:var(--white)}.ch button[aria-pressed=true]:enabled:hover{background:#b4401f;border-color:var(--white)}}.ch input:focus-visible,.ch button:focus-visible{outline-color:#7ccaff}
.ring b{color:#ffbe50}@media(prefers-reduced-motion:no-preference){.ring b{animation:shake .12s linear infinite alternate}@keyframes shake{from{translate:-1px}to{translate:1.5px}}}
@media(max-width:560px){.desk{padding:2px 14px}.ch{grid-template-columns:1fr 104px;padding:14px 0}.ch>div{grid-column:1/-1;grid-row:2}}`,
  html:'<div class="steps"></div><div class="board night desk">'+NAMES.map((n,i)=>'<div class="ch" role="group" aria-label="'+n+'"><b>'+n+'<small></small></b><div><div class="meter"><i></i></div><label><span></span><input type="range" min="0" max="100" step="2"></label></div><button type="button" class="mute">Mute</button></div>').join('')+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,rows=$$('.ch').map(r=>({r,tag:r.querySelector('small'),bar:r.querySelector('i'),cap:r.querySelector('label span'),range:r.querySelector('input'),mute:r.querySelector('button')}))
 let at=0,c,over=false,done=0
 const paint=()=>rows.forEach((x,i)=>{
  const r=ROUNDS[at],l=level(c[i]),k=r.knob==='gain'&&i===0?'Gain':'Fader',word=l===0?'silent':l<60?'too soft':l<=80?'clear':'too loud'
  x.cap.textContent=k;x.range.setAttribute('aria-label',NAMES[i]+' '+k.toLowerCase());x.range.setAttribute('aria-valuetext',(k==='Gain'?c[i][1]:c[i][2])+', '+word)
  x.range.value=k==='Gain'?c[i][1]:c[i][2];x.range.disabled=over||r.knob==='gain'&&i>0||!r.knob
  x.mute.setAttribute('aria-pressed',String(c[i][3]));x.mute.textContent=c[i][3]?'Muted':'Mute';x.mute.setAttribute('aria-label',(c[i][3]?'Unmute ':'Mute ')+NAMES[i]);x.mute.disabled=over||r.knob==='gain'
  const ring=!over&&r.ring===i&&!c[i][3]
  x.r.classList.toggle('ring',ring);x.tag.textContent=ring?'Ringing':r.talk===i&&!c[i][3]?(i===2?'Playing':'Talking'):''
  if(calm.matches)x.bar.style.width=100-l+'%'
 })
 const look=()=>{
  paint();if(over)return
  const r=ROUNDS[at]
  if(r.ok(c)){
   over=true;done++;paint();steps($('.steps'),Array(done).fill('ok'),ROUNDS.length);say(...r.end)
   $('.next').textContent=done===ROUNDS.length?'Play again':'Next';$('.next').hidden=false
   if(done===ROUNDS.length)ui.win('You mixed a whole panel.','Gain once, then faders and mutes.')
   $('.next').focus({preventScroll:true})
  }else say(...r.hint(c),!r.soft?.(c))
 }
 const begin=()=>{at=done%ROUNDS.length;if(done===ROUNDS.length)done=0;c=ROUNDS[at].set.map(x=>[...x]);over=false;$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(done).fill('ok'),ROUNDS.length);paint();say(ROUNDS[at].ask,ROUNDS[at].more)}
 rows.forEach((x,i)=>{
  x.range.oninput=()=>{c[i][ROUNDS[at].knob==='gain'?1:2]=+x.range.value;paint()}
  x.range.onchange=look
  x.mute.onclick=()=>{c[i][3]=!c[i][3];look()}
 })
 $('.next').onclick=()=>{begin();rows.map(x=>x.range).concat(rows.map(x=>x.mute)).find(x=>!x.disabled).focus({preventScroll:true})}
 begin()
 // Voices rise and fall, so the meters do too. The loudest moment is the level that counts.
 if(!calm.matches)loop($('.desk'),t=>rows.forEach((x,i)=>{const l=level(c[i]),v=ROUNDS[at].ring===i&&!over?1:.86+.14*Math.sin(t*7+i*2)*Math.sin(t*2.3+i);x.bar.style.width=100-l*v+'%'}))
}
