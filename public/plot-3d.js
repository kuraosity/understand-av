// Stage plot room. Teaches stage directions and matching labels. Not to scale.
import {createRoom,chairs,slide,glow,toolbar,moreSettings,T} from '/room3d.js'
const TOP=1.5,W=34,D=16
const SPOTS=[[-12.6,9.6],[-4.6,14],[12.6,9.6],[0,3.6]]
const NAMES=['stage right','downstage','stage left','upstage']
const WHY=['Stage right is on the performer’s right, which is the audience’s left.','Downstage is the edge closest to the audience.','Stage left is on the performer’s left, which is the audience’s right.','Upstage is the back, farthest from the audience.']
export function mount(root,refresh,controls){
 if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL unavailable')
 root.className='projection-room'
 root.innerHTML=`<p class="r3-use">Stage left and right belong to the performer, not the audience. Switch views, then find each mark.</p>
 <div class="r3-host"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">From the audience</button><button type="button">From the stage</button><button type="button">From above</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="r3-choice r3-quiz" role="group"><span></span><div class="room-views">${[1,2,3,4].map(n=>'<button type="button" aria-label="Mark '+n+'">'+n+'</button>').join('')}</div></div>
 <div class="r3-choice" role="group" aria-label="Setup"><span>Setup</span><div class="room-views r3-setup"><button type="button">Panel</button><button type="button">Keynote</button></div></div>
 <details class="r3-more"><summary>More settings</summary>
 <p>Move the moderator and compare the flat drawing.</p>
 <small>Positions are examples. Measure your own stage and mark stairs, power, and exits on the drawing.</small></details>`
 const q=s=>root.querySelector(s),host=q('.r3-host'),views=[...q('[aria-label="Camera view"]').children],setup=[...q('.r3-setup').children],marks=[...q('.r3-quiz .room-views').children]
 const status=q('[role=status]'),second=q('.r3-second'),ask=q('.r3-quiz>span'),[who,kind,moderator]=controls
 let mode=0,framed='',turn=2,reply=null
 moreSettings(root,refresh)
 const r=createRoom(host,{label:'Conference stage'})
 toolbar(host,r)
 r.scene.background=new T.Color('#eff7ff')
 r.sky.intensity=1.25;r.sun.intensity=2.4
 // Flat label on the stage floor, turned to face the current view.
 function label(text,x,z,size,{color='#1b2430',plate}={}){
  const c=document.createElement('canvas'),g=c.getContext('2d'),font='700 88px Inter,Arial,sans-serif'
  g.font=font;const w=c.width=plate?128:Math.ceil(g.measureText(text).width)+24;c.height=128
  if(plate){g.fillStyle=plate;g.beginPath();g.arc(64,64,62,0,7);g.fill()}
  g.font=font;g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,69)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const o=r.add(new T.PlaneGeometry(size*w/128,size),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}),x,TOP+.03,z,false)
  o.rotation.set(-Math.PI/2,0,mode===1?Math.PI:0)
 }
 function armchair(x,z,face,color){
  const m=r.mat(color,{roughness:.7}),g=(geo,y,dx=0,dz=0)=>r.add(geo,m,x+dx,TOP+y,z+dz)
  g(new T.CylinderGeometry(1.05,.95,.5,32),1.2)
  // Curved back, open toward the audience.
  const back=r.add(new T.CylinderGeometry(1.25,1.1,1.75,32,1,true,Math.PI*.5,Math.PI),r.mat(color,{roughness:.7,side:T.DoubleSide}),x,TOP+1.75,z);back.rotation.y=face
  r.add(new T.CylinderGeometry(.09,.09,1,12),r.mat('#7c8ea1'),x,TOP+.5,z)
  r.add(new T.CylinderGeometry(.7,.75,.08,28),r.mat('#7c8ea1'),x,TOP+.05,z)
 }
 function build(panel,lead){
  r.clear();r.light(W,D+6,14)
  const m=r.mat
  r.add(new T.BoxGeometry(W,TOP,D),m('#eff7ff',{roughness:.5}),0,TOP/2,D/2)
  r.add(new T.BoxGeometry(W,.08,.06),new T.MeshBasicMaterial({color:'#8fd0ff',toneMapped:false}),0,TOP-.06,D+.03,false)
  r.add(new T.PlaneGeometry(80,60),m('#d8e3ee'),0,0,22,false).rotation.x=-Math.PI/2
  // Stairs at both ends
  for(const k of [-1,1])for(const [i,h] of [1,.5].entries())r.add(new T.BoxGeometry(1.1,h,3.4),m('#4f5d6d'),k*(W/2+.55+i*1.1),h/2,11.5)
  if(mode!==1){
   for(let i=0;i<54;i++)r.add(new T.CylinderGeometry(.42,.46,mode===2?.4:14,12),m('#1255a8',{roughness:.95}),-W/2+.3+i*.63,mode===2?TOP+.2:TOP+7,i%2?.2:.4,false)
   if(!mode){
    r.add(new T.BoxGeometry(14.5,8.4,.2),m('#1b2430'),0,TOP+7.2,1)
    r.add(new T.PlaneGeometry(14,7.875),new T.MeshBasicMaterial({map:slide('title',16/9),toneMapped:false}),0,TOP+7.2,1.12,false)
   }
  }
  glow(r,18,7,'#8fd0ff',0,TOP+.02,3.5,.28)
  // Lectern on stage right
  const lx=-9.5,lz=8
  r.add(new T.BoxGeometry(2.3,.2,1.5),m('#4f5d6d'),lx,TOP+.1,lz)
  r.add(new T.BoxGeometry(1.8,3.1,1),m('#4f5d6d'),lx,TOP+1.7,lz)
  r.add(new T.BoxGeometry(1.35,2.1,.06),new T.MeshBasicMaterial({color:'#56a9e8'}),lx,TOP+1.75,lz+.53,false)
  const top=r.add(new T.BoxGeometry(2.6,.15,1.8),m('#7c8ea1'),lx,TOP+3.35,lz);top.rotation.x=.18
  const stem=r.add(new T.CylinderGeometry(.03,.03,1.1,8),m('#d8e3ee'),lx+.5,TOP+3.95,lz-.1);stem.rotation.x=.25
  label('L1',lx,lz+2.1,1.5)
  // Presenter monitor at the front edge
  const wedge=r.add(new T.BoxGeometry(3,1.75,.18),m('#1b2430'),0,TOP+.85,D-1.1);wedge.rotation.x=.5
  if(mode===1||mode===2){const s=r.add(new T.PlaneGeometry(2.8,1.55),new T.MeshBasicMaterial({color:'#8fd0ff',toneMapped:false}),0,TOP+.9,D-1.24,false);s.rotation.set(.5,Math.PI,0,'YXZ');s.rotation.x=-.5}
  if(panel)for(let i=0;i<5;i++){
   const id='P'+(i+1),x=-4.6+i*3.1,z=7.4-(Math.abs(i-2)===2?-.5:0),on=id===lead
   armchair(x,z,0,on?'#1255a8':'#ffffff')
   label(id,x,z+2.15,1.35,{color:on?'#1255a8':'#1b2430'})
  }else{
   const ring=r.add(new T.RingGeometry(.75,.95,36),new T.MeshBasicMaterial({color:'#1255a8',toneMapped:false}),1.6,TOP+.03,8.6,false);ring.rotation.x=-Math.PI/2
   label('Host',1.6,10.3,1.2,{color:'#1255a8'})
  }
  // Numbered marks for the quiz
  SPOTS.forEach(([x,z],i)=>{
   const right=reply&&i===NAMES.indexOf(reply.name)
   label(String(i+1),x,z,1.9,{plate:right?'#1255a8':reply&&reply.pick===i?'#b4401f':'#1255a8',color:'#ffffff'})
  })
  // Front rows, so the audience side is clear
  const seats=[]
  for(let row=0;row<3;row++)for(let i=0;i<14;i++)seats.push({x:(i<7?-1.6:1.6)+(i<7?-(6-i):i-7)*2,z:D+5+row*3})
  chairs(r,seats,()=>'#1255a8')
 }
 const question=()=>NAMES[turn%4]
 marks.forEach((b,i)=>b.onclick=()=>{
  if(reply?.right)turn++
  const name=question();reply={pick:i,name,right:NAMES[i]===name}
  refresh()
 })
 views.forEach((b,i)=>b.onclick=()=>{mode=i;framed='';reply=null;who.value=i===1?'Performer':'Audience';refresh()})
 setup.forEach(b=>b.onclick=()=>{kind.value=b.textContent;reply=null;refresh()})
 function update(){
  if(root.hidden)return
  // The drawing’s own menu can also change sides.
  if(who.value==='Performer'&&mode!==1){mode=1;framed=''}
  else if(who.value==='Audience'&&mode===1){mode=0;framed=''}
  const panel=kind.value==='Panel'
  views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  setup.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===kind.value)))
  build(panel,moderator.value)
  const say=reply?[reply.right?'Yes. Mark '+(reply.pick+1)+' is '+reply.name+'.':'Not quite. Mark '+(reply.pick+1)+' is '+NAMES[reply.pick]+'.',reply.right?WHY[reply.pick]:'You were looking for '+reply.name+'. '+WHY[NAMES.indexOf(reply.name)]]
   :mode===1?['From the stage, stage left is on your left.','This is how the performer sees it. Crew directions always use this side.']
   :mode===2?['This is the view to draw.','Keep the audience at the bottom and use the same labels on your input list.']
   :['From your seat, stage left is on your right.',panel?'Five chairs mean five microphones. The blue chair is the moderator.':'The lectern is on stage right. The host starts at center.']
  status.textContent=say[0];second.textContent=say[1];status.style.color=reply&&!reply.right?'#b4401f':'#1255a8'
  ask.textContent=reply?.right?'Next: which mark is '+NAMES[(turn+1)%4]+'?':'Which mark is '+question()+'?';ask.parentElement.setAttribute('aria-label',ask.textContent)
  r.canvas.setAttribute('aria-label',views[mode].textContent+'. '+(panel?'Lectern, five panel chairs, and a monitor. ':'Lectern, host mark, and a monitor. ')+say[0])
  const key=String(mode)
  if(key===framed){r.render();return}
  framed=key
  if(mode===0)r.orbit({az:0,polar:1.02,box:[W+1,13,7],target:new T.Vector3(0,5,8)})
  else if(mode===1)r.orbit({az:Math.PI,polar:1.0,box:[W-6,16,5],target:new T.Vector3(0,3,10)})
  else r.orbit({az:0,polar:.09,box:[W+3,23,3],target:new T.Vector3(0,1,12)})
 }
 return {update,reset(){mode=0;framed='';turn=2;reply=null;q('.r3-more').open=false}}
}
