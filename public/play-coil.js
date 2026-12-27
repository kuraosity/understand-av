// Coil the Cable: one loop over, one loop under. Then throw it and see whether it lies flat.
import {game,steps,calm} from './play-kit.js'
const ROUNDS=[
 {ask:'Start with an over loop',more:'Then take turns: over, under, over, under.',loops:4,help:true,first:0},
 {ask:'A longer cable, and no hints',more:'Start with an over loop. Keep taking turns until it’s all coiled.',loops:6,first:0},
 {ask:'Someone started this one and left',more:'Their last loop is an over loop. What comes next?',loops:7,first:1,given:[0]}]
const NAME=['Over','Under']
export function mount(host){
 const ui=game(host,{title:'Coil the Cable',intro:'Every loop puts a twist in the cable. An under loop takes out the twist from an over loop.',
  style:`.board svg{display:block;width:100%;height:auto}.two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.two button{min-height:64px;font-size:19px;border-radius:14px;border-width:2px}.two .hint{background:var(--mist);box-shadow:0 0 0 4px #c2e0ff}text{font:700 26px Inter,Arial,sans-serif;letter-spacing:-.02em;text-anchor:middle}
.new{transform-box:fill-box;transform-origin:center;animation:land .3s cubic-bezier(.2,1.4,.4,1)}@keyframes land{from{opacity:0;transform:scale(1.18)}}.lay{stroke-dasharray:1800;animation:lay .8s ease-out}@keyframes lay{from{stroke-dashoffset:1800}}@media(prefers-reduced-motion:reduce){.new,.lay{animation:none}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 400" role="img"></svg></div><div class="two"><button type="button">Over</button><button type="button">Under</button></div><div class="row"><button type="button" class="throw" hidden>Coil it again</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,svg=$('svg'),pair=$$('.two button'),next=$('.next'),redo=$('.throw')
 let at=0,made=[],flat=null
 const right=()=>made.length?1-made.at(-1):ROUNDS[at].first
 const twists=()=>made.slice(1).filter((k,i)=>k===made[i]).length
 const plug=(x,y)=>'<g transform="translate('+x+' '+y+')"><rect x="-6" y="-15" width="62" height="30" rx="8" fill="#7488a6"/><rect x="-20" y="-10" width="20" height="20" rx="5" fill="#0f1b36"/><rect x="10" y="-15" width="8" height="30" fill="#0b5ae8"/></g>'
 const paint=()=>{
  let o='<rect width="1000" height="400" fill="#f1f7ff"/>'
  if(flat===null){
   // Loops step down and to the right, so each one can be seen. Where the ends cross shows which way it went.
   const r=ROUNDS[at]
   o+='<ellipse cx="500" cy="352" rx="330" ry="18" fill="#dae5f3"/>'
   for(let i=0;i<r.loops;i++){const x=490+(i-(r.loops-1)/2)*(r.loops>5?124:170),on=i<made.length
    if(!on){o+='<circle cx="'+x+'" cy="184" r="96" fill="none" stroke="#c2e0ff" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>';continue}
    const bad=i&&made[i]===made[i-1],c=bad?'#b4401f':made[i]?'#0f1b36':'#0b5ae8'
    o+='<g class="'+(i===made.length-1?'new':'')+'"><circle cx="'+x+'" cy="184" r="96" fill="none" stroke="#ffffff" stroke-width="24"/><circle cx="'+x+'" cy="184" r="96" fill="none" stroke="'+c+'" stroke-width="16"/>'+(made[i]?'<path d="M'+(x-50)+' 338L'+(x-19)+' 301M'+(x+14)+' 263L'+(x+34)+' 238" stroke="'+c+'" stroke-width="16" stroke-linecap="round"/>':'<path d="M'+(x-40)+' 326L'+(x+24)+' 250" stroke="#f1f7ff" stroke-width="30"/><path d="M'+(x-50)+' 338L'+(x+34)+' 238" stroke="'+c+'" stroke-width="16" stroke-linecap="round"/>')
     +'<text x="'+x+'" y="58" fill="'+c+'" style="font-size:'+(r.loops>5?30:36)+'px">'+NAME[made[i]]+'</text></g>'}
  }else{
   const n=flat;let d='M70 230H'+(n?170:930)
   for(let i=0;i<n;i++){const x=170+i*(720/n)+40;d+='C'+(x+120)+' 230 '+(x+130)+' 90 '+(x+50)+' 96S'+(x-10)+' 240 '+(x+120)+' 232'}
   if(n)d+='H930'
   o+='<rect y="270" width="1000" height="130" fill="#dae5f3"/><path d="'+d+'" fill="none" stroke="#ffffff" stroke-width="26"/><path class="lay" d="'+d+'" fill="none" stroke="'+(n?'#b4401f':'#0b5ae8')+'" stroke-width="16" stroke-linecap="round"/>'+plug(930,230)+'<g transform="rotate(180 70 230)">'+plug(70,230)+'</g>'
  }
  svg.innerHTML=o
  svg.setAttribute('aria-label',flat===null?'A cable coil with '+made.length+' of '+ROUNDS[at].loops+' loops: '+(made.map(k=>NAME[k].toLowerCase()).join(', ')||'none yet')+'.':flat?'The cable is thrown out and has '+flat+(flat>1?' knots.':' knot.'):'The cable is thrown out and lies perfectly straight.')
  pair.forEach((b,i)=>{b.disabled=flat!==null;b.classList.toggle('hint',flat===null&&!!ROUNDS[at].help&&i===right())})
 }
 const begin=()=>{const r=ROUNDS[at];made=[...(r.given||[])];flat=null;next.hidden=redo.hidden=true;$('.two').hidden=false;ui.unwin();steps($('.steps'),Array(at).fill('ok'),3);paint();say(r.ask,r.more)}
 pair.forEach((b,k)=>b.onclick=()=>{
  const r=ROUNDS[at],good=k===right();made.push(k)
  if(made.length<r.loops){paint();return good?say(NAME[k]+'. Nice',r.loops-made.length+(r.loops-made.length===1?' loop':' loops')+' to go.'):say('Two the same way','That leaves a twist in the cable. Keep going and see what it does.',true)}
  // The last loop is on. Throw it out along the floor.
  paint();pair.forEach(x=>x.disabled=true)
  setTimeout(()=>{
   flat=twists();paint()
   if(flat){say(flat===1?'One knot':flat+' knots','Two loops in a row went the same way, so the twist stayed in. Try it again.',true);redo.hidden=false;$('.two').hidden=true;redo.focus({preventScroll:true});return}
   steps($('.steps'),Array(at+1).fill('ok'),3)
   say('It lies perfectly flat',['Over puts a twist in. Under takes it out.','That’s how crews can throw out a hundred feet without a knot.','Always look at the last loop before you pick up someone else’s cable.'][at])
   $('.two').hidden=true;next.textContent=at<2?'Next cable':'Coil again';next.hidden=false
   if(at===2)ui.win('You coil like a pro.','Three cables, no knots.')
   next.focus({preventScroll:true})
  },calm.matches?0:450)
 })
 redo.onclick=()=>{begin();pair[0].focus({preventScroll:true})}
 next.onclick=()=>{at=(at+1)%3;begin();pair[0].focus({preventScroll:true})}
 begin()
}
