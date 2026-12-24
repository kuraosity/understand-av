// Homepage stage switch, then the screen tool below it.
import {draw} from '/screen-room.js'
const show=document.querySelector('.show'),cue=show?.querySelector('.cue')
if(cue){
 const [house,dark]=cue.querySelectorAll('button')
 let photo
 // The second picture loads only when someone reaches for the switch.
 const load=()=>photo||=new Promise((ok,no)=>{
  const i=new Image(1920,1040)
  i.className='house';i.alt='';i.src='/stage-house.webp'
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
 // Wide screens get slowly moving lights, unless the visitor asked for less motion.
 if(matchMedia('(min-width:1100px) and (prefers-reduced-motion:no-preference)').matches&&!navigator.connection?.saveData){
  const go=()=>import('/stage-live.js').then(m=>m.start(show,cue.querySelector('.hold'))).catch(()=>{})
  addEventListener('load',()=>setTimeout(go,1200),{once:true})
  if(document.readyState==='complete')setTimeout(go,1200)
 }
}
// A light drawing appears first. The full 3D room replaces it as it scrolls into view.
const root=document.querySelector('[data-fitlab]')
const canvas=root?.querySelector('canvas'),ctx=canvas?.getContext('2d')
if(ctx){
 const [ceiling,width]=root.querySelectorAll('input'),views=[...root.querySelectorAll('.fitlab-views button')]
 const result=root.querySelector('[role=status]'),stage=root.querySelector('.fitlab-stage')
 const bottom=4
 let mode=0,room,framed
 function render(){
  const H=+ceiling.value,w=+width.value,h=w*9/16,gap=H-bottom-h
  for(const el of [ceiling,width]){
   el.previousElementSibling.textContent=el.value+' ft'
   el.setAttribute('aria-valuetext',el.value+' feet')
  }
  const text=gap<0?'Too tall by '+Number((-gap).toFixed(2))+' ft':gap===0?'No ceiling clearance':'Clears the ceiling by '+Number(gap.toFixed(2))+' ft'
  if(result.textContent!==text)result.textContent=text
  result.classList.toggle('over',gap<=0)
  views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  const s={W:32,D:40,H,w,h,b:bottom},label=views[mode].textContent+' view. Image '+w+' feet wide under a '+H+' foot ceiling. '+text+'.'
  if(room){
   room.show(s,mode,mode!==framed)
   framed=mode
   room.canvas.setAttribute('aria-label',label)
  }else{
   canvas.setAttribute('aria-label',label)
   if(canvas.clientWidth)draw(ctx,canvas,s,mode,29,canvas.clientWidth/canvas.clientHeight)
  }
 }
 ceiling.oninput=width.oninput=render
 views.forEach((b,i)=>b.onclick=()=>{mode=i;framed=null;render()})
 root.querySelector('img').hidden=true
 canvas.hidden=false
 root.querySelector('fieldset').disabled=false
 const watch=new ResizeObserver(render)
 watch.observe(canvas)
 render()
 async function upgrade(){
  if(navigator.connection?.saveData||!document.createElement('canvas').getContext('webgl2'))return
  const host=document.createElement('div')
  try{
   const [{createRoom},{buildScreen,roomView}]=await Promise.all([import('/room3d.js'),import('/screen-3d.js')])
   host.className='fitlab-room'
   stage.append(host)
   const r=createRoom(host,{label:'Room model'})
   const next={canvas:r.canvas,show(s,mode,move){
    const {pick}=buildScreen(r,{...s,first:11,seated:mode===1,mark:false})
    if(!move)r.render()
    else if(mode===1)r.sit([pick.x,4,pick.z],[0,s.b+s.h/2,0])
    else r.orbit(roomView(s.W,s.D,s.H))
   }}
   room=next
   render()
   watch.disconnect()
   canvas.hidden=true
  }catch{room=null;host.remove();render()}
 }
 const later=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(upgrade,{timeout:2500})
 // Phones wait for the first touch, which keeps the page quick to load.
 if(matchMedia('(max-width:740px)').matches)root.addEventListener('pointerdown',()=>upgrade(),{once:true})
 else{
  const near=new IntersectionObserver(([e])=>{if(e.isIntersecting){near.disconnect();later()}},{rootMargin:'300px'})
  near.observe(root)
 }
}
