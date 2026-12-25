// How Much Delay Can You See? Two screens copy the stage. One runs late, by less each time.
import {game,steps,loop,sheet} from './play-kit.js'
const LADDER=[260,190,140,100,70,45]
export function mount(host){
 const ui=game(host,{title:'How Much Delay Can You See?',kick:'Test yourself',
  intro:'The light in the middle is on stage. Both screens show it, but one runs late. Pick the late one. It gets harder each time.',
  style:`.pickers{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.pickers button{min-height:62px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink)}`,
  html:'<div class="board night"><canvas role="img" aria-label="A moving light on stage between two screens that copy it"></canvas></div><div class="pickers"><button type="button">Left screen is late</button><button type="button">Right screen is late</button></div><div class="row"><div class="steps"></div><button type="button" class="main go">Start the test</button></div>'})
 const {$,$$,say}=ui,canvas=$('canvas'),keys=$$('.pickers button')
 let step=0,late=0,marks=[],tries=0,best=0,run=false,t0=0,show=false
 const paint=()=>{keys.forEach(k=>k.disabled=!run);steps($('.steps'),marks,LADDER.length,run?'Level '+(step+1)+' of '+LADDER.length:marks.length?'Test over':'Six levels')}
 const deal=()=>{late=Math.random()<.5?0:1;t0=-1;show=false}
 const stop=()=>{
  run=false;paint();$('.go').hidden=false;$('.go').textContent='Try again';show=true
  const f=n=>(n/1000*60).toFixed(n<100?1:0)
  if(best){ui.win('You caught '+best+' ms.','That’s about '+f(best)+' frames of 60 fps video.');say(best<=70?'Sharp eyes':best<=140?'A careful viewer':'You notice what most of a room would notice','The camera, switcher, processor, and screen each add a little. Use the calculator below to measure a system.')}
  else say('That one is hard to see','Watch the moment each light turns around. Try again.')
 }
 $('.go').onclick=()=>{step=0;marks=[];tries=0;best=0;run=true;$('.go').hidden=true;ui.unwin();deal();paint();say('Which screen is late?','Watch the turns at each end.');keys[0].focus({preventScroll:true})}
 keys.forEach((k,i)=>k.onclick=()=>{
  if(i===late){best=LADDER[step];marks.push('ok');tries=0;step++;if(step===LADDER.length)return stop();deal();paint();say('Yes, by '+best+' ms','Next: '+LADDER[step]+' ms.')}
  else if(!tries){tries=1;deal();say('Not that one','One more try at '+LADDER[step]+' ms.',true)}
  else{marks.push('miss');stop()}
 })
 paint();say('Ready when you are','There are six levels. A guess is fine.')
 loop(canvas,t=>{
  const [g,w,h]=sheet(canvas,w=>w<500?200:270),gap=w*.025,pw=(w-gap*4)/3,ph=Math.min(h*.62,pw*.72),y=(h-ph)/2-6
  if(t0<0)t0=t
  const move=time=>{const p=(time*.8)%1,x=p<.5?p*2:2-p*2;return x*x*(3-2*x)}
  ;[0,1,2].forEach(i=>{
   const x=gap+i*(pw+gap),stage=i===1,side=i===0?0:1,off=stage||(!run&&!show)?0:side===late?(show?Math.max(100,LADDER[Math.min(step,5)]):LADDER[step]):0
   g.fillStyle=stage?'#4a5a75':'#0b5ae8';g.beginPath();g.roundRect(x,y,pw,ph,8);g.fill()
   g.strokeStyle=stage?'#7488a6':'#7ccaff';g.lineWidth=2;g.stroke()
   const px=x+18+(pw-36)*move(Math.max(0,t-off/1000)),r=Math.max(9,pw*.055)
   const l=g.createRadialGradient(px,y+ph/2,0,px,y+ph/2,r*3);l.addColorStop(0,'#ffffff');l.addColorStop(.3,'#ffffffcc');l.addColorStop(1,'#ffffff00')
   g.save();g.beginPath();g.roundRect(x,y,pw,ph,8);g.clip();g.fillStyle=l;g.fillRect(x,y,pw,ph);g.restore()
   g.fillStyle='#ffffff';g.font='600 '+(w<500?13:15)+'px Inter,Arial';g.textAlign='center';g.fillText(stage?'On stage':i?'Right screen':'Left screen',x+pw/2,y+ph+23)
  })
 })
}
