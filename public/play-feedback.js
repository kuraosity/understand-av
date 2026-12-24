// Ring Out the Room: find the ringing note on the graph, or by ear, and cut it 3 dB at a time.
import {game,sound,steps,loop,sheet,db,shuffle} from './play-kit.js'
import {talker} from './play-audio.js'
const BANDS=[125,250,500,1000,2000,4000,8000],name=f=>f<1000?String(f):f/1000+'k'
export function mount(host){
 const ui=game(host,{title:'Ring Out the Room',
  intro:'A microphone is ringing at one note. Find the spike and cut that band until it stops. Every wrong cut makes the voice thinner.',
  style:`.bands{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;padding:0 10px 12px}.bands button{min-height:58px;padding:6px 2px;border-radius:10px;border-color:var(--slate);background:none;color:var(--white);font-size:15px}.bands button:enabled:hover{background:var(--slate);border-color:var(--beam);color:var(--white)}.bands small{display:block;margin-top:3px;font-size:13px;font-weight:500;color:var(--beam)}
.bands button.cut{border-color:var(--beam);background:var(--deep)}.cover{position:absolute;inset:0 0 82px;display:grid;place-items:center;text-align:center;padding:16px;background:var(--ink);font-weight:600}
.under{display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between;margin-top:14px}.voice{flex:1 1 220px;max-width:340px;font-size:15px;font-weight:600}.voice b{float:right;color:var(--signal)}.voice div{height:8px;margin-top:5px;border-radius:9px;background:var(--line);overflow:hidden}.voice i{display:block;height:100%;border-radius:9px;background:var(--signal);transition:width .3s}`,
  html:'<div class="board night"><canvas role="img" aria-label="Sound level from low notes to high notes"></canvas><div class="cover" hidden>Graph covered. Use your ears.</div><div class="bands" role="group" aria-label="Cut a band by 3 dB">'+BANDS.map(f=>'<button type="button">'+name(f)+'<span class="sr"> hertz </span><small>0 dB</small></button>').join('')+'</div></div><div class="under"><div class="steps"></div><div class="voice">Voice quality<b></b><div><i></i></div></div></div><div class="row"><button type="button" class="main next" hidden>Next round</button><button type="button" class="ear">Try it by ear</button><button type="button" class="undo">Undo cuts</button></div>'})
 const {$,$$,say}=ui,canvas=$('canvas'),keys=$$('.bands button')
 let cuts,rings,marks=[],order,over=false,ear=false,waste=0,tidy=0
 // Sound: a voice through seven filters, plus one tone for each ring.
 let voice,filters,tones=[]
 const build=()=>{
  if(filters||!sound.ctx)return
  const c=sound.ctx,into=c.createGain();into.gain.value=.55
  filters=BANDS.map(f=>{const b=c.createBiquadFilter();b.type='peaking';b.frequency.value=f;b.Q.value=1.3;return b})
  filters.reduce((a,b)=>{a.connect(b);return b},into).connect(sound.out)
  voice=talker(c,into)
 }
 const tune=()=>{
  if(!filters)return
  tones.forEach(t=>{t.o.stop();t.g.disconnect()});tones=[]
  const c=sound.ctx
  tones=rings.map(r=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=r.f;g.gain.value=0;o.connect(g).connect(sound.out);o.start();return {o,g}})
 }
 const paint=()=>{
  keys.forEach((k,i)=>{k.lastElementChild.textContent=cuts[i]?'−'+cuts[i]+' dB':'0 dB';k.classList.toggle('cut',cuts[i]>0);k.disabled=over||cuts[i]>=12;if(filters)filters[i].gain.setTargetAtTime(-cuts[i],sound.ctx.currentTime,.04)})
  const v=Math.max(20,100-waste*8);$('.voice b').textContent=v+'%';$('.voice i').style.width=v+'%'
  steps($('.steps'),marks,3)
 }
 const begin=()=>{
  const n=marks.length
  if(!n)order=shuffle([1,2,3,4,5])
  cuts=BANDS.map(()=>0);waste=0;over=false
  rings=(n<2?[order[n]]:[order[2],order[3]]).map(i=>({i,f:BANDS[i]*(1+(Math.random()-.5)*.16),need:n?6:3,level:.12}))
  $('.next').hidden=true;$('.undo').hidden=false;ui.unwin();$('.cover').hidden=!ear
  tune();paint()
  say(n<2?'The microphone is ringing':'Two notes are ringing now',ear?'Is the note low, middle, or high? Pick the closest band.':n?'This one needs more than one cut. Watch the spike after each press.':'Press the number under the tallest spike.')
 }
 const cut=i=>{
  if(over)return
  cuts[i]+=3
  const r=rings.find(r=>r.i===i),was=r&&cuts[i]-3<r.need
  if(was){sound.click()}else{waste++;sound.bad()}
  const left=rings.filter(r=>cuts[r.i]<r.need)
  if(!left.length){
   over=true;const clean=waste===0;tidy+=clean;marks.push('ok')
   if(marks.length===3){
    say('The room is quiet and the voice is clear',tidy===3?'Three rounds without a wasted cut.':'You used '+(3-tidy)+(3-tidy===1?' round':' rounds')+' with an extra cut. A tidy ear cuts once and listens.')
    ui.win('You rang out the room.',ear?'And you did it by ear.':'Now try it by ear with the sound on.')
    $('.next').textContent='Play again'
   }else{sound.good();say(clean?'Gone. Nice, clean cut.':'Gone, with a little voice lost',clean?'You touched only the band that was ringing.':'Cut one band, then listen before cutting another.');$('.next').textContent='Next round'}
   $('.next').hidden=false;$('.undo').hidden=true;paint();$('.next').focus({preventScroll:true});return
  }
  if(was)say(name(BANDS[i])+' is '+(cuts[i]<r.need?'getting weaker':'fixed'),cuts[i]<r.need?'Cut it once more.':'One more note is still ringing.')
  else{const d=left[0].i-i;say(r?'That band is already fixed':'Not that one',r?'Look for the other spike.':'The ringing note is '+(d>0?'higher':'lower')+(Math.abs(d)>2?', and not close.':'. You’re close.'),true)}
  paint()
 }
 keys.forEach((k,i)=>k.onclick=()=>cut(i))
 $('.next').onclick=()=>{if(marks.length===3){marks=[];tidy=0}begin();keys[0].focus({preventScroll:true})}
 $('.undo').onclick=()=>{cuts=BANDS.map(()=>0);waste=0;paint();say('Cuts cleared','Start with the tallest spike.')}
 $('.ear').onclick=async()=>{
  ear=!ear;$('.ear').textContent=ear?'Show the graph':'Try it by ear'
  if(ear&&!sound.on)await sound.set(true)
  marks=[];tidy=0;begin()
 }
 sound.watch(v=>{if(v){build();tune();paint()}else if(ear){ear=false;$('.ear').textContent='Try it by ear';$('.cover').hidden=true}})
 begin()
 // Low notes sit on the left. Columns line up with the buttons.
 loop(canvas,(t,dt)=>{
  const [g,w,h]=sheet(canvas,w=>w<500?190:250),pad=10,col=(w-pad*2)/7,base=h-10
  g.strokeStyle='#4f5d6d';g.lineWidth=1
  for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,h*i/4);g.lineTo(w,h*i/4);g.stroke()}
  rings.forEach((r,k)=>{
   const still=Math.max(0,1-cuts[r.i]/r.need),goal=over?0:still?.55+.4*still:0
   r.level+=(goal-r.level)*Math.min(1,dt*(goal>r.level?.9:5))
   if(tones[k])tones[k].g.gain.setTargetAtTime(sound.on?r.level*[.2,.2,.17,.13,.08,.05,.04][r.i]:0,sound.ctx.currentTime,.05)
  })
  const n=Math.round(w/7),bar=(w-pad*2)/n
  for(let i=0;i<n;i++){
   const x=i/n*7-.5,at=pad+i*bar
   let v=.2+.13*Math.sin(x*1.1+.9)+.06*Math.sin(t*7+i*1.7)+.05*Math.sin(t*11.3+i*.61)
   BANDS.forEach((_,b)=>{v*=1-(1-db(-cuts[b]))*Math.exp(-((x-b)**2)*2.2)})
   let ring=0
   for(const r of rings){const c=Math.log2(r.f/125);ring=Math.max(ring,r.level*Math.exp(-((x-c)**2)*60)*(.96+.04*Math.sin(t*30)))}
   const top=Math.max(v,ring),y=base-top*(h-24)
   g.fillStyle=ring>v?'#ff5a50':'#56a9e8';g.fillRect(at,y,Math.max(1.5,bar-2),base-y)
  }
 })
}
