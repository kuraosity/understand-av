// All scene geometry is in feet. Repaint only on input, view changes or resize.
export function mount(root,refresh){
 root.className='projection-room'
 root.innerHTML=`<h3>Screen in the Room</h3>
 <div class="scale-note">Educational model only · Not to scale</div>
 <canvas role="img" aria-label="Room model" style="display:block;width:100%;height:auto;aspect-ratio:1.38;border-radius:14px;touch-action:pan-y"></canvas>
 <div class="room-turn"><button type="button" aria-label="Rotate left −15°">−15°</button> <button type="button" aria-label="Rotate right +15°">+15°</button> <span>Drag to rotate</span></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Room</button><button type="button">Back row</button><button type="button">Front elevation</button></div>
 <div class="room-views challenge"><button type="button">Try a low ceiling</button><button type="button">Try a narrower image</button></div>
 <p role="status"></p><small></small>
 <p>The two examples compare 12 ft and 10 ft images under a 10 ft ceiling. Both reset the room and keep the bottom edge 4 ft above the floor.</p>
 <div class="labgrid">${['Room width','Room depth','Ceiling height'].map((label,i)=>'<label>'+label+' <span></span><input type="number" required step="any" value="'+[32,40,14][i]+'"></label>').join('')}</div>`
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)throw Error('Canvas unavailable')
 const inputs=[...root.querySelectorAll('input')],tabs=[...root.querySelectorAll('[aria-label="Camera view"] button')]
 const turn=root.querySelector('.room-turn'),status=root.querySelector('[role=status]'),note=root.querySelector('small')
 let unit='ft',mode=0,yaw=29,scene,start
 function render(){if(scene&&!root.hidden&&canvas.clientWidth)draw(ctx,canvas,scene,mode,yaw)}
 function rotate(v){yaw=Math.max(-65,Math.min(65,v));render()}
 turn.children[0].onclick=()=>rotate(yaw-15)
 turn.children[1].onclick=()=>rotate(yaw+15)
 canvas.onpointerdown=e=>{if(!mode){start=[e.clientX,yaw];canvas.setPointerCapture(e.pointerId)}}
 canvas.onpointermove=e=>{if(start&&canvas.hasPointerCapture(e.pointerId))rotate(start[1]+(e.clientX-start[0])*0.36)}
 canvas.onlostpointercapture=()=>start=null
 tabs.forEach((b,i)=>b.onclick=()=>{mode=i;refresh()})
 new ResizeObserver(render).observe(canvas)
 const trials=root.querySelectorAll('.challenge button')
 trials.forEach((button,i)=>button.onclick=()=>{
  const fields=root.closest('video-lab').querySelectorAll(':scope>.labgrid :is(input,select)')
  const k=unit==='ft'?1:0.3048
  fields[0].value=+((i?10:12)*k).toFixed(6)
  fields[2].value='16:9'
  fields[3].value=+(4*k).toFixed(6)
  inputs.forEach((el,j)=>el.value=+([32,40,10][j]*k).toFixed(6))
  fields[0].dispatchEvent(new Event('input',{bubbles:true}))
 })
 function update(ok,width,u,height,bottom){
  const scale=u==='ft'?1:0.3048
  const dim=n=>Number((n*scale).toFixed(3))+' '+u
  inputs.forEach((el,i)=>{
   const limits=[[12,100],[18,140],[6,45]][i]
   if(unit!==u&&el.value!=='')el.value=Number((+el.value*(u==='ft'?1/0.3048:0.3048)).toFixed(8))
   el.min=+(limits[0]*scale).toFixed(8);el.max=+(limits[1]*scale).toFixed(8)
   el.previousElementSibling.textContent='('+u+')'
   el.setAttribute('aria-invalid',String(!el.validity.valid))
  })
  unit=u
  if(root.hidden)return
  const [W,D,H]=inputs.map(e=>+e.value/scale)
  const w=width/scale,h=height/scale,b=bottom/scale
  const bad=inputs.find(el=>!el.validity.valid)
  const error=!ok?'Check the image dimensions below.':bad?'Enter '+bad.parentElement.firstChild.textContent.trim().toLowerCase()+' between '+bad.min+' and '+bad.max+' '+u+'.':''
  canvas.hidden=!!error;canvas.style.display=error?'none':'block'
  turn.hidden=!!error||mode!==0
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===mode)))
  if(error){scene=null;status.textContent=error;note.textContent='';return}
  const top=b+h,gap=H-top,extra=w-W
  const max=Math.max(0,Math.min(W,(H-b)*w/h))
  const report=[gap< -1e-6?'Above ceiling by '+dim(-gap)+'.':gap<1e-6?'No ceiling clearance.':dim(gap)+' above the image.',
    extra>1e-6?'Image wider than room by '+dim(extra)+'.':'',
    b<1-1e-6?'The stage blocks part of the image.':'',
    gap< -1e-6||extra>1e-6?'Width limit at this height and ratio (rounded down): '+dim(Math.floor(max*scale*1000+1e-7)/1000/scale)+'.':''].join(' ')
  status.textContent=report
  status.style.color=gap< -1e-6||extra>1e-6||b<1-1e-6?'#b4401f':'#1255a8'
  note.textContent=(mode===1?'Center aisle · Eye height '+dim(4)+' · Screen distance '+dim(D-3)+' · 70° horizontal field of view. ':mode===2?'Front wall · Dashed line marks the ceiling. ':'Open room · Dashed line marks the ceiling. ')+
    'Illustrative '+dim(1)+' stage. Empty chairs show scale only. Frame, mounting clearance and audience obstructions are excluded.'
  canvas.setAttribute('aria-label',tabs[mode].textContent+'. Image '+dim(w)+' wide by '+dim(h)+' high. '+report)
  scene={W,D,H,w,h,b}
  render()
 }
 return {update,reset(){unit='ft';mode=0;yaw=29;inputs.forEach(el=>el.value=el.defaultValue)}}
}

// The homepage preview reuses this drawing with its own canvas shape.
export function draw(c,canvas,{W,D,H,w,h,b},mode,yaw,aspect=1.38){
 const r=Math.min(devicePixelRatio||1,2),A=canvas.width=Math.round(canvas.clientWidth*r),B=canvas.height=Math.round(A/aspect)
 const eye=mode===1,front=mode===2,angle=front?0:yaw*Math.PI/180,s=Math.sin(angle),q=Math.cos(angle)
 const pitch=front?0:0.49,sp=Math.sin(pitch),cp=Math.cos(pitch)
 const depth=front?0:D,top=Math.max(H,b+h),wide=Math.max(W,w)
 const size=.89*Math.min(A/(wide*q+depth*Math.abs(s)),B/(top*cp+(depth*q+wide*Math.abs(s))*sp))
 const focal=A/(2*Math.tan(35*Math.PI/180))
 function point(x,y,z){
  if(eye){const f=focal/(D-3-z);return [A/2+x*f,B*.56+(4-y)*f]}
  z-=depth/2
  return [A/2+(x*q-z*s)*size,B/2+(top/2-y)*cp*size+(x*s+z*q)*sp*size]
 }
 function poly(color,...pts){
  c.beginPath();pts.forEach(p=>c.lineTo(...point(...p)));c.closePath();c.fillStyle=color;c.fill()
 }
 function wall(x,y,z,l,t,color){poly(color,[x,y,z],[x+l,y,z],[x+l,y+t,z],[x,y+t,z])}
 function flat(x,y,z,l,d,color){poly(color,[x,y,z],[x+l,y,z],[x+l,y,z+d],[x,y,z+d])}
 function box(x,y,z,l,t,d,face,side,lid){
  const edge=(eye?x<0:s>0)?x+l:x
  poly(side,[edge,y,z],[edge,y+t,z],[edge,y+t,z+d],[edge,y,z+d])
  wall(x,y,z+d,l,t,face);flat(x,y+t,z,l,d,lid)
 }
 const bg=c.createLinearGradient(0,0,0,B);bg.addColorStop(0,'#d8e3ee');bg.addColorStop(1,'#ffffff')
 c.fillStyle=bg;c.fillRect(0,0,A,B)
 const end=eye?D-3.1:D
 if(!front){
  flat(-W/2,0,0,W,end,'#d8e3ee')
  for(let i=0;i<end;i+=4)flat(-W/2,0,i,W,Math.min(.045,end-i),'#7c8ea1')
  for(let i=0;i<W;i+=4)flat(i-W/2,0,0,.04,end,'#7c8ea1')
  if(eye){
   for(const x of [-W/2,W/2])poly('#d8e3ee',[x,0,0],[x,H,0],[x,H,end],[x,0,end])
   flat(-W/2,H,0,W,end,'#eff7ff')
   for(let z=2;z<end-1;z+=7)for(const x of [-W*.26,W*.26])flat(x-1,H,z,2,1,'white')
  }
 }
 wall(-W/2,0,0,W,H,'#d8e3ee')
 for(let x=-W/2+3;x<W/2;x+=3)wall(x,0,0,.045,H,'#d8e3ee')
 for(const x of [-W*.46,W*.4]){wall(x,0,0,W*.06,H,'#1255a8');wall(x,0,0,.095,H,'#ffffff')}
 // Sample slide stays on the front wall in all three projections.
 wall(-w/2,b,0,w,h,'#1255a8')
 const slide=(x,y,l,t,color)=>wall((x-.5)*w,b+y*h,0,l*w,t*h,color)
 slide(.06,.77,.34,.065,'#ffffff');slide(.06,.66,.24,.024,'#8fd0ff')
 for(let j=0;j<5;j++)slide(.08+j*.175,.14,.115,[.21,.32,.25,.44,.6][j],j===4?'#8fd0ff':'#8fd0ff')
 slide(.055,.12,.89,.009,'#d8e3ee')
 if(b+h>H)wall(-w/2,Math.max(H,b),0,w,b+h-Math.max(H,b),'#b4401fcb')
 if(w>W)for(const x of [-w/2,W/2])wall(x,b,0,(w-W)/2,h,'#b4401fcb')
 c.save();c.beginPath();c.moveTo(...point(-wide/2,H,0));c.lineTo(...point(wide/2,H,0))
 c.strokeStyle=b+h>H+1e-6?'#b4401f':'#1255a8';c.lineWidth=2*r;c.setLineDash([6*r,4*r]);c.stroke();c.restore()
 const stage=Math.min(W*.88,Math.max(10,w+5))
 box(-stage/2,0,0,stage,1,front?0:5,'#1255a8','#1255a8','#1255a8')
 if(front)return
 // Repeated seats are deliberately schematic, with a central aisle.
 const count=Math.min(12,Math.floor((W/2-2.3)/2.1))
 const seats=[]
 for(let i=0;i<count;i++)for(const sign of [-1,1])seats.push(sign*(2.8+i*2.1))
 seats.sort((a,b)=>eye?Math.abs(b)-Math.abs(a):(a-b)*s)
 for(let z=9;z+1.6<(eye?end-2:D-1);z+=3.4){
  for(const x of seats)flat(x-.91,.01,z,1.86,1.9,'#1255a826')
  for(const x of seats){
   for(const dx of [-.64,.55])wall(x+dx,0,z+1.25,.1,1.46,'#4f5d6d')
   box(x-.8,1.32,z,1.6,.23,1.48,'#1255a8','#1255a8','#1255a8')
   box(x-.8,1.55,z+1.3,1.6,1.45,.19,'#1255a8','#1255a8','#1255a8')
  }
 }
}
