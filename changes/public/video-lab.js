customElements.define('video-lab',class extends HTMLElement{
 connectedCallback(){
 const fmt=n=>Number(n.toFixed(2)).toLocaleString('en-US')
 const units=['m','ft'],ratios=['16:9','4:3','16:10','21:9']
 const ratio=x=>x.split(':').reduce((a,b)=>a/b)
 const routes=['Slides','Presenter notes','Holding graphic']
 const labs={
 'hdmi-vs-sdi':['Check the Signal Chain','Example rig · HDMI laptop to SDI input. Assume compatible cables, unprotected video, and a converter that preserves timing.',[['Source',['1080p60','1080p50','1080p30']],['Converter',['HDMI to SDI','SDI to HDMI']],['Required input',['1080p50','1080p60','1080p30']]],(a,b,c)=>b!=='HDMI to SDI'?['Wrong direction','Start with an HDMI input and an SDI output.']:a!==c?['Timing mismatch','Set the laptop to '+c+' or verify a standards converter.']:['Format matches','Verify the model supports '+a+', then test the actual switcher input.']],
 'confidence-monitor':['Route the Presenter Feeds','Assign slides to both public destinations and notes to the stage display. Use fictional notes during rehearsal.',[['Audience',routes],['Stage display',routes],['Recorder',routes]],(a,b,c)=>[a,c].includes(routes[1])?['Private notes exposed','Keep the public feed on a holding graphic while you correct the assignment.']:a!==routes[0]||c!==routes[0]?['Public feed on hold','Send slides to both the audience and the recorder when ready.']:b!==routes[1]?['Speaker needs notes','Route Presenter View to the stage display only.']:['Routes ready to test','Check the screen from the lectern and play back a recording before loading presenter notes.']],
 imag:['Convert Frames to Delay','Count the frame intervals between the stage action and its image in the same recording.',[['Frame intervals',6,0,10000,1],['Capture rate (fps)',120,1,1000,'any']],(n,f)=>[fmt(n*1000/f)+' ms',fmt(n)+' intervals at '+f+' fps. One frame represents '+fmt(1000/f)+' ms.']],
 'projection-screen-size':['Size the Active Image','Use visible width. The calculation excludes borders, supports, and mounting clearances.',[['Width',12,0.01,10000,'any'],['Unit',['ft','m']],['Aspect ratio',ratios],['Bottom above floor',4,0,10000,'any']],(w,u,r,h)=>[fmt(w/ratio(r))+' '+u+' high','Top edge at '+fmt(h+w/ratio(r))+' '+u+' · Diagonal '+fmt(Math.hypot(w,w/ratio(r)))+' '+u]],
 'slide-size':['Fit a Picture to a Screen','Preview a centered image on a 1,920 × 1,080 canvas. Blue shows the source. The dashed line marks an illustrative 8% inset.',[['Source',['4:3','16:9','16:10','21:9']],['Scaling',['Fit','Fill']]],(r,m)=>{
 const a=ratio(r),w=Math[m==='Fit'?'min':'max'](1920,1080*a),h=w/a
 const dx=Math.abs(1920-w)/2,dy=Math.abs(1080-h)/2
 const pic=this.querySelector('.picture')
 pic.style.width=w/19.2+'%';pic.style.height=h/10.8+'%'
 return [fmt(w)+' × '+fmt(h)+' px before crop',dx+dy<0.001?'Exact fit':fmt(Math.max(dx,dy))+' px '+(m==='Fit'?'unused':'cropped')+(dx>dy?' on each side':' at top and bottom')]
 }],
 'led-vs-projection':['Check the Lens Position','Enter the proposed lens range. These example ratios are illustrative. Measure width and distance in the same unit.',[['Image width',5,0.01,10000,'any'],['Lens distance',8.2,0.01,10000,'any'],['Unit',units],['Minimum ratio',1.4,0.01,100,'any'],['Maximum ratio',2,0.01,100,'any']],(w,d,u,lo,hi)=>lo>hi?['Check the lens range','Minimum must be at or below maximum.']:[(d/w>=lo-1e-10&&d/w<=hi+1e-10?'Inside':'Outside')+' the example range','Required ratio '+fmt(d/w)+' · Lens position '+fmt(w*lo)+'–'+fmt(w*hi)+' '+u+'. Confirm shift and clearance separately.']]
 }
 const [title,hint,fields,compute]=labs[this.dataset.topic]
 const pilot = this.dataset.pilot==='yes' && this.dataset.topic==='projection-screen-size'
 if(pilot)fields.push(['Ceiling above floor',14,0.01,10000,'any'],['View',['Ballroom','Elevation']])
 this.innerHTML='<small>Video workshop</small><h2>'+title+'</h2><p>'+hint+'</p><div class="labgrid">'+fields.map(([label,v,min,max,step])=>'<label>'+label+(Array.isArray(v)?'<select>'+v.map(s=>'<option>'+s+'</option>').join('')+'</select>':'<input required type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">')+'</label>').join('')+'</div>'+(this.dataset.topic==='slide-size'?'<div class="canvas" aria-hidden="true"><div class="picture"><b>Source</b></div></div>':'')+'<output aria-live="polite"></output><button type="button">Reset</button>'
 const controls=[...this.querySelectorAll('input,select')],out=this.querySelector('output')
 const screen=document.createElement('div')
 if(this.dataset.topic==='projection-screen-size'){
   screen.className=pilot?'room13':'screen-fit'
   out.before(screen)
 }
 const sizing=this.dataset.topic==='projection-screen-size'
 const lens=this.dataset.topic==='led-vs-projection'
 const unit=sizing?controls[1]:lens?controls[2]:null
 let last=unit?.value
 const lengths=sizing?(pilot?[0,3,4]:[0,3]):[0,1]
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
 function room(){
  const [w,u,r,h,c,v]=controls.map(x=>x.value)
  const k=u==='ft'?1:1/0.3048
  const width=w*k, high=width/ratio(r), bottom=h*k, ceiling=c*k
  const gap=ceiling-bottom-high, elevation=v==='Elevation'
  const x=370-width*10,y=380-20*(bottom+high),roof=380-20*ceiling,base=380-20*bottom
  const dim=n=>fmt(n/k)+' '+u
  const warn=gap< -0.000001
  const report=(!elevation&&bottom<1?'The image extends below the stage. ':'')+(warn?'Image exceeds the ceiling by '+dim(-gap):'Space above the image: '+dim(Math.max(0,gap)))+'. Allow extra space for the frame, supports and mounting hardware.'
  if(width>34||y<16||roof<16||ceiling<1){
   screen.textContent='Outside the drawing area. The diagram shows up to '+dim(34)+' across and '+dim(18.2)+' high. '+report
   return
  }
  const chairs=[0,1].map(j=>Array.from({length:12},(_,i)=>'<rect x="'+(i*66-16+j*14)+'" y="'+(417+23*j)+'" width="53" height="51" rx="12" fill="'+(j?'#102543':'#294c76')+'"/>').join('')).join('')
  screen.innerHTML=`<svg viewBox="0 0 740 474" role="img" aria-label="Front view. Image ${dim(width)} wide and ${dim(high)} high. ${report}" style="display:block;width:100%;border-radius:12px">
  <defs>
   <linearGradient id="wall13" x2="0" y2="1"><stop stop-color="#163564"/><stop offset="1" stop-color="#537bab"/></linearGradient>
   <pattern id="scale13" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" stroke="#b5cce8" fill="none"/></pattern>
   <clipPath id="image13"><rect x="${x}" y="${y}" width="${width*20}" height="${high*20}"/></clipPath>
  </defs>
  <rect width="740" height="474" fill="${elevation?'#eff6ff':'#0d2241'}"/>
  <rect y="${roof}" width="740" height="${380-roof}" fill="${elevation?'url(#scale13)':'url(#wall13)'}"/>
  ${elevation?'':`<g opacity=".35" stroke="#a8cfea">${[60,120,180,560,620,680].map(a=>'<path d="M'+a+' '+roof+' V380"/>').join('')}</g><path fill="#859ebd" d="M0 380H740V474H0z"/><path fill="#192e4b" d="M50 360H690V380H50z"/><path fill="#38618f" d="M68 350H672L690 360H50z"/>${chairs}`}
  <g stroke="#0e233f" stroke-width="4"><path d="M${x} ${base}V360m-13 0h26 M${740-x} ${base}V360m-13 0h26"/></g>
  <rect x="${x}" y="${y}" width="${width*20}" height="${high*20}" fill="white" stroke="#0a1b31" stroke-width="6"/>
  <g clip-path="url(#image13)"><g transform="translate(${x},${y}) scale(${width*20/240},${high*20/135})">
  <rect width="240" height="135" fill="#eaf2ff"/><circle cx="212" cy="113" r="84" fill="#1764db"/><circle cx="220" cy="112" r="53" fill="#5ee0ce"/>
  <path fill="#183458" d="M20 45h108v9H20zM20 62h82v9H20zM20 89h42v4H20z"/></g></g>
  ${elevation?`<g fill="#103968" font-size="20" font-weight="600"><text x="370" y="${y+high*10+6}" text-anchor="middle" stroke="white" stroke-width="5" paint-order="stroke">${dim(width)} × ${dim(high)}</text><text x="22" y="416">Bottom · ${dim(bottom)}</text><text x="22" y="448">Top · ${dim(bottom+high)}</text><text x="478" y="416">Ceiling · ${dim(ceiling)}</text></g>`:
  '<g transform="translate(152 360)"><path d="M-12 0l3-57h19l5 57M-16-50l4-46 20-2 23 24 15-5" fill="none" stroke="#101e34" stroke-width="9" stroke-linejoin="round"/><path d="M-13-96L8-99 15-47H-13Z" fill="#23b9ba"/><circle cy="-108" r="9" fill="#f0bc93"/><path d="M-9-106q-4-18 17-10v6h-12v8z" fill="#18263a"/></g><path fill="#102545" d="M74 286h52l-6 74H81z"/><path stroke="#56d8cf" stroke-width="4" d="M74 289h52"/>'}
  <path d="M0 ${roof}H740" stroke="${warn?'#ff7044':'#49dacf'}" stroke-width="4" stroke-dasharray="10 5"/>
  </svg><p><b>${report}</b></p><small>Fixed scale · Dashed line = ceiling. ${elevation?'Dimensions describe the image only.':'Presenter '+dim(5.83)+' tall on a '+dim(1)+' stage.'}</small>`
 }
 const refresh=()=>{
 convert()
 const i=controls.findIndex(x=>!x.validity.valid)
 if(screen.isConnected){
   screen.hidden=i>=0
   if(i<0&&pilot)room()
   else if(i<0){
     const [w,u,r,h]=controls.map(x=>x.value)
     screen.style.aspectRatio=String(ratio(r))
     screen.textContent=w+' × '+fmt(w/ratio(r))+' '+u
   }
 }
 const [head,desc]=i<0?compute(...controls.map(x=>x.tagName==='INPUT'?x.valueAsNumber:x.value)):['Check '+fields[i][0].toLowerCase(),'Enter '+(fields[i][4]===1?'a whole number':'a value')+' from '+controls[i].min+' to '+controls[i].max+'.']
 const strong=document.createElement('strong');strong.textContent=head;out.replaceChildren(strong,desc)
 }
 this.oninput=refresh;this.onchange=refresh
 this.querySelector('button').onclick=()=>{controls.forEach(x=>x.tagName==='INPUT'?x.value=x.defaultValue:x.selectedIndex=0);if(unit){setLimits();last=unit.value}refresh()}
 refresh()
 }
})
