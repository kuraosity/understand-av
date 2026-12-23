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
  if(workshop){
   const note=document.createElement('div')
   note.className='practice'
   const hints={
    'audio-mixers':'Use the arrow keys to move the fader by 1 dB. Watch which send stays at unity.',
    'color-temperature':'Use the arrow keys in 100 K steps. Match both values, then change just the camera setting.',
    'pa-system':'Move the side offset while keeping the forward distance fixed. Find the point where the seat leaves the nominal coverage angle.',
    'stage-plot':'Switch to the performer’s view. Check that the moderator stays in the same physical chair.',
    'stage-lighting':'Choose a result for each position. Use the remaining list as your next rehearsal checklist.',
    'paths':'Switch between the room and the remote guest. Check where the two audio paths diverge.',
    'terms':'Search by abbreviation or select a department. Clear restores the full list.',
    'conference-av':'Use the list during your room walk. Print the page before leaving to retain your checks.',
    'run-of-show':'Compare the calls. Decide what the audience should see while the crew confirms readiness.',
    'led-vs-projection':'Keep the screen width fixed and change the lens distance. Check the required ratio against the lens range.',
    'dmx-lighting':'Try 14 channels per fixture. The bar shows the occupied portion of one universe. Red means the requested block exceeds it.',
    'led-pixel-pitch':'Each tile represents one cabinet. Change the row count and compare the new shape with your slide format.',
    'projection-screen-size':'The diagram shows image proportions. Compare the top edge with the lowest obstruction in the room.',
    'slide-size':'Switch from Fit to Fill. Which edges would lose a sponsor logo?',
    'signal-flow':'After choosing a response, name the first point where you would listen to the recording feed.',
    'feedback':'Before resetting, identify which speaker can still feed sound back to the microphone.'
   }
   if(!hints[workshop.dataset.topic])return
   note.textContent=hints[workshop.dataset.topic]
   if(workshop.dataset.topic==='terms')workshop.before(note)
   else workshop.after(note)
  }
 }
 document.addEventListener('keydown',e=>{
  const menu=document.querySelector('header details[open]')
  if(menu&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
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
 }
 if(document.readyState==='complete')prepare()
 else document.addEventListener('DOMContentLoaded',prepare)
 window.addEventListener('hashchange',prepare)
})()

// Draw from the same inputs as the workshop. No remote calls or persistent storage.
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
   bars([['Time available',a],['Time required',b+c+d]],v=>v+' min')
  }else if(topic==='pa-system'){
   const angle=c*Math.PI/360,r=131,x=180,y=158,scale=r/Math.hypot(a,b)
   const dx=r*Math.sin(angle),dy=r*Math.cos(angle)
   const sx=x+b*scale,sy=y-a*scale
   // Only calculated coordinates enter the SVG.
   frame.innerHTML=`<svg viewBox="0 0 360 184" aria-hidden="true">
    <path d="M${x} ${y} L${x-dx} ${y-dy} A131 131 0 0 1 ${x+dx} ${y-dy}Z" fill="#d7ebff" stroke="#0756c9" stroke-width="1.6"/>
    <path d="M180 158V12 M180 ${sy}H${sx}" stroke="#537390" stroke-dasharray="4 4" fill="none"/>
    <path d="M180 158L${sx} ${sy}" stroke="#08254b" stroke-width="2"/>
    <rect x="169" y="154" width="22" height="12" rx="2" fill="#09264c"/>
    <circle cx="${sx}" cy="${sy}" r="6" fill="#a43d04" stroke="white" stroke-width="2"/>
    <g font-size="12" fill="#09264c" font-weight="650"><text x="180" y="181" text-anchor="middle">Speaker</text><text x="${sx+9}" y="${sy-7}">Seat</text></g></svg>`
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
 if(['conference-av','event-av-cost','compare-av-quotes','breakout-rooms','venue-walkthrough','pa-system','confidence-monitor'].includes(topic)){
  out.before(frame)
  for(const event of ['input','change','click'])box.addEventListener(event,draw)
  draw()
 }
 if(topic==='terms'||box.querySelector('[aria-pressed]'))return
 const bar=el('div','','result-tools')
 const copy=el('button',topic==='av-rfp'||topic==='av-technician'?'Copy Draft':'Copy Results')
 copy.type='button'
 const msg=el('span','')
 msg.setAttribute('role','status')
 const reset=box.querySelector('button:not([aria-pressed])')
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
  const text=[box.getAttribute('aria-label'),...lines,'',out.innerText,'','https://understandav.com'+(window.UAV_PREVIEW_INDEX?location.hash.slice(1).split('#')[0]:location.pathname)].join('\n')
  try{await navigator.clipboard.writeText(text);msg.textContent='Copied to clipboard.'}
  catch{
   const field=el('textarea','')
   field.readOnly=true;field.value=text;field.setAttribute('aria-label','Workshop summary')
   bar.append(field);field.focus();field.select()
   msg.textContent='Select and copy the summary below.'
  }
 }
}
