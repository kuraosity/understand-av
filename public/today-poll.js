// Today's Poll on the homepage. Everyone sees the same poll on the same date, and a tap on an answer votes. The full page is /polls/.
// A guest can tap an answer. The vote counts once they sign in, so nothing is sent before that.
import {votes} from './account.js'
import {NEED,HELD,read,letter,mine,el,button,tally} from './poll-kit.js'
const box=document.querySelector('.poll-today'),side=box.querySelector('.pt-side'),live=box.querySelector('.pt-live'),polls=JSON.parse(document.querySelector('#today-data').textContent),now=polls.find(p=>p.id===box.dataset.poll)
let pick=null,view='',sum,sending=false
const change=()=>{const a=el('a','pt-link','Change my vote');a.href='/polls/#'+now.at;return a}
const sorry=t=>{const p=side.querySelector('.pt-oops')||side.appendChild(el('p','pt-oops'));p.setAttribute('role','alert');p.textContent=t}
function words(title,text,...more){
 const h=el('h4','',title),p=el('p');h.tabIndex=-1;p.append(...text);const row=el('div','pt-row');row.append(...more);side.replaceChildren(h,p,row);return h
}
function ask(focus){
 view='ask';const set=el('div','pt-set');set.setAttribute('role','group');set.setAttribute('aria-labelledby','pt-q')
 set.append(...now.answers.map((a,i)=>button('pt-one',a,()=>{pick=i;send()})));side.replaceChildren(set);if(focus)set.firstChild.focus({preventScroll:true})
}
function door(focus){
 view='door';const h=words('Sign In to Count Your Vote',['You picked ',el('b','',now.answers[pick]),'. A free account keeps it to one vote each.'],button('pt-main','Sign in free',e=>votes.signIn(e.currentTarget)),button('pt-link','Change my answer',()=>{try{sessionStorage.removeItem(HELD)}catch{}pick=null;ask(true)}))
 if(focus)h.focus({preventScroll:true})
}
function confirm(){
 view='confirm';words('Confirm Your Email First',['We sent a link to your email address. Open it, then come back here and count your vote.'],button('pt-main','Count my vote',send),button('pt-link','Send the link again',async e=>{const b=e.currentTarget;b.disabled=true;try{await votes.resend();b.textContent='Link sent'}catch{b.disabled=false;sorry('We couldn’t send it just now. Wait a few minutes, then try again.')}})).focus({preventScroll:true})
}
function done(focus){
 view='done';const at=mine(now.id),{all,show,part}=tally(now,sum);let h
 if(show){
  const list=el('ul','pt-bars');now.answers.forEach((a,i)=>{const li=el('li',i===at?'on':''),fill=el('i');fill.setAttribute('aria-hidden','true');fill.style.width=part[i]+'%';const b=el('b');if(i===at)b.append(el('small','','Your pick '));b.append(part[i]+'%');li.append(fill,el('span','',a),b);list.append(li)})
  const row=el('div','pt-row');h=el('p','',all.toLocaleString('en-US')+' votes');h.tabIndex=-1;row.append(h,change());side.replaceChildren(list,row)
 }else h=words(sum===undefined?'Your Vote Is Saved':'Your Vote Is In',['You picked ',el('b','',now.answers[at]),'. Results show at '+NEED+' votes.'],change())
 if(focus)h.focus({preventScroll:true})
}
async function send(){
 if(pick===null||sending)return
 sending=true;side.querySelectorAll('button').forEach(b=>{b.disabled=true})
 try{
  if(!votes.on()&&!await votes.who().catch(()=>false)){try{sessionStorage.setItem(HELD,JSON.stringify({id:now.id,pick}))}catch{}return door(true)}
  if(await votes.cast(now.id,letter(pick))==='confirm')return confirm()
  try{sessionStorage.removeItem(HELD)}catch{}
  live.textContent='Your vote is counted.';try{sum=await votes.totals(now.id)}catch{}
  pick=null;done(true)
 }catch(e){side.querySelectorAll('button').forEach(b=>{b.disabled=false});sorry(e?.code==='permission-denied'?'Voting isn’t open just now. Please try again later.':'We couldn’t count your vote just now. Check your connection, then try again.')}
 finally{sending=false}
}
async function look(){if(!await votes.who().catch(()=>false))return;try{sum=await votes.totals(now.id)}catch{return}if(view==='done'&&!side.contains(document.activeElement))done()}
// They signed in with an answer waiting, or their votes came in from another device, or they signed out.
const settle=()=>{
 if(sending)return
 if(votes.on()&&view==='door'){votes.close();send();return}
 const at=mine(now.id);if(at!==null&&view==='ask'){done();look()}else if(at===null&&view==='done'){sum=undefined;ask()}
}
addEventListener('uav-account-changed',settle);addEventListener('uav-progress',settle)
if(mine(now.id)!==null){done();look()}else{const held=read(HELD,sessionStorage);if(held.id===now.id&&now.answers[held.pick]!==undefined){pick=held.pick;door()}else ask()}
