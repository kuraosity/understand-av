// Fix the Bear's Mic: move the microphone until the audience can hear him.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',K='#0f1b36',W='#ffffff',P='#c2e0ff',F='#f1f7ff',Y='#ffd27a'
// far is inches from his mouth. up points the mic at the ceiling. grip puts his paw over the grille.
const ROUNDS=[
 {ask:'The back row can’t hear him',far:12,line:['Good','morning!'],end:'Close to the mouth, the mic hears more voice and less room.'},
 {ask:'Every P goes “pop”',far:0,line:['Please pass','the pie!'],end:'A P sends out a puff of air. A little space lets it fade before it reaches the mic.'},
 {ask:'He sounds like he’s inside a box',far:3,grip:true,line:['Hello,','everyone!'],end:'The mic listens through the whole grille. Keep it clear and hold the handle.'},
 {ask:'Now everything is wrong',far:11,grip:true,up:true,line:['Thank you,','goodnight!'],end:'Hold the handle, point it at your mouth, and keep it close.'}
]
const HEAR={
 grip:['Muffled','His paw is covering the metal grille. Where should he hold it?'],
 up:['Thin and soft','The mic is listening to the ceiling. Where should it point?'],
 pop:['Popping','He’s so close that every puff of air hits the mic. Move it back a little.'],
 soft:['Too soft','The mic is too far from his mouth. Bring it closer.'],
 clear:['Loud and clear','']
}
const mumble=t=>t.replace(/[aeiouy]/g,'m').replace(/[A-Z]m/g,x=>x[0]+'m')
const X=230,FOOT=446,MX=X,MY=FOOT-184,A=30*Math.PI/180
export function mount(host){
 const ui=game(host,{title:'Fix the Bear’s Mic',kick:'Hands-on tool',
  intro:'The bear is giving a speech, and something is wrong with how he’s using the mic. Change it until the audience hears him clearly.',
  style:`.board{background:${P}}.board svg{display:block;width:100%;height:auto}.board text{font-family:Inter,Arial,sans-serif;font-weight:700;letter-spacing:-.03em;text-anchor:middle}.pops{opacity:0}.pops.on{opacity:1}
.set{display:grid;gap:14px;margin-top:16px}input:focus-visible{outline-offset:0;border-radius:12px}.pair b,.far{display:block;margin-bottom:7px;font-size:15px;font-weight:600}.far{margin:0}.pair div{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pair button{padding-inline:12px}.ends{display:flex;margin-top:-22px;justify-content:space-between;font-size:14px;color:var(--slate)}
@media(min-width:760px){.work{display:grid;grid-template-columns:1.35fr 1fr;gap:26px;align-items:center}.set{margin:0}}`,
  html:'<div class="steps"></div><div class="work"><div class="board"><svg viewBox="0 0 720 480" role="img"></svg></div><div class="set"><label class="far">Distance from his mouth <b></b><input type="range" min="0" max="14" step="0.5"></label><div class="ends" aria-hidden="true"><span>Touching</span><span>Far away</span></div><div class="pair" role="group" aria-labelledby="pt"><b id="pt">Where the mic points</b><div><button type="button" data-up="yes">At the ceiling</button><button type="button" data-up="">At his mouth</button></div></div><div class="pair" role="group" aria-labelledby="gr"><b id="gr">Where he holds it</b><div><button type="button" data-grip="yes">Metal grille</button><button type="button" data-grip="">Handle</button></div></div></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,svg=$('svg'),range=$('input')
 svg.innerHTML=`<rect width="720" height="480" fill="${P}"/><circle cx="${X}" cy="250" r="205" fill="${F}"/><rect y="420" width="720" height="60" fill="${S}"/><rect y="420" width="720" height="8" fill="#7ccaff"/>
<image x="${X-210}" y="${FOOT-400}" width="400" height="420"/>
<g class="arm" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="${D}" stroke-width="46"/><path stroke="${S}" stroke-width="40"/></g>
<g class="mic"><path d="M-13 20H13L9 118Q0 124 -9 118Z" fill="${K}"/><rect x="-17" y="13" width="34" height="11" rx="4" fill="#7488a6"/><circle r="26" fill="#7488a6"/><circle r="20" fill="${F}"/><path d="M-18 -8H18M-20 2H20M-15 12H15M-9 -19V18M0 -21V20M9 -19V18" stroke="#7488a6" stroke-width="2.500" fill="none"/></g>
<g class="paw"><circle r="23" fill="#865331"/><circle r="11" cy="3" fill="#b57f55" opacity=".7"/></g>
<g class="pops" stroke="#b4401f" stroke-width="6" stroke-linecap="round"><path d="M318 262l24 -12M326 286h28M302 244l12 -22"/></g>
<rect x="560" y="286" width="112" height="152" rx="16" fill="${K}"/><circle cx="616" cy="324" r="17" fill="#7488a6"/><circle cx="616" cy="386" r="36" fill="#7488a6"/><circle cx="616" cy="386" r="16" fill="${K}"/>
<path d="M440 66Q440 42 464 42H680Q704 42 704 66V206Q704 230 680 230H634L616 262L598 230H464Q440 230 440 206Z" fill="${W}"/><g class="heard"></g>`.replace('2.500','2.5')
 const bear=svg.querySelector('image'),mic=$('.mic'),arm=$('.arm'),paw=$('.paw'),words=$('.heard')
 let r,far,up,grip,done=0,over=false,last=''
 const heard=()=>grip?'grip':up?'up':far<1.5?'pop':far>6?'soft':'clear'
 const paint=()=>{
  const now=heard(),d=56+far*9,x=MX+d*Math.cos(A),y=MY+d*Math.sin(A),turn=up?0:-60,t=turn*Math.PI/180,at=grip?15:66,hx=x-Math.sin(t)*at,hy=y+Math.cos(t)*at
  mic.setAttribute('transform','translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+turn+')')
  // Shoulder, elbow, paw. The elbow drops lower as the paw comes closer.
  const sx=X+56,sy=FOOT-122,dx=hx-sx,dy=hy-sy,len=Math.hypot(dx,dy)||1,drop=Math.sqrt(Math.max(8,62**2-(len/2)**2)),ex=(sx+hx)/2-dy/len*drop,ey=(sy+hy)/2+dx/len*drop
  const mid=(a,b)=>((a+b)/2).toFixed(1),path='M'+sx+' '+sy+'L'+mid(sx,ex)+' '+mid(sy,ey)+'Q'+ex.toFixed(1)+' '+ey.toFixed(1)+' '+mid(ex,hx)+' '+mid(ey,hy)+'L'+hx.toFixed(1)+' '+hy.toFixed(1)
  arm.querySelectorAll('path').forEach(p=>p.setAttribute('d',path))
  paw.setAttribute('transform','translate('+hx.toFixed(1)+' '+hy.toFixed(1)+')')
  bear.setAttribute('href',now==='clear'?'/cast-talk.svg':'/cast-unheard.svg')
  $('.pops').classList.toggle('on',now==='pop')
  const size={clear:38,pop:36,grip:32,up:19,soft:Math.max(13,Math.round(34-far*1.5))}[now],ink={clear:S,pop:'#b4401f',grip:'#4a5a75',up:'#4a5a75',soft:'#4a5a75'}[now]
  words.innerHTML=r.line.map((l,i)=>'<text x="572" y="'+(136+(i?1:0)*size*1.15-size*.2)+'" font-size="'+size+'" fill="'+ink+'">'+(now==='grip'?mumble(l):now==='pop'?l.replace(/p/gi,'P!'):l)+'</text>').join('')
  const inches=far===0?'Touching':far+(far===1?' inch':' inches')
  range.previousElementSibling.textContent=inches;range.setAttribute('aria-valuetext',inches+'. '+HEAR[now][0])
  $$('[data-up]').forEach(b=>b.setAttribute('aria-pressed',String(!!b.dataset.up===up)))
  $$('[data-grip]').forEach(b=>b.setAttribute('aria-pressed',String(!!b.dataset.grip===grip)))
  svg.setAttribute('aria-label','The bear holds the '+(grip?'grille':'handle')+' of a mic '+(far===0?'touching his mouth':inches+' from his mouth')+', pointed at '+(up?'the ceiling':'his mouth')+'. The audience hears: '+HEAR[now][0].toLowerCase()+'.')
  return now
 }
 const tell=settled=>{
  const now=paint()
  if(over)return
  if(now==='clear'&&settled){
   over=true;done++;range.disabled=true;$$('.pair button').forEach(b=>b.disabled=b.getAttribute('aria-pressed')!=='true')
   steps($('.steps'),Array(done).fill('ok'),ROUNDS.length)
   say('Loud and clear',r.end)
   $('.next').textContent=done===ROUNDS.length?'Play again':'Next';$('.next').hidden=false
   if(done===ROUNDS.length)ui.win('The back row can hear him.','You fixed all four.')
   $('.next').focus({preventScroll:true})
  }else if(now!=='clear'&&(settled||now!==last))say(HEAR[now][0],HEAR[now][1],true)
  last=now
 }
 const begin=()=>{
  if(done===ROUNDS.length)done=0
  r=ROUNDS[done];far=r.far;up=!!r.up;grip=!!r.grip;over=false;ui.unwin()
  range.disabled=false;range.value=far;$$('.pair button').forEach(b=>b.disabled=false);$('.next').hidden=true
  steps($('.steps'),Array(done).fill('ok'),ROUNDS.length);last=paint();say(r.ask,'What would you change?')
 }
 range.oninput=()=>{far=+range.value;tell(false)}
 range.onchange=()=>{far=+range.value;tell(true)}
 $$('[data-up]').forEach(b=>b.onclick=()=>{up=!!b.dataset.up;tell(true)})
 $$('[data-grip]').forEach(b=>b.onclick=()=>{grip=!!b.dataset.grip;tell(true)})
 $('.next').onclick=()=>{begin();range.focus({preventScroll:true})}
 begin()
}
