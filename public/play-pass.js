// Shows progress on the tools page. The list lives in this browser only.
import {crew,career,pick} from './play-kit.js'
import {emblem} from './rank-art.js'
import {learn} from './progress.js'
const box=document.getElementById('crew-pass')
const slugOf=a=>a.getAttribute('href').split('/')[2]
const links=[...document.querySelectorAll('.directory :is(.rooms3,.shelf) a')],all=[...new Set(links.map(slugOf))]
function draw(){
 const had=new Set([...crew.list(),...learn.list().map(x=>x.split('/')[1])]),done=all.filter(s=>had.has(s)),{at,name,next,left,into,need}=career()
 box.querySelector('b').textContent=name
 box.querySelector('p span').textContent=next?left+' more to reach '+next+'.':'You’ve reached the top rank.'
 box.querySelector('small span').textContent=done.length+' of '+all.length+' tools solved'
 const bar=box.querySelector('.crew-bar')
 bar.setAttribute('aria-label',next?into+' of '+need+' toward '+next:'Top rank');bar.firstChild.style.width=(next?into/need*100:100)+'%'
 box.querySelector('.crew-badge').innerHTML=emblem(at)
 for(const a of links){
  const on=done.includes(slugOf(a)),old=a.querySelector('.tick')
  a.toggleAttribute('data-solved',on)
  if(on&&!old)a.insertAdjacentHTML('beforeend','<span class="tick"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.500 3.500L13 4.500"/></svg>Solved</span>'.replace(/\.500/g,'.5'))
  if(!on)old?.remove()
 }
 // Any tool not solved yet. A new one each time.
 const open=all.filter(s=>!done.includes(s))
 box.querySelector('[data-surprise]').href='/guides/'+(pick(open)||'feedback')+'/#workshop'
}
draw()
// Coming back from a tool with the back button should show the new score.
addEventListener('pageshow',e=>e.persisted&&draw());addEventListener('uav-account-changed',draw)
