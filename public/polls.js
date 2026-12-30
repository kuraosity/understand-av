// The polls page: pick an answer, vote, and see what everyone else said. account.js counts the vote, and the rules in account/firestore.rules allow one from each person.
// A guest can pick an answer. The vote counts once they sign in, so nothing is sent before that.
import {votes} from './account.js'
const polls=JSON.parse(document.querySelector('#polls-data').textContent),big=document.querySelector('.poll-big'),side=big.querySelector('.poll-side'),head=big.querySelector('h2'),bear=big.querySelector('.poll-pet'),say=big.querySelector('.poll-say'),live=document.querySelector('.poll-live')
const NEED=10,KEY='uav.polls.v1',HELD='uav.vote.held',calm=matchMedia('(prefers-reduced-motion:reduce)')
const read=(k,s)=>{try{const v=JSON.parse(s.getItem(k));return v&&typeof v==='object'?v:{}}catch{return {}}}
const letter=i=>'abcde'[i],mine=id=>{const at='abcde'.indexOf(read(KEY,localStorage)[id]?.[0]);return at<0?null:at}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const button=(cls,text,go)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',go);return b}
let now=polls[0],pick=null,view='',sums={},timer=0,looks=0
const ASK=['No pressure. I only brought one pencil.','I’m not allowed to help. I asked.','Take your time. I’m paid in honey.','That tickles. Back to work.','I can bear the suspense.'],DONE=['Got it. Wrote it down twice.','Nice pick. I say that to everyone.','Your vote is safe with me. I have claws.','I counted that on my paws.','Bear with me, still counting.']
let line=0
bear.addEventListener('click',()=>{const l=view==='done'?DONE:ASK;say.textContent=l[line++%l.length];say.classList.remove('on');bear.classList.remove('go','up');void bear.offsetWidth;say.classList.add('on');bear.classList.add('go')})
function wink(){
 bear.classList.remove('go','up');void bear.offsetWidth;bear.classList.add('up')
 if(bear.getBoundingClientRect().top<0)bear.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})
}
// Whole numbers that always add up to 100.
export function shares(counts){
 const all=counts.reduce((a,b)=>a+b,0);if(!all)return counts.map(()=>0)
 const raw=counts.map(n=>n*100/all),out=raw.map(Math.floor);let left=100-out.reduce((a,b)=>a+b,0)
 raw.map((x,i)=>[x-out[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left-->0)out[i]++})
 return out
}
const next=()=>{const at=polls.indexOf(now);for(let i=1;i<polls.length;i++){const p=polls[(at+i)%polls.length];if(mine(p.id)===null)return p}return null}
const sorry=t=>{const p=side.querySelector('.poll-oops')||side.appendChild(el('p','poll-oops'));p.setAttribute('role','alert');p.textContent=t}

function ask(focus){
 view='ask';big.classList.remove('done');side.replaceChildren()
 const set=el('div','poll-set'),go=button('poll-main','Vote',send);set.setAttribute('role','radiogroup');set.setAttribute('aria-labelledby','poll-q')
 now.answers.forEach((a,i)=>{
  const l=el('label','poll-one'),r=el('input');r.type='radio';r.name='poll';r.value=i;r.checked=pick===i
  r.addEventListener('change',()=>{pick=i;go.disabled=false});l.append(r,el('span','',a));set.append(l)
 })
 go.disabled=pick===null;side.append(set,go)
 if(mine(now.id)!==null)side.append(button('poll-link','Keep my vote',()=>{pick=null;done(true)}))
 if(focus)(set.querySelector(':checked')||set.querySelector('input')).focus({preventScroll:true})
}
function door(focus){
 view='door';side.replaceChildren(el('h3','','Sign In to Count Your Vote'))
 const p=el('p','','You picked ');p.append(el('b','',now.answers[pick]),'. A free account keeps it to one vote each.');side.append(p)
 side.append(button('poll-main','Sign in free',e=>votes.signIn(e.currentTarget)),button('poll-link','Change my answer',()=>ask(true)))
 const h=side.querySelector('h3');h.tabIndex=-1;if(focus)h.focus({preventScroll:true})
}
function confirm(){
 view='confirm';side.replaceChildren(el('h3','','Confirm Your Email First'),el('p','','We sent a link to your email address. Open it, then come back here and count your vote. If you can’t find it, look in your spam folder.'))
 side.append(button('poll-main','Count my vote',send),button('poll-link','Send the link again',async e=>{const b=e.currentTarget;b.disabled=true;try{await votes.resend();b.textContent='Link sent'}catch{b.disabled=false;sorry('We couldn’t send it just now. Wait a few minutes, then try again.')}}))
 const h=side.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true})
}
function done(focus){
 view='done';big.classList.add('done');const at=mine(now.id),sum=sums[now.id],counts=now.answers.map((_,i)=>Math.max(0,sum?.[letter(i)]||0)),all=counts.reduce((a,b)=>a+b,0),show=all>=NEED,part=shares(counts),old=[...side.querySelectorAll('.poll-bar i')].map(i=>i.style.width)
 side.replaceChildren();const list=el('ul','poll-bars')
 now.answers.forEach((a,i)=>{
  if(!show&&i!==at)return
  const li=el('li',i===at?'poll-bar on':'poll-bar'),fill=el('i'),name=el('span','',a);fill.setAttribute('aria-hidden','true')
  if(show){fill.style.width=old[i]||'0%';requestAnimationFrame(()=>requestAnimationFrame(()=>{fill.style.width=part[i]+'%'}))}
  const right=el('b');if(i===at)right.append(el('small','','Your pick'));if(show)right.append(' '+part[i]+'%');li.append(fill,name,right);list.append(li)
 })
 side.append(list)
 const foot=el('div','poll-foot'),count=el('p','',show?all.toLocaleString('en-US')+' votes':sum===undefined?'Your vote is saved.':'Your vote is in. Results show at '+NEED+' votes.');foot.append(count,button('poll-link','Change my vote',()=>{pick=at;ask(true)}));side.append(foot)
 const last=el('div','poll-foot poll-on'),read=el('a','poll-link',now.guide);read.href=now.href;last.append(read)
 const n=next();if(n)last.append(button('poll-main','Next poll',()=>open(n,true)));side.append(last)
 if(focus){count.tabIndex=-1;count.focus({preventScroll:true})}
}
// Look at the totals once, then once a minute while the page is in view, for up to half an hour.
async function look(){
 clearTimeout(timer);const p=now
 if(document.hidden||view!=='done'||!await votes.who().catch(()=>false))return
 try{sums[p.id]=await votes.totals(p.id)}catch{return}
 if(p===now&&view==='done'&&!side.contains(document.activeElement))done();else if(p===now&&view==='done'){const f=document.activeElement?.textContent;done();[...side.querySelectorAll('a,button,p')].find(x=>x.textContent===f)?.focus({preventScroll:true})}
 if(++looks<30)timer=setTimeout(look,60000)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)look()})
let sending=false
async function send(){
 if(pick===null||sending)return
 wink()
 if(!votes.on()&&!await votes.who().catch(()=>false)){try{sessionStorage.setItem(HELD,JSON.stringify({id:now.id,pick}))}catch{}return door(true)}
 sending=true;side.querySelectorAll('button,input').forEach(b=>{b.disabled=true})
 try{
  const said=await votes.cast(now.id,letter(pick))
  if(said==='confirm')return confirm()
  try{sessionStorage.removeItem(HELD)}catch{}
  live.textContent='Your vote is counted.';looks=0;try{sums[now.id]=await votes.totals(now.id)}catch{}
  pick=null;done(true);cards();clearTimeout(timer);timer=setTimeout(look,60000)
 }catch(e){side.querySelectorAll('button,input').forEach(b=>{b.disabled=false});sorry(e?.code==='permission-denied'?'Voting isn’t open just now. Please try again later.':'We couldn’t count your vote just now. Check your connection, then try again.')}
 finally{sending=false}
}
// They signed in from this page with an answer waiting. Close the window and count it.
addEventListener('uav-account-changed',()=>{if(votes.on()&&view==='door'&&!sending){votes.close();send()}else if(document.documentElement.dataset.account===''&&view==='done'&&mine(now.id)===null){sums={};pick=null;ask();cards()}})
function cards(){document.querySelectorAll('.poll-card').forEach(a=>{const p=polls.find(x=>'#'+x.at===a.hash);a.hidden=p===now;a.querySelector('span').textContent=mine(p.id)===null?'Vote':'See results'})}
function open(p,move){
 now=p;pick=null;looks=0;big.dataset.tone=p.tone;head.textContent=p.q;say.classList.remove('on')
 const held=read(HELD,sessionStorage);if(mine(p.id)===null&&held.id===p.id&&p.answers[held.pick]!==undefined)pick=held.pick
 if(location.hash!=='#'+p.at&&(move||location.hash))history.replaceState(null,'','#'+p.at)
 mine(p.id)===null?ask():done();cards()
 if(move){big.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'});head.focus({preventScroll:true})}
 if(view==='done')look()
}
const wanted=()=>polls.find(p=>'#'+p.at===location.hash)
document.querySelector('.poll-more').addEventListener('click',e=>{const a=e.target.closest('.poll-card');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(polls.find(p=>'#'+p.at===a.hash),true)})
addEventListener('hashchange',()=>{const p=wanted();if(p&&p!==now)open(p,true)})
open(wanted()||polls[0])
