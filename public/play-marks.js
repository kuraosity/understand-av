// Find Stage Left: someone calls a direction, and you tap the spot. Used by the learning paths.
import {game,steps} from './play-kit.js'
// Column 0 is the audience's left, which is stage right. Row 0 is upstage.
const CALLS=[['Center stage!',1,1,'Easy. Now it gets tricky.'],['Downstage!',1,2,'Down is always toward the audience.'],['Stage left!',2,1,'His left, not yours.'],['Upstage right!',0,0,'Up is away from the audience.'],['Downstage left!',2,2,'You’ve got it.']]
const X=[230,500,770],Y=[92,196,300],NAME=[['Upstage right','Upstage','Upstage left'],['Stage right','Center stage','Stage left'],['Downstage right','Downstage','Downstage left']]
export function mount(host){
 const ui=game(host,{title:'Find Stage Left',intro:'You’re in the seats. The bear faces you. Tap where he should stand.',
  style:`.board svg{display:block;width:100%;height:auto}.spot{position:absolute;width:26%;height:24%;translate:-50% -50%;min-height:0;padding:0;border:0;border-radius:16px;background:none}@media(hover:hover){.spot:enabled:hover{background:#ffffff40}}.spot:active{scale:1!important}.spot:focus-visible{outline-color:var(--white)}.spot.nope{background:#b4401f99!important}
.bear{transition:transform .5s cubic-bezier(.3,1.3,.5,1)}@media(prefers-reduced-motion:reduce){.bear{transition:none}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 470" role="img" aria-label="A stage seen from the seats, with nine spots"><rect width="1000" height="470" fill="#f1f7ff"/><path d="M130 30H870L960 360H40Z" fill="#0b5ae8"/><path d="M40 360H960V384H40Z" fill="#0843b3"/>'+Y.map((y,r)=>X.map((x,c)=>'<circle cx="'+(500+(x-500)*(.88+r*.1))+'" cy="'+(y+8)+'" r="9" fill="#7ccaff"/>').join('')).join('')+'<g class="bear"><image href="/cast-stage.svg" x="-62" y="-112" width="124" height="130"/></g>'+Array.from({length:12},(_,i)=>'<rect x="'+(66+i*74)+'" y="416" width="52" height="34" rx="10" fill="#7488a6"/>').join('')+'</svg>'+Y.map((y,r)=>X.map((x,c)=>'<button type="button" class="spot" data-c="'+c+'" data-r="'+r+'" style="left:'+(50+(x-500)*(.88+r*.1)/10)+'%;top:'+((y+4)/4.7)+'%"></button>').join('')).join('')+'</div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;let at=0
 const go=(c,r)=>{$('.bear').style.transform='translate('+(500+(X[c]-500)*(.88+r*.1))+'px,'+Y[r]+'px)'}
 const begin=()=>{at=0;go(1,0);$('.next').hidden=true;ui.unwin();$$('.spot').forEach((b,i)=>{b.disabled=false;b.className='spot';b.setAttribute('aria-label','Row '+(+b.dataset.r+1)+' from the back, '+['left','middle','right'][b.dataset.c]+' as you see it')});steps($('.steps'),[],5);say('“'+CALLS[0][0]+'”')}
 $$('.spot').forEach(b=>b.onclick=()=>{
  const [call,c,r,why]=CALLS[at],x=+b.dataset.c,y=+b.dataset.r
  $$('.spot').forEach(s=>s.classList.remove('nope'))
  if(x!==c||y!==r){b.classList.add('nope');return say('“'+call+'”',x===2-c&&c!==1&&y===r?'That’s your '+(c?'left':'right')+'. He’s facing you, so flip it.':'That’s '+NAME[y][x].toLowerCase()+'. '+(y!==r?'Down is toward the seats.':'Think of his left and right.'),true)}
  go(c,r);at++;steps($('.steps'),Array(at).fill('ok'),5)
  if(at<5)return say('“'+CALLS[at][0]+'”',why)
  $$('.spot').forEach(s=>{s.disabled=true});say('Five for five',why);$('.next').hidden=false;ui.win('You know your stage left.','It’s always the performer’s left.')
 })
 $('.next').onclick=()=>{begin();$('.spot').focus({preventScroll:true})}
 begin()
}
