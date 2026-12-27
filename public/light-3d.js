// Stage lighting room. Shows direction and shadow, not measured light levels.
import {createRoom,line,toolbar,moreSettings,T} from '/room3d.js'
import {arcs,dot,weight,follow} from '/logo.js'
const deg=Math.PI/180
// Beams fade out toward the stage.
function fade(){
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=4;c.height=128
 const s=g.createLinearGradient(0,0,0,128);s.addColorStop(0,'#ffffff');s.addColorStop(.35,'#4a5a75');s.addColorStop(1,'#0f1b36')
 g.fillStyle=s;g.fillRect(0,0,4,128)
 return new T.CanvasTexture(c)
}
export function mount(root,refresh){
 if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL unavailable')
 root.className='projection-room'
 root.innerHTML=`<p class="r3-use">Turn each light on and off. Can you light the front and keep the lectern from fading into the curtain?</p>
 <div class="r3-host"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Close-up</button><button type="button">Whole stage</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="r3-choice" role="group" aria-label="Lights"><span>Lights</span><div class="room-views r3-lamps"><button type="button">Front</button><button type="button">Side</button><button type="button">Back</button></div></div>
 <div class="labgrid r3-size r3-quick"><label>Height of the front light <b></b><input aria-label="Height of the front light" type="range" min="5" max="80" step="5" value="75"></label></div>
 <div class="room-views challenge"><button type="button">Show a balanced setup</button></div>
 <details class="r3-more"><summary>More settings</summary>
 <p>Use this list on site. Stand at each position and mark what you see.</p>
 <small>The model shows where light and shadow fall. It doesn’t measure brightness, beam size, or color. Fixture placement and hanging need a qualified crew.</small></details>`
 const q=s=>root.querySelector(s),host=q('.r3-host'),[near,far]=q('[aria-label="Camera view"]').children,lamps=[...q('.r3-lamps').children],angle=q('input'),status=q('[role=status]'),second=q('.r3-second')
 let on=[true,false,false],mode=0,framed=''
 moreSettings(root,refresh)
 const r=createRoom(host,{label:'Lectern under stage lights'})
 toolbar(host,r)
 r.scene.background=new T.Color('#0f1b36')
 r.sun.intensity=0;r.sun.castShadow=false
 r.sky.color.set('#7ccaff');r.sky.groundColor.set('#0f1b36');r.sky.intensity=.7
 const X=-1,Z=11,MID=3.4
 const make=(color,power)=>{
  const l=new T.DirectionalLight(color,power)
  l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0004;l.shadow.normalBias=.012;l.shadow.radius=2
  const c=l.shadow.camera;c.left=c.bottom=-6;c.right=c.top=6;c.near=1;c.far=60;c.updateProjectionMatrix()
  l.target.position.set(X,MID,Z)
  r.scene.add(l,l.target)
  return l
 }
 const front=[make('#fff1dc',7.4),make('#fff1dc',5)],side=make('#f1f7ff',7),back=[make('#f1f7ff',4.6),make('#f1f7ff',4.6)]
 const groups=[front,[side],back]
 function place(l,yaw,height,d=22){const e=height*deg;l.position.set(X+Math.sin(yaw*deg)*Math.cos(e)*d,MID+Math.sin(e)*d,Z+Math.cos(yaw*deg)*Math.cos(e)*d)}
 function build(){
  r.clear()
  const m=r.mat
  // Stage, curtain and floor stay dark so the light does the work.
  r.add(new T.BoxGeometry(34,1,18),m('#0f1b36',{roughness:.42}),0,.5,9)
  r.add(new T.BoxGeometry(34,.07,.06),new T.MeshBasicMaterial({color:'#7ccaff',toneMapped:false}),0,.95,18.03,false)
  r.add(new T.PlaneGeometry(90,60),m('#0f1b36'),0,0,30,false).rotation.x=-Math.PI/2
  for(let i=0;i<50;i++)r.add(new T.CylinderGeometry(.46,.5,17,14),m('#0b5ae8',{roughness:.95}),-16.6+i*.68,9.5,i%2?.62:.82,false)
  // The top overhangs the front panel, so steep light leaves a shadow on the logo.
  const box=(w,h,d,c,x,y,z,o={})=>r.add(new T.BoxGeometry(w,h,d),m(c,{roughness:.6,...o}),X+x,y,Z+z)
  const wood='#4a5a75',metal='#dae5f3'
  box(2.7,.22,1.7,wood,0,1.11,0);box(2.1,3.1,1.1,wood,0,2.75,0)
  for(const k of [-1,1])box(.14,3.1,.14,'#4a5a75',k*1.02,2.75,.56)
  const top=box(3,.16,2.2,wood,0,4.42,.12);top.rotation.x=.2
  const lip=box(3,.1,.1,'#4a5a75',0,4.28,1.2);lip.rotation.x=.2
  // Raised logo
  const K=.0285,at=m(metal,{roughness:.6}),LY=3.5
  const place=(g,x,y)=>r.add(g,at,X+(x-32)*K,LY-y*K+.02,Z+.6)
  for(const d of arcs){
   // A straight rod, bent to follow the line.
   const {length,at:along}=follow(d),g=new T.CapsuleGeometry(weight/2,length,5,12,64),v=g.attributes.position
   for(let i=0;i<v.count;i++){const p=along(length/2-v.getY(i)),x=v.getX(i);v.setXY(i,p.x-32+p.dy*x,-(p.y-p.dx*x))}
   g.computeVertexNormals();g.scale(K,K,K)
   place(g,32,0)
  }
  place(new T.SphereGeometry(dot[2]*K,20,14),dot[0],dot[1])
  // Gooseneck microphone and a small screen on the reading surface
  const stem=(a,b,rad)=>{const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p),o=r.add(new T.CylinderGeometry(rad,rad,v.length(),12),m('#7488a6'),X+p.x+v.x/2,p.y+v.y/2,Z+p.z+v.z/2);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())}
  stem([.85,4.5,.2],[.8,5.4,.05],.035);stem([.8,5.4,.05],[.62,5.75,-.3],.03)
  const head=r.add(new T.CapsuleGeometry(.085,.22,6,16),m('#0f1b36'),X+.57,5.84,Z-.4);head.rotation.x=-.8
  const pad=box(1.1,.75,.06,'#0f1b36',-.5,4.95,-.35);pad.rotation.x=-.35
  // Floor monitor and cable
  // The grille leans back and faces the person at the lectern, so the audience sees the plain side.
  const wedge=box(1.9,1.15,1.3,'#7488a6',3,1.58,1.5),corner=wedge.geometry.attributes.position;wedge.rotation.y=.78
  for(let i=0;i<corner.count;i++)if(corner.getY(i)>0&&corner.getZ(i)<0)corner.setY(i,-.35)
  wedge.geometry.computeVertexNormals()
  const grille=r.add(new T.PlaneGeometry(1.7,1.4),m('#0f1b36'),0,0,0);grille.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(0,.815,-.58));grille.position.set(0,.125,-.012);wedge.add(grille)
  // Fixtures and soft beams, drawn only for lights that are on.
  if(mode){
   groups.forEach((g,i)=>g.forEach(l=>{
    const p=l.position.clone(),to=new T.Vector3(X,MID,Z),v=to.clone().sub(p),len=v.length(),dir=v.clone().normalize(),turn=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),dir)
    const can=r.add(new T.CylinderGeometry(.5,.62,1.5,20),new T.MeshBasicMaterial({color:on[i]?'#7488a6':'#4a5a75'}),...p.clone().addScaledVector(dir,-.7).toArray(),false);can.quaternion.copy(turn)
    if(!on[i])return
    const beam=r.add(new T.CylinderGeometry(.5,2.6,len,32,1,true),new T.MeshBasicMaterial({color:i===2?'#7ccaff':'#7ccaff',alphaMap:fade(),transparent:true,opacity:.34,blending:2,side:T.DoubleSide,depthWrite:false,toneMapped:false}),...p.clone().addScaledVector(v,.5).toArray(),false);beam.quaternion.copy(turn)
   }))
  }
 }
 lamps.forEach((b,i)=>b.onclick=()=>{on[i]=!on[i];update()})
 near.onclick=()=>{mode=0;framed='';update()}
 far.onclick=()=>{mode=1;framed='';update()}
 angle.oninput=()=>update()
 q('.challenge button').onclick=()=>{on=[true,false,true];angle.value=40;update()}
 function update(){
  if(root.hidden)return
  const h=+angle.value
  place(front[0],-32,h);place(front[1],32,h);place(side,88,18);place(back[0],150,48);place(back[1],-150,48)
  groups.forEach((g,i)=>g.forEach(l=>{l.visible=on[i]}))
  lamps.forEach((b,i)=>b.setAttribute('aria-pressed',String(on[i])))
  near.setAttribute('aria-pressed',String(!mode));far.setAttribute('aria-pressed',String(!!mode))
  angle.previousElementSibling.textContent=h+'°';angle.setAttribute('aria-valuetext',h+' degrees');angle.disabled=!on[0]
  build()
  const [f,s,k]=on
  let good=false
  const say=!f&&!s&&!k?['The stage is dark.','Start with the front light.']
   :!f&&!s?['You can only see an outline.','Back light separates the lectern from the curtain. It can’t light the front.']
   :!f?['Only one side is lit.','Side light shows shape. Add front light so everyone can read the logo.']
   :h>=60?['The top casts a shadow over the logo.','The front light is too steep. It would shade a speaker’s eyes too. Lower it.']
   :h<=20?['The light is so low that it hits the curtain.','It would also shine in a speaker’s eyes. Raise it.']
   :!k?['The front is clear, but the dark edges fade into the curtain.','Add back light to separate them.']
   :(good=true,['The front is clear, and the lectern stands out.','Check it again on camera and from both sides of the room.'])
  status.textContent=say[0];second.textContent=say[1];status.style.color=good?'#0b5ae8':'#b4401f'
  r.canvas.setAttribute('aria-label',(mode?'Whole stage. ':'Close-up. ')+say[0])
  const key=String(mode)
  if(key===framed){r.render();return}
  framed=key
  r.orbit(mode?{az:.75,polar:1.28,box:[30,22,17],target:new T.Vector3(-1,7,12)}:{az:.42,polar:1.4,dist:11.5,target:new T.Vector3(X+.5,3.25,Z)})
 }
 return {update,reset(){on=[true,false,false];mode=0;framed='';angle.value=75;q('.r3-more').open=false}}
}
