// Email updates: the sign-up box, and the page that the links in the emails open.
const send=(path,body)=>fetch(path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{}),signal:AbortSignal.timeout(20000)}).then(async r=>r.ok?'':(await r.json().catch(()=>({}))).error||'send',()=>'send')
const why={email:'Check the address and try again.',full:'Sign-ups are full for today. Please try again tomorrow.',off:'Sign-up isn’t open yet. Please try again another day.'}
for(const form of document.querySelectorAll('form[data-updates]')){
 const btn=form.querySelector('button'),say=form.querySelector('[role=status]'),box=form.elements.email
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(btn.disabled)return
  btn.disabled=true;say.textContent='Sending…'
  const bad=await send('/api/updates',{email:box.value,company:form.elements.company.value})
  btn.disabled=false
  if(bad){say.textContent=why[bad]||'That didn’t go through. Please try again.';box.focus();return}
  form.classList.add('sent-ok');say.textContent='Check your inbox for a Confirm button. If it isn’t there, look in Promotions or Spam.'
 })
}
const page=document.querySelector('[data-updates-page]')
if(page){
 const [kind,token]=(window.uavLink||'').split('='),h=page.querySelector('h1'),p=page.querySelector('p'),go=page.querySelector('[data-go]'),join=page.querySelector('[data-join]')
 const show=(title,text,button='')=>{h.textContent=title;p.textContent=text;go.hidden=!button;go.textContent=button||'Continue'}
 const steps={
  confirm:[()=>send('/api/confirm',{token}),'Confirm Your Email','Press the button to start getting Understand AV Updates.','Confirm','You’re In','Your first email is on its way.'],
  leave:[()=>send('/api/unsubscribe?t='+encodeURIComponent(token)),'Unsubscribe','Press the button and we’ll stop sending you updates.','Unsubscribe','You’re Unsubscribed','You won’t get any more updates from us. If you have an account, it isn’t affected.']}
 if(steps[kind]&&token){
  const [act,title,text,button,done,after]=steps[kind]
  if(join)join.hidden=true
  show(title,text,button)
  go.onclick=async()=>{
   go.disabled=true;go.textContent='One moment…'
   const bad=await act();go.disabled=false
   if(bad==='old'){show('This Link Is Too Old',kind==='confirm'?'Confirm links work for three days. Sign up again to get a new one.':'Email info@understandav.com and we’ll take you off the list.');if(join&&kind==='confirm')join.hidden=false}
   else if(bad)show(title,'That didn’t go through. Please try again.',button)
   else show(done,after)
   h.focus()
  }
 }
}
