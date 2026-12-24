// Light the Rig: give each fixture its address and it comes on.
import {game,sound,steps,loop,sheet,shuffle,calm} from './play-kit.js'
const JOBS=[[1,10,6,2],[1,12,8,4],[25,12,8,6],[101,16,10,8]] // first address, channels each, fixtures, which one is dark
const TINT=['#8fd0ff','#56a9e8','#ffd27a','#ffffff']
export function mount(host){
 const ui=game(host,{title:'Light the Rig',
  intro:'Every fixture listens to its own block of numbers. One light is dark because its address is missing. Work it out and switch it on.',
  style:`.opts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}.opts button{min-height:58px;font-size:20px;font-variant-numeric:tabular-nums}.ask{margin:14px 0 0;font-size:18px;font-weight:650;letter-spacing:-.015em}`,
  html:'<div class="board night"><canvas role="img"></canvas></div><p class="ask"></p><div class="opts"><button type="button"></button><button type="button"></button><button type="button"></button></div><div class="row"><div class="steps"></div><button type="button" class="main next" hidden>Next rig</button></div>'})
 const {$,$$,say}=ui,canvas=$('canvas'),keys=$$('.opts button')
 let at=0,marks=[],lit=false,answer,glow=0,slip=false,party=0
 const begin=()=>{
  const [s,c,n,d]=JOBS[at];answer=s+(d-1)*c;lit=false;glow=0;slip=false
  $('.ask').textContent='The first fixture starts at '+s+'. Each one uses '+c+' channels. What’s the start address of fixture '+d+'?'
  const list=shuffle([answer,answer+c,answer-1]);keys.forEach((k,i)=>{k.textContent=list[i];k.disabled=false})
  canvas.setAttribute('aria-label',n+' lights on a truss. Fixture '+d+' is dark.')
  $('.next').hidden=true;ui.unwin();steps($('.steps'),marks,4)
  say('Fixture '+d+' is waiting','Count the blocks that come before it.')
 }
 keys.forEach(k=>k.onclick=()=>{
  const [s,c,,d]=JOBS[at],v=+k.textContent
  if(v!==answer){k.disabled=true;slip=true;sound.bad();return say('Still dark',v>answer?'That address belongs to fixture '+(d+1)+'. Only '+(d-1)+' blocks come before this one.':'That’s the last channel of fixture '+(d-1)+'. The next block starts one higher.',true)}
  lit=true;marks.push(slip?'miss':'ok');keys.forEach(b=>b.disabled=true);steps($('.steps'),marks,4)
  say('Fixture '+d+' is on',s+' + '+(d-1)+' × '+c+' = '+answer+'. It listens to '+answer+'–'+(answer+c-1)+'.')
  $('.next').hidden=false;$('.next').textContent=marks.length===4?'Patch it again':'Next rig'
  if(marks.length===4){party=1;ui.win('The rig is patched.',marks.filter(m=>m==='ok').length+' of 4 right on the first try. Enjoy the chase.')}else sound.good()
  $('.next').focus({preventScroll:true})
 })
 $('.next').onclick=()=>{if(marks.length===4){marks=[];at=0;party=0}else at++;begin();keys[0].focus({preventScroll:true})}
 begin()
 loop(canvas,(t,dt)=>{
  const [g,w,h]=sheet(canvas,w=>w<500?210:290),[s,c,n,d]=JOBS[at],y=34,step=w/(n+1)
  glow+=((lit?1:0)-glow)*Math.min(1,dt*4)
  g.strokeStyle='#7c8ea1';g.lineWidth=2;g.beginPath();g.moveTo(10,y-16);g.lineTo(w-10,y-16);g.moveTo(10,y-4);g.lineTo(w-10,y-4);for(let x=10;x<w-10;x+=16){g.moveTo(x,y-4);g.lineTo(x+8,y-16);g.lineTo(x+16,y-4)}g.stroke()
  g.fillStyle='#4f5d6d';g.fillRect(0,h-34,w,34)
  for(let i=0;i<n;i++){
   const x=step*(i+1),dark=i===d-1,beat=party&&!calm.matches?Math.max(.12,Math.cos(t*5-i*.9)):1,on=(dark?glow:1)*beat,sway=party&&!calm.matches?Math.sin(t*1.6+i*.55)*step*.7:0,col=TINT[(i+(party&&!calm.matches?Math.floor(t*1.2):0))%4]
   if(on>.02){const b=g.createLinearGradient(0,y,0,h-20);b.addColorStop(0,col);b.addColorStop(1,col+'00');g.globalAlpha=on*.62;g.fillStyle=b;g.beginPath();g.moveTo(x-5,y+18);g.lineTo(x+5,y+18);g.lineTo(x+sway+step*.62,h-16);g.lineTo(x+sway-step*.62,h-16);g.fill();g.globalAlpha=on*.5;g.fillStyle=col;g.beginPath();g.ellipse(x+sway,h-17,step*.6,8,0,0,7);g.fill();g.globalAlpha=1}
   g.fillStyle='#1b2430';g.strokeStyle=dark&&!lit?'#ff5a50':'#7c8ea1';g.lineWidth=2;g.beginPath();g.roundRect(x-9,y-4,18,23,5);g.fill();g.stroke()
   g.fillStyle=on>.4?'#ffffff':'#4f5d6d';g.beginPath();g.arc(x,y+17,5,0,7);g.fill()
   g.font='600 '+(step<44?12:14)+'px Inter,Arial';g.textAlign='center';g.fillStyle=dark&&!lit?'#ff5a50':'#ffffff';g.fillText(dark&&!lit?'?':s+i*c,x,h-12)
  }
 })
}
