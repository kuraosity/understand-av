// The games on the homepage, Games, Tools, and Quiz. A different game goes first each day. If this device has a game under way, that one goes first, with its best score.
// It only reads what the games have saved, and sends nothing. Clips load when a poster is on screen. People who turn off motion, or save data, keep the still picture.
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}},num=x=>Math.max(0,Math.round(Number(x))||0),many=(n,one)=>n.toLocaleString('en-US')+' '+one+(n===1?'':'s')
const COURSES=['patch-bay','dry-run','white-balance','wavelength']
// Each one returns nothing for a new player, or a short best score.
const played={
 golf(){let holes=0,on=false;for(const id of COURSES){const b=read('av-golf:'+id);holes+=Object.keys(b.best||{}).length;on||=Object.keys(b.round||{}).length>0}return on||holes?many(holes,'hole')+' played':null},
 gaff(){const s=[].concat(read('uav.gaff.v1').shows||[]);return s.some(x=>x?.runs>0)?'Best: '+Math.max(0,...s.map(x=>num(x?.best))).toLocaleString('en-US')+' ft':null},
 rug(){const r=read('uav.rugroll.v1');return r.n>0?num(r.wins)?many(num(r.wins),'win'):many(num(r.n),'round')+' played':null},
 truck(){const t=read('uav.truckpack.v1');return t.runs>0?many(Object.values(t.stars||{}).reduce((n,s)=>n+[].concat(s||[]).filter(Boolean).length,0),'star'):null},
 flip(){const f=read('uav.roomflip.v1');return f.n>0?many(Object.values(f.levels||{}).filter(l=>num(l?.w)).length,'level')+' beaten':null}
}
const best=k=>{try{return played[k]()}catch{return null}}
const paint=()=>{
 for(const b of document.querySelectorAll('[data-game]')){
  const s=best(b.dataset.game),card=b.closest('.poster'),go=b.parentNode;b.textContent=s?'Keep Playing':'Play';go.setAttribute('aria-label',b.textContent+' '+card.querySelector('h3').textContent)
  let li=card.querySelector('.best');if(!s){li?.remove();continue}
  if(!li){li=document.createElement('li');li.className='best';card.querySelector('ul').prepend(li)}li.textContent=s
 }
}
const still=matchMedia('(prefers-reduced-motion:reduce)'),slow=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'')
const PLAY='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2l12 7-12 7z"/></svg>',PAUSE='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>'
let stopped=false
// Plays one poster's clip at a time.
function film(box){
 let now=null,wait=0
 const quiet=()=>{clearTimeout(wait);const v=now?.querySelector('video');if(v){v.pause();v.classList.remove('live')}if(now)now.querySelector('.clip-stop')?.toggleAttribute('hidden',!stopped);now=null}
 const start=(card,after=900)=>{
  if(now===card||still.matches||slow())return
  quiet();now=card;if(stopped)return
  wait=setTimeout(()=>{
   let v=card.querySelector('video'),stop=card.querySelector('.clip-stop')
   if(!v){
    v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('aria-hidden','true');v.src=card.querySelector('img').getAttribute('src').replace('cover.webp','clip.mp4');card.querySelector('.poster-art').append(v)
    stop=document.createElement('button');stop.type='button';stop.className='clip-stop';card.append(stop)
    const tell=()=>{stop.innerHTML=stopped?PLAY:PAUSE;stop.setAttribute('aria-label',stopped?'Play the clip':'Pause the clip')}
    v.onplaying=()=>{if(now!==card)return v.pause();stop.hidden=false;tell();v.classList.add('live')}
    v.onerror=()=>{v.remove();stop.remove()}
    stop.hidden=true;stop.onclick=()=>{stopped=!stopped;stopped?v.pause():(now=card,v.play().catch(()=>{}));tell()}
   }
   v.currentTime=0;v.play().catch(()=>{})
  },after)
 }
 still.addEventListener?.('change',()=>still.matches&&quiet())
 return {start,quiet,get now(){return now}}
}
for(const box of document.querySelectorAll('.arcade')){
 const list=box.querySelector('.posters');if(!list)continue
 const page=box.classList.contains('page'),cards=[...list.children],tiles=[...box.querySelectorAll('.tile')],reel=film(box)
 const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),mine=cards.filter(c=>best(c.dataset.poster)),pool=mine.length?mine:cards,first=pool[day%pool.length]
 const choose=(card,pop)=>{cards.forEach(c=>{c.classList.toggle('on',c===card);c.classList.toggle('swap',!!pop&&c===card)});tiles.forEach(t=>t.classList.toggle('on',t.dataset.tile===card.dataset.poster))}
 choose(first);if(page||matchMedia('(max-width:699px)').matches)list.prepend(first)
 let seen=false
 const swipe=()=>!page&&getComputedStyle(list).display==='flex'
 // The poster nearest the left edge is the one that plays.
 const front=()=>[...list.children].reduce((a,b)=>Math.abs(b.getBoundingClientRect().left-20)<Math.abs(a.getBoundingClientRect().left-20)?b:a)
 const roll=()=>seen?reel.start(swipe()?front():page?list.firstElementChild:list.querySelector('.on')):reel.quiet()
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;roll()},{threshold:.35}).observe(page?first:list)
 let rest=0;list.addEventListener('scroll',()=>{clearTimeout(rest);rest=setTimeout(()=>swipe()&&roll(),160)},{passive:true})
 if(page)cards.forEach(c=>c.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&reel.start(c,120)))
 // Point at a tile to see its game. A click opens it. On a touch screen, the first tap shows it and the second opens it.
 let hover=0,touch=false
 for(const t of tiles){
  const show=()=>{const card=cards.find(c=>c.dataset.poster===t.dataset.tile);if(card.classList.contains('on'))return false;choose(card,true);if(seen)reel.start(card,500);return true}
  t.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse'})
  t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=setTimeout(show,110)});t.addEventListener('pointerleave',()=>clearTimeout(hover))
  t.addEventListener('focus',()=>{if(!touch)show()})
  t.addEventListener('click',e=>{if(touch&&e.detail&&!e.ctrlKey&&!e.metaKey&&show())e.preventDefault()})
 }
}
paint();addEventListener('pageshow',paint)
