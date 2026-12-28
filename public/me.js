// The picture, background, and name someone picked for their own profile. Only they see it.
import {avatars,avatar,colors} from './avatars.js'
const KEY='uav.me.v1',MOST=20
export const tidy=t=>Array.from(String(t??'').normalize('NFC').replace(/[\p{C}\s]+/gu,' ').trimStart()).slice(0,MOST).join('')
export const me={
 get(){let v;try{v=JSON.parse(localStorage.getItem(KEY))}catch{}v=v&&typeof v==='object'?v:{};return {a:avatars.some(x=>x.id===v.a)?v.a:'bear',c:colors.some(x=>x[0]===v.c)?v.c:'sky',n:tidy(v.n).trim()}},
 set(change){const v={...this.get(),...change};v.n=tidy(v.n).trim();if(!v.n)delete v.n;try{localStorage.setItem(KEY,JSON.stringify({...v,t:Date.now()}))}catch{return false}dispatchEvent(new Event('uav-progress'));dispatchEvent(new Event('uav-me'));return true}
}
export const picture=()=>{const v=me.get();return avatar(v.a,v.c)}

// ---- The Edit Profile window. Every choice shows and saves right away.
let box
export function edit(door,earned){
 if(!box){
  box=document.createElement('dialog');box.className='ac-box me-box';box.setAttribute('aria-labelledby','me-title');document.body.append(box)
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-close]'))box.close()})
  box.addEventListener('close',()=>{box.replaceChildren();box.from?.focus({preventScroll:true})})
  box.addEventListener('submit',e=>{e.preventDefault();box.close()})
  box.addEventListener('input',e=>{
   const t=e.target,ok=me.set(t.name==='a'?{a:t.value}:t.name==='c'?{c:t.value}:{n:t.value})
   box.querySelector('.me-now').innerHTML=picture();if(t.name==='c')box.querySelectorAll('.me-pick:not(.me-shut) span').forEach(x=>{x.innerHTML=avatar(x.dataset.id,t.value)})
   box.querySelector('.ac-say').textContent=ok?'':'Your browser couldn’t save this.'
  })
 }
 const v=me.get(),open=a=>!a.earn||earned.some(p=>p.slug===a.earn&&p.earned)
 const one=a=>open(a)?'<label class="me-pick"><input type="radio" name="a" value="'+a.id+'"'+(a.id===v.a?' checked':'')+'><span data-id="'+a.id+'">'+avatar(a.id,v.c)+'</span><em class="sr">'+a.name+'</em></label>':'<a class="me-pick me-shut" href="/learn/'+a.earn+'/"><span>'+avatar(a.id,'night')+'</span><small><i class="sr">'+a.name+'. Earn the </i>'+earned.find(p=>p.slug===a.earn).badge+' badge</small></a>'
 box.from=door
 box.innerHTML='<form class="ac" method="dialog"><button type="button" class="ac-x" data-close aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="me-top-row"><div class="me-now">'+picture()+'</div><div><h2 id="me-title" tabindex="-1">Edit Profile</h2><p class="ac-text">Only you see this.</p></div></div>'+
  '<label for="me-name">Name or nickname <i>(optional)</i></label><input id="me-name" name="n" type="text" maxlength="'+MOST+'" autocomplete="nickname" spellcheck="false">'+
  '<fieldset><legend>Picture</legend><div class="me-grid">'+avatars.filter(a=>!a.earn).map(one).join('')+'</div><p class="me-earn">Finish a learning path to open these.</p><div class="me-grid me-gold">'+avatars.filter(a=>a.earn).map(one).join('')+'</div></fieldset>'+
  '<fieldset><legend>Background</legend><div class="me-colors">'+colors.map(([id,hex,name])=>'<label><input type="radio" name="c" value="'+id+'"'+(id===v.c?' checked':'')+'><span style="background:'+hex+'"></span><em class="sr">'+name+'</em></label>').join('')+'</div></fieldset><p class="ac-say" role="alert"></p><button class="ac-main">Done</button></form>'
 box.querySelector('#me-name').value=v.n
 box.showModal();box.scrollTop=0;box.querySelector('h2').focus({preventScroll:true})
}
