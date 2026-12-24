// Contact stays offline in the single-file review and local builds.
function initVisitor(){
 const preview=!!window.UAV_PREVIEW_INDEX
 const filters=document.querySelector('#filter13')
 if(filters){
  filters.hidden=false
  filters.onclick=e=>{
   if(!e.target.matches('button'))return
   const task=e.target.textContent
   for(const b of filters.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===e.target))
   const dir=filters.parentElement
   for(const link of dir.querySelectorAll('[data-task]'))link.hidden=task!=='All'&&task!==link.dataset.task
   for(const group of dir.querySelectorAll('section[id]')){
    group.hidden=!group.querySelector('[data-task]:not([hidden])')
    const jump=dir.querySelector('.actions a[href$="#'+group.id+'"]')
    if(jump)jump.hidden=group.hidden
   }
   filters.querySelector('small').textContent=dir.querySelectorAll('[data-task]:not([hidden])').length+' workshops'
  }
 }
 const form=document.querySelector('#contact13')
 if(!form)return
 const qs=new URLSearchParams(preview?location.hash.split('?')[1]:location.search)
 const slug=qs.get('guide')
 const fields=form.elements
 fields.topic.selectedIndex=({correction:4,issue:5})[qs.get('topic')]||0
 if(slug&&/^[a-z0-9-]{1,90}$/.test(slug))fields.resource.value='https://understandav.com/guides/'+slug+'/'
 const status=form.querySelector('[role=status]'),btn=form.querySelector('button')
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
   form.reset()
   status.textContent='Thank you for contacting Understand AV. Your message was submitted.'
  }catch{
   status.textContent='We couldn’t confirm delivery. Your message is still here. Try again or email kuraosity@gmail.com.'
  }finally{btn.disabled=false;status.focus()}
 }
}
initVisitor()
