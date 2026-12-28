// The panel that opens from My Profile in the header and the phone menu: picture, name, rank, four numbers, and settings.
import {emblem} from './rank-art.js'
import {career,lists,settle,standing,totals} from './progress.js'
import {keep} from './keep.js'
import {edit,me,picture} from './me.js'
let data,box,door,go
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const link=(href,art,text,note='')=>'<a href="'+href+'">'+icon(art)+'<span>'+text+'</span>'+note+'</a>',press=(name,art,text)=>'<button type="button" data-do="'+name+'">'+icon(art)+'<span>'+text+'</span></button>'
const COIN='M12 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8.5 13.5L7 20.5l5-2.5 5 2.5-1.5-7',PAD='M7 8h10a4.5 4.5 0 0 1 4.5 4.8l-.3 2.7a2.6 2.6 0 0 1-4.7 1.2L15 15H9l-1.5 1.7a2.6 2.6 0 0 1-4.7-1.2l-.3-2.7A4.5 4.5 0 0 1 7 8zM8 10v3M6.5 11.5h3M16 11.5h.01',PERSON='M12 12.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-3.6 3.8-5 7.5-5s6.7 1.4 7.5 5',PEN='M4 20l1-4.5L16.5 4 20 7.5 8.5 19z',MARK='M6.5 4h11v16L12 15.5 6.5 20z',GEAR='M4 7h9M17 7h3M4 17h3M11 17h9M15 9.5v-5M9 19.5v-5',OUT='M10 4H5v16h5M9 12h11M16 8l4 4-4 4',IN='M14 4h5v16h-5M4 12h11M11 8l4 4-4 4'
function draw(on){
 const v=me.get(),r=career(),t=totals(data),later=keep.list().length,total=r.next?r.need:12,full=r.next?r.into:12,here=location.pathname==='/profile/'
 box.innerHTML='<div class="pm-top"><div class="pm-pic">'+picture()+'</div><div><h2 id="pm-name" tabindex="-1"></h2><p>'+(on==='bad'?'Not saved yet. We’ll keep trying.':on?'Saved to your account':'Saved on this device only')+'</p></div><button type="button" class="pm-x" data-do="close" aria-label="Close">'+icon('M6 6l12 12M18 6L6 18')+'</button></div>'+
  '<a class="pm-rank" href="/badges/#ranks"><span class="pm-emblem">'+emblem(r.at)+'</span><span><b>'+r.name+'</b><small>'+(r.next?r.left+' more to '+r.next:'You’ve reached the top rank')+'</small></span><span class="pm-bar" aria-hidden="true">'+Array.from({length:total},(_,i)=>'<i'+(i<full?' class="on"':'')+'></i>').join('')+'</span></a>'+
  '<ul class="pm-stats">'+[[t.guides,'Guides','/articles/'],[t.quizzes,'Quizzes','/quiz/'],[t.paths,'Paths','/learn/'],[t.badges,'Badges','/badges/']].map(([n,name,href])=>'<li><a href="'+href+'"><b>'+n[0]+'</b><span>'+name+'</span></a></li>').join('')+'</ul>'+
  (on?'':'<button type="button" class="pm-main" data-do="account">Sign in to save</button>')+
  '<div class="pm-list">'+(here?'':link('/profile/',PERSON,'See full profile'))+link('/badges/',COIN,'Badge Case')+press('edit',PEN,'Edit picture and name')+link('/profile/#read-later',MARK,'Read Later',later?'<em>'+later+'</em>':'')+link('/profile/#games',PAD,'My Games')+(on?press('account',GEAR,'Account settings')+press('out',OUT,'Sign out'):'')+'</div>'
 box.querySelector('h2').textContent=v.n||'My Profile'
}
// Under the button on a computer. Phones show it in the middle, with the page dimmed behind it.
function place(){
 const r=door.getBoundingClientRect(),wide=innerWidth>=900&&r.width>0
 box.classList.toggle('drop',wide);box.style.cssText=wide?'top:'+(r.bottom+10)+'px;right:'+Math.max(12,document.documentElement.clientWidth-r.right)+'px':''
}
export async function open(from,actions){
 data||=await lists();settle().catch(()=>{})
 go=actions;door=from
 if(!box){
  box=document.createElement('dialog');box.className='pm';box.setAttribute('aria-labelledby','pm-name');document.body.append(box)
  box.addEventListener('click',e=>{
   if(e.target===box||e.target.closest('a'))return box.close()
   const what=e.target.closest('[data-do]')?.dataset.do;if(!what)return
   box.close();if(what==='edit')edit(door,data.paths.map(p=>({slug:p.slug,badge:p.badge,earned:standing(p).earned})));else if(what!=='close')go[what]()
  })
  box.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))door.focus({preventScroll:true})})
  addEventListener('resize',()=>{if(box.open)place()})
  addEventListener('uav-account-changed',()=>{if(box.open&&!box.contains(document.activeElement?.closest('a,button')))draw(document.documentElement.dataset.account)})
 }
 draw(document.documentElement.dataset.account);place();box.showModal();box.querySelector('h2').focus({preventScroll:true})
}
