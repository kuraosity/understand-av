// Balance the Room: four faders, a small band, and a host who needs to be heard.
import {game,sound,steps,loop,db} from './play-kit.js'
import {band,talker,envelope} from './play-audio.js'
const PARTS=[['host','Host',-14],['keys','Keys',-13],['bass','Bass',-12],['drums','Drums',-11]]
const sum=a=>10*Math.log10(a.reduce((t,v)=>t+Math.pow(10,v/10),1e-9))
const JOBS=[
 {title:'The host can’t be heard over the band',ask:'Get the voice at least 6 dB above the music.',from:[-14,0,0,0],
  test:(l,f)=>{const gap=l[0]-sum(l.slice(1));return [gap>=6&&l[0]>-26,gap<0?'The voice is '+Math.ceil(-gap)+' dB under the music. Pull the band down first.':gap<6?'The voice is '+Math.floor(gap)+' dB above the music. A little more.':'The voice is too quiet for the back row. Bring the host up.']},
  done:['Every word is clear','Turning the music down worked better than turning the voice up. It also keeps the mic away from feedback.']},
 {title:'Doors are open. Nobody is speaking yet.',ask:'Mute the host mic, then even out the band. Aim for all three within 3 dB.',from:[-8,-3,6,-22],
  test:(l,f,m)=>{const b=l.slice(1),r=Math.max(...b)-Math.min(...b),names=['keys','bass','drums'];return [(m[0]||f[0]<=-55)&&r<=3&&Math.min(...b)>-34,!(m[0]||f[0]<=-55)?'The host mic is still open. Someone might say something private.':Math.min(...b)<=-34?'The band is almost silent. Bring it up.':'The '+names[b.indexOf(Math.max(...b))]+' is '+Math.round(r)+' dB louder than the '+names[b.indexOf(Math.min(...b))]+'.']},
  done:['That sounds like a band','Muted mics can’t surprise anyone, and no single instrument sticks out.']},
 {title:'The host walks on',ask:'Unmute the host at a normal level, between −3 and +3. Take all the music out.',from:null,
  test:(l,f,m)=>{const music=l.slice(1).some(v=>v>-60);return [!music&&!m[0]&&Math.abs(f[0])<=3,m[0]?'The host is still muted. The room hears nothing.':music?'Music is still playing under the talk.':'The host fader is at '+f[0]+'. Aim near 0.']},
  done:['Smooth handover','Open the mic first, then fade the music. Doing it the other way leaves a silent gap.']}]
export function mount(host){
 const ui=game(host,{title:'Balance the Room',
  intro:'You’re at the mixer. Move the faders and watch the meters, or turn the sound on and use your ears.',
  style:`.desk{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:14px}.strip{min-width:0;padding:12px 6px;border-radius:10px;background:var(--white);border:1px solid var(--line);text-align:center}.strip>b{display:block;font-size:16px}
.pair{display:flex;justify-content:center;gap:6px;height:210px;margin:8px 0}.pair input{writing-mode:vertical-lr;direction:rtl;width:44px;height:210px}
.pair input::-webkit-slider-runnable-track{width:6px;height:100%}.pair input::-webkit-slider-thumb{width:34px;height:22px;margin:0 0 0 -14px;border-radius:7px}.pair input::-moz-range-track{width:6px;height:100%}.pair input::-moz-range-thumb{width:30px;height:18px;border-radius:7px}
.vu{width:12px;border-radius:9px;background:var(--ink);overflow:hidden;position:relative}.vu i{position:absolute;inset:0;background:linear-gradient(to top,#3cd296 62%,#ffbe50 80%,#ff5a50 93%);clip-path:inset(100% 0 0)}
.strip output{display:block;font-size:14px;font-weight:600;color:var(--signal);font-variant-numeric:tabular-nums;margin-bottom:8px}.strip button{min-height:44px;width:100%;max-width:90px;padding:6px 4px;font-size:15px}.strip button[aria-pressed=true]{background:#b4401f;border-color:#b4401f}
.gap{display:flex;gap:14px;align-items:center;margin-top:14px;font-size:15px;font-weight:600}.gap div{position:relative;flex:1;height:10px;border-radius:9px;background:linear-gradient(90deg,var(--line) 70%,var(--beam) 70%)}.gap i{position:absolute;top:-5px;width:20px;height:20px;margin-left:-10px;border:3px solid var(--white);border-radius:50%;background:var(--signal);box-shadow:0 0 0 1px var(--signal);transition:left .12s linear}
.job{margin-bottom:14px}.job strong{display:block;font-size:19px;letter-spacing:-.02em}@media(max-width:480px){.desk{gap:5px;padding:7px}.pair{gap:0}}`,
  html:'<div class="job"><strong></strong><span></span></div><div class="board"><div class="desk">'+PARTS.map(([,n])=>'<div class="strip" role="group" aria-label="'+n+' channel"><b>'+n+'</b><div class="pair"><input type="range" min="-60" max="10" step="1" aria-label="'+n+' fader"><div class="vu" aria-hidden="true"><i></i></div></div><output></output><button type="button" aria-pressed="false" aria-label="Mute '+n+'">Mute</button></div>').join('')+'</div></div><div class="gap"><span>Voice under</span><div aria-hidden="true"><i></i></div><span>Voice on top</span></div><div class="row"><div class="steps"></div><button type="button" class="main next" hidden>Next moment</button></div>'})
 const {$,$$,say}=ui,ins=$$('input'),mutes=$$('.strip button'),outs=$$('.strip output'),vus=$$('.vu i')
 let at=0,marks=[],hold=0,won=false,gains,rig,muted=[0,0,0,0],shown=[0,0,0,0]
 const faders=()=>ins.map(x=>+x.value),level=()=>faders().map((v,i)=>muted[i]||v<=-60?-120:v+PARTS[i][2])
 const send=()=>{if(gains)gains.forEach((g,i)=>g.gain.setTargetAtTime(muted[i]||+ins[i].value<=-60?0:db(+ins[i].value)*[.62,.8,.7,.55][i],sound.ctx.currentTime,.03))}
 const paint=()=>{
  ins.forEach((x,i)=>{const v=+x.value,t=v<=-60?'Off':(v>0?'+':v<0?'−':'')+Math.abs(v)+' dB';outs[i].textContent=t;x.setAttribute('aria-valuetext',t)})
  mutes.forEach((b,i)=>{b.setAttribute('aria-pressed',String(!!muted[i]))})
  const l=level(),gap=Math.max(-24,Math.min(14,l[0]-sum(l.slice(1))))
  $('.gap i').style.left=l[0]<-90?'0%':(gap+15)/30*100<0?'0%':Math.min(100,(gap+15)/30*100)+'%'
  steps($('.steps'),marks,3);send()
 }
 const judge=()=>{if(won)return;const [ok,tip]=JOBS[at].test(level(),faders(),muted);hold=ok?hold||performance.now():0;say(ok?'Hold it there…':JOBS[at].ask,ok?'':tip)}
 const open=()=>{
  const j=JOBS[at];won=false;hold=0
  $('.job strong').textContent=j.title;$('.job span').textContent=j.ask;$('.next').hidden=true
  if(j.from){muted=[0,0,0,0];ins.forEach((x,i)=>x.value=j.from[i])}else{muted=[1,0,0,0];ins.forEach((x,i)=>x.value=[-12,0,0,-1][i])}
  ui.unwin();paint();judge()
 }
 ins.forEach(x=>x.oninput=()=>{paint();judge()})
 mutes.forEach((b,i)=>b.onclick=()=>{muted[i]=muted[i]?0:1;sound.click();paint();judge()})
 $('.next').onclick=()=>{if(marks.length===3){marks=[];at=0}else at++;open();ins[0].focus({preventScroll:true})}
 sound.watch(v=>{
  if(v&&!rig){
   const c=sound.ctx;gains=PARTS.map(()=>{const g=c.createGain();g.gain.value=0;g.connect(sound.out);return g})
   rig=band(c,{keys:gains[1],bass:gains[2],drums:gains[3]});talker(c,gains[0]);send()
  }
 })
 open()
 loop($('.desk'),t=>{
  const now=rig&&sound.on?rig.time():t,l=level()
  vus.forEach((v,i)=>{const goal=Math.max(0,Math.min(1,(l[i]+20*Math.log10(Math.max(.02,envelope[PARTS[i][0]](now)))+46)/46));shown[i]=goal>shown[i]?goal:shown[i]+(goal-shown[i])*.18;v.style.clipPath='inset('+(100-shown[i]*100)+'% 0 0)'})
  if(hold&&!won&&performance.now()-hold>700){
   won=true;marks.push('ok');const j=JOBS[at];say(...j.done);paint()
   $('.next').hidden=false;$('.next').textContent=marks.length===3?'Run it again':'Next moment'
   if(marks.length===3)ui.win('Three for three at the mixer.','You kept the voice clear in every moment.');else sound.good()
  }
 })
}
