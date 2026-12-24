// Picture stories: one picture at a time, with Back and Next. The words are already on the page.
document.querySelectorAll('.story').forEach(box=>{
 const scenes=[...box.querySelectorAll('li')],top=box.querySelector('.story-top')
 const count=Object.assign(document.createElement('span'),{className:'story-count'})
 const bar=Object.assign(document.createElement('div'),{className:'story-bar'});bar.setAttribute('aria-hidden','true')
 bar.innerHTML='<i></i>'.repeat(scenes.length)
 top.append(count);top.after(bar)
 const nav=document.createElement('div');nav.className='story-nav'
 nav.innerHTML='<button type="button" class="back" aria-label="Previous picture"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="next">Next</button><a class="next" href="#workshop" hidden></a>'
 box.append(nav)
 const say=Object.assign(document.createElement('p'),{className:'sr'});say.setAttribute('role','status');box.append(say)
 const [back,next]=nav.querySelectorAll('button'),done=nav.querySelector('a');done.textContent=box.dataset.next
 let at=0
 const show=(i,moved)=>{
  at=Math.max(0,Math.min(scenes.length-1,i))
  const last=at===scenes.length-1,held=document.activeElement
  scenes.forEach((s,k)=>s.classList.toggle('on',k===at))
  ;[...bar.children].forEach((s,k)=>s.classList.toggle('ok',k<=at))
  count.textContent=`${at+1} of ${scenes.length}`
  back.disabled=!at;next.hidden=last;done.hidden=!last
  if(moved){
   say.textContent=`Picture ${at+1} of ${scenes.length}. ${scenes[at].querySelector('p').textContent}`
   if(last&&held===next)done.focus({preventScroll:true})
   if((!at&&held===back)||(!last&&held===done))next.focus({preventScroll:true})
  }
 }
 back.onclick=()=>show(at-1,true);next.onclick=()=>show(at+1,true)
 box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(at+(e.key==='ArrowRight'?1:-1),true)}})
 // Swipe on a phone.
 let from=null
 const list=box.querySelector('ol')
 list.addEventListener('touchstart',e=>{from=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true})
 list.addEventListener('touchend',e=>{
  if(!from)return
  const x=e.changedTouches[0].clientX-from[0],y=e.changedTouches[0].clientY-from[1];from=null
  if(Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.6)show(at+(x<0?1:-1),true)
 },{passive:true})
 // Pictures move only while they're on screen.
 new IntersectionObserver(([e])=>box.classList.toggle('play',e.isIntersecting),{threshold:.25}).observe(box)
 show(0)
})
