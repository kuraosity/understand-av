// Workshop links go straight to the room. Other visits keep the button.
// The offline preview cannot load modules, so it stays closed there.
function openFromLink(toggle){
 if(window.UAV_PREVIEW_INDEX)return
 const check=()=>{if(toggle.isConnected&&location.hash==='#workshop'&&toggle.offsetParent&&toggle.getAttribute('aria-expanded')==='false')toggle.click()}
 if(document.readyState==='complete')check()
 else document.addEventListener('DOMContentLoaded',check,{once:true})
 window.addEventListener('hashchange',check)
}
// Browsers without WebGL keep the simpler drawing for the screen room.
async function loadRoom(sizing,panel,refresh){
 if(!sizing)return (await import('/throw-3d.js')).mount(panel,refresh)
 try{return (await import('/screen-3d.js')).mount(panel,refresh)}
 catch{return (await import('/screen-room.js')).mount(panel,refresh)}
}
customElements.define('video-lab',class extends HTMLElement{
 connectedCallback(){
 const fmt=n=>Number(n.toFixed(2)).toLocaleString('en-US')
 const units=['m','ft'],ratios=['16:9','4:3','16:10','21:9']
 const ratio=x=>x.split(':').reduce((a,b)=>a/b)
 const routes=['Slides','Presenter notes','Holding graphic']
 const labs={
 'no-signal':['What Should I Try Next?','Pick what you see and what’s in the path. You’ll get one thing to try first.',[['The screen shows',['“No Signal”','Nothing at all','Wallpaper only','A flickering picture','“Unsupported”']],['In the path',['One cable','An adapter or dock','A switcher']]],(a,b)=>a[0]==='N'?['Check the power','Look for a light on the screen, then follow its power cable to the wall. If the outlet has a switch, check that too.']:a[0]==='W'?['Choose Duplicate','The connection works. On Windows, press the Windows key and P. On a Mac, open Displays and choose to mirror.']:a[1]==='U'?['Lower the resolution','Set the laptop to 1920 × 1080 at 60 Hz, or to the format the crew asks for.']:a[0]==='A'?[b==='One cable'?'Reseat, then swap the cable':'Take out the middle','Push in both ends first. '+(b==='One cable'?'If it still flickers, try a shorter cable or a new one.':'Then connect the laptop straight to a screen. If the flicker stops, the part you removed is the suspect.')]:b==='A switcher'?['Ask what the switcher sees','If the laptop is missing from its preview, check the cable and format. If it’s there, it only needs to be put on screen.']:['Match the input name','Read the label on the socket, then pick the same input on the screen. '+(b==='One cable'?'Push in both plugs while you’re there.':'Then unplug the adapter and push it back in.')]],
 'av-cables':['Which Cable Do I Need?','Pick the job to see the usual cable. Always check the labels on your own equipment.',[['I want to connect',['A laptop to a nearby screen','A laptop to a switcher across the room','A microphone to a mixer','A guitar to the sound system','A phone or laptop’s sound to a mixer','A mixer to powered speakers','An amplifier to passive speakers','One stage light to the next']]],a=>({'A laptop to a n':['HDMI','Add a USB-C adapter if the laptop has no HDMI socket.'],'A laptop to a s':['HDMI, a converter, then SDI','Put the converter near the laptop and let SDI cover the distance.'],'A microphone to':['XLR','Three pins, and it locks at both ends.'],'A guitar to the':['Quarter-inch TS, a DI box, then XLR','Keep the guitar cable short and let XLR do the long run.'],'A phone or lapt':['Mini plug, a DI box, then XLR','A stereo DI box keeps left and right apart.'],'A mixer to powe':['XLR','Each speaker also needs its own power cable.'],'An amplifier to':['Speaker cable, often with speakON','Never use a guitar or microphone cable here.'],'One stage light':['DMX cable','Go from the output of one light to the input of the next.']})[a.slice(0,15)]],
 'hdmi-vs-sdi':['Check the Signal Chain','Example rig · HDMI laptop to SDI input. Assume compatible cables, unprotected video, and a converter that preserves timing.',[['Source',['1080p60','1080p50','1080p30']],['Converter',['HDMI to SDI','SDI to HDMI']],['Required input',['1080p50','1080p60','1080p30']]],(a,b,c)=>b!=='HDMI to SDI'?['Wrong direction','Start with an HDMI input and an SDI output.']:a!==c?['Timing mismatch','Set the laptop to '+c+' or verify a standards converter.']:['Format matches','Verify the model supports '+a+', then test the actual switcher input.']],
 'confidence-monitor':['Route the Presenter Feeds','Assign slides to both public destinations and notes to the stage display. Use fictional notes during rehearsal.',[['Audience',routes],['Stage display',routes],['Recorder',routes]],(a,b,c)=>[a,c].includes(routes[1])?['Private notes exposed','Keep the public feed on a holding graphic while you correct the assignment.']:a!==routes[0]||c!==routes[0]?['Public feed on hold','Send slides to both the audience and the recorder when ready.']:b!==routes[1]?['Speaker needs notes','Route Presenter View to the stage display only.']:['Routes ready to test','Check the screen from the lectern and play back a recording before loading presenter notes.']],
 imag:['Convert Frames to Delay','Count the frame intervals between the stage action and its image in the same recording.',[['Frame intervals',6,0,10000,1],['Capture rate (fps)',120,1,1000,'any']],(n,f)=>[fmt(n*1000/f)+' ms',fmt(n)+' intervals at '+f+' fps. One frame represents '+fmt(1000/f)+' ms.']],
 'projection-screen-size':['Will the Screen Fit?','Use visible width. The calculation excludes borders, supports, and mounting clearances.',[['Width',12,0.01,10000,'any'],['Unit',['ft','m']],['Aspect ratio',ratios],['Bottom above floor',4,0,10000,'any']],(w,u,r,h)=>[fmt(w/ratio(r))+' '+u+' high','Top edge at '+fmt(h+w/ratio(r))+' '+u+' · Diagonal '+fmt(Math.hypot(w,w/ratio(r)))+' '+u]],
 'slide-size':['Fit a Picture to a Screen','Preview a centered image on a 1,920 × 1,080 canvas. Blue shows the source. The dashed line marks an illustrative 8% inset.',[['Source',['4:3','16:9','16:10','21:9']],['Scaling',['Fit','Fill']]],(r,m)=>{
 const a=ratio(r),w=Math[m==='Fit'?'min':'max'](1920,1080*a),h=w/a
 const dx=Math.abs(1920-w)/2,dy=Math.abs(1080-h)/2
 const pic=this.querySelector('.picture')
 pic.style.width=w/19.2+'%';pic.style.height=h/10.8+'%'
 return [fmt(w)+' × '+fmt(h)+' px before crop',dx+dy<0.001?'Exact fit':fmt(Math.max(dx,dy))+' px '+(m==='Fit'?'unused':'cropped')+(dx>dy?' on each side':' at top and bottom')]
 }],
 'led-vs-projection':['Will the Camera Block the Beam?','Enter the proposed lens range. These example ratios are illustrative. Measure width and distance in the same unit.',[['Image width',5,0.01,10000,'any'],['Lens distance',8.2,0.01,10000,'any'],['Unit',units],['Minimum ratio',1.4,0.01,100,'any'],['Maximum ratio',2,0.01,100,'any']],(w,d,u,lo,hi)=>lo>hi?['Check the lens range','Minimum must be at or below maximum.']:[(d/w>=lo-1e-10&&d/w<=hi+1e-10?'Inside':'Outside')+' the example range','Required ratio '+fmt(d/w)+' · Lens position '+fmt(w*lo)+'–'+fmt(w*hi)+' '+u+'. Confirm shift and clearance separately.']]
 }
 const [title,hint,fields,compute]=labs[this.dataset.topic]
 this.innerHTML='<small>Video tool</small><h2>'+title+'</h2><p>'+hint+'</p><div class="labgrid">'+fields.map(([label,v,min,max,step])=>'<label>'+label+(Array.isArray(v)?'<select>'+v.map(s=>'<option>'+s+'</option>').join('')+'</select>':'<input required type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">')+'</label>').join('')+'</div>'+(this.dataset.topic==='slide-size'?'<div class="canvas" aria-hidden="true"><div class="picture"><b>Source</b></div></div>':'')+'<output aria-live="polite"></output><button type="button">Reset</button>'
 const controls=[...this.querySelectorAll('input,select')],out=this.querySelector('output')
 const screen=document.createElement('div')
 if(this.dataset.topic==='projection-screen-size'){
   screen.className='screen-fit'
   out.before(screen)
 }
 const sizing=this.dataset.topic==='projection-screen-size'
 const lens=this.dataset.topic==='led-vs-projection'
 const unit=sizing?controls[1]:lens?controls[2]:null
 let last=unit?.value
 const lengths=sizing?[0,3]:[0,1]
 if(unit){
  const note=document.createElement('p')
  note.textContent='Switch units to convert all lengths. Use the same unit for every distance.'
  out.before(note)
  setLimits()
 }
 function setLimits(){
  for(const j of lengths){
   const x=controls[j]
   x.min=j===3&&sizing?'0':unit.value==='ft'?'0.01':'0.003048'
   x.max=unit.value==='ft'?'10000':'3048'
  }
 }
 function convert(){
  if(!unit||unit.value===last)return
  const factor=unit.value==='m'?0.3048:1/0.3048
  for(const j of lengths){
   const x=controls[j]
   if(Number.isFinite(x.valueAsNumber))x.value=Number((x.valueAsNumber*factor).toFixed(9))
  }
  setLimits()
  last=unit.value
 }
 let view
 const reset=this.querySelector('button')
 if(sizing||lens){
   const open=document.createElement('button')
   open.type='button'
   open.textContent='View in 3D'
   open.setAttribute('aria-expanded','false')
   const panel=document.createElement('div')
   panel.hidden=true
   // Picture first, with the calculator fields underneath.
   this.querySelector('.labgrid').before(open,panel)
   open.onclick=async()=>{
     if(!view){
       open.disabled=true
       open.textContent='Loading 3D…'
       try{
         view=await loadRoom(sizing,panel,refresh)
       }catch{
         panel.hidden=false
         panel.textContent='Room view unavailable. The calculator below still works.'
         open.textContent='Retry 3D'
         return
       }finally{open.disabled=false}
     }
     panel.hidden=!panel.hidden
     this.classList.toggle('room-active',!panel.hidden)
   if(document.activeElement===open)panel.querySelector('button')?.focus({preventScroll:true})
     open.setAttribute('aria-expanded',String(!panel.hidden))
     open.textContent=panel.hidden?'View in 3D':'Close 3D'
     refresh()
   }
   openFromLink(open)
 }
 const refresh=()=>{
 convert()
 const i=controls.findIndex(x=>!x.validity.valid)
 if(screen.isConnected){
   screen.hidden=i>=0
   const [width,u,r,bottom]=controls.map(x=>x.value)
   view?.update(i<0,+width,u,+width/ratio(r),+bottom)
   if(i<0){
     const [w,u,r,h]=controls.map(x=>x.value)
     screen.style.aspectRatio=String(ratio(r))
     screen.textContent=w+' × '+fmt(w/ratio(r))+' '+u
   }
 }
 if(lens){
   const [w,d,u,lo,hi]=controls.map(x=>x.tagName==='INPUT'?x.valueAsNumber:x.value)
   view?.update(i<0&&lo<=hi,w,u,d,d/w>=lo-1e-10&&d/w<=hi+1e-10)
 }
 const [head,desc]=i<0?compute(...controls.map(x=>x.tagName==='INPUT'?x.valueAsNumber:x.value)):['Check '+fields[i][0].toLowerCase(),'Enter '+(fields[i][4]===1?'a whole number':'a value')+' from '+controls[i].min+' to '+controls[i].max+'.']
 const strong=document.createElement('strong');strong.textContent=head;out.replaceChildren(strong,desc)
 }
 this.oninput=refresh;this.onchange=refresh
 reset.onclick=()=>{view?.reset();controls.forEach(x=>x.tagName==='INPUT'?x.value=x.defaultValue:x.selectedIndex=0);if(unit){setLimits();last=unit.value}refresh()}
 refresh()
 }
})
