// The homepage stage: the lights buttons, then slowly moving beams and a moving video wall.
const show=document.querySelector('.show'),cue=show?.querySelector('.cue')
if(cue){
 const [house,dark]=cue.querySelectorAll('[data-room]')
 let photo
 // The second picture loads only when someone reaches for the switch.
 const load=()=>photo||=new Promise((ok,no)=>{
  const i=new Image(2400,1680)
  i.className='house';i.alt='';i.src='/home-house.webp'
  i.decode().then(()=>{show.querySelector('.stage').append(i);i.offsetWidth;ok()},no)
 }).catch(()=>{photo=null})
 const set=on=>{
  house.setAttribute('aria-pressed',String(on));dark.setAttribute('aria-pressed',String(!on))
  show.classList.toggle('house-on',on)
 }
 house.onpointerenter=house.onfocus=load
 house.onclick=async()=>{await load();set(!!photo)}
 dark.onclick=()=>set(false)
 cue.hidden=false
 const tint=cue.querySelector('.tint'),hold=cue.querySelector('.hold')
 // Without the moving show, its buttons would do nothing, so they leave the desk.
 const plain=()=>{if(!show.classList.contains('moving'))for(const b of [tint,hold])b.hidden=true}
 // The lights and the video wall start moving after the page has loaded, unless the visitor asked for less motion or less data.
 if(matchMedia('(prefers-reduced-motion:no-preference)').matches&&!navigator.connection?.saveData){
  let started;const go=()=>started||=import('/stage-live.js').then(m=>m.start(show,hold)).catch(plain)
  // Someone who picks a color right away doesn't wait.
  for(const b of tint.children)b.onclick=()=>{for(const o of tint.children)o.setAttribute('aria-pressed',String(o===b));go()}
  addEventListener('load',()=>setTimeout(go,1200),{once:true})
  if(document.readyState==='complete')setTimeout(go,1200)
 }else plain()
}
// The header is dark over the stage, then white like every other page.
if(show)new IntersectionObserver(e=>document.body.classList.toggle('past-show',!e[0].isIntersecting),{rootMargin:'-73px 0px 0px'}).observe(show)
