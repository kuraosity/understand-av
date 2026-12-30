// A guest just did something worth saving in a guide, so a small offer appears right there. One at a time, never over the page, and nothing waits for it.
// "Not now" keeps the offers beside tools away for a week. account.css hides every offer from someone who is signed in.
import {finished} from './progress.js'
const KEY='uav.later.v1',WEEK=6048e5
const quiet=()=>{try{return Date.now()-Number(localStorage.getItem(KEY))<WEEK}catch{return false}}
const guest=()=>document.documentElement.dataset.account===''
const topic=document.querySelector('.finish')?.dataset.topic
const SAY={
 tool:['Nice work.','That’s a piece of your '+topic+' badge. A free account keeps it on every device.'],
 check:['Enjoying this?','A free account keeps your badges, scores, and finished guides on every device.'],
 later:['Saved on this device.','A free account keeps your list on every device.']
}
let box,from=''
function clear(){box?.remove();box=null}
export function invite(kind,after){
 // The end of Quick Check isn't a win to save, so it waits its turn.
 if(!guest()||quiet()||kind==='check'&&box)return
 clear();box=document.createElement('aside');box.className='save-free save-now';box.dataset.saveFree='';box.dataset.kind=kind;box.setAttribute('aria-label','Save your progress')
 const p=document.createElement('p'),b=document.createElement('b'),yes=document.createElement('button'),no=document.createElement('button')
 b.textContent=SAY[kind][0];p.append(b,' '+SAY[kind][1])
 yes.type=no.type='button';yes.textContent='Save it free';yes.dataset.view='create';yes.setAttribute('aria-haspopup','dialog');yes.onclick=()=>track(kind)
 no.textContent='Not now';no.className='save-no';no.onclick=()=>{try{localStorage.setItem(KEY,String(Date.now()))}catch{}clear();after.tabIndex=-1;after.focus({preventScroll:true})}
 box.append(p,yes,no);after.after(box)
}
// Which moment led to an account. It goes in the day's totals, with nothing about who.
export const track=kind=>{from=kind}
addEventListener('uav-account-changed',()=>{
 if(guest())return
 if(from){dispatchEvent(new CustomEvent('uav-done',{detail:'join/'+from}));from=''}
 clear()
})
// The offer at the end of a finished guide says what there is to keep.
export function total(p){const n=finished().size;p.lastChild.textContent=n>1?' You’ve finished '+n+' guides. They’re saved on this device only.':' You’ve finished your first guide. It’s saved on this device only.'}
