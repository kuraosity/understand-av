customElements.define('stage-lab',class extends HTMLElement{
 connectedCallback(){
 const input=(label,n,min,max,step=1)=>'<label>'+label+'<input type="number" required value="'+n+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>'
 const select=(label,opts)=>'<label>'+label+'<select>'+opts.map(v=>'<option>'+v+'</option>').join('')+'</select></label>'
 const slider=(label,v)=>'<label>'+label+' <b></b><input type="range" min="2800" max="7000" step="100" value="'+v+'"></label>'
 const text=(label,hint)=>'<label>'+label+'<input maxlength="120" autocomplete="off" placeholder="'+hint+'"></label>'
 const labs={
 'color-temperature':['Compare Two White Points','Move either control to predict the direction of a color cast. Swatches are illustrative and cannot calibrate a camera.',slider('Light',3200)+slider('Camera white balance',5600),([l,c],paint)=>{
 const d=(c-l)/4200
 paint('<div class="swatch"><span>Neutral reference</span><span style="background:rgb('+[235+Math.min(0,d*110),235-Math.abs(d)*42,235-Math.max(0,d*145)].join(',')+')">Camera example</span></div>')
 return [d===0?'Matched settings':d>0?'Warmer appearance':'Cooler appearance','Try matching the two values. Tint and the actual spectrum can still affect the picture.']
 }],
 uplighting:['Space the Uplights','Use one unit throughout. Enter equal, uninterrupted wall sections. End offsets apply at both ends of each section.',input('Length per section',24,0.01,10000,'any')+input('End offset',3,0,5000,'any')+input('Maximum gap',6,0.01,10000,'any')+input('Sections',2,1,100)+select('Unit',['ft','m']),([l,e,g,n,u],paint)=>{
 const span=l-2*e
 if(span<0)return ['Offsets overlap','Reduce the offset or increase the length.']
 const gaps=Math.ceil(span/g-1e-10),count=gaps+1
 if(count<=24)paint('<div class="wall" aria-hidden="true">'+Array.from({length:count},(_,i)=>'<i style="left:'+100*(e+(gaps?i*span/gaps:0))/l+'%"></i>').join('')+'</div>One wall section')
 return [count*n+' fixtures',count+' per section · '+(gaps?'Gap ≈ '+Number((span/gaps).toFixed(3))+' '+u:'One center point')+'. Test the spacing on the actual wall.']
 }],
 'stage-plot':['Read the Stage from Either Side','Switch viewpoints to check left and right. The panel labels stay with the chairs. This sketch is not to scale.',select('View from',['Audience','Performer'])+select('Setup',['Panel','Keynote'])+select('Moderator position',['P5','P3','P1']),([v,s,m],paint)=>{
 const rev=v==='Performer',panel=s==='Panel'
 this.querySelectorAll('label')[2].hidden=!panel
 const row=panel?['P1','P2','P3','P4','P5']:['L1','','Host','','']
 const caption=rev?'Stage left · looking toward audience · Stage right':'Stage right · looking toward stage · Stage left'
 paint('<div class="plan">'+(rev?row.reverse():row).map(x=>'<span class="'+(x&&(x===m||!panel)?'focus':'')+'">'+x+'</span>').join('')+'</div>'+caption)
 return panel?['Moderator at '+m,m==='P3'?'Center stage. Confirm the microphone assignment.':(m==='P1'?'Stage right':'Stage left')+'. Read the revised position back to audio.']:['Lectern at L1','Stage right, on the audience’s left. The host starts at center.']
 }],
 'stage-lighting':['Can the Audience See the Lectern?','Switch the front, side, and back lights in 3D. Then use the list on site to mark what you see at each position.', ['Lectern','Crossing','Center mark','Outer chair'].map(x=>select(x,['Untested','Even','Shadow','Too bright'])).join(''),(states,paint)=>{
 const labels=['Lectern','Crossing','Center mark','Outer chair']
 paint('<div class="light-map">'+states.map((x,i)=>'<div class="'+(x==='Even'?'even':x==='Untested'?'waiting':'retest')+'"><b>'+labels[i]+'</b><span>'+x+'</span></div>').join('')+'</div><div class="map-caption">Audience view · Walk the four marks in both directions.</div>')
 const open=states.flatMap((x,i)=>x==='Even'?[]:[labels[i]+' · '+x])
 return [(4-open.length)+' of 4 even',open.join(' / ')||'Repeat with the camera operator before saving the cue.']
 }],
 'av-technician':['Write a Shift Handoff','Use role names and avoid private details. This note stays on this page. Copy it before leaving.',text('Last confirmed result','Lectern clear in room')+text('Open issue','Remote host hears silence')+text('Owner and next action','Audio lead checks outgoing mix')+text('Decision time','10:18 local time'),(values)=>[values.every(x=>x.trim())?'Handoff ready to review':'Draft handoff',values.map((x,i)=>['Confirmed','Open','Next','Decision'][i]+' — '+(x.trim()||'Pending')).join('\n')]]
 }
 const [title,hint,fields,calc]=labs[this.dataset.topic]
 this.innerHTML='<small>Production tool</small><h2>'+title+'</h2><p>'+hint+'</p><div class="labgrid">'+fields+'</div><div class="drawing"></div><output aria-live="polite"></output><button type="button">Reset</button>'
 const controls=[...this.querySelectorAll('input,select')],out=this.querySelector('output'),draw=this.querySelector('.drawing')
 let view
 const refresh=()=>{
 draw.replaceChildren()
 const bad=controls.find(x=>!x.validity.valid)
 const values=controls.map(x=>{
 if(x.type==='range')x.previousElementSibling.textContent=x.value+' K'
 return ['number','range'].includes(x.type)?x.valueAsNumber:x.value})
 const [head,detail]=bad?['Check '+bad.parentElement.textContent,'Use a value between '+bad.min+' and '+bad.max+(bad.step==='1'?' in whole numbers.':'.')]:calc(values,html=>draw.innerHTML=html)
 const b=document.createElement('strong');b.textContent=head;out.replaceChildren(b,detail)
 view?.update(!bad)
 }
 const room={'stage-lighting':'/light-3d.js',uplighting:'/uplight-3d.js','stage-plot':'/plot-3d.js'}[this.dataset.topic]
 if(room){
  // Workshop links open the room directly. The offline preview cannot load modules.
  const open=document.createElement('button'),panel=document.createElement('div')
  open.type='button';open.textContent='View in 3D';open.setAttribute('aria-expanded','false');panel.hidden=true
  // The checklist belongs to the site visit, so it follows the room.
  this.querySelector('.labgrid').before(open,panel)
  if(this.dataset.topic==='stage-lighting'){const list=document.createElement('p');list.className='list-title';list.textContent='On-site check: what do you see at each position?';panel.after(list)}
  open.onclick=async()=>{
   if(!view){
    open.disabled=true;open.textContent='Loading 3D…'
    try{view=(await import(room)).mount(panel,()=>refresh(),controls)}
    catch{panel.replaceChildren('3D isn’t available in this browser. The tool below still works.');panel.hidden=false;open.textContent='Retry 3D';return}
    finally{open.disabled=false}
   }
   panel.hidden=!panel.hidden
   this.classList.toggle('room-active',!panel.hidden)
   if(document.activeElement===open)panel.querySelector('button')?.focus({preventScroll:true})
   open.setAttribute('aria-expanded',String(!panel.hidden))
   open.textContent=panel.hidden?'View in 3D':'Close 3D'
   refresh()
  }
  const check=()=>{if(!window.UAV_PREVIEW_INDEX&&location.hash==='#workshop'&&open.getAttribute('aria-expanded')==='false')open.click()}
  if(document.readyState==='complete')check()
  else document.addEventListener('DOMContentLoaded',check,{once:true})
  window.addEventListener('hashchange',check)
 }
 this.oninput=refresh;this.onchange=refresh
 const resets=this.querySelectorAll(':scope>button')
 resets[resets.length-1].onclick=()=>{view?.reset();controls.forEach(x=>x.tagName==='SELECT'?x.selectedIndex=0:x.value=x.defaultValue);view?.start?.();refresh()}
 refresh()
 }
})
