// Adds the hands-on tool, or a challenge, to the top of each guide's tool.
import {shell,solved,crew,slug} from './play-kit.js'
const box=document.getElementById('workshop')
const GAMES={'digital-signs':'sign','show-floor-stage':'rounds','trade-show-move-in':'movein','booth-power':'rounds','booth-sound':'neighbor','trade-show-av':'rounds','tech-table':'table','crew-schedule':'schedule','support-presenters':'rounds','room-layouts':'rounds','event-floor-plan':'floorplan','ways-to-call-a-show':'rounds','cue-to-cue':'skip','crew-headsets':'comms','who-runs-the-show':'rounds','air-walls':'airwall','projecting-from-a-balcony':'balcony','camera-focus-and-exposure':'expose','black-backdrop':'float','lighting-for-cameras':'shader','choose-captions':'asklist','accessible-events':'open','live-captions-setup':'relay','captioners-and-interpreters':'seats','panel-microphones':'panel','edid-explained':'match',feedback:'feedback','cameras-for-live-events':'frame','live-stream-sound':'home','remote-speakers':'guest','record-an-event':'backup','live-streaming':'upload',captions:'words','audio-mixers':'mixer','show-calling':'show','signal-flow':'signal',imag:'delay','event-power':'power','dmx-lighting':'dmx','led-pixel-pitch':'led','color-temperature':'color','how-to-use-a-microphone':'mic','microphone-choice':'rounds','di-box':'rounds','run-of-show':'rounds','hdmi-vs-sdi':'rounds','no-signal':'wake','av-cables':'cables','video-switchers':'switch','projection-screen-size':'size','led-vs-projection':'beam','av-glossary':'rounds','how-to-mix-sound':'mix','wireless-microphones':'channel','first-day-on-a-crew':'coil','load-in-and-load-out':'build','event-wifi':'rounds','presenting-on-stage':'ready','stage-lighting':'light',uplighting:'wash','pa-system':'cover','stage-plot':'marks','slide-size':'fit','confidence-monitor':'notes','types-of-stage-lights':'lamps','how-to-focus-stage-lights':'focus','small-stage-lighting':'rig','follow-spot':'spot','connect-laptop-to-projector':'plug','projector-setup':'aim','sound-check':'lines','conference-av':'plan','av-rfp':'plan','compare-av-quotes':'plan','conference-av-equipment-checklist':'plan','venue-walkthrough':'walk','breakout-rooms':'crew','wedding-sound':'place','video-call-room':'place','outdoor-events':'place','stages-truss-drape':'deck','lighting-cues':'cues','gobos-and-haze':'gobo','concert-crew':'place','types-of-concerts':'tour','artist-riders':'rider','concert-speakers':'array','stage-monitors':'wedge','concert-lighting':'song','stage-effects':'clear','festival-changeovers':'swap','projection-mapping':'warp','media-servers':'blend','teleprompters':'prompt','live-interpretation':'booth','stages-in-the-round':'round','big-show-power':'legs','wireless-frequency-plan':'plan-rf','rigging-plan':'points','av-networks':'net','av-troubleshooting':'half','gain-structure':'stages','gear-testing':'bench'}
const $=i=>box.querySelector('#workshop-field-'+i),v=i=>$(i)?.type==='checkbox'?$(i).checked:$(i)?.type==='number'?$(i).valueAsNumber:$(i)?.value.trim()
const head=()=>box.querySelector('output strong')?.textContent||''
const room=()=>box.querySelector('.projection-room [role=status]')?.textContent||''
const all=(n,f)=>Array.from({length:n},(_,i)=>v(i)).every(f)
const seen=new Set()
// Each challenge: what to try, how to tell it worked, and what it shows.
const GOALS={
 'av-technician':['Write a handoff with nothing left pending.',()=>all(4,x=>x.length>2),'Clean handoff.','The next shift can start without calling you.'],
 'event-av-cost':['Bring it to $6,500 or less. Keep both rooms, the rates, and at least two crew for 8 hours.',()=>v(0)>=3200&&v(1)>=2&&v(2)>=550&&v(3)>=2&&v(4)>=8&&v(5)>=75&&+head().replace(/[^\d.]/g,'')<=6500,'On budget.','Crew hours moved the total the most, because each person is multiplied by every hour.'],
 'hybrid-events':['Something is wrong. Fix it so everyone hears the right thing.',()=>v(0)&&v(1)&&v(2)&&!v(3),'Everyone can hear.','Sending the guest everything except their own voice is called a mix-minus.'],
 'in-house-av':['Give all six items one clear owner.',()=>all(6,x=>x!=='Open'&&x!=='Shared'),'No gray areas left.','Get the split in writing before you compare prices.'],
 'what-is-av':['Visit all four destinations.',()=>seen.size>3,'You’ve followed every path.','One laptop, four different routes. That’s why a sound check in the room isn’t enough.']
}
// Plus and minus buttons for number boxes. Keyboards already have the arrow keys.
function steppers(){
 for(const el of box.querySelectorAll('.labgrid input[type=number]')){
  if(el.dataset.step)continue
  el.dataset.step='yes'
  const pad=document.createElement('av-step'),root=pad.attachShadow({mode:'open'})
  pad.setAttribute('aria-hidden','true')
  root.innerHTML='<style>:host{position:absolute;right:5px;bottom:5px;display:flex;gap:2px}button{width:38px;height:38px;padding:0;border:0;border-radius:7px;background:var(--mist);color:var(--signal);font:600 21px/1 Inter,Arial,sans-serif;cursor:pointer;touch-action:manipulation;user-select:none}button:active{background:var(--beam)}@media(hover:hover){button:hover{background:#c2e0ff}}</style><button type="button" tabindex="-1">−</button><button type="button" tabindex="-1">+</button>'
  const move=way=>{
   const now=Number.isFinite(el.valueAsNumber)?el.valueAsNumber:0,size=Math.abs(way<0?now-1e-9:now),free=el.step==='any'||+el.step<1
   const by=size>=1000?100:size>=100?10:free&&size<3?.1:free&&size<20?.5:1
   const next=Math.max(+(el.min||-1e9),Math.min(+(el.max||1e9),Math.round((now+way*by)*100)/100))
   if(next===now)return
   el.value=next;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))
  }
  // Hold a button down to keep going.
  root.querySelectorAll('button').forEach((b,i)=>{
   let wait,rep
   const stop=()=>{clearTimeout(wait);clearInterval(rep)}
   b.onpointerdown=e=>{if(e.button)return;move(i?1:-1);wait=setTimeout(()=>rep=setInterval(()=>b.isConnected?move(i?1:-1):stop(),70),420)}
   b.onpointerup=b.onpointerleave=b.onpointercancel=stop
   b.onclick=e=>{e.preventDefault();e.stopPropagation();if(e.detail===0)move(i?1:-1)}
   b.oncontextmenu=e=>e.preventDefault()
  })
  el.after(pad);el.parentElement.classList.add('has-step')
 }
}
function challenge([text,test,title,note]){
 const el=document.createElement('av-goal'),root=shell(el,`:host{margin:0 0 18px}.goal{display:flex;gap:14px;align-items:center;padding:12px 16px;border:1px solid #c2e0ff;border-radius:14px;background:var(--mist)}.goal svg{flex:none;width:34px;height:34px;fill:none;stroke:var(--signal);stroke-width:2.500;stroke-linecap:round;stroke-linejoin:round}.goal b{display:block;font-size:14px;font-weight:600;color:var(--signal)}.goal p{font-size:17px;font-weight:600;line-height:1.4;letter-spacing:-.015em;text-wrap:pretty}.done .tick{opacity:1}.tick{opacity:0}.done .aim{opacity:0}.won{margin-top:0}`.replace('2.500','2.5'))
 const line=document.createElement('div'),prize=document.createElement('div')
 line.className='goal'+(crew.list().includes(slug)?' done':'')
 line.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><g class="aim"><circle cx="18" cy="18" r="7"/><circle cx="18" cy="18" r="1.200"/></g><path class="tick" d="M11.500 18.500l4.500 4.500 9-10"/></svg><p><b></b></p>'.replace(/\.([25])00/g,'.$1')
 line.querySelector('b').textContent=line.classList.contains('done')?'Challenge solved. Try it again':'Challenge';line.querySelector('p').append(text)
 prize.hidden=true;root.append(line,prize)
 const lead=box.querySelector(':scope>h2+p')||box.querySelector(':scope>h2')
 lead?lead.after(el):box.prepend(el)
 let touched=false,won=false
 const look=()=>{
  if(won||!touched)return
  let ok=false;try{ok=test()}catch{}
  if(ok){won=true;line.hidden=true;solved(prize,title,note)}
 }
 const visit=()=>slug==='what-is-av'&&seen.add(box.querySelector('select').value)
 const later=()=>{touched=true;visit();requestAnimationFrame(look)}
 for(const e of ['input','change','click'])box.addEventListener(e,e=>{if(!el.contains(e.target))later()})
 // 3D rooms report through status lines.
 new MutationObserver(m=>{if(m.some(x=>x.target.parentElement?.closest('[role=status],output')||x.target.closest?.('[role=status],output')))requestAnimationFrame(look)}).observe(box,{subtree:true,childList:true,characterData:true})
 visit();look()
}
// One tool at a time. The calculator or 3D room under a game waits behind a button.
const MORE={'live-streaming':'Check your own upload speed',captions:'Count your own receivers','no-signal':'Look up your own screen','av-cables':'Look up a cable for your job','video-switchers':'Try the full desk in 3D','projection-screen-size':'Measure your own room in 3D','led-vs-projection':'Set up a projector in 3D','stage-lighting':'Light a stage in 3D',uplighting:'Light a wall in 3D','pa-system':'Aim a speaker in 3D','stage-plot':'Walk the stage in 3D','slide-size':'Check your own slide size','confidence-monitor':'Plan your own screens','conference-av':'Check off your own plan','av-rfp':'Write a line for your own room','compare-av-quotes':'Add up your own quotes','conference-av-equipment-checklist':'Check your own room','venue-walkthrough':'Time your own load-in','breakout-rooms':'Time your own changeover'}
function tuck(el){
 const b=document.createElement('button'),name=MORE[slug]||box.querySelector(':scope>h2')?.textContent
 b.type='button';b.className='deeper';b.setAttribute('aria-expanded','false')
 b.innerHTML='<span class="deeper-text"><em>Go deeper</em><b></b></span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>'
 b.querySelector('b').textContent=name
 el.after(b);box.classList.add('tucked')
 b.onclick=()=>b.setAttribute('aria-expanded',String(box.classList.toggle('deep')))
}
function start(){
 const file=GAMES[slug]
 if(file){
  // Hold the space first, so nothing on the page moves when the tool arrives.
  const el=document.createElement('av-play')
  el.dataset.game=file
  if(slug==='av-glossary')document.querySelector('.term-list')?.after(el);else box.prepend(el)
  box.classList.add('has-play')
  // Newer guides have one tool and nothing under it.
  const only=box.localName==='hands-on'
  if(slug!=='av-glossary'&&!only)tuck(el)
  import('./play-'+file+'.js').then(m=>{m.mount(el,box,slug);el.dataset.ready='yes';if(only||box.classList.contains('tucked'))box.setAttribute('aria-label',el.shadowRoot.querySelector('h3').textContent)}).catch(()=>{el.remove();box.classList.remove('has-play','tucked');if(only)box.textContent='This tool couldn’t load. Refresh the page to try again.'})
 }else if(GOALS[slug])challenge(GOALS[slug])
 steppers()
}
if(box&&!window.UAV_PREVIEW_INDEX){
 // Tools draw themselves first, then this adds to them.
 if(box.querySelector('output')||box.localName==='hands-on')start()
 else document.addEventListener('DOMContentLoaded',start,{once:true})
}
