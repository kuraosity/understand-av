// Speaker aim room. Nominal angles and distance only: no reflections or loudness prediction.
import {createRoom,shell,seating,chairs,line,sign,toolbar,moreSettings,T,EYE} from '/room3d.js'
const D=64,W=64,H=20,deg=Math.PI/180
const seats=seating(W,8,D,{limit:18}).flat(),FRONT=8
const colors={in:'#0b5ae8',edge:'#7ccaff',out:'#7488a6'}
const loss=[[3,'#0b5ae8','0 to 3 dB'],[6,'#3f9dff','3 to 6 dB'],[12,'#7ccaff','6 to 12 dB'],[Infinity,'#b4401f','Over 12 dB']]

export function mount(root,sliders){
 const probe=document.createElement('canvas')
 if(!(probe.getContext('webgl2')))throw Error('WebGL unavailable')
 root.className='projection-room'
 const range=(label,min,max,step,v,i)=>'<label>'+label+' <b></b><input data-i="'+i+'" aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>'
 root.innerHTML=`<p class="r3-use">Sound spreads from a speaker like light from a flashlight. Tilt it down and watch which seats it reaches.</p>
 <div class="r3-host"></div>
 <div class="r3-legend" aria-label="Seat colors"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Whole room</button><button type="button">From the side</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="labgrid r3-size r3-quick">${range('Tilt down',0,45,1,0,1)}
 <div class="r3-choice" role="group" aria-label="Speaker width"><span>Speaker width</span><div class="pa-compare"><button type="button">Narrow (60°)</button><button type="button">Wide (90°)</button></div></div></div>
 <div class="room-views challenge"><button type="button" class="r3-aim">Aim for the most seats</button><button type="button" class="r3-two" aria-pressed="false">Add a second speaker</button><button type="button" class="r3-play">Send a sound</button></div>
 <details class="r3-more"><summary>More settings</summary>
 <p>Tap a chair to check that seat, or set its distance below.</p>
 <div class="r3-facts"></div>
 <div class="room-views" role="group" aria-label="Color the seats by"><button type="button">Color by coverage</button><button type="button">Color by distance loss</button></div>
 <div class="labgrid r3-size">${range('Speaker height',5,18,.5,10,0)}${range('Vertical coverage',20,90,5,40,2)}</div>
 <small>Coverage uses the speaker’s published angle, where high frequencies have usually dropped by about 6 dB. Sound continues past that edge. Distance loss assumes one small source outdoors, at 6 dB per doubling. Rooms, subwoofers, and line arrays behave differently. This cannot predict loudness, clarity, or safe levels, and it does not cover rigging.</small></details>`
 const host=root.querySelector('.r3-host'),extra=[...root.querySelectorAll('input')].sort((a,b)=>a.dataset.i-b.dataset.i)
 const views=root.querySelector('[aria-label="Camera view"]'),tints=root.querySelector('[aria-label="Color the seats by"]'),tabs=[...views.children],modes=[...tints.children]
 const presets=[...root.querySelectorAll('.pa-compare button')],status=root.querySelector('[role=status]'),second=root.querySelector('.r3-second')
 const facts=root.querySelector('.r3-facts'),legend=root.querySelector('.r3-legend')
 let mode=0,tint=0,side=1,values,framed='',picked=false,two=false
 // One speaker stands at center. Two stand at either side of the stage.
 const spots=()=>two?[-15,15]:[0]
 const more=moreSettings(root,()=>draw())
 const r=createRoom(host,{label:'Speaker and seats',onpick:p=>{if(!p)return;picked=true;side=Math.sign(p.x)||1;sliders[0].value=p.z;change(1,Math.abs(p.x))}})
 toolbar(host,r)
 function change(i,x){sliders[i].value=x;sliders[i].dispatchEvent(new Event('input',{bubbles:true}))}
 tabs.forEach((t,i)=>t.onclick=()=>{mode=i;framed='';draw()})
 modes.forEach((t,i)=>t.onclick=()=>{tint=i;draw()})
 presets.forEach((t,i)=>t.onclick=()=>change(2,i?90:60))
 const count=(cover,tilt)=>seats.filter(s=>test(s.x,s.z,cover,tilt).state!=='out').length
 function bestTilt(cover){
  let best=[-1,0]
  for(let t=0;t<=45;t++){const n=count(cover,t);if(n>best[0])best=[n,t]}
  return best
 }
 root.querySelector('.r3-aim').onclick=()=>{
  extra[1].value=bestTilt(values[2])[1]
  extra[1].dispatchEvent(new Event('input',{bubbles:true}))
 }
 function test(x,z,cover,tilt=+extra[1].value){
  const high=+extra[0].value,vert=+extra[2].value
  let best
  for(const at of spots()){
   const flat=Math.hypot(x-at,z),across=Math.atan2(Math.abs(x-at),z)/deg,down=Math.atan2(high-EYE,flat)/deg-tilt
   const m=Math.max(across/(cover/2),Math.abs(down)/(vert/2))
   if(!best||m<best.m)best={m,at,across,down,state:Math.abs(m-1)<.004?'edge':m<1?'in':'out',dist:Math.hypot(flat,high-EYE)}
  }
  return best
 }
 // A pulse that grows inside the coverage angle, dimming with distance.
 const pulse=new T.Group()
 r.scene.add(pulse)
 function send(){
  const cover=values[2]/2*deg,vert=+extra[2].value/2*deg,tilt=+extra[1].value*deg,n=24,m=10,pos=[],index=[]
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const az=-cover+2*cover*i/n,el=tilt-vert+2*vert*j/m
   pos.push(Math.sin(az)*Math.cos(el),-Math.sin(el),Math.cos(az)*Math.cos(el))
   if(i<n&&j<m){const a=j*(n+1)+i;index.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(index)
  pulse.children.forEach(w=>{w.geometry.dispose();w.material.dispose()});pulse.clear()
  for(const at of spots())for(let k=0;k<3;k++){
   const w=new T.Mesh(g,new T.MeshBasicMaterial({color:'#3f9dff',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}))
   w.position.set(at,+extra[0].value,.9);w.userData.lag=k*.16;pulse.add(w)
  }
  pulse.visible=true
  r.play(t=>{
   for(const w of pulse.children){const k=(t-w.userData.lag)/.68,on=k>0&&k<1;w.visible=on;if(on){w.scale.setScalar(1+k*66);w.material.opacity=.6*(1-k)**1.2}}
   if(t===1)pulse.visible=false
  },3200)
 }
 root.querySelector('.r3-play').onclick=send
 const pair=root.querySelector('.r3-two')
 pair.onclick=()=>{two=!two;draw();send()}
 let first=true
 function draw(){
  if(root.hidden||!values)return
  const [a,b,cover]=values,x=side*b,[high,tilt,vert]=extra.map(e=>+e.value)
  extra.forEach((e,i)=>{const v=e.value+(i?'°':' ft');e.previousElementSibling.textContent=v;e.setAttribute('aria-valuetext',v)})
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===mode)))
  modes.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===tint)))
  const ref=test(0,FRONT,cover).dist,db=d=>20*Math.log10(d/ref)
  const you=test(x,a,cover),drop=db(you.dist),hit=s=>test(s.x,s.z,cover).state
  r.clear()
  shell(r,W,D,H,'#f1f7ff')
  r.add(new T.BoxGeometry(30,1.2,4.5),r.mat('#0f1b36',{roughness:.45}),0,.6,2.25)
  r.add(new T.BoxGeometry(30,.08,.06),new T.MeshBasicMaterial({color:'#7ccaff',toneMapped:false}),0,1.14,4.53,false)
  const badge=sign(.8);badge.position.set(9,.58,4.52);r.world.add(badge)
  for(const at of spots()){
  // Cabinet on a stand, tilted around its own center.
  r.add(new T.CylinderGeometry(.13,.13,high-1.2,10),r.mat('#0f1b36'),at,(high+1.2)/2-.6,.9)
  const box=new T.Group();box.position.set(at,high,.9);box.rotation.x=tilt*deg;r.world.add(box)
  const part=(g,c,y,z)=>{const m=new T.Mesh(g,r.mat(c));m.position.set(0,y,z);m.castShadow=true;box.add(m);return m}
  part(new T.BoxGeometry(1.5,2.5,1.3),'#0f1b36',0,0)
  part(new T.CylinderGeometry(.58,.5,.08,28),'#4a5a75',-.45,.67).rotation.x=Math.PI/2
  part(new T.BoxGeometry(1,.55,.08),'#4a5a75',.72,.67)
  // The wedge follows the entered horizontal and vertical angles and stops at the room.
  const point=(az,el)=>{
   const dir=[Math.sin(az)*Math.cos(el),-Math.sin(el),Math.cos(az)*Math.cos(el)]
   let t=90
   if(dir[1]<0)t=Math.min(t,(high-.1)/-dir[1]);else if(dir[1]>0)t=Math.min(t,(H-high)/dir[1])
   if(dir[2]>1e-6)t=Math.min(t,(D-.1)/dir[2])
   if(Math.abs(dir[0])>1e-6)t=Math.min(t,(W/2-.1-Math.sign(dir[0])*at)/Math.abs(dir[0]))
   return [at+dir[0]*t,high+dir[1]*t,.9*(1-t/90)+dir[2]*t]
  }
  const n=18,ring=[],h2=cover/2*deg,lo=(tilt-vert/2)*deg,hi=Math.min(89*deg,(tilt+vert/2)*deg)
  for(let i=0;i<=n;i++)ring.push(point(-h2+2*h2*i/n,lo))
  for(let i=1;i<=8;i++)ring.push(point(h2,lo+(hi-lo)*i/8))
  for(let i=1;i<=n;i++)ring.push(point(h2-2*h2*i/n,hi))
  for(let i=1;i<=8;i++)ring.push(point(-h2,hi+(lo-hi)*i/8))
  const pos=[]
  for(let i=0;i<ring.length-1;i++)pos.push(at,high,.9,...ring[i],...ring[i+1])
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  r.add(g,new T.MeshBasicMaterial({color:'#3f9dff',transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false}),0,0,0,false)
  line(r,ring,'#0b5ae8')
  for(const i of [0,n,n+8,2*n+8])line(r,[[at,high,.9],ring[i]],'#0b5ae8')
  line(r,[[at,high,.9],point(0,tilt*deg)],'#0b5ae8',true)
  }
  const mine=seats.find(s=>s.x===x&&s.z===a)
  chairs(r,seats,s=>s===mine&&(picked||more.open)?'#0f1b36':tint?loss.find(l=>db(test(s.x,s.z,cover).dist)<=l[0])[1]:colors[hit(s)])
  if(picked||more.open){
  line(r,[[you.at,high,.9],[x,EYE,a]],'#b4401f')
  const spot=r.add(new T.RingGeometry(1.15,1.5,36),new T.MeshBasicMaterial({color:'#0f1b36',side:T.DoubleSide}),x,.08,a,false)
  spot.rotation.x=-Math.PI/2
  }
  const covered=seats.filter(s=>hit(s)!=='out').length,missed=seats.length-covered
  status.textContent=covered+' of '+seats.length+' seats are covered.'
  status.style.color=missed/seats.length>.1?'#b4401f':'#0b5ae8'
  const share=covered/seats.length
  second.textContent=(picked?you.state==='out'?'This seat is not covered. ':'This seat is covered. ':'')+(bestTilt(cover)[0]>covered?'A different tilt would reach more.':share<.9&&!two?'That’s the best one speaker can do here. Add a second one.':share<.9&&cover<90?'That’s the best this pair can do. Try the wide speakers.':share<.9?'A few seats are still missed. Larger rooms use more speakers farther back.':'That’s nearly the whole room.')
  facts.replaceChildren()
  const fact=(name,value,hint)=>{const d=document.createElement('div');for(const [tag,text] of [['span',name],['b',value],['em',hint]]){const e=document.createElement(tag);e.textContent=text;d.append(e)}facts.append(d)}
  fact('Chosen seat',{in:'Covered',edge:'At the edge',out:'Not covered'}[you.state],a+' ft back, '+b+' ft to the side')
  fact('Side to side',you.across.toFixed(1)+'° off axis','Limit is '+cover/2+'°')
  fact('Up and down',Math.abs(you.down).toFixed(1)+'° '+(you.down>0?'below':'above')+' aim','Limit is '+vert/2+'°')
  fact('Distance loss',(Math.abs(drop)<.05?'0':(drop>0?'−':'+')+Math.abs(drop).toFixed(1))+' dB','Compared with front row center')
  presets.forEach((t,i)=>t.setAttribute('aria-pressed',String(cover===(i?90:60))))
  pair.setAttribute('aria-pressed',String(two))
  if(first){first=false;setTimeout(send,700)}
  const key=tint?loss.map(([lim,c,t],i)=>[c,t]):[[colors.in,'Covered'],[colors.edge,'At the edge'],[colors.out,'Not covered']].filter(([c])=>c!==colors.edge||seats.some(s=>hit(s)==='edge'))
  legend.replaceChildren(...key.map(([c,t])=>{const s=document.createElement('span'),i=document.createElement('i');i.style.background=c;s.append(i,t);return s}))
  r.canvas.setAttribute('aria-label',tabs[mode].textContent+'. Seat '+a+' ft forward and '+b+' ft to the '+(side<0?'left':'right')+'. '+second.textContent)
  const view=String(mode)
  if(view===framed){r.render();return}
  framed=view
  r.orbit([{az:.75,polar:1.02,box:[W,D,H],target:new T.Vector3(0,5,32)},{az:Math.PI/2,polar:1.45,box:[W,D,H],target:new T.Vector3(0,9,32)}][mode])
 }
 return {update(a,b,c){values=[a,b,c];draw()},reset(){side=1;mode=tint=0;framed='';picked=two=false;more.open=false;extra.forEach(e=>e.value=e.defaultValue)}}
}
