// Walk Up to the Wall: see where the dots of an LED wall stop and the picture starts.
import {game,steps,sheet} from './play-kit.js'
const PITCH=[1.5,2.5,3.9,6],JOBS=[25,40,60]
const WALL=4 // meters across
export function mount(host){
 const ui=game(host,{title:'Walk Up to the Wall',
  intro:'From far away, eyes can’t see the difference in a finer wall. For each front row, choose the biggest pixel pitch that still looks smooth.',
  style:`.set{display:grid;grid-template-columns:1fr 1fr;gap:16px 28px;margin-top:16px;align-items:end}.pitch{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}.pitch button{padding:8px 2px;min-height:48px}.lab{font-size:15px;font-weight:600}.badge{position:absolute;left:12px;top:12px;padding:6px 12px;border-radius:9px;background:var(--white);color:var(--signal);font-size:14px;font-weight:650}@media(max-width:620px){.set{grid-template-columns:1fr}}`,
  html:'<div class="board night"><canvas role="img"></canvas><span class="badge"></span></div><div class="set"><label>Your distance <b></b><input type="range" min="2" max="60" step="1" value="6"></label><div><span class="lab">Pixel pitch</span><div class="pitch" role="group" aria-label="Pixel pitch">'+PITCH.map(p=>'<button type="button" aria-pressed="false">'+p+' mm</button>').join('')+'</div></div></div><div class="row"><button type="button" class="main lock">Choose this wall</button><div class="steps"></div></div>'})
 const {$,$$,say}=ui,canvas=$('canvas'),far=$('input'),keys=$$('.pitch button')
 let pitch=6,at=0,marks=[],slip=false
 const scene=(g,w,h)=>{
  const b=g.createLinearGradient(0,0,w,h);b.addColorStop(0,'#0d4488');b.addColorStop(.55,'#1255a8');b.addColorStop(1,'#56a9e8');g.fillStyle=b;g.fillRect(0,0,w,h)
  g.lineWidth=Math.max(1,h*.006)
  for(let i=0;i<9;i++){g.strokeStyle=i%3?'#8fd0ff':'#ffffff';g.globalAlpha=.3+.07*i;g.beginPath();for(let x=0;x<=1.001;x+=.02)g.lineTo(x*w,h*(.72+.13*Math.sin(x*6+i*.17)*(1-i*.07)+i*.012));g.stroke()}
  g.globalAlpha=1;g.fillStyle='#ffffff';g.font='700 '+h*.2+'px Inter,Arial';g.textBaseline='middle';g.fillText('Welcome',w*.07,h*.3);g.font='600 '+h*.07+'px Inter,Arial';g.fillText('Doors 8:30   ·   Hall B',w*.075,h*.475)
 }
 const off=document.createElement('canvas')
 const paint=()=>{
  const ft=+far.value,m=ft*.3048,[g,w,h]=sheet(canvas,w=>Math.min(400,w*.56))
  const view=2*m*.42,px=w/view,wide=Math.min(view,WALL),tall=Math.min(view*h/w,WALL*9/16)
  // Draw only the part you can see, at the wall's own pixel count, then scale it up.
  const cell=pitch/1000,cols=Math.max(4,Math.round(wide/cell)),rows=Math.max(3,Math.round(tall/cell)),k=Math.min(1,1400/cols)
  off.width=Math.round(cols*k);off.height=Math.round(rows*k)
  const o=off.getContext('2d'),W=WALL/cell*k,H=W*9/16,sx=view<WALL?W*.07-off.width*.06:0,sy=tall<WALL*9/16?Math.max(0,H*.3-off.height*.5):0
  o.setTransform(1,0,0,1,-Math.max(0,sx),-sy);scene(o,W,H)
  const dw=wide*px,dh=tall*px,x=(w-dw)/2,y=view<WALL?(h-dh)/2:Math.max(0,h*.44-dh/2),dot=cell*px
  g.fillStyle='#1b2430';g.fillRect(0,0,w,h)
  if(view>WALL){g.fillStyle='#4f5d6d';g.fillRect(0,y+dh+h*.05,w,h)}
  g.imageSmoothingEnabled=dot<1.6;g.drawImage(off,x,y,dw,dh)
  if(dot>=2.2){g.globalAlpha=Math.min(.85,(dot-1.6)/4);g.fillStyle='#1b2430';const line=Math.max(.7,dot*.24);for(let i=0;i<=cols;i++)g.fillRect(x+i*dot-line/2,y,line,dh);for(let i=0;i<=rows;i++)g.fillRect(x,y+i*dot-line/2,dw,line);g.globalAlpha=1}
  if(view>WALL){const s=Math.max(5,w/view*.5),base=h-4;g.fillStyle='#7c8ea1';for(let i=0;i<w/(s*1.25);i++){g.beginPath();g.roundRect(i*s*1.25+2,base-s*.95,s,s*.95,[s*.2,s*.2,0,0]);g.fill()}}
  const smooth=ft>=pitch*10,near=m<pitch
  far.previousElementSibling.textContent=ft+' ft';far.setAttribute('aria-valuetext',ft+' feet')
  keys.forEach((b,i)=>b.setAttribute('aria-pressed',String(PITCH[i]===pitch)))
  $('.badge').textContent=smooth?'Looks smooth':near?'You can see every dot':'Some dots still show'
  canvas.setAttribute('aria-label','An LED wall with a '+pitch+' millimeter pitch, seen from '+ft+' feet. '+$('.badge').textContent+'.')
 }
 const ask=()=>{slip=false;ui.unwin();$('.lock').textContent='Choose this wall';steps($('.steps'),marks,3);say('The front row sits '+JOBS[at]+' ft away','Set that distance, try each wall, then choose the biggest pitch that still looks smooth.')}
 far.oninput=paint;keys.forEach((b,i)=>b.onclick=()=>{pitch=PITCH[i];paint()})
 $('.lock').onclick=()=>{
  if(marks.length===3){marks=[];at=0;return ask()}
  const best=PITCH.filter(p=>p*10<=JOBS[at]+.001).at(-1)
  if(pitch!==best){slip=true;return say(pitch>best?'The front row would see dots':'Smooth, but finer than eyes can see from there',pitch>best?'A '+pitch+' mm wall looks smooth from about '+pitch*10+' ft. This row is closer than that.':'It looks smooth from '+pitch*10+' ft. A bigger pitch still looks smooth from this row.',true)}
  marks.push(slip?'miss':'ok');far.value=JOBS[at];paint();steps($('.steps'),marks,3)
  if(marks.length===3){say('Three walls chosen well','The shortcut: pitch in millimeters × 10 is about the distance in feet where it looks smooth.');ui.win('Good eye for a wall.','You matched each wall to where people sit.');$('.lock').textContent='Try again';return}
  const was=JOBS[at];at++;slip=false;say('Right for '+was+' ft. Now the front row is '+JOBS[at]+' ft away','Which wall would you choose here?')
 }
 new ResizeObserver(paint).observe($('.board'));document.fonts?.ready.then(paint)
 ask();paint()
}
