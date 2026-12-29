// Frame the Shot: point the camera and zoom, then take the picture. Used by the cameras guide and the Stream an Event path.
import {game,steps} from './play-kit.js'
import {avatars} from './avatars.js'
const I='#0f1b36',S='#0b5ae8',D='#0843b3',B='#7ccaff',P='#c2e0ff',W='#ffffff',M='#f1f7ff',G='#7488a6',K='#4a5a75'
const r=(x,y,w,h,f,q=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+k+'/>',l=(d,s,w)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>',f=(d,q)=>'<path d="'+d+'" fill="'+q+'"/>'
const who=id=>avatars.find(a=>a.id===id).art,at=(id,x,y,s)=>'<g transform="translate('+(x-100*s)+' '+y+') scale('+s+')">'+who(id)+'</g>'
const lectern=(x,y)=>r(x-16,y+36,32,150,D)+r(x-62,y+176,124,22,D,8)+f('M'+(x-104)+' '+y+'h208l-22 56h-164z',S)+r(x-104,y-8,208,18,B,8)
// The giraffe is tall, so the end of the drawing repeats to make more neck.
const neck=(x,y,h)=>'<svg x="'+(x-100)+'" y="'+y+'" width="200" height="'+h+'" viewBox="0 '+(258-h)+' 200 '+h+'">'+who('giraffe')+'</svg>'
const FLOOR=720
const scene=()=>r(-400,-300,2400,1500,B)+[...Array(24)].map((_,i)=>r(-380+i*100,-300,46,1020,P)).join('')
 +r(500,150,600,350,I,14)+r(516,166,568,318,S,4)+'<text x="800" y="330" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="82" font-weight="750" letter-spacing="-3" fill="'+W+'">Animal Panel</text>'+r(690,374,220,14,B,7)
 +r(-400,FLOOR,2400,480,D)+r(-400,FLOOR,2400,14,S)
 +at('penguin',330,348,1)+lectern(330,560)
 +neck(1270,504,56)+at('giraffe',1270,250,1)+lectern(1270,560)
 +[0,1,2].map(i=>l('M'+(610-i*10)+' '+(560+i*50)+'h-'+(90-i*18),S,9)).join('')+at('robot',800,520,.9)+r(716,738,168,34,I,16)+[748,800,852].map(x=>'<circle cx="'+x+'" cy="780" r="20" fill="'+I+'"/><circle cx="'+x+'" cy="780" r="8" fill="'+G+'"/>').join('')
// What each shot needs: the top of the head, the waist, and the middle.
const SHOTS=[
 {ask:'“Show me the whole stage.”',name:'That’s a wide shot',why:'It tells viewers where they are.',wide:true,best:[-20,20,1640]},
 {ask:'“Penguin’s talking. Waist up, please.”',name:'That’s a medium shot',why:'It’s the one you’ll use most. Faces and hands both show.',top:370,low:590,mid:330,best:[90,318,480]},
 {ask:'“Giraffe’s turn. Same kind of shot.”',name:'Nobody lost their horns',why:'Leave a little space above the head. Crews call it headroom.',top:262,low:590,mid:1270,best:[920,212,700]},
 {ask:'“Robot’s rolling right. Give him somewhere to go.”',name:'That’s lead room',why:'Leave more space in front of someone than behind them.',top:535,low:800,mid:800,lead:true,best:[590,486,640]}
]
export function mount(host){
 const ui=game(host,{title:'Frame the Shot',intro:'You’re running the camera. Drag the picture to aim, and slide to zoom.',
  style:`.quote{margin:0;padding:15px 18px;background:var(--ink);color:var(--white);font-size:20px;font-weight:650;line-height:1.35;letter-spacing:-.02em}.cam{position:relative;overflow:hidden;touch-action:none;cursor:grab;background:var(--ink)}.cam:active{cursor:grabbing}.cam svg{display:block;width:100%;height:auto;aspect-ratio:16/9}.cam:focus-visible{outline:3px solid var(--signal);outline-offset:-3px}.live{position:absolute;left:12px;top:12px;padding:3px 11px;border-radius:7px;background:#b4401f;color:var(--white);font-size:14px;font-weight:700}.ctl{display:flex;gap:14px 22px;align-items:center;margin-top:12px}.ctl label{flex:1}.pad{display:flex;gap:6px}.pad button{width:46px;min-height:46px;padding:0;border-radius:12px}.pad svg{width:20px;height:20px;display:block;margin:auto}.snap{animation:snap .35s}@keyframes snap{30%{opacity:.15}}.take{min-width:180px}@media(max-width:560px){.ctl{display:block}.pad{justify-content:center;margin-top:6px}.live{font-size:14px;left:8px;top:8px}}`,
  html:'<div class="steps"></div><div class="board"><div class="cam" tabindex="0" role="application" aria-label="Camera picture. Use the arrow keys to aim."><svg viewBox="0 0 1600 900" aria-hidden="true">'+scene()+'<rect class="guide" fill="none" stroke="#ffbe50" stroke-width="8" stroke-dasharray="26 18" rx="10" visibility="hidden"/></svg><span class="live">ON AIR</span></div><p class="quote"></p></div><div class="ctl"><label>Zoom<input type="range" min="0" max="100" value="30" aria-label="Zoom"></label><div class="pad" role="group" aria-label="Aim">'+[['Left','M15 5l-7 7 7 7',-1,0],['Up','M5 15l7-7 7 7',0,-1],['Down','M5 9l7 7 7-7',0,1],['Right','M9 5l7 7-7 7',1,0]].map(([n,d,x,y])=>'<button type="button" aria-label="'+n+'" data-x="'+x+'" data-y="'+y+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg></button>').join('')+'</div></div><div class="row"><button type="button" class="main take">Take the shot</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,svg=$('.cam svg'),zoom=$('input'),guide=$('.guide');let n=0,x=0,y=0,w=1200,miss=0,done=false
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),h=()=>w*9/16
 const draw=()=>{x=clamp(x,-100,1700-w);y=clamp(y,-60,1000-h());svg.setAttribute('viewBox',[x,y,w,h()].map(v=>v.toFixed(1)).join(' '))}
 const wOf=v=>1700*Math.pow(340/1700,v/100),vOf=q=>100*Math.log(q/1700)/Math.log(340/1700)
 const setW=q=>{const cx=x+w/2,cy=y+h()/2;w=clamp(q,340,1700);x=cx-w/2;y=cy-h()/2;draw()}
 const hint=()=>{const b=SHOTS[n].best;guide.setAttribute('x',b[0]);guide.setAttribute('y',b[1]);guide.setAttribute('width',b[2]);guide.setAttribute('height',b[2]*9/16);guide.setAttribute('visibility',miss>1?'visible':'hidden')}
 const start=()=>{const s=SHOTS[n];done=false;miss=0;hint();x=n?220:480;y=n?120:300;w=n?1150:620;zoom.value=vOf(w);zoom.disabled=false;draw();$('.take').hidden=false;$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(n).fill('ok'),SHOTS.length);$('.quote').textContent=s.ask;say('Your director wants a shot','Get it in the picture, then take it.')}
 const judge=()=>{
  const s=SHOTS[n],H=h()
  if(s.wide)return x>215||x+w<1385?['Someone is cut off','Zoom out until you see everyone on stage.']:y>250||y+H<790?['Part of the stage is missing','Move up or down until you see it all.']:null
  const air=(s.top-y)/H,tall=(s.low-s.top)/H,side=(s.mid-x)/w
  if(side<0||side>1||y+H<s.top+40||y>s.low)return ['They’re not in the picture','Zoom out, find them, and zoom in again.']
  if(tall<(s.lead?.3:.42))return ['They look far away','Zoom in a little.']
  if(tall>.92)return ['Too close','Zoom out a little.']
  if(air<.015)return ['The top of the head is cut off','Aim a little higher.']
  if(air>.27)return ['There’s a lot of empty space up top','Aim a little lower.']
  if(s.lead?tall+air>1.03:tall+air>1.12)return ['The bottom is cut off too high','Aim a little lower.']
  if(s.lead)return side>.47?['He’s about to roll out of the picture','Aim to the right, so there’s space in front of him.']:side<.14?['He’s falling behind','Aim a little to the left.']:null
  return Math.abs(side-.5)>.14?['They’re off to one side','Aim to put them in the middle.']:null
 }
 const take=()=>{
  if(done)return
  const c=$('.cam');c.classList.remove('snap');void c.offsetWidth;c.classList.add('snap')
  const bad=judge(),s=SHOTS[n]
  if(bad){miss++;hint();return say(bad[0],bad[1]+(miss===2?' Match the dashed frame if you’re stuck.':''),true)}
  done=true;guide.setAttribute('visibility','hidden');zoom.disabled=true;say(s.name,s.why);n++;steps($('.steps'),Array(n).fill('ok'),SHOTS.length);$('.take').hidden=true;const b=$('.next');b.hidden=false;b.textContent=n<SHOTS.length?'Next':'Play again'
  if(n===SHOTS.length)ui.win('You can run a camera.','Wide to open, medium for most of it, and room to breathe.')
  b.focus({preventScroll:true})
 }
 const nudge=(a,b)=>{if(!done){x+=a*w*.06;y+=b*w*.045;draw()}}
 zoom.oninput=()=>setW(wOf(+zoom.value))
 $('.cam').onkeydown=e=>{const k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(k){e.preventDefault();nudge(...k)}}
 const touch=new Map();let gap=0
 const cam=$('.cam')
 cam.onpointerdown=e=>{if(done)return;try{cam.setPointerCapture(e.pointerId)}catch{}touch.set(e.pointerId,[e.clientX,e.clientY]);gap=0}
 cam.onpointermove=e=>{const p=touch.get(e.pointerId);if(!p||done)return;const k=w/cam.clientWidth
  if(touch.size>1){touch.set(e.pointerId,[e.clientX,e.clientY]);const [a,b]=[...touch.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap){setW(w*gap/g);zoom.value=vOf(w)}gap=g;return}
  x-=(e.clientX-p[0])*k;y-=(e.clientY-p[1])*k;touch.set(e.pointerId,[e.clientX,e.clientY]);draw()}
 cam.onpointerup=cam.onpointercancel=e=>{touch.delete(e.pointerId);gap=0}
 $$('.pad button').forEach(b=>{b.onclick=()=>nudge(+b.dataset.x,+b.dataset.y)})
 $('.take').onclick=take;$('.next').onclick=()=>{if(n===SHOTS.length)n=0;start();cam.focus({preventScroll:true})}
 start()
}
