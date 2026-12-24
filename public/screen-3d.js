// Screen and sightline room. Geometry only: no brightness, frame or rigging.
import {createRoom,glow,shell,seating,chairs,line,slide,toolbar,moreSettings,T,EYE} from '/room3d.js'
const bands=[[4,'#1255a8','Reads fine detail'],[6,'#56a9e8','Reads most slides'],[8,'#8fd0ff','Large text only'],[Infinity,'#b4401f','Too far']]
const band=n=>bands.findIndex(b=>n<=b[0]+1e-9)

// Image distance in heights. A second pair of screens helps the seats behind it.
export function ease(p,{h,b},extra){
 let best={n:p.z/h,at:[0,b+h/2,0]}
 if(extra&&p.z>extra.z+6)for(const x of [-extra.x,extra.x]){
  const n=Math.hypot(p.x-x,p.z-extra.z)/extra.h
  if(n<best.n)best={n,at:[x,extra.b+extra.h/2,extra.z]}
 }
 return best
}
// Side screens halfway back, hung clear of heads and the walls.
export function halfway({W,D,H,w,h}){
 const ratio=w/h,width=Math.min(w*.7,W*.3,(H-7.5)*ratio)
 return width<3?null:{w:width,h:width/ratio,b:H-.75-width/ratio,x:W/2-width/2-.75,z:Math.round(D/2)}
}
export function buildScreen(r,s){
 const {W,D,H,w,h,b,first=12,stagger=false,kind='chart',selected,seated=false,mark=true,extra=null}=s
 r.clear()
 shell(r,W,D,H)
 const stage=Math.min(W*.9,Math.max(12,w+6)),sd=Math.max(2,Math.min(5,first-5))
 r.add(new T.BoxGeometry(stage,1,sd),r.mat('#1b2430',{roughness:.45}),0,.5,sd/2)
 r.add(new T.BoxGeometry(stage,.08,.06),new T.MeshBasicMaterial({color:'#8fd0ff',toneMapped:false}),0,.96,sd+.03,false)
 glow(r,w*1.7,sd*2.4,'#8fd0ff',0,1.03,sd*.45,.5);glow(r,w*2,12,'#8fd0ff',0,.06,sd+3,.32)
 // The picture stays readable in any light, like a projected image.
 r.add(new T.BoxGeometry(w+.5,h+.5,.12),r.mat('#1b2430'),0,b+h/2,.08)
 r.add(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:slide(kind,w/h),toneMapped:false}),0,b+h/2,.18,false)
 if(extra)for(const x of [-extra.x,extra.x]){
  r.add(new T.BoxGeometry(extra.w+.4,extra.h+.4,.14),r.mat('#1b2430'),x,extra.b+extra.h/2,extra.z)
  r.add(new T.PlaneGeometry(extra.w,extra.h),new T.MeshBasicMaterial({map:slide(kind,w/h),toneMapped:false}),x,extra.b+extra.h/2,extra.z+.09,false)
  for(const k of [-.4,.4])line(r,[[x+k*extra.w,extra.b+extra.h,extra.z],[x+k*extra.w,H,extra.z]],'#4f5d6d')
 }
 const red=()=>new T.MeshBasicMaterial({color:'#b4401f',transparent:true,opacity:.72,side:T.DoubleSide})
 const over=b+h-H
 if(over>1e-6){const t=Math.min(over,h);r.add(new T.PlaneGeometry(w,t),red(),0,b+h-t/2,.24,false)}
 if(w>W+1e-6)for(const k of [-1,1])r.add(new T.PlaneGeometry((w-W)/2,h),red(),k*(W/2+(w-W)/4),b+h/2,.24,false)
 const c=over>-1e-6?'#b4401f':'#56a9e8'
 line(r,[[-W/2,H,0],[W/2,H,0],[W/2,H,D],[-W/2,H,D],[-W/2,H,0]],c,true)
 const rows=seating(W,first,D,{stagger}),seats=rows.flat()
 let pick=selected&&seats.find(p=>p.row===selected.row&&p.seat===selected.seat)
 if(!pick&&rows.length){const last=rows.at(-1);pick=last[Math.floor(last.length/2)]}
 chairs(r,seats,p=>mark&&p===pick?'#ffffff':bands[band(ease(p,s,extra).n)][1],{except:pick,hide:seated})
 if(pick&&mark&&!seated){
  const ring=r.add(new T.RingGeometry(1.15,1.5,36),new T.MeshBasicMaterial({color:'#1b2430',side:T.DoubleSide}),pick.x,.08,pick.z,false)
  ring.rotation.x=-Math.PI/2
  for(const k of [-1,1])line(r,[[pick.x,EYE,pick.z],[k*w/2,b+h/2,.2]],'#1b2430')
 }
 return {rows,seats,pick,first}
}
export const roomView=(W,D,H)=>({az:.62,polar:1.02,box:[W,D,H],target:new T.Vector3(0,H*.35,D*.5)})

export function mount(root,refresh){
 const probe=document.createElement('canvas')
 if(!(probe.getContext('webgl2')))throw Error('WebGL unavailable')
 root.className='projection-room'
 root.innerHTML=`<p class="r3-use">Move the sliders to see if the screen fits. Then take a seat in the back row.</p>
 <div class="r3-host"><button type="button" class="r3-inset"><span></span></button></div>
 <div class="r3-legend" aria-label="What each seat can read"></div>
 <div class="room-views" role="group" aria-label="Camera view"><button type="button">Whole room</button><button type="button">Sit in the back row</button></div>
 <div class="r3-answer"><p role="status"></p><p class="r3-second"></p></div>
 <div class="labgrid r3-size r3-quick">
 <label>Screen width <b></b><input aria-label="Screen width" type="range" min="4" max="30" step="0.5" value="12"></label>
 <label>Ceiling height <b></b><input aria-label="Ceiling height" type="range" min="8" max="24" step="0.5" value="14"></label></div>
 <div class="room-views challenge"><button type="button">Find the largest screen that fits</button><button type="button" aria-pressed="false">Add screens halfway back</button></div>
 <details class="r3-more"><summary>More settings</summary>
 <p>Tap a chair to check that seat.</p>
 <div class="r3-facts"></div>
 <div class="labgrid r3-options">
 <label>What’s on screen<select><option value="chart">Chart</option><option value="title">Title slide</option><option value="sheet">Spreadsheet</option></select></label>
 <label class="check"><input type="checkbox"> Offset every other row</label></div>
 <div class="labgrid r3-size r3-room">${['Room width','Room depth','Ceiling height','First row'].map((label,i)=>'<label>'+label+' <span></span><input type="number" required step="any" value="'+[36,50,14,12][i]+'"></label>').join('')}</div>
 <small></small></details>`
 const host=root.querySelector('.r3-host'),q=s=>root.querySelector(s)
 const inputs=[...root.querySelectorAll('.r3-room input')],tabs=[...root.querySelectorAll('[aria-label="Camera view"] button')]
 const [stagger]=root.querySelectorAll('.r3-options input'),kind=q('select')
 const status=q('[role=status]'),second=q('.r3-second'),facts=q('.r3-facts'),legend=q('.r3-legend'),note=q('small')
 const quick=[...root.querySelectorAll('.r3-quick input')],more=moreSettings(root,refresh)
 let unit='ft',mode=0,selected=null,more2=false,state,built,framed=''
 const r=createRoom(host,{label:'Room model',onpick:p=>{if(!p)return;selected=p;refresh()}})
 toolbar(host,r)
 tabs.forEach((t,i)=>t.onclick=()=>{mode=i;framed='';refresh()})
 const outer=()=>root.closest('video-lab').querySelectorAll(':scope>.labgrid :is(input,select)')
 const trials=root.querySelectorAll('.challenge button')
 // Leaves 1 ft above the image and 2 ft on each side for a frame and trim.
 trials[0].onclick=()=>{
  if(!state)return
  const f=outer(),k=unit==='ft'?1:.3048,{W,H,b,w,h}=state
  const best=Math.min(W-4,(H-1-b)*w/h),step=unit==='ft'?.5:.1
  if(best<=1){second.textContent='No screen fits at this height. Lower the bottom edge or find a taller room.';return}
  f[0].value=+(Math.floor(best*k/step+1e-9)*step).toFixed(2)
  mode=0;framed=''
  f[0].dispatchEvent(new Event('input',{bubbles:true}))
 }
 trials[1].onclick=()=>{more2=!more2;refresh()}
 const inset=q('.r3-inset')
 inset.onclick=()=>{mode=1;framed='';refresh();tabs[1].focus({preventScroll:true})}
 // The sliders write to the exact fields, and the input event then bubbles up to refresh.
 const scale=()=>unit==='ft'?1:.3048
 quick[0].oninput=()=>{outer()[0].value=+(quick[0].value*scale()).toFixed(3)}
 quick[1].oninput=()=>{inputs[2].value=+(quick[1].value*scale()).toFixed(3)}
 function camera(){
  const {W,D,H,w,h,b}=state,p=built.pick
  // Reframe only when the view or the room changes, never on a small edit.
  const key=[mode,mode===1&&p?p.x+','+p.z+built.view.at:'',W,D,H].join()
  if(key===framed){r.render();return}
  framed=key
  if(mode===1&&p)r.sit([p.x,EYE,p.z],built.view.at)
  else r.orbit(roomView(W,D,H))
 }
 function update(ok,width,u,height,bottom){
  const k=u==='ft'?1:.3048,dim=n=>Number((n*k).toFixed(u==='ft'?1:2))+' '+u
  inputs.forEach((el,i)=>{
   const lim=[[12,100],[18,140],[6,45],[6,40]][i]
   if(unit!==u&&el.value!=='')el.value=Number((+el.value/(unit==='ft'?1:.3048)*k).toFixed(8))
   el.min=+(lim[0]*k).toFixed(8);el.max=+(lim[1]*k).toFixed(8)
   el.previousElementSibling.textContent='('+u+')'
   el.setAttribute('aria-invalid',String(!el.validity.valid))
  })
  unit=u
  if(root.hidden)return
  const [W,D,H,first]=inputs.map(e=>+e.value/k),bad=inputs.find(e=>!e.validity.valid)
  const w=width/k,h=height/k,b=bottom/k
  const error=!ok?'Check the image dimensions below.':bad?'Enter '+bad.parentElement.firstChild.textContent.trim().toLowerCase()+' between '+Math.ceil(+bad.min*10)/10+' and '+Math.floor(+bad.max*10)/10+' '+u+'.':first>D-3?'Move the first row forward or make the room deeper.':w>200||h>200||b>200?'This image is too large to draw.':''
  for(const el of [host,facts,legend])el.hidden=!!error
  tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===mode)))
  status.style.color=''
  second.textContent=''
  if(error){more.open=true;status.textContent=error;facts.textContent='';return}
  state={W,D,H,w,h,b,first,stagger:stagger.checked,kind:kind.value,selected,seated:mode===1,mark:!!selected}
  state.extra=more2?halfway(state):null
  quick[0].value=w;quick[1].value=H
  quick.forEach((e,i)=>{const t=dim(i?H:w);e.previousElementSibling.textContent=t;e.setAttribute('aria-valuetext',t)})
  tabs[1].textContent=selected?'Sit in this seat':'Sit in the back row'
  built=buildScreen(r,state)
  trials[1].setAttribute('aria-pressed',String(more2))
  const {rows,seats,pick:p}=built
  const view=built.view=p?ease(p,state,state.extra):{n:0,at:[0,b,0]}
  inset.hidden=mode===1||!p
  inset.firstChild.textContent=selected?'This seat’s view':'Back row view'
  r.setInset(p?{el:inset,eye:[p.x,EYE,p.z],at:view.at,fov:44}:null)
  const gap=H-b-h,wide=w-W
  status.textContent=[gap<-1e-6?'The screen is '+dim(-gap)+' too tall.':gap<1e-6?'The screen touches the ceiling.':'The screen fits, with '+dim(gap)+' to spare.',wide>1e-6?'It’s '+dim(wide)+' wider than the room.':'',b<1-1e-6?'The stage hides part of the image.':''].filter(Boolean).join(' ')
  const problem=gap<1e-6||wide>1e-6||b<1-1e-6
  status.style.color=problem?'#b4401f':'#1255a8'
  facts.replaceChildren()
  const fact=(name,value,hint)=>{const d=document.createElement('div');for(const [tag,text] of [['span',name],['b',value],['em',hint]]){const e=document.createElement(tag);e.textContent=text;d.append(e)}facts.append(d)}
  if(p){
   fact('Your seat','Row '+p.row+', seat '+p.seat,dim(p.z)+' from the screen wall')
   fact('Distance',view.n.toFixed(1)+' image heights',view.n<=4?'Good for detailed slides':view.n<=6?'Good for most slides':view.n<=8?'Large text only':'Too far for most slides')
  }
  const far=view.n,who=selected?'This seat':'The back row'
  second.textContent=far?who+[' can read fine detail.',' can read most slides.',' can only read large text.',' is too far away to read most slides.'][band(far)]+(more2?state.extra?' The nearer screens help.':' The ceiling is too low for more screens.':''):''
  const used=new Set(seats.map(s=>band(ease(s,state,state.extra).n)))
  legend.replaceChildren(...bands.filter((x,i)=>used.has(i)).map(([,color,text])=>{const s=document.createElement('span'),dot=document.createElement('i');dot.style.background=color;s.append(dot,text);return s}))
  note.textContent='Seat color comes from viewing distance divided by image height, with changes at 4, 6, and 8. That’s a common rule of thumb, so confirm with your own slides from the back row. The largest-screen button leaves '+dim(1)+' above the image and '+dim(2)+' on each side. Assumes a flat floor, empty seats, and eyes at '+dim(EYE)+'. Frame, supports, and brightness are excluded. Your display changes how large the text appears.'
  r.canvas.setAttribute('aria-label',tabs[mode].textContent+'. Image '+dim(w)+' wide by '+dim(h)+' high. '+status.textContent)
  camera()
 }
 return {update,reset(){unit='ft';mode=0;selected=null;more2=false;framed='';more.open=false;stagger.checked=false;kind.selectedIndex=0;inputs.forEach(e=>e.value=e.defaultValue)}}
}
