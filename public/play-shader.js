// Please the Room and the Camera: balance the light on the bear, the light behind him, and the camera's opening until everyone is happy. Then the LED wall comes on.
import {game,steps} from './play-kit.js'
const ROUNDS=[
 {start:[92,0,15],back:'Light on the curtain',say:['He’s squinting, and the camera sees a floating head','Move the three sliders until all three checks turn blue.'],third:'You can see what’s behind him',win:'Good for the seats, good for the screen.'},
 {start:[60,100,25],back:'Brightness of the LED wall',say:['The LED wall just came on','Now it’s the brightest thing in the picture. Balance it again.'],third:'The wall doesn’t outshine him'}]
const ON=['The bear is comfortable','His face looks right on camera']
export function mount(host){
 const ui=game(host,{title:'Please the Room and the Camera',intro:'The room and the camera see the same stage in different ways. Find a balance that works for both, and for the bear.',
  style:`.say{margin:0 0 14px}.two{display:grid;grid-template-columns:1fr 1fr;gap:3px;background:#0f1b36}.pane{position:relative;aspect-ratio:1.25;overflow:hidden;background:#02040b}.pane i{position:absolute;inset:0}.cloth{background:repeating-linear-gradient(90deg,#16b8d4 0 6%,#0b5ae8 9%,#16b8d4 15%)}.wall .cloth{background:radial-gradient(circle at 30% 30%,#fff 0 9%,#0000 10%),linear-gradient(150deg,#7ccaff,#0b5ae8 60%,#7ccaff)}.floor{top:82%!important;background:#4a5a75}
.pane img{position:absolute;left:50%;bottom:5%;width:64%;height:auto;translate:-50% 0}.pane b{position:absolute;left:8px;top:8px;padding:4px 10px;border-radius:30px;background:#0f1b36;color:#fff;font-size:14px;font-weight:650}
.checks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 6px;padding:0;list-style:none}.checks li{display:flex;gap:9px;align-items:center;padding:10px 12px;border:2px solid var(--line);border-radius:14px;color:var(--slate);font-size:15px;font-weight:600;line-height:1.25}.checks li::before{content:"";flex:none;width:18px;height:18px;border:2px solid #7488a6;border-radius:50%}.checks li.ok{border-color:var(--signal);color:var(--ink)}.checks li.ok::before{border:0;background:var(--signal) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M5 9.4l2.7 2.7L13 6.6' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.set{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 22px;margin-top:10px}@media(max-width:600px){.set{grid-template-columns:1fr}.checks{gap:6px}.checks li{display:block;padding:8px;font-size:14px}.checks li::before{display:block;margin-bottom:5px}}`,
  html:'<div class="steps"></div><div class="board"><div class="two">'+['In the room','On camera'].map((t,i)=>'<div class="pane" role="img"><i class="cloth"></i><i class="floor"></i><img src="/cast-stage.svg" width="400" height="420" alt=""><b>'+t+'</b></div>').join('')+'</div></div><ul class="checks">'+'<li></li>'.repeat(3)+'</ul><div class="set">'+['Front light','','Camera opening'].map(t=>'<label><span>'+t+'</span><input type="range" min="0" max="100" step="5"></label>').join('')+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,[front,back,iris]=$$('input'),panes=$$('.pane');$('.board').before($('.say'));let at=0,done=false
 const look=()=>{
  const F=+front.value/100,G=+back.value/100,I=.35+1.65*(+iris.value/100),wall=at===1
  const face=F*I,behind=G*(wall?1:.8)*I
  return {F,G,face,behind,calm:F<=.7,right:face>=.5&&face<=.86,third:wall?behind<=face*.85&&G>=.1:behind>=.16&&behind<=face*.85}
 }
 const paint=()=>{
  const v=look(),set=(p,face,behind)=>{p.querySelector('img').style.filter='brightness('+Math.max(.05,Math.min(2.6,face*1.5)).toFixed(2)+')'+(face>1?' contrast('+(1-(face-1)*.4).toFixed(2)+')':'');p.querySelector('.cloth').style.opacity=Math.min(1,behind*1.25).toFixed(2);p.querySelector('.floor').style.filter='brightness('+Math.min(1.6,.15+face).toFixed(2)+')'}
  // Eyes adjust, so the room always looks better than the picture does.
  set(panes[0],.45+v.F*.3,.12+v.G*.62);set(panes[1],v.face,v.behind)
  panes.forEach(p=>p.classList.toggle('wall',at===1));const img=v.calm?'/cast-stage.svg':'/cast-oops.svg';$$('.pane img').forEach(i=>{if(!i.src.endsWith(img))i.src=img})
  ;[v.calm,v.right,v.third].forEach((ok,i)=>$$('.checks li')[i].classList.toggle('ok',ok))
  panes[0].setAttribute('aria-label','In the room, the bear looks '+(v.calm?'comfortable.':'like he’s squinting.'))
  panes[1].setAttribute('aria-label','On camera, his face is '+(v.right?'clear':v.face<.5?'too dark':'too bright')+', and the background is '+(v.third?'balanced.':v.behind<.16?'black.':'too bright.'))
  return v
 }
 const judge=()=>{
  const v=paint();if(done)return
  if(v.calm&&v.right&&v.third){done=true;$$('input').forEach(i=>i.disabled=true);steps($('.steps'),Array(at+1).fill('ok'),2);$('.next').hidden=false;$('.next').textContent=at?'Play again':'Turn on the LED wall'
   say(at?'The wall steps back, and he stands out':'That works for everyone',at?'Turning the wall down did more than adding front light.':'The curtain has a little light of its own, so the camera has something to hold on to.');if(at)ui.win('The room and the camera agree.','Balance the background first, then the face.');$('.next').focus({preventScroll:true});return}
  if(!v.calm)return say('It’s in his eyes','Bring the front light down. The camera can open up to help.',true)
  if(v.face<.5)return say('His face is too dark on camera','Open the camera, or add a little front light.',true)
  if(v.face>.86)return say('His face is washed out','Close the camera a little.',true)
  say(at?'The wall is brighter than he is':v.behind<.16?'He’s floating in the dark':'The curtain is brighter than he is',at?'Turn the wall down.':v.behind<.16?'Put some light on the curtain.':'Bring the curtain light down.',true)
 }
 const begin=n=>{at=n;done=false;const r=ROUNDS[n];[front,back,iris].forEach((x,i)=>{x.value=r.start[i];x.disabled=false});$$('.set span')[1].textContent=r.back;[...ON,r.third].forEach((t,i)=>{$$('.checks li')[i].textContent=t});$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(n).fill('ok'),2);paint();say(...r.say)}
 $$('input').forEach(x=>{x.oninput=paint;x.onchange=judge})
 $('.next').onclick=()=>{begin(at?0:1);front.focus({preventScroll:true})}
 begin(0)
}
