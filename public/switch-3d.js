// A small ballroom seen from the video desk. The screens copy the tool's two pictures.
import {createRoom,chairs,seating,shell,tripod,toolbar,glow,sign,T} from '/room3d.js'
export function mount(root,pre,pgm){
 if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL unavailable')
 root.classList.add('projection-room')
 root.innerHTML='<div class="r3-host"></div><div class="room-views" role="group" aria-label="Camera view"><button type="button">Video desk</button><button type="button">Audience</button><button type="button">Whole room</button></div>'
 const host=root.querySelector('.r3-host'),views=[...root.querySelectorAll('.room-views button')],r=createRoom(host,{label:'Ballroom with a stage, two cameras, and a video desk'}),m=r.mat
 toolbar(host,r)
 const tex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t},a=tex(pre),b=tex(pgm)
 const lit=map=>new T.MeshBasicMaterial({map,toneMapped:false})
 shell(r,44,56,17)
 r.add(new T.BoxGeometry(34,2,11),m('#dae5f3'),0,1,6)
 r.add(new T.BoxGeometry(18.6,10.7,.3),m('#0f1b36'),0,8.4,1.2)
 r.add(new T.PlaneGeometry(18,10.125),lit(b),0,8.4,1.38,false)
 glow(r,20,9,'#7ccaff',0,2.05,6,.35)
 // Lectern on the audience's left.
 r.add(new T.BoxGeometry(1.9,3.3,1.3),m('#0b5ae8'),-12,3.65,7.5)
 r.add(new T.BoxGeometry(2.4,.2,1.7),m('#0f1b36'),-12,5.4,7.5).rotation.x=.18
 const badge=sign(1.15);badge.position.set(-12,3.9,8.17);r.world.add(badge)
 chairs(r,seating(38,19,38,{limit:6}).flat(),()=>'#0b5ae8')
 tripod(r,-4,41);tripod(r,-17,17)
 // Video desk: preview on the left, program on the right.
 r.add(new T.BoxGeometry(9,.25,3.2),m('#ffffff'),4,2.5,46)
 for(const x of [0,8])r.add(new T.BoxGeometry(.2,2.4,2.8),m('#7488a6'),x,1.2,46)
 for(const [x,map,edge] of [[2,a,'#3f9dff'],[6,b,'#b4401f']]){
  const g=new T.Group();g.position.set(x,4.15,45.2);g.rotation.x=-.06
  const back=new T.Mesh(new T.BoxGeometry(3.7,2.25,.14),m('#0f1b36')),pic=new T.Mesh(new T.PlaneGeometry(3.45,1.94),lit(map)),tag=new T.Mesh(new T.BoxGeometry(3.7,.12,.16),new T.MeshBasicMaterial({color:edge,toneMapped:false}))
  pic.position.z=.08;tag.position.y=-1.2;g.add(back,pic,tag);r.world.add(g)
  r.add(new T.CylinderGeometry(.08,.08,.5,12),m('#7488a6'),x,2.8,45.2)
 }
 const desk=r.add(new T.BoxGeometry(4.6,.22,1.5),m('#0f1b36'),4,2.75,46.7);desk.rotation.x=.08
 const lamps=[]
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){const k=r.add(new T.BoxGeometry(.5,.12,.4),new T.MeshBasicMaterial({color:'#f1f7ff',toneMapped:false}),2.35+i*.65,2.91-j*.04,46.4+j*.55,false);lamps.push(k)}
 r.add(new T.BoxGeometry(.55,.3,.18),m('#0b5ae8'),5.7,2.98,46.7)
 let mode=0
 const place=()=>{
  views.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===mode)))
  if(mode===0)r.sit([4,6.1,52.5],[2.6,5.1,40])
  else if(mode===1)r.sit([5,4,31],[-1,6.2,2])
  else r.orbit({az:.42,polar:1.08,box:[44,56,12],target:new T.Vector3(0,3,27)})
 }
 views.forEach((v,i)=>v.onclick=()=>{mode=i;place()})
 place()
 return {show(){a.needsUpdate=b.needsUpdate=true;r.render()}}
}
