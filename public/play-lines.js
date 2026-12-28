// Check the Lines: one microphone speaks at a time. Read the meters and call what you see.
import {game,steps,shuffle} from './play-kit.js'
const CH=['Host','Guest 1','Guest 2','Lectern','Spare']
const CALLS=[['good','It works'],['none','Nothing arrives'],['cross','Wrong channel'],['hot','Too loud']]
// Who speaks, what's true, which meter moves, and what to do about it
const JOBS=[
 [0,'good',0,'One voice, one meter, the right name. Next!'],
 [1,'cross',2,'Two cables traded places on the way. Swap them back now, while it’s easy.'],
 [3,'none',-1,'Start with the easy things: the switch on the microphone, then the battery or the cable.'],
 [4,'hot',4,'Turn down the gain until loud words only touch yellow.'],
 [2,'good',2,'Green, with a little yellow. That’s a healthy level.']]
const SEE={good:'The right meter is moving, and it isn’t in the red.',none:'Look again. One of the meters is moving.',cross:'Look at the name under the meter that’s moving.',hot:'The meter never reaches red.'}
const call=who=>'“'+who+', '+who.toLowerCase()+', '+who.toLowerCase()+'.”'
export function mount(host){
 const ui=game(host,{title:'Check the Lines',intro:'He says the name on each microphone. You watch the meters.',
  style:`.scene svg{display:block;width:100%;height:auto}@keyframes red{0%{transform:scaleY(.92)}50%{transform:scaleY(1)}100%{transform:scaleY(.95)}}.lvl{transform-box:fill-box;transform-origin:50% 100%;animation:talk .9s ease-in-out infinite alternate}@keyframes talk{0%{transform:scaleY(.82)}40%{transform:scaleY(1)}70%{transform:scaleY(.88)}100%{transform:scaleY(.97)}}.high{animation-name:red}.kinds{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.kinds button{min-height:60px;padding:8px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:16px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.kinds button.on{background:var(--signal);border-color:var(--deep);color:var(--white)}@media(max-width:600px){.kinds{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"></div></div><div class="kinds">'+CALLS.map(([k,n])=>'<button type="button" data-k="'+k+'">'+n+'</button>').join('')+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next');let at=0,jobs
 const word=(x,y,s,size,f,k='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+k+'" font-family="Inter,Arial,sans-serif" font-size="'+size+'" font-weight="700" letter-spacing="-.4" fill="'+f+'">'+s+'</text>'
 const meter=(i,kind,on)=>{
  const x=410+i*106,h=!on?0:kind==='hot'?196:146
  return '<rect x="'+(x-22)+'" y="110" width="44" height="200" rx="8" fill="#4a5a75" opacity=".55"/>'+(h?'<clipPath id="m'+i+'"><rect class="lvl'+(kind==='hot'?' high':'')+'" x="'+(x-18)+'" y="'+(308-h)+'" width="36" height="'+h+'"/></clipPath><g clip-path="url(#m'+i+')"><rect x="'+(x-18)+'" y="176" width="36" height="132" fill="#3cd296"/><rect x="'+(x-18)+'" y="142" width="36" height="34" fill="#ffbe50"/><rect x="'+(x-18)+'" y="112" width="36" height="30" fill="#ff5a50"/></g>':'')+'<path d="M'+(x-22)+' 142h44M'+(x-22)+' 176h44" stroke="#0f1b36" stroke-width="3"/><rect x="'+(x-48)+'" y="326" width="96" height="36" rx="6" fill="#ffffff"/>'+word(x,351,CH[i],21,'#0f1b36')
 }
 const paint=(ok=false)=>{
  const [who,kind,seen]=jobs[at],name=CH[who]
  $('.scene').innerHTML='<svg viewBox="0 0 950 430" role="img" aria-label="The bear says '+name+' into a microphone. '+(seen<0?'No meter moves.':'The meter labeled '+CH[seen]+' moves'+(kind==='hot'?', all the way into the red.':', up to yellow.'))+'"><rect width="950" height="430" fill="#f1f7ff"/><rect y="370" width="950" height="60" fill="#c2e0ff"/><image href="/cast-stage.svg" x="36" y="130" width="248" height="260"/><rect x="24" y="22" width="272" height="78" rx="20" fill="#0b5ae8"/><path d="M140 96h40l-20 26z" fill="#0b5ae8"/>'+word(160,72,name+'!',36,'#ffffff')+'<rect x="318" y="40" width="608" height="340" rx="20" fill="#0f1b36"/>'+word(622,84,'Mixer',26,'#c2e0ff')+CH.map((_,i)=>meter(i,kind,i===seen)).join('')+'</svg>'
  steps($('.steps'),Array(at+(ok?1:0)).fill('ok'),jobs.length)
 }
 const ask=()=>{next.hidden=true;$$('.kinds button').forEach(b=>{b.disabled=false;b.className=''});paint();say('He says '+call(CH[jobs[at][0]]),'What do the meters tell you?')}
 $$('.kinds button').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k,job=jobs[at],ok=k===job[1];$$('.kinds button').forEach(x=>x.className='');b.className=ok?'on':'nope'
  if(!ok)return say('Not this time',k==='good'?{none:'No meter is moving.',cross:'A meter is moving, but read the name under it.',hot:'It’s on the right channel, but look how high it goes.'}[job[1]]:job[1]==='none'?'No meter is moving at all.':k==='none'?SEE.none:k==='hot'?SEE.hot:k==='cross'?'The name under the moving meter is right.':SEE.good,true)
  paint(true);$$('.kinds button').forEach(x=>x.disabled=true);next.hidden=false;next.textContent=at<jobs.length-1?'Next':'Play again';say('Good call',job[3])
  if(at===jobs.length-1)ui.win('Every line is checked.','Prove it works first. Then make it sound good.')
  next.focus({preventScroll:true})
 })
 const begin=()=>{at=0;jobs=[JOBS[0],...shuffle(JOBS.slice(1))]}
 next.onclick=()=>{if(at===jobs.length-1){begin();ui.unwin()}else at++;ask();$('.kinds button').focus({preventScroll:true})}
 begin();ask()
}
