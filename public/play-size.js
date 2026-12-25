// How Big Can You Go? Pull the corner of the screen until it nearly touches the ceiling.
import {game,steps} from './play-kit.js'
// Feet. The bottom of the picture stays 4 ft up, so the front rows don't block it.
const LOW=4,FLOOR=520,MID=480
let PX=40,WIDE=20
const ROOMS=[
 {name:'A hotel meeting room',top:10,text:'Low ceiling. Pull the corner and hang the biggest screen that fits.'},
 {name:'A ballroom',top:16,text:'Lots more room here. Go bigger.'},
 {name:'A ballroom with a chandelier',top:18,lamp:12.5,text:'Tall ceiling, but look what’s hanging from it.'}]
// Each room is drawn to fill the picture, so the speaker looks smaller in a taller room.
const y=ft=>FLOOR-ft*PX
export function mount(host){
 const ui=game(host,{title:'How Big Can You Go?',intro:'A bigger screen is easier to read from the back. The ceiling decides how big.',
  style:`svg{display:block;width:100%;height:auto;touch-action:pan-y;user-select:none}.grab{cursor:nesw-resize;touch-action:none;outline:none}.grab:focus-visible .ring{stroke:var(--ink)}
.hit{transform-box:fill-box;transform-origin:50% 100%;animation:bonk .4s}@keyframes bonk{25%{transform:translate(-7px,3px) rotate(-3deg)}60%{transform:translate(6px) rotate(3deg)}}
.pulse{animation:pulse 1.6s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes pulse{from{opacity:.8;transform:scale(.7)}to{opacity:0;transform:scale(1.5)}}
label{margin-top:14px}text{font:700 24px Inter,Arial,sans-serif;letter-spacing:-.02em}@media(max-width:560px){.roof text{font-size:40px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1040 560" role="img"><rect width="1040" height="560" fill="#c2e0ff"/><rect y="'+FLOOR+'" width="1040" height="40" fill="#3f9dff"/><rect x="60" y="'+(FLOOR-34)+'" width="920" height="34" rx="6" fill="#0b5ae8"/><g class="roof"></g><g class="pic"></g><image class="who" href="/cast-bear.svg" width="150" height="158"/><g class="bang" hidden><text x="0" y="0" style="font-size:52px" fill="#b4401f" transform="translate(842 200) rotate(8)">BONK!</text></g><g class="grab"><circle class="pulse" r="30" fill="#ffffff"/><circle class="ring" r="24" fill="#ffffff" stroke="#0b5ae8" stroke-width="6"/><path d="M-9 9L9-9M-1-9H9V1M1 9H-9V-1" fill="none" stroke="#0b5ae8" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div><label>Screen width <b></b><input type="range" min="5" max="'+WIDE+'" step="0.25" value="6"></label><div class="row"><button type="button" class="main hang">Hang this screen</button></div><button type="button" class="main next" hidden></button>'.replace('4.500','4.5')})
 const {$,say}=ui,svg=$('svg'),range=$('input'),grab=$('.grab'),who=$('.who'),hang=$('.hang'),next=$('.next')
 let at=0,marks=[],w=6,slip=false,hit=false,done=false,used=false
 const limit=()=>ROOMS[at].lamp||ROOMS[at].top,tall=()=>w*9/16,ft=n=>Number(n.toFixed(1))+' ft'
 const draw=()=>{
  const h=tall(),x0=MID-w*PX/2,x1=MID+w*PX/2,y0=y(LOW+h),over=LOW+h>=limit()
  $('.pic').innerHTML='<path d="M'+(x0+20)+' '+y0+'V'+y(ROOMS[at].top)+'M'+(x1-20)+' '+y0+'V'+y(ROOMS[at].top)+'" stroke="#4a5a75" stroke-width="4"/><rect x="'+(x0-6)+'" y="'+(y0-6)+'" width="'+(w*PX+12)+'" height="'+(h*PX+12)+'" rx="6" fill="'+(over?'#b4401f':'#0f1b36')+'"/><image href="/shot-slides.webp" x="'+x0+'" y="'+y0+'" width="'+w*PX+'" height="'+h*PX+'"/>'
  grab.setAttribute('transform','translate('+x1+' '+y0+')')
  const s=PX*3.9;who.setAttribute('width',s);who.setAttribute('height',s*1.05);who.setAttribute('x',Math.min(1034-s,x1+16));who.setAttribute('y',FLOOR-34-s)
  who.setAttribute('href',over?'/cast-oops.svg':'/cast-bear.svg')
  $('.bang').toggleAttribute('hidden',!over)
  $('.bang text').setAttribute('transform','translate('+Math.min(860,x1+40)+' '+Math.max(y0+50,y(ROOMS[at].top)+70)+') rotate(8)')
  if(over&&!hit){who.classList.remove('hit');void who.getBoundingClientRect();who.classList.add('hit')}
  hit=over;range.value=w;range.previousElementSibling.textContent=ft(w)
  range.setAttribute('aria-valuetext',ft(w)+' wide, '+ft(h)+' tall. '+(over?'It hits the '+(ROOMS[at].lamp?'chandelier':'ceiling'):ft(limit()-LOW-h)+' to spare'))
  svg.setAttribute('aria-label',ROOMS[at].name+' with a '+ft(ROOMS[at].top)+' ceiling. The screen is '+ft(w)+' wide and '+ft(h)+' tall.'+(over?' It’s too tall.':''))
 }
 const set=v=>{if(done)return;w=Math.max(5,Math.min(WIDE,Math.round(v*4)/4));if(!used){used=true;$('.pulse').remove()}draw()}
 const roof=()=>{
  const r=ROOMS[at],t=y(r.top)
  $('.roof').innerHTML='<rect width="1040" height="'+t+'" fill="#0843b3"/><rect y="'+(t-10)+'" width="1040" height="10" fill="#0f1b36"/>'+'<text x="26" y="'+(t-24)+'" fill="#ffffff">Ceiling '+r.top+' ft</text>'+(r.lamp?'<path d="M'+MID+' '+t+'V'+(y(r.lamp)-70)+'" stroke="#0f1b36" stroke-width="6"/><path d="M'+(MID-90)+' '+(y(r.lamp)-62)+'Q'+MID+' '+(y(r.lamp)+58)+' '+(MID+90)+' '+(y(r.lamp)-62)+'" fill="none" stroke="#ffbe50" stroke-width="10"/><path d="M'+(MID-94)+' '+(y(r.lamp)-62)+'H'+(MID+94)+'" stroke="#ffbe50" stroke-width="10" stroke-linecap="round"/>'+[-90,-45,0,45,90].map(d=>'<circle cx="'+(MID+d)+'" cy="'+(y(r.lamp)-78)+'" r="13" fill="#fff4dc" stroke="#ffbe50" stroke-width="5"/>').join('')+'<circle cx="'+MID+'" cy="'+(y(r.lamp)-10)+'" r="9" fill="#ffbe50"/>':'')
 }
 const open=n=>{at=n;w=6;PX=(FLOOR-66)/ROOMS[n].top;WIDE=Math.min(26,Math.floor(900/PX));range.max=WIDE;slip=done=hit=false;next.hidden=true;hang.hidden=false;range.disabled=false;grab.style.display='';if(!n)marks=[];ui.unwin();roof();draw();steps($('.steps'),marks,3);say(ROOMS[n].name,ROOMS[n].text)}
 hang.onclick=()=>{
  const gap=limit()-LOW-tall()
  if(gap<=0){slip=true;return say('It won’t fit','It’s hitting the '+(ROOMS[at].lamp?'chandelier':'ceiling')+'. Pull it in a little.',true)}
  if(gap>1){slip=true;return say('You can go bigger',ft(gap)+' of space is going to waste up there.',true)}
  marks.push(slip?'miss':'ok');done=true;range.disabled=true;grab.style.display='none';steps($('.steps'),marks,3);hang.hidden=true
  const far=Math.round(tall()*6/5)*5
  say(ft(w)+' wide. That’s the one',['People can read most slides from about '+far+' ft back.','Now they can read it from about '+far+' ft back. A taller ceiling means a bigger screen.','The chandelier set the limit, not the ceiling. Always look up.'][at])
  next.textContent=at<2?'Next room':'Start again';next.hidden=false
  if(at===2)ui.win('Three rooms, three great screens.','The lowest thing in the way sets the size of the screen.')
 }
 next.onclick=()=>{open(at<2?at+1:0);range.focus({preventScroll:true})}
 range.oninput=()=>set(+range.value)
 // Drag the corner. The screen keeps its shape and grows from the middle.
 let held=false
 const move=e=>{const b=svg.getBoundingClientRect(),X=(e.clientX-b.left)/b.width*1040,Y=(e.clientY-b.top)/b.height*560,a=(X-MID)*2/PX,c=((FLOOR-Y)/PX-LOW)*16/9;set((a+c)/2)}
 grab.addEventListener('pointerdown',e=>{held=true;grab.setPointerCapture(e.pointerId);e.preventDefault()})
 grab.addEventListener('pointermove',e=>held&&move(e))
 for(const n of ['pointerup','pointercancel'])grab.addEventListener(n,()=>held=false)
 open(0)
}
