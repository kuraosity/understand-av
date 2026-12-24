// Geometry-only horizontal angle exercise. No acoustics, SPL or distance falloff.
export function mount(root,sliders){
 root.className='projection-room'
 root.innerHTML=`<h3>Which Seats Fall Inside?</h3>
 <p>Tap an empty chair or use the distance sliders above. Compare the same seat with two different horizontal angles.</p>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Room</button><button type="button">Overhead</button><button type="button">Reverse angle</button></div>
 <div class="scale-note">Educational model only · Not to scale</div>
 <canvas class="pa-canvas" role="img" aria-label="Speaker and empty seats"></canvas>
 <p role="status"></p>
 <div class="pa-compare"><button type="button">60° pattern<span></span></button><button type="button">90° pattern<span></span></button></div>
 <small>Blue shows the nominal horizontal angle. The ring marks your seat. Sound continues beyond the lines. This example cannot predict loudness, speech clarity, or safe listening levels. It omits vertical coverage, reflections and other speakers.</small>`
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)throw Error('Canvas unavailable')
 const tabs=[...root.querySelectorAll('.room-views button')]
 const presets=[...root.querySelectorAll('.pa-compare button')]
 const status=root.querySelector('[role=status]')
 let mode=0,side=1,values,targets=[]
 function change(i,x){
  sliders[i].value=x
  sliders[i].dispatchEvent(new Event('input',{bubbles:true}))
 }
 tabs.forEach((btn,i)=>btn.onclick=()=>{mode=i;render()})
 presets.forEach((btn,i)=>btn.onclick=()=>change(2,i?90:60))
 canvas.onclick=e=>{
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)*canvas.width/rect.width,y=(e.clientY-rect.top)*canvas.height/rect.height
  const dist=t=>Math.hypot(t.x-x,t.y-y)
  const t=targets.slice().sort((u,v)=>dist(u)-dist(v))[0]
  if(!t||dist(t)>canvas.width*.072)return
  side=Math.sign(t.offset)||1
  sliders[0].value=t.forward
  change(1,Math.abs(t.offset))
 }
 function render(){
  if(root.hidden||!values||!canvas.clientWidth)return
  const [a,b,c]=values
  tabs.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===mode)))
  targets=draw(ctx,canvas,mode,a,side*b,c)
 }
 new ResizeObserver(render).observe(canvas)
 function update(a,b,c){
  if(root.hidden)return
  values=[a,b,c]
  const theta=Math.atan2(b,a)*180/Math.PI
  const result=n=>Math.abs(theta-n/2)<.05?'At the edge':theta<n/2?'Inside':'Outside'
  presets.forEach((btn,i)=>{
   const n=i?90:60
   btn.setAttribute('aria-pressed',String(c===n))
   btn.querySelector('span').textContent=result(n)+' · ±'+n/2+'°'
  })
  status.textContent=result(c)+' · '+theta.toFixed(1)+'° off axis. A '+c+'° pattern extends '+c/2+'° to either side. At '+a+' units forward, the edge is '+(a*Math.tan(c*Math.PI/360)).toFixed(2)+' units from center.'
  canvas.setAttribute('aria-label','Seat '+a+' forward and '+b+' to the '+(side<0?'left':'right')+'. '+status.textContent)
  render()
 }
 return {update,reset(){side=1;mode=0}}
}

function draw(c,canvas,mode,a,b,coverage){
 const ratio=Math.min(devicePixelRatio||1,2)
 const w=canvas.width=Math.round(canvas.clientWidth*ratio),h=canvas.height=Math.round(w/1.24)
 const top=mode===1,rot=top?0:mode===2?-.38:.38
 const cos=Math.cos(rot),sin=Math.sin(rot),rise=top?1:.71,lift=top?0:.704
 const sx=Math.max(1,Math.ceil(Math.abs(b)/5)),sz=Math.max(1,Math.ceil(a/8))
 const X=5.9*sx,Z=9*sz,high=2.7*Math.min(sx,sz)
 const scale=Math.min(w*.93/(2*X*cos+Z*Math.abs(sin)),h*.91/((Z*cos+2*X*Math.abs(sin))*rise+high*lift))
 function point(x,z,y=0){
  return [w/2+scale*(x*cos-(z-Z/2)*sin),h/2+scale*((x*sin+(z-Z/2)*cos)*rise+(high/2-y)*lift)]
 }
 function poly(fill,...p){
  c.beginPath();p.forEach(v=>c.lineTo(...point(...v)));c.closePath();c.fillStyle=fill;c.fill()
 }
 function line(color,width,p,q,dashes=[]){
  c.beginPath();c.moveTo(...point(...p));c.lineTo(...point(...q))
  c.strokeStyle=color;c.lineWidth=ratio*width;c.setLineDash(dashes.map(n=>n*ratio));c.stroke();c.setLineDash([])
 }
 function slab(x,z,y,l,d,col){poly(col,[x,z,y],[x+l,z,y],[x+l,z+d,y],[x,z+d,y])}
 function solid(x,z,y,l,d,t,colors){
  const edge=x+(sin>0?l:0)
  poly(colors[0],[edge,z,y],[edge,z+d,y],[edge,z+d,y+t],[edge,z,y+t])
  poly(colors[1],[x,z+d,y],[x+l,z+d,y],[x+l,z+d,y+t],[x,z+d,y+t])
  slab(x,z,y+t,l,d,colors[2])
 }
 const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#e0e8ef');bg.addColorStop(1,'#fffcf7')
 c.fillStyle=bg;c.fillRect(0,0,w,h)
 slab(-X,0,0,2*X,Z,'#d3d9da')
 for(let i=1;i<9;i++)line('#c4cbcc',.8,[-X,i*sz],[X,i*sz])
 const spread=Math.tan(coverage*Math.PI/360),edge=Math.min(X,spread*Z),reach=edge/spread
 poly('#acd6fb',[0,0],[edge,reach],[edge,Z],[-edge,Z],[-edge,reach])
 for(const sign of [-1,1])line('#155eb8',1.7,[0,0],[sign*edge,reach])
 line('#30527b',1,[0,0],[0,Z],[4,4])
 line('#8b4218',1.6,[0,0],[b,a],[5,3])
 const u=Math.min(sx,sz)
 const ink=['#17293c','#263d53','#486278']
 solid(-.55*u,0,0,1.1*u,.48*u,.09*u,ink)
 solid(-.065*u,.12*u,0,.13*u,.15*u,1.2*u,ink)
 solid(-.46*u,-.38*u,1.1*u,.92*u,.8*u,1.42*u,ink)
 if(!top){
  for(const [height,radius] of [[1.6,.31],[2.2,.14]]){
   const [x,y]=point(0,.43*u,height*u)
   c.beginPath();c.ellipse(x,y,radius*u*scale*cos,radius*u*scale*lift,0,0,2*Math.PI)
   c.fillStyle='#0d1c2d';c.fill();c.strokeStyle='#889eb7';c.lineWidth=ratio;c.stroke()
  }
 }
 const seats=[],targets=[]
 for(let row=2;row<=8;row++)for(let i=-5;i<=5;i++){
  const z=Math.min(50,row*sz),x=i*sx
  if(row*sz>50&&row>2&&(row-1)*sz>=50)continue
  if(Math.abs(z-a)<.8*u&&Math.abs(x-b)<.8*u)continue
  seats.push([x,z])
 }
 seats.push([b,a])
 seats.sort(([x,z],[xx,zz])=>(z-zz)*cos+(x-xx)*sin)
 for(const [x,z] of seats){
  const selected=x===b&&z===a
  const palette=selected?['#873417','#bd501c','#ffc27e']:Math.abs(x)<=spread*z+1e-8?['#1e4e85','#2564a5','#609bd2']:['#47596a','#6d7c88','#a5b0ba']
  slab(x-.34*u,z-.23*u,.01,.74*u,.65*u,'#10253733')
  solid(x-.3*u,z-.28*u,.03*u,.6*u,.56*u,.29*u,palette)
  solid(x-.3*u,z+.18*u,.32*u,.6*u,.11*u,.42*u,palette)
  const [cx,cy]=point(x,z,.36*u)
  targets.push({x:cx,y:cy,offset:x,forward:z})
 }
 const [cx,cy]=point(b,a,.36*u)
 for(const [color,width] of [['white',5],['#a13b0a',2]]){
  c.beginPath();c.arc(cx,cy,Math.max(7*ratio,.63*u*scale),0,Math.PI*2)
  c.lineWidth=width*ratio;c.strokeStyle=color;c.stroke()
 }
 return targets
}
