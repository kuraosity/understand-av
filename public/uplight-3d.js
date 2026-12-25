// Uplighting on one wall. Shows spacing and overlap, not measured brightness.
import {createRoom,glow,sign,toolbar,moreSettings,T} from '/room3d.js'
const COLORS={Blue:[.12,.36,1],Amber:[1,.56,.14],Magenta:[1,.16,.62],'Warm white':[1,.83,.62]}
const WALLS={'White wall':[.92,.9,.86],'Dark curtain':[.13,.13,.17]}
const HIGH=12
// Light from one floor fixture, aimed up the wall. Falls off with distance and angle.
function beam(x,y,d){
 const v=[x,y-.5,-d],r=Math.hypot(...v),aim=[0,6,-d],a=Math.hypot(...aim)
 const angle=Math.acos(Math.min(1,(v[1]*aim[1]+v[2]*aim[2])/(r*a)))
 return Math.exp(-((angle/.62)**2))*(d+.35)/r**2.1
}
export function mount(root,refresh,controls){
 if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL unavailable')
 root.className='projection-room'
 root.innerHTML=`<p class="r3-use">Add lights until the wall looks even. How few can you use?</p>
 <div class="r3-host"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Whole wall</button><button type="button">From a table</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="labgrid r3-size r3-quick">
 <label>Number of lights <b></b><input aria-label="Number of lights" type="range" min="2" max="10" step="1" value="3"></label>
 <label>Distance from the wall <b></b><input aria-label="Distance from the wall" type="range" min="0.5" max="4" step="0.25" value="1"></label></div>
 <div class="r3-choice" role="group" aria-label="Color"><span>Color</span><div class="room-views r3-colors">${Object.keys(COLORS).map(c=>'<button type="button">'+c+'</button>').join('')}</div></div>
 <div class="r3-choice" role="group" aria-label="Surface"><span>Surface</span><div class="room-views r3-walls">${Object.keys(WALLS).map(c=>'<button type="button">'+c+'</button>').join('')}</div></div>
 <div class="room-views challenge"><button type="button">Show an even wall</button></div>
 <details class="r3-more"><summary>More settings</summary>
 <p>Enter your own wall to count the fixtures.</p>
 <small>The model shows how pools of light overlap for one typical wide beam. It doesn’t measure brightness. Test two lights on your own wall before you order.</small></details>`
 const q=s=>root.querySelector(s),host=q('.r3-host'),[near,seat]=q('[aria-label="Camera view"]').children
 const [space,away]=root.querySelectorAll('.r3-quick input'),colors=[...q('.r3-colors').children],walls=[...q('.r3-walls').children]
 const status=q('[role=status]'),second=q('.r3-second'),[len,end,gap,,unit]=controls
 let color='Blue',wall='White wall',mode=0,framed='',tint=0
 moreSettings(root,refresh)
 const r=createRoom(host,{label:'Reception wall with uplights'})
 toolbar(host,r)
 r.scene.background=new T.Color('#0f1b36')
 const feet=()=>unit.value==='m'?3.28084:1
 function paint(xs,L,d){
  const c=document.createElement('canvas'),w=c.width=384,h=c.height=160,g=c.getContext('2d'),img=g.createImageData(w,h)
  const rgb=COLORS[color],paintColor=WALLS[wall],cloth=wall==='Dark curtain'
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=(i+.5)/w*L-L/2,y=(1-(j+.5)/h)*HIGH
   let e=0
   for(const f of xs)if(Math.abs(x-f)<13)e+=beam(x-f,y,d)
   const lit=1-Math.exp(-e*11),fold=cloth?.72+.28*Math.sin(x*7.5):1,k=(j*w+i)*4
   // Deep color where light is soft, paler where it is strongest.
   for(let n=0;n<3;n++)img.data[k+n]=255*Math.min(1,paintColor[n]*fold*(.03+lit*(rgb[n]*1.15+(1-rgb[n])*lit**8*.22)))**(1/2.2)
   img.data[k+3]=255
  }
  g.putImageData(img,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return map
 }
 // How dark the gaps are compared with the lights beside them, about 6 ft up.
 function even(xs,d){
  if(xs.length<2)return 1
  // Compare each midpoint with the dimmer of its two lights and keep the worst pair.
  const at=x=>xs.reduce((e,f)=>e+beam(x-f,6,d),0)
  return Math.min(...xs.slice(1).map((x,i)=>at((x+xs[i])/2)/Math.min(at(x),at(xs[i]))))
 }
 function layout(){
  const k=feet(),L=Math.max(4,len.valueAsNumber*k),off=Math.max(0,Math.min(L/2,end.valueAsNumber*k)),span=L-2*off,step=Math.max(.5,gap.valueAsNumber*k)
  const gaps=Math.ceil(span/step-1e-10)
  if(L>200||gaps>60)return null
  return {L,span,xs:Array.from({length:gaps+1},(_,i)=>-L/2+off+(gaps?i*span/gaps:span/2))}
 }
 function build(L,xs,d){
  r.clear()
  const m=r.mat
  r.sky.intensity=.55;r.sun.intensity=.35
  r.light(L,16,HIGH)
  const face=new T.MeshBasicMaterial({map:paint(xs,L,d),toneMapped:false})
  r.add(new T.PlaneGeometry(L,HIGH),face,0,HIGH/2,0,false)
  r.add(new T.BoxGeometry(L+.6,.35,.6),m('#0f1b36'),0,HIGH+.17,-.2,false)
  for(const k of [-1,1])r.add(new T.BoxGeometry(.3,HIGH,.6),m('#0f1b36'),k*(L/2+.15),HIGH/2,-.2,false)
  const floor=r.add(new T.BoxGeometry(L+14,.4,24),m('#0f1b36',{roughness:.6}),0,-.2,11.6)
  floor.castShadow=false
  const rgb=COLORS[color],tone=new T.Color(...rgb)
  for(const x of xs){
   const can=r.add(new T.BoxGeometry(.62,.5,.62),m('#0f1b36',{roughness:.5}),x,.27,d);can.rotation.x=-.12
   const lens=r.add(new T.CylinderGeometry(.22,.22,.04,20),new T.MeshBasicMaterial({color:tone.clone().lerp(new T.Color('#ffffff'),.45),toneMapped:false}),x,.54,d-.02,false);lens.rotation.x=-.12
   glow(r,5,4.5,tone,x,.03,d+.2,.3)
  }
  // A road case waits at the side.
  const cx=L/2-2.6,badge=sign(1)
  r.add(new T.BoxGeometry(3.4,2.3,2),m('#4a5a75',{roughness:.6}),cx,1.45,7)
  for(const y of [.32,2.6])r.add(new T.BoxGeometry(3.5,.12,2.1),m('#dae5f3',{roughness:.4}),cx,y,7)
  badge.position.set(cx,1.5,8.02);r.world.add(badge)
  // Two cocktail tables give the wall a sense of size.
  for(const x of [-L*.24,L*.2]){
   r.add(new T.CylinderGeometry(1.25,1.25,.12,40),m('#ffffff'),x,3.5,8.5)
   r.add(new T.CylinderGeometry(.09,.09,3.4,16),m('#7488a6'),x,1.75,8.5)
   r.add(new T.CylinderGeometry(.9,.95,.1,32),m('#4a5a75'),x,.05,8.5)
   for(const [a,b,h] of [[-.25,.1,.4],[.18,-.15,.55],[.25,.3,.3]]){
    r.add(new T.CylinderGeometry(.11,.11,h,16),m('#fff4dc'),x+a,3.56+h/2,8.5+b)
    r.add(new T.SphereGeometry(.05,10,8),new T.MeshBasicMaterial({color:'#ffd27a',toneMapped:false}),x+a,3.64+h,8.5+b,false)
   }
  }
 }
 const mark=()=>{
  colors.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===color)))
  walls.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===wall)))
  near.setAttribute('aria-pressed',String(!mode));seat.setAttribute('aria-pressed',String(!!mode))
 }
 colors.forEach(b=>b.onclick=()=>{color=b.textContent;refresh()})
 walls.forEach(b=>b.onclick=()=>{wall=b.textContent;refresh()})
 near.onclick=()=>{mode=0;framed='';refresh()}
 seat.onclick=()=>{mode=1;framed='';refresh()}
 // Round the gap up so the count matches the slider.
 const setCount=n=>{const span=Math.max(.01,len.valueAsNumber-2*end.valueAsNumber);gap.value=Math.ceil(span/(n-1)*100-1e-6)/100}
 space.oninput=e=>{e.stopPropagation();setCount(+space.value);refresh()}
 away.oninput=e=>{e.stopPropagation();refresh()}
 q('.challenge button').onclick=()=>{wall='White wall';away.value=1;for(let n=2;n<=40;n++){setCount(n);const v=layout();if(!v||even(v.xs,1)>=.6)break}refresh()}
 function update(ok){
  if(root.hidden)return
  mark()
  if(!ok||end.valueAsNumber*2>len.valueAsNumber){status.textContent='Check the wall size.';second.textContent='The end spaces must fit inside the wall length.';status.style.color='#b4401f';return}
  const d=+away.value,plan=layout()
  if(!plan){status.textContent='This wall is too long to draw.';second.textContent='The fixture count in More settings still works. Try one section at a time.';status.style.color='#b4401f';return}
  const {L,xs}=plan,actual=xs.length>1?xs[1]-xs[0]:0,score=even(xs,d),n=xs.length+(xs.length===1?' light':' lights')
  const show=ft=>unit.value==='m'?(ft/3.28084).toFixed(1)+' m':Number(ft.toFixed(1))+' ft'
  space.value=xs.length;space.previousElementSibling.textContent=String(xs.length)
  away.previousElementSibling.textContent=show(d)
  space.setAttribute('aria-valuetext',space.previousElementSibling.textContent);away.setAttribute('aria-valuetext',away.previousElementSibling.textContent)
  build(L,xs,d)
  const good=score>=.6
  status.textContent=xs.length<2?'One light makes one pool of color.':score>=.85?n+' make a smooth wash.':good?n+' make soft, even pools.':score>=.4?n+' leave dim stripes.':n+' leave dark gaps.'
  second.textContent=wall==='Dark curtain'?'A dark surface soaks up most of the light. More lights help less than a lighter surface.'
   :d<.75?'So close to the wall, the light is brightest near the floor and fades fast.'
   :good?'The lights sit '+show(actual)+' apart. Take one away to see when it breaks up.':'The lights sit '+show(actual)+' apart. Add a light, or move them farther from the wall.'
  status.style.color=good?'#0b5ae8':'#b4401f'
  r.canvas.setAttribute('aria-label',(mode?'View from a table. ':'Whole wall. ')+status.textContent+' '+color+' light on a '+wall.toLowerCase()+'.')
  const key=mode+':'+L
  if(key===framed){r.render();return}
  framed=key
  if(mode)r.sit([L*.2+2.6,4.6,14.5],[-L*.05,4.6,0])
  else r.orbit({az:.28,polar:1.36,box:[L,9,5],target:new T.Vector3(0,4.6,3)})
 }
 // Open with visible gaps, so there is something to fix.
 setCount(3)
 return {update,reset(){color='Blue';wall='White wall';mode=0;framed='';away.value=1;q('.r3-more').open=false},start:()=>setCount(3)}
}
