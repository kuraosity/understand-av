// The homepage stage: the lights buttons, then slowly moving beams and a moving video wall.
const show=document.querySelector('.show'),cue=show?.querySelector('.cue')
if(cue){
 const [house,dark]=cue.querySelectorAll('[data-room]')
 let photo
 // The second picture loads only when someone reaches for the switch.
 const load=()=>photo||=new Promise((ok,no)=>{
  const i=new Image(2400,1680)
  i.className='house';i.alt='';i.src='/home-house.webp'
  i.decode().then(()=>{show.querySelector('picture').after(i);i.offsetWidth;ok()},no)
 }).catch(()=>{photo=null})
 const set=on=>{
  house.setAttribute('aria-pressed',String(on));dark.setAttribute('aria-pressed',String(!on))
  show.classList.toggle('up',on)
 }
 house.onpointerenter=house.onfocus=load
 house.onclick=async()=>{await load();set(!!photo)}
 dark.onclick=()=>set(false)
 cue.hidden=false
 // The lights and the video wall start moving after the page has loaded, unless the visitor asked for less motion or less data.
 if(matchMedia('(prefers-reduced-motion:no-preference)').matches&&!navigator.connection?.saveData){
  const go=()=>import('/stage-live.js').then(m=>m.start(show,cue.querySelector('.hold'))).catch(()=>{})
  addEventListener('load',()=>setTimeout(go,1200),{once:true})
  if(document.readyState==='complete')setTimeout(go,1200)
 }
}
// The header is dark over the stage, then white like every other page.
if(show)new IntersectionObserver(e=>document.body.classList.toggle('past-show',!e[0].isIntersecting),{rootMargin:'-73px 0px 0px'}).observe(show)
