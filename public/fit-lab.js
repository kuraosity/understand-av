// Homepage preview of the screen workshop. Same drawing, two controls.
import {draw} from '/screen-room.js'
const root=document.querySelector('[data-fitlab]')
const canvas=root?.querySelector('canvas'),ctx=canvas?.getContext('2d')
if(ctx){
 const [ceiling,width]=root.querySelectorAll('input'),views=[...root.querySelectorAll('button')]
 const result=root.querySelector('[role=status]')
 const bottom=4
 let mode=0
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
  canvas.setAttribute('aria-label',views[mode].textContent+' view. Image '+w+' feet wide under a '+H+' foot ceiling. '+text+'.')
  if(canvas.clientWidth)draw(ctx,canvas,{W:32,D:40,H,w,h,b:bottom},mode,29,canvas.clientWidth/canvas.clientHeight)
 }
 ceiling.oninput=width.oninput=render
 views.forEach((b,i)=>b.onclick=()=>{mode=i;render()})
 root.querySelector('img').hidden=true
 canvas.hidden=false
 root.querySelector('fieldset').disabled=false
 new ResizeObserver(render).observe(canvas)
 render()
}
