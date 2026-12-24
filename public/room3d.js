// Shared 3D room for the guides and the homepage. Units are feet.
// The screen wall is at z=0 and the audience faces it from +z.
import * as T from '/three.js'
export {T}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
export const EYE=4
const mat=(color,extra)=>new T.MeshStandardMaterial({color,roughness:.88,metalness:0,...extra})

export function createRoom(host,{label='3D room',onpick}={}){
 host.classList.add('r3')
 const canvas=document.createElement('canvas')
 canvas.setAttribute('role','img')
 canvas.setAttribute('aria-label',label)
 host.append(canvas)
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'})
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.localClippingEnabled=true
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.12
 const scene=new T.Scene()
 scene.background=new T.Color('#eff7ff')
 const camera=new T.PerspectiveCamera(42,1.5,.3,900)
 const sun=new T.DirectionalLight('#ffffff',2.7)
 sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 sun.shadow.bias=-.0006
 sun.shadow.normalBias=.06
 sun.shadow.radius=4
 const sky=new T.HemisphereLight('#eff7ff','#d8e3ee',2.05)
 scene.add(sky,sun,sun.target)
 const world=new T.Group()
 scene.add(world)
 // Orbit state. In first person the same drag looks around instead.
 let az=.6,polar=1.02,dist=80,target=new T.Vector3(0,4,18),seat=null,look=[0,0],frame,tween,size=[0,0],box=null,fov=62
 function place(){
  if(seat){
   camera.fov=fov
   camera.position.copy(seat.eye)
   const d=seat.at.clone().sub(seat.eye)
   const yaw=Math.atan2(d.x,-d.z)+look[0],pitch=Math.atan2(d.y,Math.hypot(d.x,d.z))+look[1]
   camera.lookAt(seat.eye.x+Math.sin(yaw)*Math.cos(pitch),seat.eye.y+Math.sin(pitch),seat.eye.z-Math.cos(yaw)*Math.cos(pitch))
  }else{
   camera.fov=42
   const r=dist
   camera.position.set(target.x+r*Math.sin(polar)*Math.sin(az),target.y+r*Math.cos(polar),target.z+r*Math.sin(polar)*Math.cos(az))
   camera.lookAt(target)
  }
  camera.updateProjectionMatrix()
 }
 // Distance that keeps every corner of the room in frame from this angle.
 function reach(a,p,t){
  const back=new T.Vector3(Math.sin(p)*Math.sin(a),Math.cos(p),Math.sin(p)*Math.cos(a))
  const right=new T.Vector3(Math.cos(a),0,-Math.sin(a)),up=back.clone().cross(right)
  const ty=Math.tan(21*Math.PI/180)*.97,tx=ty*camera.aspect,[W,D,H]=box
  let r=12
  for(const x of [-W/2,W/2])for(const y of [0,H])for(const z of [0,D]){
   const v=new T.Vector3(x,y,z).sub(t)
   r=Math.max(r,v.dot(back)+Math.max(Math.abs(v.dot(right))/tx,Math.abs(v.dot(up))/ty))
  }
  return r
 }
 function paint(){
  frame=0
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(w!==size[0]||h!==size[1]){
   size=[w,h]
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,2))
   renderer.setSize(w,h,false)
   camera.aspect=w/h
   if(box&&!seat)dist=reach(az,polar,target)
  }
  place()
  renderer.render(scene,camera)
  // A second, smaller picture drawn behind an overlay button.
  if(inset&&!seat&&inset.el.offsetWidth){
   const {el,eye,at}=inset,iw=el.offsetWidth,ih=el.offsetHeight,x=el.offsetLeft,y=h-el.offsetTop-ih
   small.aspect=iw/ih;small.fov=inset.fov||50
   small.position.set(...eye);small.lookAt(...at);small.updateProjectionMatrix()
   renderer.setScissorTest(true)
   renderer.setScissor(x,y,iw,ih);renderer.setViewport(x,y,iw,ih)
   renderer.render(scene,small)
   renderer.setScissorTest(false);renderer.setViewport(0,0,w,h)
  }
 }
 let inset=null
 const small=new T.PerspectiveCamera(50,1.5,.3,900)
 const render=()=>{frame||=requestAnimationFrame(paint)}
 new ResizeObserver(render).observe(canvas)
 canvas.addEventListener('webglcontextrestored',render)
 function orbit(next){
  seat=null;look=[0,0]
  cancelAnimationFrame(tween)
  if(canvas.clientHeight)camera.aspect=canvas.clientWidth/canvas.clientHeight
  if(next.box){box=next.box;next={...next,dist:reach(next.az,next.polar,next.target)}}
  if(next.dist&&!next.box)box=null
  const from={az,polar,dist,t:target.clone()},to={az,polar,dist,...next},end=next.target||from.t
  if(calm()){({az,polar,dist}=to);target=end.clone();render();return}
  const t0=performance.now()
  const step=now=>{
   const k=Math.min(1,(now-t0)/550),e=1-(1-k)**3
   az=from.az+(to.az-from.az)*e;polar=from.polar+(to.polar-from.polar)*e;dist=from.dist+(to.dist-from.dist)*e
   target=from.t.clone().lerp(end,e)
   paint()
   if(k<1)tween=requestAnimationFrame(step)
  }
  tween=requestAnimationFrame(step)
 }
 function sit(eye,at){cancelAnimationFrame(tween);seat={eye:new T.Vector3(...eye),at:new T.Vector3(...at)};look=[0,0];fov=62;render()}
 function turn(dx,dy=0){
  cancelAnimationFrame(tween)
  if(seat)look=[Math.max(-1.6,Math.min(1.6,look[0]+dx)),Math.max(-.7,Math.min(.7,look[1]-dy))]
  else{az-=dx;polar=Math.max(.08,Math.min(1.52,polar-dy))}
  render()
 }
 function zoom(k){if(seat){fov=Math.max(18,Math.min(78,fov*k));render()}else{cancelAnimationFrame(tween);dist=Math.max(5,Math.min(260,dist*k));render()}}
 // One-off animation, skipped for visitors who prefer less motion.
 let loop
 function play(fn,ms){
  cancelAnimationFrame(loop)
  if(calm()){fn(1);render();return false}
  const t0=performance.now()
  const step=now=>{const k=Math.max(0,Math.min(1,(now-t0)/ms));fn(k);paint();if(k<1&&canvas.isConnected)loop=requestAnimationFrame(step)}
  loop=requestAnimationFrame(step)
  return true
 }
 let drag=null
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary){drag={x:e.clientX,y:e.clientY,moved:0};canvas.setPointerCapture(e.pointerId)}})
 canvas.addEventListener('pointermove',e=>{
  if(!drag||!e.isPrimary)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY
  if(drag.moved>5)turn(seat?-dx*.004:dx*.007,seat?-dy*.004:dy*.005)
 })
 canvas.addEventListener('pointerup',e=>{
  if(drag&&drag.moved<=5&&onpick){
   // Nearest chair to the tap, which works better than an exact hit on phones.
   const b=canvas.getBoundingClientRect(),v=new T.Vector3()
   let best=null,near=26
   for(const p of world.children.find(o=>o.userData.pick)?.userData.pick||[]){
    v.set(p.x,2,p.z).project(camera)
    if(v.z>1)continue
    const d=Math.hypot((v.x+1)/2*b.width-(e.clientX-b.left),(1-v.y)/2*b.height-(e.clientY-b.top))
    if(d<near){near=d;best=p}
   }
   if(best)onpick(best)
  }
  drag=null
 })
 canvas.addEventListener('pointercancel',()=>drag=null)
 function clear(){
  world.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.alphaMap?.dispose();o.material.dispose()}if(o.isInstancedMesh)o.dispose()})
  world.clear()
 }
 function light(W,D,H){
  sun.position.set(W*.5+14,H*1.4+34,D*.75+16)
  sun.target.position.set(0,0,D*.42)
  const c=sun.shadow.camera,r=Math.max(W,D)*.78+8
  c.left=c.bottom=-r;c.right=c.top=r;c.near=1;c.far=r*5+80;c.updateProjectionMatrix()
 }
 const add=(geometry,material,x=0,y=0,z=0,shadow=true)=>{
  const m=new T.Mesh(geometry,material)
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=shadow
  world.add(m)
  return m
 }
 return {T,canvas,scene,sun,sky,world,render,play,setInset(next){inset=next},orbit,sit,turn,zoom,clear,light,add,mat,get seated(){return !!seat}}
}

// Soft carpet with darker edges, so the walls sit on the floor.
function carpet(W,D){
 const c=document.createElement('canvas'),g=c.getContext('2d'),n=c.width=c.height=1024
 g.fillStyle='#d8e3ee';g.fillRect(0,0,n,n)
 let seed=7
 for(let i=0;i<36000;i++){
  seed=seed*16807%2147483647
  g.fillStyle=i%2?'#ffffff30':'#1255a80d';g.fillRect(seed%n,(seed>>9)%n,2,2)
 }
 // Quiet wave lines, like the picture on our homepage stage.
 g.lineWidth=1.6
 for(let b=0;b<5;b++)for(let i=0;i<9;i++){
  g.strokeStyle=i===4?'#1255a838':'#56a9e833';g.beginPath()
  for(let x=0;x<=n;x+=8){const a=x/n*Math.PI*4+b*2.3,y=(b+.5)*n/5+34*Math.sin(a)+(i-4)*(6+4*Math.sin(a+1.3));x?g.lineTo(x,y):g.moveTo(x,y)}
  g.stroke()
 }
 const edge=120
 for(const [x0,y0,x1,y1] of [[0,0,edge,0],[n,0,n-edge,0],[0,0,0,edge],[0,n,0,n-edge]]){
  const s=g.createLinearGradient(x0,y0,x1,y1);s.addColorStop(0,'#1255a833');s.addColorStop(1,'#1255a800')
  g.fillStyle=s;g.fillRect(0,0,n,n)
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
// Light spilling from a picture or lamp. Decoration only, not a brightness reading.
export function glow(r,w,d,color,x,y,z,strength=.5){
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=128
 const s=g.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,'#ffffff');s.addColorStop(.45,'#4f5d6d');s.addColorStop(1,'#1b2430')
 g.fillStyle=s;g.fillRect(0,0,128,128)
 const o=r.add(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color,alphaMap:new T.CanvasTexture(c),transparent:true,opacity:strength,blending:2,depthWrite:false}),x,y,z,false)
 o.rotation.x=-Math.PI/2
 return o
}
// Walls face inward only, so the near side disappears as the room turns.
export function shell(r,W,D,H,color='#eff7ff'){
 r.light(W,D,H)
 const room=r.add(new T.BoxGeometry(W,H,D),r.mat(color,{side:T.BackSide}),0,H/2,D/2,false)
 room.receiveShadow=true
 r.add(new T.PlaneGeometry(W,D),r.mat('#ffffff',{map:carpet(W,D),roughness:.96}),0,.02,D/2,false).rotation.x=-Math.PI/2
 r.world.children.at(-1).receiveShadow=true
 // Ceiling lights, visible only from inside.
 for(let z=8;z<D-3;z+=10)for(const x of [-W*.26,W*.26])r.add(new T.PlaneGeometry(4,2),new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),x,H-.03,z,false).rotation.x=Math.PI/2
}
export function line(r,points,color,dashed){
 const g=new T.BufferGeometry().setFromPoints(points.map(p=>new T.Vector3(...p)))
 const l=new T.Line(g,dashed?new T.LineDashedMaterial({color,dashSize:.9,gapSize:.6}):new T.LineBasicMaterial({color}))
 if(dashed)l.computeLineDistances()
 r.world.add(l)
 return l
}
// Center aisle, equal rows. Offset rows shift by half a chair.
export function seating(W,first,D,{pitch=3,space=2,stagger=false,limit=40}={}){
 const rows=[]
 for(let i=0,z=first;z<=D-3&&i<limit;i++,z+=pitch){
  const shift=stagger&&i%2?space/2:0,row=[]
  for(let x=3+shift;x<=W/2-2;x+=space)row.push(-x,x)
  row.sort((a,b)=>a-b)
  rows.push(row.map((x,j)=>({x,z,row:i+1,seat:j+1})))
 }
 return rows
}
export function chairs(r,seats,color,{except,hide=false}={}){
 if(!seats.length)return
 // The viewer's own chair would fill the seat view.
 if(hide)seats=seats.filter(s=>s!==except)
 const m=new T.Matrix4(),c=new T.Color()
 const make=(g,list,fn,tint,pick)=>{
  const mesh=new T.InstancedMesh(g,r.mat('#ffffff'),list.length)
  list.forEach((s,i)=>{mesh.setMatrixAt(i,m.makeTranslation(...fn(s)));mesh.setColorAt(i,c.set(tint(s,i)))})
  mesh.castShadow=mesh.receiveShadow=true
  if(pick)mesh.userData.pick=list
  mesh.computeBoundingSphere()
  r.world.add(mesh)
 }
 make(new T.BoxGeometry(1.55,.22,1.45),seats,s=>[s.x,1.45,s.z],color,true)
 make(new T.BoxGeometry(1.55,1.45,.16),seats,s=>[s.x,2.25,s.z+.72],color,true)
 for(const k of [-.66,.66])for(const j of [-.6,.6])make(new T.CylinderGeometry(.05,.05,1.36,8),seats,s=>[s.x+k,.68,s.z+j],()=>'#d8e3ee')
}
// A 6 ft camera on a tripod.
export function tripod(r,x,z){
 const m=c=>r.mat(c)
 for(const a of [0,2.1,4.2]){
  const leg=r.add(new T.CylinderGeometry(.06,.08,4.95,10),m('#1b2430'),x+Math.sin(a)*.62,2.4,z+Math.cos(a)*.62)
  leg.rotation.order='YXZ';leg.rotation.y=a;leg.rotation.x=-.25
 }
 r.add(new T.CylinderGeometry(.2,.26,.4,16),m('#4f5d6d'),x,4.95,z)
 r.add(new T.BoxGeometry(.85,.85,1.7),m('#1b2430'),x,5.55,z)
 r.add(new T.BoxGeometry(.6,.14,.9),m('#4f5d6d'),x,6.02,z+.1)
 const lens=r.add(new T.CylinderGeometry(.34,.3,.9,24),m('#4f5d6d'),x,5.55,z-1.2);lens.rotation.x=Math.PI/2
 const hood=r.add(new T.CylinderGeometry(.44,.36,.24,24),m('#1b2430'),x,5.55,z-1.7);hood.rotation.x=-Math.PI/2
 const view=r.add(new T.BoxGeometry(.1,.55,.8),m('#8fd0ff'),x-.72,5.7,z+.35);view.rotation.y=.5
}
// Overlay buttons shared by every room.
// Rooms open with the basics. Exact numbers wait in a closed section, along
// with the calculator fields that sit below the room.
export function moreSettings(root,refresh){
 const more=root.querySelector('.r3-more'),lab=root.parentElement
 lab.classList.add('simple')
 more.ontoggle=()=>{lab.classList.toggle('more-open',more.open);refresh()}
 return more
}
export function toolbar(host,room){
 const bar=document.createElement('div')
 bar.className='r3-tools'
 const btn=(text,label,fn)=>{
  const b=document.createElement('button')
  b.type='button';b.textContent=text;b.setAttribute('aria-label',label);b.title=label;b.onclick=fn
  bar.append(b)
  return b
 }
 btn('⟲','Rotate left',()=>room.turn(.26))
 btn('⟳','Rotate right',()=>room.turn(-.26))
 btn('+','Zoom in',()=>room.zoom(.82))
 btn('−','Zoom out',()=>room.zoom(1.22))
 if(host.requestFullscreen){
  const f=btn('⛶','Full screen',()=>document.fullscreenElement?document.exitFullscreen():host.requestFullscreen().catch(()=>{}))
  document.addEventListener('fullscreenchange',()=>{
   const on=document.fullscreenElement===host
   f.setAttribute('aria-label',on?'Exit full screen':'Full screen');f.title=f.getAttribute('aria-label')
  })
 }
 host.append(bar)
}
// A sample slide with small text, so the view from the back row means something.
// Our logo as a small sign: one per room, on something that belongs there.
const logo=(g,x,y,s,ground=true)=>{
 const k=s/64
 if(ground){g.fillStyle='#1255a8';g.fillRect(x,y,s,s)}
 // Same drawing as logo.svg. On blue it shrinks to leave a margin.
 const z=ground?k*.68:k,ox=x+(ground?10.2*k:0),oy=y+(ground?10*k:0)
 g.strokeStyle=g.fillStyle='#ffffff';g.lineWidth=7*z;g.lineCap='round'
 for(const [r,left,right] of [[23.5,8,15],[12,20,25]]){g.beginPath();g.moveTo(ox+(32-r)*z,oy+left*z);g.lineTo(ox+(32-r)*z,oy+32.5*z);g.arc(ox+32*z,oy+32.5*z,r*z,Math.PI,0,true);g.lineTo(ox+(32+r)*z,oy+right*z);g.stroke()}
 g.beginPath();g.arc(ox+32*z,oy+32.5*z,4.5*z,0,7);g.fill()
}
export function sign(size){
 const c=document.createElement('canvas');c.width=c.height=256
 logo(c.getContext('2d'),0,0,256)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshStandardMaterial({map,roughness:.7}))
}
export function slide(kind,ratio){
 const c=document.createElement('canvas'),h=1024,w=c.width=Math.round(h*ratio)
 c.height=h
 const g=c.getContext('2d'),font=(px,weight=600)=>g.font=weight+' '+px+'px Inter,Arial,sans-serif'
 g.fillStyle=kind==='sheet'?'#ffffff':'#1255a8';g.fillRect(0,0,w,h)
 const u=w/16
 if(kind==='title'){
  g.fillStyle='#ffffff';font(118,700);g.fillText('Opening Keynote',u,h*.46)
  g.fillStyle='#8fd0ff';font(56);g.fillText('Welcome and program overview',u,h*.58)
  g.fillStyle='#56a9e8';g.fillRect(u,h*.66,u*3,12)
  logo(g,u*.72,h*.78,110,false)
 }else if(kind==='chart'){
  g.fillStyle='#ffffff';font(76,700);g.fillText('Attendance by Session',u,h*.15)
  g.fillStyle='#8fd0ff';font(34);g.fillText('Registered guests, sample data',u,h*.21)
  ;[214,322,256,441,598].forEach((v,i)=>{
   const x=u*(1.2+i*2.85),t=v*.98
   g.fillStyle=i===4?'#56a9e8':'#8fd0ff';g.fillRect(x,h*.86-t,u*1.8,t)
   g.fillStyle='#ffffff';font(40);g.fillText(v,x+u*.42,h*.86-t-16)
   font(30);g.fillText('Session '+(i+1),x+u*.1,h*.91)
  })
  logo(g,w-u*1.7,h*.07,92,false)
 }else{
  g.fillStyle='#1255a8';font(48,700);g.fillText('Room Budget Detail',u*.6,h*.09)
  const cols=['Item','Qty','Days','Rate','Total'],rows=['Wireless handheld','Lavalier kit','Digital mixer','Main speaker','Stage monitor','LCD projector','Fold-up screen','Confidence display','Video switcher','Recorder','Lighting fixture','Operator','Setup crew']
  g.fillStyle='#eff7ff';g.fillRect(u*.5,h*.13,w-u,h*.06)
  const xs=[.7,6.2,8.2,10.2,12.6]
  g.fillStyle='#1255a8';font(30,700);cols.forEach((t,i)=>g.fillText(t,u*xs[i],h*.17))
  font(28,500)
  rows.forEach((t,i)=>{
   const y=h*(.235+i*.056),q=1+i*3%5,d=1+i%3,rate=45+i*37
   g.fillStyle='#1b2430';[t,q,d,'$'+rate,'$'+q*d*rate].forEach((v,j)=>g.fillText(v,u*xs[j],y))
   g.fillStyle='#d8e3ee';g.fillRect(u*.5,y+h*.014,w-u,2)
  })
 }
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 return t
}
