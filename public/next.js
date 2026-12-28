// One clear next step. After a tool, a guide, or a quiz, this picks something nearby that the reader hasn't finished yet.
import {crew,finished} from './progress.js'
let list
export const guides=()=>list||=fetch('/guides.json').then(r=>r.ok?r.json():Promise.reject()).catch(()=>{list=null;return []})
// Everything after this one first, then around to the start. The same topic comes before the others.
export function after(all,slug,left){
 const at=all.findIndex(g=>g.slug===slug),round=[...all.slice(at+1),...all.slice(0,Math.max(at,0))].filter(left),cat=all[at]?.cat
 return round.find(g=>g.cat===cat)||round[0]||null
}
export const nextGuide=async slug=>{const done=finished();return after(await guides(),slug,g=>!done.has(g.slug))}
export const nextTool=async slug=>{const done=new Set(crew.list());return after(await guides(),slug,g=>g.tool&&!done.has(g.slug))}

// The end of a guide. The page already names the next guide in order, so this only steps in when that one is finished.
const nav=document.querySelector('[data-next-guide]')
if(nav){
 const here=nav.dataset.nextGuide,card=nav.querySelector('.next-card'),was=card.innerHTML,href=card.getAttribute('href')
 const paint=async()=>{
  const done=finished();if(!done.has(href.split('/')[2])){if(card.getAttribute('href')!==href){card.href=href;card.innerHTML=was}return}
  const g=await nextGuide(here);if(!g||g.slug===here)return
  card.href='/guides/'+g.slug+'/';card.querySelector('img').src='/'+g.slug+'-card.webp'
  card.querySelector('small').textContent='Next guide';card.querySelector('b').textContent=g.title;card.querySelector('i').textContent=g.min+' min read in '+g.label
 }
 paint();for(const e of ['pageshow','storage','uav-progress','uav-account-changed'])addEventListener(e,paint)
}
