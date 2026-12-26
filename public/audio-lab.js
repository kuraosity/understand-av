// Workshop links go straight to the room. Other visits keep the button.
// The offline preview cannot load modules, so it stays closed there.
function openFromLink(toggle){
 if(window.UAV_PREVIEW_INDEX)return
 const check=()=>{if(toggle.isConnected&&location.hash==='#workshop'&&toggle.getAttribute('aria-expanded')==='false')toggle.click()}
 if(document.readyState==='complete')check()
 else document.addEventListener('DOMContentLoaded',check,{once:true})
 window.addEventListener('hashchange',check)
}
customElements.define('audio-lab',class extends HTMLElement{
 connectedCallback(){
 const topic=this.dataset.topic
 const cases={
 'di-box':['Choose the Signal Path','A guitarist brings a passive piezo pickup. The input specification is missing from the advance. What do you verify first?',[
 ['Pickup load','Check the recommended impedance against the DI or preamp input. Then audition the actual instrument.'],
 ['Channel fader','A level adjustment downstream cannot change the load seen by the pickup.'],
 ['Cable length alone','Cable length is useful for planning the patch. You still need the input specification.']],0],
 'feedback':['Find the Remaining Loop','The house mix is down. A stage wedge is still ringing when a panel mic opens. What should the crew address immediately?',[
 ['Raise the main mix','Adding room level may make the problem worse. Keep the main mix down.'],
 ['Change the recorder input','The recorder has no return to the wedge in this example. Follow the monitor path.'],
 ['Reduce the monitor send','Ask the monitor operator to reduce the affected feed. Then inspect the send point and microphone position at low level.']],2],
 'how-to-use-a-microphone':['Help a Guest on a Panel','A guest answers a question, and the back row can’t hear. The mic is resting on their knee, pointed at the ceiling. What do you try first?',[
 ['Turn the mic up','That lifts the room noise too, and the mic may start to ring. Bring the voice closer first.'],
 ['Ask them to bring it to their mouth','A few inches away, pointed at the mouth. The voice gets stronger and nothing else has to change.'],
 ['Give them a different mic','A new mic on the same knee will sound just as soft.']],1],
 'microphone-choice':['Choose for the Movement','A trainer uses both hands, turns repeatedly, and agrees to a fitting. A jacket rubs against the lavalier. Which option would you test next?',[
 ['Handheld','A handheld needs a free hand or stand. Try an option that follows the trainer during the demonstration.'],
 ['Fitted headset','The capsule moves with the head. Check comfort, placement, and speech during the turn.'],
 ['Lavalier under the lapel','Fabric movement can still reach the capsule. Find a clear position or try a headset.']],1]}
 const mixer=topic==='audio-mixers',quiz=cases[topic]
 const slider=(title,min,max,val,step=1)=>'<label>'+title+' <b></b><input aria-label="'+title+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>'
 const title=mixer?'Follow the Channel Fader':quiz?quiz[0]:'Which Seats Does the Speaker Reach?'
 const hint=mixer?'Move a single fader. Both sends start at unity. This silent model shows relative level changes in dB with input gain fixed.':quiz?quiz[1]:'Set where the seat is, in feet from the speaker. The pattern is assumed to be the same on both sides.'
 this.innerHTML='<small>Audio tool</small><h2>'+title+'</h2><p>'+hint+'</p>'+(quiz?'<div class="picks">'+quiz[2].map(a=>'<button aria-pressed="false">'+a[0]+'</button>').join('')+'</div>':mixer?slider('Channel fader',-60,0,-12)+['Pre-fader send','Post-fader send','Room mix'].map(x=>'<div class="track">'+x+'<b></b><div><i></i></div></div>').join(''):slider('Forward distance',1,60,20)+slider('Side offset',0,30,12)+slider('Horizontal coverage',30,120,60,5))+'<output aria-live="polite"></output><button class="resetlab">Reset</button>'
 const sliders=[...this.querySelectorAll('input')],buttons=[...this.querySelectorAll('.picks button')],out=this.querySelector('output')
 let model
 if(topic==='pa-system'){
  const toggle=document.createElement('button'),panel=document.createElement('div')
  toggle.type='button'
  toggle.setAttribute('aria-expanded','false')
  toggle.textContent='View in 3D'
  panel.hidden=true
  // Picture first, with the sliders underneath.
  this.querySelector('label').before(toggle,panel)
  toggle.onclick=async()=>{
   if(!model){
    toggle.disabled=true
    try{
     try{model=(await import('/pa-3d.js')).mount(panel,sliders)}
     catch{model=(await import('/pa-room.js')).mount(panel,sliders)}
    }catch{
     panel.textContent='3D unavailable. Use the angle diagram below.'
     panel.hidden=false
     toggle.textContent='Retry 3D'
     return
    }finally{toggle.disabled=false}
   }
   panel.hidden=!panel.hidden
   this.classList.toggle('room-active',!panel.hidden)
   if(document.activeElement===toggle)panel.querySelector('button')?.focus({preventScroll:true})
   toggle.setAttribute('aria-expanded',String(!panel.hidden))
   toggle.textContent=panel.hidden?'View in 3D':'Close 3D'
   refresh()
  }
  openFromLink(toggle)
 }
 const refresh=()=>{
 if(quiz){out.textContent='Select an action to see the reasoning.';return}
 const [a,b,c]=sliders.map((x,i)=>{x.previousElementSibling.textContent=x.value+(mixer?' dB':i===2?'°':' ft');return +x.value})
 if(mixer){
 this.querySelectorAll('.track').forEach((row,i)=>{const v=i?a:0;row.querySelector('b').textContent=v+' dB';row.querySelector('i').style.width=(v+60)/60*100+'%'})
 out.textContent=a===0?'At unity, both sends pass the same relative level. Move the fader down to see the difference.':'The post-fader send and room mix fall by '+(-a)+' dB. The pre-fader send stays at unity. Bars span −60 to 0 dB.'
 }else{
 model?.update(a,b,c)
 const angle=Math.atan2(b,a)*180/Math.PI
 out.textContent=angle.toFixed(1)+'° off axis · '+(Math.abs(angle-c/2)<0.05?'At':angle<c/2?'Inside':'Outside')+' the nominal '+(c/2)+'° half-angle. Listen at this seat to check intelligibility.'
 }}
 buttons.forEach((btn,i)=>btn.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(btn===x)));out.textContent=(i===quiz[3]?'Recommended. ':'Consider another option. ')+quiz[2][i][1]})
 this.oninput=refresh
 this.querySelector('.resetlab').onclick=()=>{model?.reset();sliders.forEach(x=>x.value=x.defaultValue);buttons.forEach(x=>x.setAttribute('aria-pressed','false'));refresh()}
 refresh()
 }
})
