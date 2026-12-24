// Load the Circuit: plug things in, watch the load, and see what makes the breaker trip.
import {game,sound,calm} from './play-kit.js'
const ICON=[
 '<rect x="16" y="7" width="16" height="34" rx="3"/><circle cx="24" cy="29" r="5"/><circle cx="24" cy="15" r="2.5"/>',
 '<path d="M17 12h14l3 14H14z"/><path d="M24 12V6M16 33l-3 7M24 33v8M32 33l3 7"/>',
 '<rect x="7" y="16" width="34" height="17" rx="4"/><circle cx="31" cy="24.5" r="5"/><path d="M13 22h7M13 27h7"/>',
 '<rect x="11" y="10" width="26" height="19" rx="2"/><path d="M6 36h36"/>',
 '<path d="M14 12h20v26H14zM18 7h12v5H18zM20 38v4M28 38v4"/><circle cx="24" cy="30" r="2.5"/>'].map(p=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+p.replace(/\.500/g,'.5')+'</svg>')
const ITEM=[['Speaker',400],['LED light',150],['Projector',600],['Laptop',90],['Coffee urn',1500]]
export function mount(host,box){
 const [size,...nums]=[...box.querySelectorAll('.labgrid select,.labgrid input')]
 const ui=game(host,{title:'Load the Circuit',
  intro:'Your challenge: run <b>one coffee urn and one speaker</b> on this 20-amp circuit without passing the planning limit.',
  style:`.plug{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:14px}.item{min-width:0;padding:12px 4px 14px;border:1px solid var(--line);border-radius:12px;background:var(--white);text-align:center;transition:border-color .2s}.item.on{border-color:var(--signal)}.item svg{width:46px;height:46px;fill:none;stroke:var(--mid);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;transition:stroke .2s,filter .2s}.item.on svg{stroke:var(--signal);fill:var(--mist)}.dark .item svg{stroke:var(--line);fill:none}
.item b{display:block;font-size:15px}.item small{display:block;font-size:14px;color:var(--slate)}.count{display:flex;align-items:center;justify-content:center;gap:2px;margin-top:8px}.count button{width:38px;min-height:38px;padding:0;font-size:22px;line-height:1}.count span{min-width:22px;font-weight:650;font-variant-numeric:tabular-nums}
.load{position:relative;margin:0 14px 14px;padding:16px;border-radius:12px;background:var(--ink);color:var(--white)}.load p{display:flex;justify-content:space-between;font-weight:600}.track{position:relative;height:22px;margin:10px 0 24px;border-radius:9px;background:var(--slate)}.track i{display:block;height:100%;width:0;border-radius:9px;background:var(--mid);transition:width .35s cubic-bezier(.2,.8,.2,1),background-color .2s}.track.hot i{background:#ffbe50}.track.out i{background:#ff5a50}.track span{position:absolute;top:-4px;height:30px;border-left:2px solid var(--white)}.track em{position:absolute;top:32px;left:0;translate:-50%;font-style:normal;font-size:13px;white-space:nowrap}.lim em{translate:-85%}.max em{translate:-30%}
.trip{animation:jolt .3s}@keyframes jolt{25%{transform:translateX(-5px)}60%{transform:translateX(4px)}}
@media(max-width:620px){.plug{grid-template-columns:1fr}.item{display:grid;grid-template-columns:44px 1fr auto;gap:0 10px;align-items:center;text-align:left;padding:6px 10px}.item svg{grid-row:1/3;width:38px;height:38px}.item b{align-self:end}.item small{align-self:start}.count{grid-column:3;grid-row:1/3;margin:0}.count button{width:44px;min-height:44px}}`.replace(/\.500/g,'.5'),
  html:'<div class="board"><div class="plug">'+ITEM.map(([n,w],i)=>'<div class="item" role="group" aria-label="'+n+', '+w+' watts">'+ICON[i]+'<b>'+n+'</b><small>'+w.toLocaleString('en-US')+' W</small><div class="count"><button type="button" aria-label="Unplug one '+n.toLowerCase()+'">−</button><span></span><button type="button" aria-label="Plug in one '+n.toLowerCase()+'">+</button></div></div>').join('')+'</div><div class="load"><p><span class="watts"></span><span class="amps"></span></p><div class="track"><i></i><span class="lim"><em>Planning limit</em></span><span class="max"><em>Breaker</em></span></div></div></div><div class="row"><button type="button" class="main reset" hidden>Unplug it and reset the breaker</button></div>'})
 const {$,$$,say}=ui,items=$$('.item'),bar=$('.track')
 let tripped=false,last=-1,won=false,beforeW=0
 const read=()=>nums.map(x=>x.validity.valid?x.valueAsNumber:0)
 const set=(i,v)=>{nums[i].value=Math.max(0,Math.min(+nums[i].max,v));nums[i].dispatchEvent(new Event('input',{bubbles:true}))}
 const paint=()=>{
  const n=read(),amps=parseInt(size.value),full=amps*120,limit=full*.8,w=n.reduce((t,v,i)=>t+v*ITEM[i][1],0),top=full*1.12
  const over=w>full
  items.forEach((el,i)=>{el.classList.toggle('on',n[i]>0);el.querySelector('span').textContent=n[i];const [a,b]=el.querySelectorAll('button');a.disabled=!n[i];b.disabled=tripped||over})
  $('.watts').textContent=over?'Breaker tripped':w.toLocaleString('en-US')+' W';$('.amps').textContent=(w/120).toFixed(1)+' of '+amps+' A'
  bar.firstChild.style.width=over?'0%':w/top*100+'%';bar.className='track'+(over?' out':w>limit?' hot':'')
  $('.lim').style.left=limit/top*100+'%';$('.max').style.left=full/top*100+'%'
  $('.board').classList.toggle('dark',over)
  if(over&&!tripped){sound.note(90,0,.35,.3,'square');if(!calm.matches){$('.board').classList.add('trip');setTimeout(()=>$('.board').classList.remove('trip'),320)}}
  tripped=over;$('.reset').hidden=!over||last<0
  if(over)say('The breaker tripped','Everything on this circuit just went dark, including things you didn’t plug in. That’s '+(w-full).toLocaleString('en-US')+' W too much.',true)
  else if(n[4]>=1&&n[0]>=1&&w<=limit&&amps===20){say('Coffee and sound, on one circuit','One urn and one speaker use 1,900 of the 1,920 W limit. There’s no room for anything else, so give the urn its own circuit.');if(!won){won=true;ui.win('Power planner.','You made room without passing the limit.')}}
  else if(w>limit)say('Past the planning limit','It may run for a while, then trip in the middle of the show. Free up '+(w-limit).toLocaleString('en-US')+' W.',true)
  else say(n[4]?'The urn is on':w?'There’s '+(limit-w).toLocaleString('en-US')+' W left to use':'Nothing is plugged in',n[4]?'Now add a speaker.':'An urn needs 1,500 W. What could you unplug?')
  beforeW=w
 }
 items.forEach((el,i)=>{const [a,b]=el.querySelectorAll('button');a.onclick=()=>{last=-1;set(i,read()[i]-1);sound.click();if(a.disabled)b.focus()};b.onclick=()=>{last=i;sound.click();set(i,read()[i]+1);if(tripped)$('.reset').focus({preventScroll:true})}})
 $('.reset').onclick=()=>{const i=last;last=-1;set(i,read()[i]-1);sound.good();items[i].querySelectorAll('button')[1].focus({preventScroll:true})}
 for(const e of ['input','change'])box.addEventListener(e,()=>paint())
 box.addEventListener('click',e=>{if(e.target.closest?.('.result-tools'))setTimeout(paint)})
 paint()
}
