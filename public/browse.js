// A long list, a few cards at a time. Cards change in place, with arrows, page numbers, topic buttons, or a swipe.
// Every card is in the page from the start, so search engines and visitors without scripts get the entire list.
const calm=matchMedia('(prefers-reduced-motion:reduce)')
for(const box of document.querySelectorAll('.browse')){
 const $=s=>box.querySelector(s),grid=$('.browse-grid'),cards=[...grid.children],size=+box.dataset.size,noun=box.dataset.noun
 const pages=$('.browse-pages'),say=$('[role=status]'),opener=$('.browse-open'),body=$('.browse-body'),steps=[...box.querySelectorAll('[data-step]')],keys=[...box.querySelectorAll('.filter button[data-topic]')],levels=[...box.querySelectorAll('.filter button[data-level]')]
 let topic='',level='',page=0,open=!opener
 const list=()=>cards.filter(c=>(!topic||c.dataset.topic===topic)&&(!level||c.dataset.level===level)),last=()=>Math.ceil(list().length/size)-1
 const save=y=>history.replaceState({...history.state,browse:{...history.state?.browse,[noun]:{topic,level,page,open,y}}},'')
 const draw=()=>{
  const all=list(),from=page*size
  cards.forEach(c=>c.hidden=true);all.slice(from,from+size).forEach(c=>c.hidden=false)
  // Fetch the next pictures early, so they're ready before the click.
  if(open)all.slice(from+size,from+size*2).forEach(c=>c.querySelector('img').loading='eager')
  say.textContent=!all.length?'None yet':(from+1)+'–'+Math.min(from+size,all.length)+' of '+all.length
  keys.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)))
  levels.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.level===level)))
  steps.forEach(b=>{b.setAttribute('aria-disabled',String(b.dataset.step<0?!page:page>=last()));b.parentNode.classList.toggle('one',last()<1)})
  if(pages){pages.hidden=last()<1;pages.replaceChildren(...Array.from({length:last()+1},(_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label','Page '+(i+1)+' of '+(last()+1));if(i===page)b.setAttribute('aria-current','page');b.onclick=()=>{go(i);rise();pages.children[i]?.focus({preventScroll:true})};return b}))}
 }
 let turn=0
 const swap=async(way,change)=>{
  const now=++turn
  if(calm.matches||!grid.animate){change();draw();return}
  // A last page with fewer cards keeps the same height, so nothing below jumps.
  const tall=grid.offsetHeight
  const out=grid.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+way*-46+'px)'}],{duration:130,easing:'ease-in',fill:'forwards'})
  change()
  await out.finished.catch(()=>{})
  if(now!==turn){out.cancel();return}
  grid.style.minHeight=last()>0?tall+'px':'';draw();out.cancel()
  const shown=cards.filter(c=>!c.hidden)
  shown.forEach((c,i)=>c.animate([{opacity:0,transform:'translateX('+way*46+'px)'},{opacity:1,transform:'none'}],{duration:300,delay:i%3*35,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}))
 }
 const go=n=>{n=Math.max(0,Math.min(last(),n));if(n!==page)swap(n>page?1:-1,()=>{page=n;save()})}
 // After a click under the list, bring the top of the list back into view.
 const rise=()=>{const y=body.getBoundingClientRect().top;if(y<60)scrollTo({top:scrollY+y-86,behavior:calm.matches?'instant':'smooth'})}
 const show=()=>{open=true;box.classList.add('open');draw()}
 steps.forEach(b=>b.onclick=()=>go(page+ +b.dataset.step))
 keys.forEach(b=>b.onclick=()=>{if(b.dataset.topic===topic)return;const way=keys.indexOf(b)>keys.findIndex(k=>k.dataset.topic===topic)?1:-1;grid.style.minHeight='';swap(way,()=>{topic=b.dataset.topic;page=0;save()})})
 levels.forEach(b=>b.onclick=()=>{if(b.dataset.level===level)return;const way=levels.indexOf(b)>levels.findIndex(k=>k.dataset.level===level)?1:-1;grid.style.minHeight='';swap(way,()=>{level=b.dataset.level;page=0;save()})})
 if(opener)opener.onclick=e=>{e.preventDefault();show();save();body.querySelector('h2').focus({preventScroll:true});scrollTo({top:scrollY+body.getBoundingClientRect().top-96,behavior:calm.matches?'instant':'smooth'})}
 // Swipe on a phone.
 let sx=0,sy=0
 grid.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true})
 grid.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.6)go(page+(x<0?1:-1))},{passive:true})
 // Coming back from a guide opens the same page of cards at the same spot.
 grid.addEventListener('click',e=>{if(e.target.closest('a'))save(scrollY)})
 const was=history.state?.browse?.[noun]
 // A link such as /tools/?topic=audio#all opens the list on that topic.
 const asked=new URLSearchParams(location.search).get('topic');if(opener&&keys.some(b=>b.dataset.topic===asked))topic=asked
 if(was){topic=keys.some(b=>b.dataset.topic===was.topic)?was.topic:'';level=levels.some(b=>b.dataset.level===was.level)?was.level:'';page=Math.max(0,Math.min(last(),was.page|0))}
 if(opener&&(was?.open||location.hash==='#all'))show();else draw()
 box.classList.add('ready')
 if(was?.y)requestAnimationFrame(()=>scrollTo({top:was.y,behavior:'instant'}))
}
