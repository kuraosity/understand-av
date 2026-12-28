// Run the Follow Spot: pick him up, stay with him, change the size, and fade out.
import {game,steps,loop} from './play-kit.js'
const START=80,END=24,SIZE={head:[9.5,50],waist:[13.5,57],body:[19,64]}
// Each size is a radius and a height, as a percentage of the picture’s width and height
export function mount(host){
 const ui=game(host,{title:'Run the Follow Spot',intro:'Drag on the stage, or use the slider, to move your light. Follow the calls.',
  style:`.scene{position:relative;aspect-ratio:1.9;overflow:hidden;touch-action:pan-y;cursor:grab;background:linear-gradient(#0000 84%,#0843b3 84%),repeating-linear-gradient(90deg,#0843b333 0 3%,#0f1b36 5%,#0843b326 8%),#0f1b36}.scene::after{content:"Stage left";position:absolute;right:1.5%;top:3%;padding:2px 10px;border-radius:100px;background:#0b5ae8;color:#fff;font-size:14px;font-weight:650}
.b{position:absolute;bottom:7%;width:30%;height:auto;translate:-50% 0}.dim{filter:brightness(.22)}.lit{position:absolute;inset:0;pointer-events:none}.pool{position:absolute;inset:0;background:#ffd27a;opacity:.85}.lit,.ring{transition:opacity .5s}.ring{position:absolute;aspect-ratio:1;translate:-50% -50%;border:3px dashed #c2e0ff;border-radius:50%;pointer-events:none}
.meter{height:12px;margin-top:14px;border-radius:12px;background:var(--line);overflow:hidden}.meter i{display:block;width:0;height:100%;border-radius:12px;background:var(--signal)}.set{margin-top:12px}.kinds:empty{display:none}.kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.kinds button{min-height:60px;padding:8px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:17px}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"><img class="b dim" src="/cast-stage.svg" width="400" height="420" alt=""><div class="lit"><div class="pool"></div><img class="b" src="/cast-stage.svg" width="400" height="420" alt=""></div><div class="ring"></div></div></div><div class="meter" hidden><i></i></div><div class="set"><label>Move the light<input type="range" min="0" max="100" step="1"></label></div><div class="kinds"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,scene=$('.scene'),range=$('input'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches
 let at,x,bear,size,open,held,rest
 const paint=()=>{
  const [r,y]=SIZE[size]
  $$('.b').forEach(b=>b.style.left=bear+'%');scene.dataset.bear=bear.toFixed(1)
  $('.lit').style.clipPath='circle('+r*1.252+'% at '+x+'% '+y+'%)';$('.lit').style.opacity=open?1:0
  Object.assign($('.ring').style,{left:x+'%',top:y+'%',width:r*2+'%',opacity:open?0:1});range.value=x
  $('.meter i').style.width=Math.min(100,held/HOLD*100)+'%'
 }
 const HOLD=4.5,choose=(list,done)=>{$('.kinds').innerHTML=list.map(([n])=>'<button type="button">'+n+'</button>').join('');$$('.kinds button').forEach((b,i)=>b.onclick=()=>done(i))}
 const dots=()=>steps($('.steps'),Array(at).fill('ok'),4)
 const near=()=>Math.abs(x-bear)
 const start=()=>{at=0;x=20;bear=START;size='body';open=false;held=0;rest=0;$('.next').hidden=true;$('.set').hidden=false;$('.meter').hidden=true;ui.unwin();dots();paint()
  say('“Spot 1, stand by. Host enters stage left.”','That’s on your right. Aim the dashed circle at him, then open the light.')
  choose([['Open the light']],()=>{
   if(near()>7){open=false;paint();return say('“Spot 1, stand by. Host enters stage left.”',x<50?'That’s stage right. Stage left is his left, so it’s on your right.':'Nearly. Put the circle right on him first.',true)}
   open=true;at=1;$('.kinds').innerHTML='';$('.meter').hidden=false;dots();paint();say('“Go.” He’s walking','Stay with him. Smooth beats perfect.');range.focus({preventScroll:true})})}
 const sizes=()=>{at=2;$('.meter').hidden=true;dots();say('“Iris in to waist.”','He’s about to speak. Make the circle smaller.')
  choose([['Head'],['Waist up'],['Full body']],i=>{size=['head','waist','body'][i];x=bear;paint();if(i!==1)return say('“Iris in to waist.”',i?'That’s the size you have now.':'Too tight. We’ve lost his hands.',true)
   at=3;dots();say('“Fade out in three.”','His talk is over. How do you close the light?')
   choose([['Slowly, over three seconds'],['Switch the lamp off']],j=>{if(j)return say('“Fade out in three.”','Many older lamps won’t come straight back on. Close the douser instead.',true)
    $('.lit').style.transitionDuration=calm?'0s':'3s';open=false;paint();$('.ring').style.opacity=0;at=4;dots();$('.kinds').innerHTML='';$('.set').hidden=true;say('“Spot 1, complete.”','A smooth finish.');$('.next').hidden=false;ui.win('Nobody noticed you. Perfect.','Aim first, open on the cue, and move when he moves.')})})}
 loop(scene,(t,dt)=>{
  if(at!==1)return
  // He walks, pauses, and turns back once. He waits whenever the light has lost him.
  const ok=near()<=9
  if(ok){held+=dt;if(rest>0)rest-=dt;else{const go=held<1.8?-9:held<2.6?0:held<3.2?6:-13;bear=Math.max(END,Math.min(START,bear+go*dt*(calm?.6:1)))}}
  $('.meter i').style.background=ok?'':'#ff5a50'
  if(!ok&&!scene.lost){scene.lost=true;say('He’s in the dark!','Find him again. He’ll wait for you.',true)}
  if(ok&&scene.lost){scene.lost=false;say('Got him','Stay with him.')}
  paint();if(held>=HOLD)sizes()
 })
 const move=e=>{if(at>1)return;const b=scene.getBoundingClientRect();x=Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100));paint()}
 scene.onpointerdown=e=>{scene.setPointerCapture(e.pointerId);move(e)}
 scene.onpointermove=e=>{if(e.buttons)move(e)}
 range.oninput=()=>{if(at>1)return;x=+range.value;paint()}
 $('.next').onclick=()=>{$('.lit').style.transitionDuration='';start();range.focus({preventScroll:true})}
 start()
}
