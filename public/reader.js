// Apply enhancements to the static page and to each offline preview route.
(()=>{
 function setup(){
  const article=document.querySelector('.reading article')
  if(!article||article.dataset.ready)return
  article.dataset.ready='yes'
  for(const label of article.querySelectorAll('p strong')){
   if(!/^Copy into (your|the room) brief/i.test(label.textContent))continue
   const inline=label.parentElement.textContent.slice(label.textContent.length).trim()
   const target=inline?label.parentElement:label.parentElement.nextElementSibling
   if(!target)continue
   const button=document.createElement('button')
   button.className='copy-brief'
   button.type='button'
   button.textContent='Copy Brief'
   button.setAttribute('aria-live','polite')
   button.onclick=async()=>{
    try{
     await navigator.clipboard.writeText(inline||target.innerText)
     button.textContent='Copied'
    }catch{
     button.textContent='Select the text above to copy'
    }
    setTimeout(()=>button.textContent='Copy Brief',3500)
   }
   target.after(button)
  }
  const workshop=article.querySelector('#workshop')
  if(['microphone-choice','feedback','signal-flow'].includes(workshop?.dataset.topic)&&!window.UAV_PREVIEW_INDEX)import('/visuals.js').then(m=>m.show(workshop,workshop.dataset.topic)).catch(()=>{})
  if(workshop){
   const note=document.createElement('div')
   note.className='practice'
   const hints={
    'live-streaming':'Add a second backup stream at the same bitrate. Is there still room to spare?',
    'hybrid-events':'Fix the setup, then break one path on purpose. Who would notice first?',
    'event-power':'Add one coffee urn. How many lights would you have to remove to make room for it?',
    'video-switchers':'Think of the last event you watched on a screen. Did the picture cut or fade, and why?',
    'show-calling':'Call the standby on the very first line, then try it one line before the cue. Which is easier for the crew?',
    'captions':'Try 200 seats, then 500, then 1,000. Does the number of receivers grow at the same rate?',
    'breakout-rooms':'Add two minutes to the walk. Does the operator run out of time while walking or while setting up?',
    'venue-walkthrough':'Try a 60-minute window with 15 minutes for delivery, 35 for setup, and 20 for testing. Which task crosses the deadline?',
    'audio-mixers':'Use the arrow keys to move the fader by 1 dB. Watch which send stays at unity.',
    'color-temperature':'Use the arrow keys in 100 K steps. Match both values, then change just the camera setting.',
    'pa-system':'Aim the narrow speaker for the most seats, then switch to the wide one. Which change helped more?',
    'stage-plot':'Stand in the room and point to stage left. Then switch to the stage view. Were you right?',
    'uplighting':'Switch to the dark curtain. Can extra lights make up for the surface?',
    'stage-lighting':'Turn on only the back light, then only the front. What does each one add?',
    'paths':'Switch between the room and the remote guest. See where the two sound paths split.',
    'terms':'Search by abbreviation or select a department. Clear goes back to one letter at a time.',
    'conference-av':'Use the list during your room walk. Print the page before leaving to retain your checks.',
    'run-of-show':'Compare the calls. Decide what the audience should see while the crew confirms readiness.',
    'led-vs-projection':'You cleared the shadow three ways. Which would be easiest in your room?',
    'dmx-lighting':'Start at 25 with 40 fixtures. Change each fixture from 12 to 14 channels. Which fixture is the first that cannot fit entirely in this universe?',
    'led-pixel-pitch':'For square cabinets, compare 8 columns by 4 rows with 8 by 5. Watch the empty space move from the sides to the top and bottom.',
    'projection-screen-size':'Look up in the next room you visit. What’s the lowest thing a screen would have to miss?',
    'slide-size':'Switch from Fit to Fill. Which edges would lose a sponsor logo?',
    'signal-flow':'After choosing a response, name the first point where you would listen to the recording feed.',
    'feedback':'Before resetting, identify which speaker can still feed sound back to the microphone.'
   }
   if(!hints[workshop.dataset.topic])return
   const tip=document.createElement('p')
   tip.textContent=hints[workshop.dataset.topic]
   note.append(tip)
   if(workshop.dataset.topic==='terms')(article.querySelector('.tool-from')||workshop).before(note)
   else workshop.after(note)
  }
 }
 document.addEventListener('keydown',e=>{
  const menu=document.querySelector('header details[open]')
  if(menu&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus({preventScroll:true})}
 })
 document.addEventListener('click',e=>{
  const menu=document.querySelector('header details[open]')
  if(menu&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false
 })
 window.addEventListener('hashchange',()=>requestAnimationFrame(setup))
 if(document.readyState==='complete')setup()
 else document.addEventListener('DOMContentLoaded',setup)
})()

// Called after the custom elements render, including offline preview navigation.
;(()=>{
 function prepare(){
  const box=document.getElementById('workshop')
  if(!box||box.dataset.enhanced||!box.querySelector('output'))return
  box.dataset.enhanced='yes'
  const heading=box.querySelector('h2'),out=box.querySelector('output')
  box.setAttribute('role','region')
  box.setAttribute('aria-label',heading?.textContent|| (box.dataset.topic==='terms'?'Glossary filters':'Signal path explorer'))
  out.id='workshop-result'
  out.setAttribute('aria-atomic','true')
  const controls=[...box.querySelectorAll('input,select')]
  out.setAttribute('for',controls.map((el,i)=>el.id='workshop-field-'+i).join(' '))
  function sync(){
   for(const el of controls){
    if(el.type==='number'){
     el.required=true
     const invalid=!el.validity.valid
     el.setAttribute('aria-invalid',String(invalid))
     if(invalid)el.setAttribute('aria-describedby',out.id)
     else el.removeAttribute('aria-describedby')
    }
    if(el.type==='range'){
     el.setAttribute('aria-valuetext',el.previousElementSibling.textContent||el.value)
    }
   }
  }
  box.addEventListener('input',sync)
  box.addEventListener('change',sync)
  box.addEventListener('click',sync)
  sync()
  addWorkshopView(box,controls,out)
  addPoster(box)
  // One quiet line at the end of the tool.
  const lesson=box.previousElementSibling
  if(lesson?.matches('.lesson-notice'))box.append(lesson)
 }
 if(document.readyState==='complete')prepare()
 else document.addEventListener('DOMContentLoaded',prepare)
 window.addEventListener('hashchange',prepare)
})()

// The 3D room is the main view. Wide screens open it on approach. Phones tap the picture.
function addPoster(box){
 const open=box.querySelector(':scope>button[aria-expanded]:not(.deeper)')
 const [src,text]={'projection-screen-size':['/screen-room.webp','Open the 3D room'],'pa-system':['/pa-room.webp','Open the 3D room'],'led-vs-projection':['/throw-room.webp','Open the 3D room'],'video-switchers':['/switch-room.webp','Open the 3D room'],'stage-lighting':['/light-room.webp','Open the 3D stage'],uplighting:['/uplight-room.webp','Open the 3D wall'],'stage-plot':['/plot-room.webp','Open the 3D stage']}[box.dataset.topic]||[]
 if(!open||!src||window.UAV_PREVIEW_INDEX)return
 const img=new Image(800,450)
 img.src=src;img.alt='';img.loading='lazy'
 const poster=document.createElement('button'),name=document.createElement('span')
 poster.type='button';poster.className='poster';name.textContent=text
 poster.append(img,name)
 open.before(poster)
 poster.onclick=()=>open.click()
 const plain=document.createElement('button')
 plain.type='button';plain.className='plain-form';plain.textContent='Use the form instead'
 plain.onclick=()=>box.classList.add('plain')
 poster.after(plain);box.classList.add('posed')
 const wide=matchMedia('(min-width:741px)').matches&&!navigator.connection?.saveData&&document.createElement('canvas').getContext('webgl2')
 if(!wide)return
 const near=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return
  near.disconnect()
  if(open.getAttribute('aria-expanded')==='false'&&!open.disabled)open.click()
 },{rootMargin:'150px'})
 near.observe(poster)
}
// Draw from the same inputs as the tool. No remote calls or persistent storage.
function addWorkshopView(box,fields,out){
 const topic=box.dataset.topic
 const frame=document.createElement('div')
 frame.className='field-view'
 const el=(tag,text,cls)=>{
  const n=document.createElement(tag)
  if(cls)n.className=cls
  n.textContent=text
  return n
 }
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
 function bars(rows,unit){
  const max=Math.max(1,...rows.map(r=>r[1]))
  for(const [label,value] of rows){
   const line=el('div','','breakdown')
   const track=el('div','','scale-line'),fill=el('i','')
   fill.style.width=value/max*100+'%'
   track.append(fill)
   line.append(el('b',label),el('b',unit(value)),track)
   frame.append(line)
  }
 }
 function draw(){
  const [a,b,c,d,e,f,g,h]=fields.map(x=>x.type==='number'||x.type==='range'?x.valueAsNumber:x.value)
  frame.replaceChildren()
  if(fields.some(x=>!x.validity.valid))return
  if(topic==='event-av-cost'){
   bars([['Main room',a],['Breakouts',b*c],['Crew',d*e*f],['Venue',g],['Travel',h]],money)
  }else if(topic==='compare-av-quotes'){
   bars([['A with additions',Math.round((a+c+e+g)*100)/100],['B with additions',Math.round((b+d+f+g)*100)/100]],money)
  }else if(['breakout-rooms','venue-walkthrough'].includes(topic)){
   const names=topic==='breakout-rooms'?['Pack up','Walk','Setup']:['Delivery','Setup','Testing']
   const end=b+c+d,span=Math.max(a,end,1)
   const strip=el('div','','task-strip')
   strip.setAttribute('aria-hidden','true')
   frame.append(el('b','Deadline · '+a+' min'),strip)
   let start=0
   ;[b,c,d].forEach((duration,i)=>{
    const finish=start+duration
    const block=el('i','','phase-'+i)
    block.style.width=duration/span*100+'%'
    strip.append(block)
    const row=el('div','','phase-row')
    row.append(el('i','','phase-'+i),el('span',names[i]),el('b',duration?start+'–'+finish+' min':'No time allocated'))
    if(finish>a&&duration>0)row.append(el('small',Math.min(duration,finish-a)+' min past deadline'))
    frame.append(row)
    start=finish
   })
   const limit=el('span')
   limit.style.left=a/span*100+'%'
   strip.append(limit)
  }else if(topic==='led-vs-projection'){
   if(d>e)return
   const low=a*d,high=a*e,span=Math.max(high,b)
   const unit=n=>Number(n.toPrecision(6))+' '+c
   const strip=el('div','','lens-strip')
   strip.setAttribute('aria-hidden','true')
   const range=el('i'),marker=el('span')
   range.style.left=low/span*100+'%'
   range.style.width=(high-low)/span*100+'%'
   marker.style.left=b/span*100+'%'
   strip.append(range,marker)
   const inside=b/a>=d-1e-10&&b/a<=e+1e-10
   frame.append(el('b','Screen to lens · '+unit(b)),strip,
    el('div','Blue range · '+unit(low)+' to '+unit(high)),
    el('div',inside?'The marker falls within the entered lens range.':'To reach the nearest limit, move the lens '+unit(Math.abs(b-(b<low?low:high)))+(b<low?' farther from the screen.':' closer to the screen.'),'diagram-note'))
  }else if(topic==='led-pixel-pitch'){
   const width=a*c,height=b*d
   const r=width/height,slide=16/9
   const wall=el('div','','slide-wall'),pic=el('div')
   const same=width*9===height*16
   frame.append(el('b','16:9 slide · Fit without cropping'))
   if(r>=.2&&r<=6){
    wall.style.aspectRatio=String(r)
    wall.style.maxWidth=Math.min(360,144*r)+'px'
    pic.style.width=Math.min(1,slide/r)*100+'%'
    pic.style.height=Math.min(1,r/slide)*100+'%'
    wall.append(pic)
    frame.append(wall)
   }
   const gap=r>slide?(width-height*slide)/2:(height-width/slide)/2
   frame.append(el('div',same?'Exact fit. The slide fills the canvas.':'Unused space ≈ '+Number(gap.toFixed(2))+' px '+(r>slide?'on each side.':'at both top and bottom.'),'diagram-note'))
  }else if(topic==='dmx-lighting'){
   const available=513-a,fit=Math.min(c,Math.floor(available/b)),end=a+fit*b-1
   frame.append(el('b','Complete fixtures · '+fit+' of '+c))
   if(fit)frame.append(el('div','First fixture · '+a+'–'+(a+b-1)))
   if(fit>1)frame.append(el('div','Last complete fixture · '+(end-b+1)+'–'+end))
   frame.append(el('div',fit<c?'Fixture '+(fit+1)+' needs '+b+' channels. Only '+(512-end)+' remain in this block.':(512-end)+' addresses follow this block. Check other reservations.','diagram-note'))
  }else if(topic==='pa-system'){
   const angle=c*Math.PI/360,r=131,x=180,y=158,scale=r/Math.hypot(a,b)
   const dx=r*Math.sin(angle),dy=r*Math.cos(angle)
   const sx=x+b*scale,sy=y-a*scale
   // Only calculated coordinates enter the SVG.
   frame.innerHTML=`<svg viewBox="0 0 360 184" aria-hidden="true">
    <path d="M${x} ${y} L${x-dx} ${y-dy} A131 131 0 0 1 ${x+dx} ${y-dy}Z" fill="#f1f7ff" stroke="#0b5ae8" stroke-width="1.6"/>
    <path d="M180 158V12 M180 ${sy}H${sx}" stroke="#0b5ae8" stroke-dasharray="4 4" fill="none"/>
    <path d="M180 158L${sx} ${sy}" stroke="#0b5ae8" stroke-width="2"/>
    <rect x="169" y="154" width="22" height="12" rx="2" fill="#0b5ae8"/>
    <circle cx="${sx}" cy="${sy}" r="6" fill="#b4401f" stroke="white" stroke-width="2"/>
    <g font-size="12" fill="#0b5ae8" font-weight="650"><text x="180" y="181" text-anchor="middle">Speaker</text><text x="${sx+9}" y="${sy-7}">Seat</text></g></svg>`
   frame.append(el('div','Top view · The shaded sector shows the nominal angle, not a distance limit.','diagram-note'))
  }else if(topic==='confidence-monitor'){
   for(const [i,name] of ['Audience','Presenter','Recorder'].entries()){
    const ok=fields[i].selectedIndex===(i===1?1:0)
    const row=el('div','',ok?'route-ok':'route-check')
    row.append(el('b',name),el('span',fields[i].value),el('b',ok?'✓ Ready':'Review'))
    frame.append(row)
   }
  }else if(topic==='conference-av'){
   const bar=document.createElement('progress')
   bar.max=fields.length;bar.value=fields.filter(x=>x.checked).length
   bar.setAttribute('aria-label','Room checks completed')
   frame.append(bar)
  }
 }
 if(['dmx-lighting','led-pixel-pitch','led-vs-projection','conference-av','event-av-cost','compare-av-quotes','breakout-rooms','venue-walkthrough','pa-system','confidence-monitor'].includes(topic)){
  out.before(frame)
  for(const event of ['input','change','click'])box.addEventListener(event,draw)
  draw()
 }
 if(topic==='terms'||topic==='show-calling'||box.querySelector('[aria-pressed]'))return
 const bar=el('div','','result-tools')
 const copy=el('button',topic==='av-rfp'||topic==='av-technician'?'Copy Draft':'Copy Results')
 copy.type='button'
 const msg=el('span','')
 msg.setAttribute('role','status')
 const reset=box.querySelector('button:not([aria-pressed],[aria-expanded])')
 bar.append(copy,reset,msg)
 box.append(bar)
 const clear=()=>{msg.textContent='';bar.querySelector('textarea')?.remove()}
 for(const event of ['input','change','click'])box.addEventListener(event,clear)
 copy.onclick=async event=>{
  event.stopPropagation()
  clear()
  const bad=fields.find(x=>!x.validity.valid)
  if(bad){bad.focus();msg.textContent='Correct the highlighted fields first.';return}
  const lines=fields.filter(x=>!x.closest('[hidden]')).map(x=>{
   const name=x.type==='checkbox'?x.labels[0].textContent.trim():x.labels[0].firstChild.textContent.trim()
   const value=x.type==='checkbox'?(x.checked?'Confirmed':'Open'):x.getAttribute('aria-valuetext')||x.value.trim()||'To confirm'
   return name+' — '+value
  })
  const text=[box.getAttribute('aria-label'),'For education only. Visuals are not to scale. Verify all results before use.',...lines,'',out.innerText,'','https://understandav.com'+(window.UAV_PREVIEW_INDEX?location.hash.slice(1).split('#')[0]:location.pathname)].join('\n')
  try{await navigator.clipboard.writeText(text);msg.textContent='Copied to clipboard.';const was=copy.textContent;copy.textContent='Copied';copy.classList.add('done');copy.disabled=true;setTimeout(()=>{copy.textContent=was;copy.classList.remove('done');copy.disabled=false},1600)}
  catch{
   const field=el('textarea','')
   field.readOnly=true;field.value=text;field.setAttribute('aria-label','Tool summary')
   bar.append(field);field.focus();field.select()
   msg.textContent='Select and copy the summary below.'
  }
 }
}

// Contents. Wide screens keep the list beside the guide. Smaller ones get a slim row under the header.
{
 const rail=document.querySelector('.toc'),bar=document.querySelector('body>header')
 const links=[...document.querySelectorAll('.toc li a')],heads=links.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))))
 if(rail&&bar&&links.length&&heads.every(Boolean)){
  const root=document.documentElement,row=document.createElement('details'),now=document.createElement('b'),done=document.createElement('i'),label=document.createElement('span'),top=document.createElement('summary'),panel=document.createElement('nav')
  row.className='here';label.textContent='In this guide';panel.setAttribute('aria-label','Jump to a section')
  panel.append(...[...rail.children].filter(n=>!n.matches('small')).map(n=>n.cloneNode(true)))
  top.append(label,now);row.append(top,panel,done);bar.append(row)
  const copies=[...panel.querySelectorAll('li a')],article=document.querySelector('.reading article')
  let wait=0,last=-2
  const mark=()=>{
   wait=0
   const at=heads.findLastIndex(h=>h.getBoundingClientRect().top<innerHeight*.35),box=article.getBoundingClientRect()
   root.classList.toggle('reading-now',at>=0&&box.bottom>innerHeight*.3)
   done.style.scale=Math.max(0,Math.min(1,(innerHeight*.35-box.top)/Math.max(1,box.height-innerHeight*.65)))+' 1'
   if(at===last)return
   last=at;now.textContent=at<0?'':links[at].textContent.trim()
   for(const set of [links,copies])set.forEach((a,i)=>i===at?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
  }
  addEventListener('scroll',()=>{wait||=requestAnimationFrame(mark)},{passive:true});mark()
 }
}

// The header stays in reach. On phones it steps aside while reading down and returns on the way up.
{
 const root=document.documentElement,phone=matchMedia('(max-width:760px)'),calm=matchMedia('(prefers-reduced-motion:reduce)')
 let last=scrollY,ready=false,wait=0
 const settle=()=>{last=scrollY;ready=true}
 addEventListener('load',()=>setTimeout(settle,600))
 const move=()=>{
  wait=0
  const y=scrollY,by=y-last
  if(!ready)return
  if(Math.abs(by)<6)return
  last=y
  root.classList.toggle('tucked',phone.matches&&by>0&&y>140&&!document.querySelector('header details[open]'))
 }
 addEventListener('scroll',()=>{wait||=requestAnimationFrame(move)},{passive:true})
 phone.addEventListener('change',()=>root.classList.remove('tucked'))
 // Links within a page glide. Links from another page open in place at once.
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href*="#"]')
  if(!a||calm.matches||e.ctrlKey||e.metaKey||a.pathname!==location.pathname||a.origin!==location.origin)return
  root.style.scrollBehavior='smooth'
  setTimeout(()=>root.style.scrollBehavior='',1500)
 })
}

// Rows open when a link points at them, so every link lands on words people can see.
{
 const rows=[...document.querySelectorAll('.row')],all=document.querySelector('[data-open-all]')
 const show=(hash,land)=>{
  const el=hash.length>1&&document.getElementById(decodeURIComponent(hash.slice(1))),row=el&&el.closest('.row')
  if(!row)return
  row.open=true
  if(row.hidden)reveal()
  if(land)requestAnimationFrame(()=>row.querySelector('summary').scrollIntoView())
 }
 // A long list starts with six rows.
 const extra=all&&rows.length>7?rows.slice(6):[],more=document.createElement('button')
 const reveal=()=>{for(const r of extra)r.hidden=false;more.remove()}
 if(extra.length){
  for(const r of extra)r.hidden=true
  more.type='button';more.className='rows-more';more.textContent='Show '+extra.length+' more'
  more.onclick=()=>{reveal();extra[0].querySelector('summary').focus({preventScroll:true})}
  rows.at(-1).after(more)
 }
 if(all){
  const name=()=>all.textContent=rows.every(r=>r.open)?'Close all':'Open all'
  all.hidden=false
  all.onclick=()=>{const open=!rows.every(r=>r.open);if(open)reveal();for(const r of rows)r.open=open;name()}
  for(const r of rows)r.addEventListener('toggle',name)
 }
 let shut=[]
 addEventListener('beforeprint',()=>{reveal();shut=rows.filter(r=>!r.open);for(const r of shut)r.open=true})
 addEventListener('afterprint',()=>{for(const r of shut)r.open=false})
 addEventListener('hashchange',()=>show(location.hash,true))
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#"]');if(a&&a.pathname===location.pathname&&a.hash===location.hash)show(a.hash,true)})
 show(location.hash,true)
}
// Invite others: a phone opens its share menu, and a computer copies the link.
{
 let ready;const get=()=>ready||=import('/share.js')
 for(const b of document.querySelectorAll('[data-invite]')){
  for(const e of ['pointerenter','focus','touchstart'])b.addEventListener(e,()=>get().catch(()=>{ready=null}),{once:true,passive:true})
  b.addEventListener('click',()=>get().then(m=>m.share(b,{url:b.dataset.invite,text:'Learn how live events work with free games and guides.'})).catch(()=>{ready=null}))
 }
}
