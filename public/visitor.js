// Contact stays offline in the single-file review and local builds.
function initVisitor(){
 const preview=!!window.UAV_PREVIEW_INDEX
 const form=document.querySelector('#contact13')
 if(!form)return
 const qs=new URLSearchParams(preview?location.hash.split('?')[1]:location.search)
 const slug=qs.get('guide')
 const fields=form.elements
 fields.topic.selectedIndex=({suggest:3,correction:4,issue:5})[qs.get('topic')]||0
 if(slug&&/^[a-z0-9-]{1,90}$/.test(slug))fields.resource.value='https://understandav.com/guides/'+slug+'/'
 const status=form.querySelector('[role=status]'),btn=form.querySelector('button')
 // The page link only helps with questions about a specific page.
 const link=form.querySelector('[data-resource]')
 const sync=()=>{const on=[2,4,5].includes(fields.topic.selectedIndex)||!!fields.resource.value;link.hidden=!on;fields.resource.disabled=!on}
 fields.topic.addEventListener('change',sync)
 sync()
 const sent=document.querySelector('.sent')
 sent.querySelector('button').onclick=()=>{sent.hidden=true;form.hidden=false;fields.topic.focus()}
 const offline=preview||form.dataset.live!=='yes'
 if(offline){btn.textContent='Test form';status.textContent='Preview only. Nothing will be sent.'}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(!fields.message.value.trim()){status.textContent='Please enter a message.';fields.message.focus();return}
  if(offline){status.textContent='Form validated. Preview only — no message sent.';return}
  if(btn.disabled)return
  btn.disabled=true
  status.textContent='Sending…'
  try{
   const res=await fetch('/contact/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)),signal:AbortSignal.timeout(15000)})
   if(!res.ok||res.redirected&&new URL(res.url).origin!==location.origin)throw Error()
   form.reset();sync()
   status.textContent=''
   form.hidden=true;sent.hidden=false
   btn.disabled=false
   sent.focus()
  }catch{
   // Keep the message and offer the same text as an email.
   const mail=document.createElement('a')
   mail.href='mailto:'+([3,4,5].includes(fields.topic.selectedIndex)?'feedback':'info')+'@understandav.com?subject='+encodeURIComponent('Understand AV: '+fields.topic.value)+'&body='+encodeURIComponent(fields.message.value.slice(0,1500)+(fields.resource.disabled||!fields.resource.value?'':'\n\n'+fields.resource.value))
   mail.textContent='Send it as an email instead'
   status.replaceChildren('Your message didn’t go through, but it’s still here. ',mail,' or try again.')
   btn.disabled=false
   status.focus()
  }
 }
}
initVisitor()
