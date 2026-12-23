customElements.define('guide-tool',class extends HTMLElement{
 connectedCallback(){
 const kind=this.dataset.topic
 const number=(label,v,max)=>'<label>'+label+'<input type="number" min="1" max="'+max+'" step="1" value="'+v+'" required></label>'
 const tools={
 'led-pixel-pitch':['LED Canvas Calculator','Use the native pixel dimensions of one cabinet. This assumes identical cabinets with no gaps.',[['Columns',8,500],['Rows',4,500],['Pixels across',192,8192],['Pixels high',192,8192]],([x,y,w,h])=>[x*w+' × '+y*h+' px',x*y+' cabinets · '+(x*w/y/h).toFixed(3)+' : 1 aspect ratio · '+(x*y*w*h).toLocaleString('en-US')+' pixels']],
 'dmx-lighting':['DMX Address Planner','Plan one continuous block in a single universe. Check existing reservations separately.',[['Start address',25,512],['Channels per fixture',12,512],['Fixture count',40,512]],([s,f,n])=>{const end=s+f*n-1,fit=Math.floor((513-s)/f);return end>512?['Exceeds address 512',fit+' fit here. Reassign '+(n-fit)+' fixture(s) to another free range.']:['Addresses '+s+'–'+end,'Last fixture starts at '+(end-f+1)+'. Remaining slots after this block: '+(512-end)+'.']}]}
 const quiz={
 'signal-flow':['Trace a Missing Recording','The room hears the laptop. The recording has lectern speech only. Where do you check first?',[['Laptop output','The room already receives the laptop. Follow the split toward the recorder.'],['Recording send','Start here. Check the laptop assignment and level on the recording bus, then listen to a test file.'],['Room amplifier','This branch is working. The fault is more likely on the recording path.']],1],
 'run-of-show':['Practice a Cue','Video 12 is next. Audio is ready, but playback has not acknowledged standby. What do you call?',[['Go on time','Playback readiness is unknown. The audience may get a blank screen.'],['Hold and confirm','Keep the holding slide up. Get a ready response or use the agreed host introduction.'],['Skip to the next slide','The host needs a transition. Coordinate the fallback before changing the picture.']],1]}
 const t=tools[kind]||quiz[kind]||['Room Brief Worksheet','Check each decision once a person owns it. Print the page to keep a copy.']
 const tasks=['Confirm access and rehearsal times','Assign microphones and audience questions','Check slides from the back row','Test remote audio in both directions','Agree on recording permissions and delivery','Assign a fallback for the next handoff']
 this.innerHTML='<small>Production workshop</small><h2>'+t[0]+'</h2><p>'+t[1]+'</p><div class="labgrid">'+(tools[kind]?t[2].map(x=>number(...x)).join(''):quiz[kind]?t[2].map(x=>'<button type="button" aria-pressed="false">'+x[0]+'</button>').join(''):tasks.map(x=>'<label><input type="checkbox">'+x+'</label>').join(''))+'</div><output aria-live="polite"></output><button class="restart">Reset</button>'
 const inputs=[...this.querySelectorAll('input')],out=this.querySelector('output')
 const render=(a,b)=>{const title=document.createElement('strong');title.textContent=a;out.replaceChildren(title,b)}
 const meter=document.createElement('div')
 if(tools[kind]){
   meter.className='meter'
   meter.setAttribute('aria-hidden','true')
   meter.innerHTML='<i></i>'
   out.before(meter)
 }
 const refresh=()=>{
 if(tools[kind]){
   meter.hidden=inputs.some(x=>!x.validity.valid)
   if(!meter.hidden){
     const [x,y,w,h]=inputs.map(i=>i.valueAsNumber),bar=meter.firstChild
     if(kind==='dmx-lighting'){
       bar.style.marginLeft=(x-1)/512*100+'%'
       bar.style.width=Math.min(513-x,y*w)/512*100+'%'
       bar.style.backgroundColor=x+y*w>513?'#ae3819':'#065adf'
     }else{
       const r=x*w/(y*h)
       meter.style.width=Math.min(100,100*r)+'%'
       meter.style.maxWidth=Math.min(400,180*r)+'px'
       meter.style.aspectRatio=String(r)
       bar.style.backgroundSize=(100/x)+'% '+(100/y)+'%'
       bar.className='tiles'
     }
   }
 }
 if(tools[kind]){const bad=inputs.find(x=>!x.validity.valid);if(bad)return render('Check '+bad.parentElement.textContent,'Use a whole number from 1 to '+bad.max+'.');render(...t[3](inputs.map(x=>x.valueAsNumber)))}
 else if(!quiz[kind]){const next=inputs.findIndex(x=>!x.checked);render(inputs.filter(x=>x.checked).length+' of 6 confirmed',next<0?'Review with the room lead.':'Next open item · '+tasks[next])}
 else render('Choose a response','Compare the consequences before rehearsal.')
 }
 this.oninput=refresh
 this.querySelectorAll('.labgrid button').forEach((b,i)=>b.onclick=()=>{this.querySelectorAll('.labgrid button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(i===t[3]?'Recommended response':'Try another approach',t[2][i][1])})
 this.querySelector('.restart').onclick=()=>{inputs.forEach(x=>{x.value=x.defaultValue;x.checked=false});this.querySelectorAll('.labgrid button').forEach(x=>x.setAttribute('aria-pressed','false'));refresh()}
 refresh()
 }
})
