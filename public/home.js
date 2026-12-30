// The homepage: topic buttons that change the picture beside them, and a way back to where a reader left off.
import {keep,pathNext,planNext,upNext} from './keep.js'
import {finished} from './progress.js'
import {mine} from './start-plan.js'
const all=[...document.querySelectorAll('.ex-one')]
let wait
const show=one=>{clearTimeout(wait);for(const x of all)x.classList.toggle('on',x===one)}
for(const one of all){
 const a=one.querySelector('.ex-topic')
 // A short pause, so a mouse on its way to the picture doesn't change it.
 a.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(wait);wait=setTimeout(show,90,one)})
 a.addEventListener('pointerleave',()=>clearTimeout(wait))
 a.addEventListener('focus',()=>show(one))
}

const paths=JSON.parse(document.querySelector('#learn-data').textContent).paths
const up=document.querySelector('.up'),start=up.cloneNode(true)
let list
// The big button at the top finds a starting point for someone new. After that, it opens their learning path.
const go=document.querySelector('.show-go a'),fresh=go.getAttribute('href'),words=go.firstElementChild.textContent
async function resume(){
 // A path in progress first, then the plan from Find Your Starting Point, then the next guide
 const on=pathNext(paths),first=on||planNext(paths);let next=first
 go.href=first?first.href:fresh;go.firstElementChild.textContent=on?'Keep learning':first?'Start your path':words
 if(on)next={...on,why:'Pick up where you left off'}
 else if(!first&&(mine.get()||keep.list().length||finished().size))try{
  list??=await fetch('/guides.json').then(r=>r.json())
  const later=keep.list().length,plan=!later&&planNext([],list);next=plan||upNext(list);if(next&&!plan&&!next.all)next={...next,why:'Pick up where you left off'}
 }catch{}
 if(next?.all)next={why:'You’ve finished every guide',title:'Take the Quiz',href:'/quiz/',pic:'/what-is-av-card.webp'}
 const [img,small,b]=['img','small','b'].map(t=>up.querySelector(t)),was=t=>start.querySelector(t)
 up.href=next?next.href||'/guides/'+next.slug+'/':start.getAttribute('href')
 const pic=next?next.pic||'/'+next.slug+'-card.webp':was('img').getAttribute('src');if(img.getAttribute('src')!==pic)img.src=pic
 small.textContent=next?next.why:was('small').textContent
 b.textContent=next?next.title:was('b').textContent
}
resume()
for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,resume)
