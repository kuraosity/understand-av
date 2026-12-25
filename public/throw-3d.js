// Projector room. Straight-line beam only: no lens curvature, brightness or keystone.
import {createRoom,shell,line,tripod,slide,toolbar,moreSettings,T} from '/room3d.js'
export function mount(root,refresh){
 const probe=document.createElement('canvas')
 if(!(probe.getContext('webgl2')))throw Error('WebGL unavailable')
 root.className='projection-room'
 const slider=(t,i)=>'<label>'+t+' <b></b><input data-i="'+i+'" aria-label="'+t+'" type="range" min="'+[2,1,1,0][i]+'" max="'+[24,10,30,15][i]+'" step="0.5" value="'+[5,4,12,1][i]+'"></label>'
 root.innerHTML=`<p class="r3-use">A camera is standing in the projector’s light. Can you get rid of the shadow?</p>
 <div class="r3-host"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Whole room</button><button type="button">From the side</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="labgrid r3-size r3-quick">${slider('Projector height',0)}${slider('Camera moves aside',3)}</div>
 <div class="room-views challenge"><button type="button">Raise the projector until it clears</button></div>
 <details class="r3-more"><summary>More settings</summary>
 <div class="r3-facts"></div>
 <div class="labgrid r3-size">${slider('Camera from screen',2)}${slider('Image bottom',1)}</div>
 <small>Uses a 16:9 image and a camera set 6 ft (1.83 m) high on a flat floor. Straight lines only. Check the lens-shift range, mounting, and sightlines with the projector manual and your technician.</small></details>`
 const host=root.querySelector('.r3-host'),c=[...root.querySelectorAll('input')].sort((a,b)=>a.dataset.i-b.dataset.i),tabs=[...root.querySelector('[aria-label="Camera view"]').children]
 const status=root.querySelector('[role=status]'),second=root.querySelector('.r3-second'),facts=root.querySelector('.r3-facts'),trials=root.querySelectorAll('.challenge button')
 const more=moreSettings(root,refresh)
 let mode=0,framed='',last
 const r=createRoom(host,{label:'Projector and screen'})
 toolbar(host,r)
 tabs.forEach((t,i)=>t.onclick=()=>{mode=i;framed='';refresh()})
 const TALL=6,HALF=.6
 function block({w,h,b,D},[L,,p,x]){
  if(p>=D-.5)return 0
  const k=D/(D-p),top=L+(TALL-L)*k
  return Math.abs(x*k)-HALF*k>=w/2?0:Math.max(0,Math.min(h,top-b))
 }
 trials[0].onclick=()=>{
  const v=c.map(e=>+e.value)
  for(let L=v[0];L<=+c[0].max;L+=.5)if(!block({...last,b:v[1]},[L,...v.slice(1)])){c[0].value=L;refresh();return}
  c[0].value=c[0].max;refresh()
 }
 function update(ok,width,u,distance,inside){
  if(root.hidden)return
  const k=u==='ft'?1:.3048,dim=n=>Number((n*k).toFixed(1))+' '+u
  const w=width/k,D=distance/k,h=w*9/16
  c.forEach(e=>{e.previousElementSibling.textContent=dim(+e.value);e.setAttribute('aria-valuetext',dim(+e.value))})
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===mode)))
  const bad=!ok?'Check the numbers below.':w<3||w>60||D<3||D>150?'The 3D view covers images from '+dim(3)+' to '+dim(60)+' wide and distances from '+dim(3)+' to '+dim(150)+'.':''
  host.hidden=facts.hidden=!!bad
  status.style.color=''
  second.textContent=''
  if(bad){more.open=true;status.textContent=bad;return}
  const v=c.map(e=>+e.value),[L,b,p,x]=v
  last={w,h,b,D}
  const lost=block(last,v),k2=D/(D-p),behind=p>=D-.5
  const W=Math.max(w*1.7,28),depth=Math.max(D+8,30),H=Math.max(b+h+2,L+2,12)
  r.clear()
  shell(r,W,depth,H)
  r.add(new T.BoxGeometry(w+.5,h+.5,.12),r.mat('#0f1b36'),0,b+h/2,.08)
  r.add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:slide('chart',16/9),toneMapped:false}),0,b+h/2,.18,false)
  if(lost){
   // Project the camera and tripod outline from the lens and clip it to the image.
   const clip=[new T.Plane(new T.Vector3(1,0,0),w/2),new T.Plane(new T.Vector3(-1,0,0),w/2),new T.Plane(new T.Vector3(0,1,0),-b),new T.Plane(new T.Vector3(0,-1,0),b+h)]
   const shade=points=>{
    const o=new T.Shape()
    points.forEach(([X,Y],i)=>o[i?'lineTo':'moveTo']((x+X)*k2,L+(Y-L)*k2))
    r.add(new T.ShapeGeometry(o),new T.MeshBasicMaterial({color:'#0f1b36',clippingPlanes:clip,side:T.DoubleSide}),0,0,.22,false)
   }
   shade([[-.44,5.1],[.44,5.1],[.44,TALL],[-.44,TALL]]);shade([[-.8,5.4],[-.4,5.4],[-.4,6],[-.8,6]]);shade([[-.12,0],[.12,0],[.16,5.1],[-.16,5.1]])
   for(const s of [-1,1])shade([[s*1.2,0],[s*1.05,0],[s*.04,5],[s*-.1,5]])
  }
  const corners=[[-w/2,b],[w/2,b],[w/2,b+h],[-w/2,b+h]].map(([X,Y])=>[X,Y,.2]),pos=[]
  corners.forEach((q,i)=>pos.push(0,L,D,...q,...corners[(i+1)%4]))
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  r.add(g,new T.MeshBasicMaterial({color:inside?'#3f9dff':'#b4401f',transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false}),0,0,0,false)
  for(const q of corners)line(r,[[0,L,D],q],inside?'#0b5ae8':'#b4401f')
  r.add(new T.BoxGeometry(1.8,.65,1.5),r.mat('#f1f7ff'),0,L,D+.85)
  r.add(new T.CylinderGeometry(.24,.24,.3,20),r.mat('#0f1b36'),0,L,D+.02).rotation.x=Math.PI/2
  if(L>6)r.add(new T.CylinderGeometry(.08,.08,H-L,10),r.mat('#4a5a75'),0,(H+L)/2,D+.85)
  else r.add(new T.BoxGeometry(2.4,Math.max(.1,L-.35),1.8),r.mat('#4a5a75'),0,(L-.35)/2,D+.9)
  tripod(r,x,p)
  status.textContent=behind?'The camera is behind the projector.':lost?'The camera casts a shadow.':'No shadow. The whole picture shows.'
  status.style.color=lost?'#b4401f':'#0b5ae8'
  const shift=L-(b+h/2)
  second.textContent=(behind?'It can’t block the picture from there.':lost?'Raise the projector, or move the camera to one side.':'')+(inside?'':' This projector position is outside the lens range below.')
  facts.replaceChildren()
  const fact=(name,value,hint)=>{const d=document.createElement('div');for(const [tag,text] of [['span',name],['b',value],['em',hint]]){const e=document.createElement(tag);e.textContent=text;d.append(e)}facts.append(d)}
  fact('Shadow height',lost?dim(lost):'None','Measured on the image')
  fact('Throw ratio',(D/w).toFixed(2)+' : 1',inside?'Inside your lens range':'Outside your lens range')
  fact('Image height',dim(h),'Top edge at '+dim(b+h))
  fact('Lens offset',Math.abs(shift)<.05?'Centered':dim(Math.abs(shift))+(shift>0?' above center':' below center'),Math.round(Math.abs(shift)/h*100)+'% of image height. Check lens shift')
  r.canvas.setAttribute('aria-label',tabs[mode].textContent+'. '+status.textContent)
  const key=[mode,w,D].join()
  if(key===framed){r.render();return}
  framed=key
  r.orbit(mode?{az:Math.PI/2,polar:1.5,box:[W,depth,H],target:new T.Vector3(0,H*.45,depth/2)}:{az:.8,polar:1.08,box:[W,depth,H],target:new T.Vector3(0,H*.35,depth*.5)})
 }
 return {update,reset(){mode=0;framed='';more.open=false;c.forEach(e=>e.value=e.defaultValue)}}
}
