// Cover Every Seat: a room from above. One group can't hear, and one speaker fixes it. Used by the learning paths.
import {game,steps,shuffle} from './play-kit.js'
const KINDS=[['mains','Main speakers'],['fill','Front fill'],['delay','Delay speaker'],['monitor','Monitor']]
const ROUNDS=[
 ['mains','The room is silent. What goes up first?','The mains cover most of the seats.'],
 ['fill','The front row is between the speakers.','A small speaker, aimed right at them.'],
 ['delay','The back rows can’t follow the words.','It sits partway back, so the front isn’t too loud.'],
 ['monitor','Now the host can’t hear the film.','A monitor points at the stage, not at the seats.']]
const box=(x,y,r=0,w=44,h=30)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><rect x="'+-w/2+'" y="'+-h/2+'" width="'+w+'" height="'+h+'" rx="6" fill="#0f1b36"/><rect x="'+(-w/2+6)+'" y="'+(h/2-8)+'" width="'+(w-12)+'" height="5" rx="2" fill="#7ccaff"/></g>'
const fan=(x,y,r,len,half)=>{const a=(r+90-half)*Math.PI/180,b=(r+90+half)*Math.PI/180,p=t=>(x+len*Math.cos(t)).toFixed(0)+' '+(y+len*Math.sin(t)).toFixed(0);return '<path class="fan" d="M'+x+' '+y+'L'+p(a)+'A'+len+' '+len+' 0 0 1 '+p(b)+'Z" fill="#7ccaff" opacity=".5"/>'}
const PARTS={
 mains:fan(250,130,-28,330,42)+fan(750,130,28,330,42)+box(250,122,-28)+box(750,122,28),
 fill:fan(460,146,0,80,48)+fan(540,146,0,80,48)+box(460,138,0,28,20)+box(540,138,0,28,20),
 delay:fan(330,372,-4,170,38)+fan(670,372,4,170,38)+box(330,366,-4,36,24)+box(670,366,4,36,24),
 monitor:fan(560,110,150,70,42)+box(566,116,150,34,22)}
const SEATS={fill:[[196,400,600]],mains:[[236,240,760],[276,240,760],[316,240,760]],delay:[[430,220,780],[470,220,780],[510,220,780]]}
const seats=(k,on)=>SEATS[k].map(([y,a,b])=>Array.from({length:(b-a)/40+1},(_,i)=>'<circle cx="'+(a+i*40)+'" cy="'+y+'" r="12" fill="'+(on?'#0b5ae8':'#ffffff')+'" stroke="'+(on?'#0843b3':'#7488a6')+'" stroke-width="3"/>').join('')).join('')
export function mount(host){
 const ui=game(host,{title:'Cover Every Seat',intro:'Someone can’t hear. Tap the speaker that fixes it.',
  style:`.board svg{display:block;width:100%;height:auto}.kinds{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.kinds button{min-height:64px;padding:10px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:17px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}
.fan{animation:fan .5s ease-out}@keyframes fan{from{opacity:0}}.who{animation:who 1.1s ease-in-out infinite alternate}@keyframes who{from{opacity:.25}}@media(prefers-reduced-motion:reduce){.fan,.who{animation:none}}@media(max-width:600px){.kinds{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img"></svg></div><div class="kinds">'+shuffle(KINDS).map(([k,n])=>'<button type="button" data-k="'+k+'">'+n+'</button>').join('')+'</div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;let at=0
 const paint=()=>{
  const done=ROUNDS.slice(0,at).map(r=>r[0]),now=ROUNDS[at]?.[0],ring={mains:[500,276,300,78],fill:[500,196,128,30],delay:[500,470,316,66],monitor:[500,74,42,42]}[now]
  $('svg').innerHTML='<rect width="1000" height="560" fill="#f1f7ff"/><rect x="330" y="0" width="340" height="124" rx="10" fill="#3f9dff"/><text x="372" y="40" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" fill="#ffffff">Stage</text>'+done.map(k=>PARTS[k]).join('')+['mains','fill','delay'].map(k=>seats(k,done.includes(k))).join('')+'<circle cx="500" cy="74" r="22" fill="'+(done.includes('monitor')?'#0b5ae8':'#ffffff')+'" stroke="#0f1b36" stroke-width="4"/><text x="500" y="82" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="22" font-weight="700" fill="'+(done.includes('monitor')?'#ffffff':'#0f1b36')+'">H</text>'+(ring?'<ellipse class="who" cx="'+ring[0]+'" cy="'+ring[1]+'" rx="'+ring[2]+'" ry="'+ring[3]+'" fill="none" stroke="#b4401f" stroke-width="6" stroke-dasharray="14 10"/>':'')
  $('svg').setAttribute('aria-label','A room from above. '+(done.length?'In place: '+done.map(k=>KINDS.find(x=>x[0]===k)[1].toLowerCase()).join(', ')+'.':'No speakers yet.'))
  steps($('.steps'),Array(at).fill('ok'),4)
 }
 const begin=()=>{at=0;$('.next').hidden=true;ui.unwin();$$('.kinds button').forEach(b=>{b.disabled=false;b.className=''});paint();say(ROUNDS[0][1])}
 $$('.kinds button').forEach(b=>b.onclick=()=>{
  if(b.dataset.k!==ROUNDS[at][0]){b.className='nope';return say(ROUNDS[at][1],'Not that one. Who does it point at?',true)}
  const why=ROUNDS[at][2];at++;$$('.kinds button').forEach(x=>{x.className='';if(x===b)x.disabled=true});paint()
  if(at<4)return say(ROUNDS[at][1],why)
  say('Everyone can hear',why);$('.next').hidden=false;ui.win('Every seat is covered.','Aim first. Volume comes last.')
 })
 $('.next').onclick=()=>{begin();$('.kinds button').focus({preventScroll:true})}
 begin()
}
