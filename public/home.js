// The homepage: topic buttons that change the picture beside them, and a way back to where a reader left off.
import {keep,pathNext,upNext} from './keep.js'
import {finished} from './progress.js'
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
// The big button at the top does the same for a learning path.
const go=document.querySelector('.show-go a'),fresh=go.getAttribute('href')
async function resume(){
 let next=pathNext(paths)
 go.href=next?next.href:fresh;go.firstElementChild.textContent=next?'Keep learning':'Start learning'
 if(next)next={...next,why:'Pick up where you left off'}
 else if(keep.list().length||finished().size)try{list??=await fetch('/guides.json').then(r=>r.json());next=upNext(list)}catch{}
 if(next?.all)next={why:'You’ve finished every guide',title:'Take the Quiz',href:'/quiz/',pic:'/what-is-av-card.webp'}
 const [img,small,b]=['img','small','b'].map(t=>up.querySelector(t)),was=t=>start.querySelector(t)
 up.href=next?next.href||'/guides/'+next.slug+'/':start.getAttribute('href')
 const pic=next?next.pic||'/'+next.slug+'-card.webp':was('img').getAttribute('src');if(img.getAttribute('src')!==pic)img.src=pic
 small.textContent=next?(next.all||next.href?next.why:'Pick up where you left off'):was('small').textContent
 b.textContent=next?next.title:was('b').textContent
}
resume()
for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,resume)
