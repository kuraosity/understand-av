// The Find Your Starting Point page: one question at a time, then the plan.
import {ASK,ALSO,mine,plan} from './start-plan.js'
import {finished,standing} from './progress.js'
import {dress} from './levels.js'
const box=document.querySelector('#start-box'),info=JSON.parse(document.querySelector('#start-data').textContent),head=document.querySelector('#start-head')
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
const button=(text,go,cls)=>{const b=el('button',cls,text);b.type='button';b.onclick=go;return b}
const pic=(slug,w=480,h=270)=>{const i=new Image(w,h);i.src='/'+slug+'-card.webp';i.alt='';return i}
const signed=()=>!!document.documentElement.dataset.account
let at=0,said={}
function ask(focus){
 const [key,q,list]=ASK[at],h=el('h2','',q),set=el('div','start-set'+(list.length<5?' few':'')),bar=el('div','start-bar'),foot=el('div','start-foot');h.tabIndex=-1
 bar.setAttribute('aria-hidden','true');bar.append(...ASK.map((x,i)=>el('i',i<=at?'on':'')))
 set.append(...list.map(([id,text])=>{const b=button(text,()=>{said[key]=id;if(++at<ASK.length)return ask(true);done()});if(said[key]===id)b.className='was';return b}))
 if(at)foot.append(button('Back',()=>{at--;ask(true)},'start-back'))
 box.replaceChildren(bar,el('small','','Question '+(at+1)+' of '+ASK.length),h,set,foot);head.hidden=false
 if(focus)h.focus({preventScroll:true})
}
function done(){
 const was=mine.get()
 // Changing nothing isn't a new answer.
 if(!was||ASK.some(([k])=>was[k]!==said[k])){mine.set(said);dispatchEvent(new CustomEvent('uav-start',{detail:{why:said.why,level:said.level,topic:said.topic}}))}
 seen=now();show(true)
}
function show(focus){
 const a=mine.get()||said,p=plan(a),path=info.paths[p.path],s=standing({slug:p.path,steps:path.steps}),read=finished(),guides=p.guides.filter(g=>!read.has(g)).slice(0,3)
 const h=el('h1','','Your Starting Point');h.tabIndex=-1
 const card=el('a','start-path');card.href='/learn/'+p.path+'/';card.dataset.tone=path.tone
 const words=el('div','start-words'),badge=el('span','path-badge start-badge');badge.innerHTML=path.art;badge.setAttribute('aria-hidden','true')
 // Blank until they earn it, piece by piece, the same as everywhere else
 badge.querySelectorAll('.rim').forEach((x,i)=>x.classList.toggle('on',!!(s.steps[i]||s.earned)));badge.querySelector('.face').classList.toggle('on',s.final||s.earned);dress(badge.querySelector('svg'),s.level)
 words.append(el('small','',p.read?'Try it yourself':'Your learning path'),el('h2','',path.title),el('p','',path.intro),el('p','start-earn',s.earned?'You’ve earned the '+path.badge+' badge.':s.started?s.n+' of '+path.steps.length+' steps done.':'Earn the '+path.badge+' badge.'),el('b','start-go',s.earned?'Play it again':s.started?'Keep going':'Start this path'))
 const img=pic(path.cover,1280,720);img.src='/'+path.cover+'-cover.webp';const art=el('div','start-art');art.append(img,badge);card.append(art,words)
 const save=el('section','start-save'),text=el('div')
 if(signed())text.append(el('h2','','Saved to Your Account'),el('p','','Your plan, guides, and badges are ready on every device you sign in on.')),save.append(text)
 else{
  text.append(el('h2','','Save Your Plan'),el('p','','It’s already saved on this device. A free account keeps your plan, finished guides, and badges on every device.'))
  const doors=el('div','start-doors'),join=button('Create a free account','','start-join'),enter=button('I have an account','','start-in');join.dataset.view='create'
  for(const b of [join,enter]){b.setAttribute('aria-haspopup','dialog');b.onclick=()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:b}))}
  doors.append(join,enter);save.append(text,doors)
 }
 const list=el('section','start-read'),rows=el('ul');list.append(el('h2','',guides.length?'Guides Picked for You':'You’ve Finished These Guides'),rows)
 rows.append(...guides.map(g=>{const li=el('li'),l=el('a'),t=el('span');l.href='/guides/'+g+'/';t.append(el('b','',info.guides[g][0]),el('small','',info.guides[g][1]+' min read'));l.append(pic(g),t);li.append(l);return li}))
 const more=el('p','start-also'),link=el('a','',ALSO[a.why][1]);link.href=ALSO[a.why][0];more.append(link)
 const foot=el('div','start-foot');foot.append(button('Change my answers',()=>{said={...a};at=0;ask(true)},'start-back'),button('Clear my answers',()=>{said={};at=0;mine.clear();seen=now();ask(true)},'start-back'))
 head.hidden=true;box.replaceChildren(h,el('p','start-why',p.why),...(p.read?[list,card]:[card,list]),more,save,foot);if(focus){h.focus({preventScroll:true});scrollTo({top:0})}
}
// Did the plan help? Count the first path or guide someone opens from it, and sign-ins, by the reason they came. Totals only.
let went=false
const tell=what=>{const a=mine.get();if(a)dispatchEvent(new CustomEvent('uav-done',{detail:'start/'+what+'/'+a.why}))}
box.addEventListener('click',e=>{if(!went&&e.target.closest('.start-path,.start-read a')){went=true;tell('go')}})
const result=()=>!!box.querySelector('.start-path')
let on=signed(),seen=''
const now=()=>on+JSON.stringify(mine.get())
mine.get()?show():ask()
box.classList.remove('soon');seen=now()
// Signing in redraws the plan. A plan saved on another device arrives a moment after that, so look at the answers too.
addEventListener('uav-account-changed',()=>{
 const was=on,plan=result();on=signed()
 if(on&&!was&&plan)tell('signin')
 if(now()===seen)return
 seen=now();if(mine.get())show();else if(plan){said={};at=0;ask()}
})
addEventListener('pageshow',e=>{if(e.persisted&&mine.get())show()})
