// Hang Six Lights: two performers, six lights, and eight places to put them.
import {game,steps} from './play-kit.js'
// x and y are percentages of the picture. "who" is the performer, and "part" is what that light shows.
const SPOTS=[
 ['Front, far left',9,12,0,'l'],['Front, right of center',59,12,0,'r'],['Front, left of center',41,12,1,'l'],['Front, far right',91,12,1,'r'],
 ['Behind him, left side',32,31,0,'k'],['Behind him, right side',68,31,1,'k'],
 ['On the floor, left side',32,93,0,'f'],['On the floor, right side',68,93,1,'f']]
const bear=c=>'<img class="'+c+'" src="/cast-stage.svg" width="400" height="420" alt="">'
export function mount(host){
 const ui=game(host,{title:'Hang Six Lights',intro:'Two performers and six lights. Tap a circle to hang one, and look at what it does.',
  style:`.scene{position:relative;aspect-ratio:1.9;overflow:hidden;background:linear-gradient(#0000 86%,#0843b3 86%),repeating-linear-gradient(90deg,#0843b333 0 3%,#0f1b36 5%,#0843b326 8%),#0f1b36}.pipe{position:absolute;left:3%;right:3%;height:5px;border-radius:5px;background:#7488a6}
.who{position:absolute;bottom:8%;width:25%;aspect-ratio:400/420;translate:-50% 0}.who img{position:absolute;inset:0;width:100%;height:100%;transition:opacity .4s}.dim{filter:brightness(.2)}.l,.r,.k{opacity:0}.l{-webkit-mask:linear-gradient(90deg,#000 45%,#0000 62%);mask:linear-gradient(90deg,#000 45%,#0000 62%)}.r{-webkit-mask:linear-gradient(270deg,#000 45%,#0000 62%);mask:linear-gradient(270deg,#000 45%,#0000 62%)}.k{filter:brightness(0) invert(1) blur(2px);transform:scale(1.04)}.has-l .l,.has-r .r,.has-k .k{opacity:1}
.beams{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.spot{position:absolute;translate:-50% -50%;width:44px;height:44px;min-height:44px;padding:0;border:3px dashed #c2e0ff;border-radius:50%;background:#0f1b36cc}.spot:enabled:hover{background:#0b5ae8}.spot:focus-visible{outline:3px solid #ffd27a;outline-offset:2px}.spot.on{border-style:solid;border-color:#ffbe50;background:#ffd27a}.spot.nope{border-color:#ff5a50}@media(max-width:600px){.scene{aspect-ratio:1.35}.who{bottom:10%;width:30%}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"><div class="pipe" style="top:11.5%"></div><div class="pipe" style="top:30.5%;left:22%;right:22%"></div><svg class="beams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>'+[32,68].map((x,i)=>'<div class="who" data-i="'+i+'" style="left:'+x+'%">'+['k','dim','l','r'].map(bear).join('')+'</div>').join('')+SPOTS.map(([n,x,y],i)=>'<button type="button" class="spot" data-i="'+i+'" aria-label="'+n+'" style="left:'+x+'%;top:'+y+'%"></button>').join('')+'</div></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;let on=[]
 const paint=()=>{
  $$('.who').forEach((w,i)=>w.className='who '+on.filter(j=>SPOTS[j][3]===i).map(j=>'has-'+SPOTS[j][4]).join(' '))
  $('.beams').innerHTML=on.filter(j=>j<4).map(j=>{const [,x,y,w]=SPOTS[j],c=w?68:32;return '<path d="M'+(x-1)+' '+y+'L'+(c-10)+' 90H'+(c+10)+'L'+(x+1)+' '+y+'Z" fill="#ffd27a" opacity=".22"/>'}).join('')
  $$('.spot').forEach((b,i)=>{b.classList.toggle('on',on.includes(i));b.classList.remove('nope');b.disabled=on.includes(i)})
  steps($('.steps'),Array(on.length).fill('ok'),6)
 }
 const begin=()=>{on=[];$('.next').hidden=true;ui.unwin();paint();say('Faces first','Hang the front lights so both sides of each face are lit.')}
 $$('.spot').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,p=SPOTS[i][4],no=t=>{$$('.spot').forEach(x=>x.classList.toggle('nope',x===b));say(on.length<4?'Faces first':'Now the back',t,true)}
  if(p==='f')return no('A light on the floor makes spooky faces and shines right in their eyes.')
  if(p==='k'&&on.filter(j=>j<4).length<4)return no('A good spot, but save it. Nobody can see their faces yet.')
  on.push(i);paint()
  if(on.length===6){$$('.spot').forEach(x=>x.disabled=true);say('All six are up','They stand out from the curtain now.');$('.next').hidden=false;$('.next').focus({preventScroll:true});return ui.win('That’s the six-light plan.','Two in front of each person, and one behind.')}
  const other=on.some(j=>j!==i&&j<4&&SPOTS[j][3]===SPOTS[i][3])
  if(on.length<4)say('Faces first',other?'Both sides of that face are lit. Now the other one.':'That’s one side of a face. The other side is still dark.')
  else say(on.length===4?'Now the back':'One more',on.length===4?'Everyone’s clear, but they blend into the curtain. What would help?':'One more behind the other performer.')
 })
 $('.next').onclick=()=>{begin();$('.spot').focus({preventScroll:true})}
 begin()
}
