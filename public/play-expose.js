// Get the Clear Shot: set up one camera in the right order. Lights, opening, focus, then he steps forward.
import {game,steps,shuffle} from './play-kit.js'
const STOPS=['f/11','f/8','f/5.6','f/4','f/2.8'],BRIGHT=[.28,.48,.72,1.02,1.75],SHARP=50
const PICKS={
 first:[['Finish the lights',1],['Focus the camera',0,'You’d have to do it again when the lights change.'],['Open the lens',0,'You’d have to set it again when the lights change.']],
 zoom:[['Zoom in on his eyes',1],['Focus from here',0,'He’s too small to judge. It would look sharp until the big screen showed it.'],['Ask him to hold still',0,'He is holding still. He’s very good at it.']],
 soft:[['Add light, close the lens a little',1],['Turn up the gain',0,'Now he’s soft and grainy.','grain'],['Open the lens more',0,'Brighter, and even less of the stage is in focus.','wide']]}
export function mount(host){
 const ui=game(host,{title:'Get the Clear Shot',intro:'You’re on camera two, at the back of the room. Get him bright and sharp before the doors open.',
  style:`.say{margin:0 0 14px}.cam{position:relative;aspect-ratio:1.9;overflow:hidden;background:#02040b}.pic{position:absolute;inset:0;transition:filter .25s,scale .45s;transform-origin:50% 63%;background:linear-gradient(#0000 80%,#4a5a75 80%),repeating-linear-gradient(90deg,#0843b3 0 5%,#0b5ae8 8%,#0843b3 13%)}.pic img{position:absolute;left:50%;bottom:6%;width:29%;height:auto;translate:-50% 0;transition:width .5s,bottom .5s}.zoom .pic{scale:3}.step .pic img{width:38%;bottom:-2%}
.grain::after{content:"";position:absolute;inset:0;opacity:.55;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.info{position:absolute;left:14px;right:14px;bottom:10px;display:flex;justify-content:space-between;color:#fff;font-size:15px;font-weight:650;font-variant-numeric:tabular-nums;text-shadow:0 1px 4px #000}.rec{position:absolute;right:14px;top:12px;padding:3px 10px;border-radius:30px;background:#0f1b36;color:#fff;font-size:14px;font-weight:650}
.picks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.picks button{min-height:64px;padding:10px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);font-size:17px}.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.set{margin-top:14px;min-height:64px}@media(max-width:600px){.picks{grid-template-columns:1fr;gap:8px}.picks button{min-height:54px}}`,
  html:'<div class="steps"></div><div class="board night"><div class="cam" role="img"><div class="pic"><img src="/cast-stage.svg" width="400" height="420" alt=""></div><span class="rec">Camera 2</span><div class="info"><span class="f"></span><span class="z"></span></div></div></div><div class="picks" hidden></div><div class="set" hidden><label><span></span><input type="range"></label></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,range=$('input');$('.board').before($('.say'));let at,stop,focus,lit,near,forward,extra
 const paint=()=>{
  const blur=Math.abs(focus-SHARP)/8*(near?2.2:1)+(forward?(extra==='wide'?5:3.2):0),b=lit?BRIGHT[stop]*(extra==='wide'?1.5:extra==='grain'?1.25:1):.18
  $('.pic').style.filter='brightness('+b.toFixed(2)+') blur('+(near?blur/3:blur).toFixed(1)+'px)';$('.cam').className='cam'+(near?' zoom':'')+(forward||at>5?' step':'')+(extra==='grain'?' grain':'')
  $('.f').textContent=STOPS[stop];$('.z').textContent=near?'Zoomed in':'Zoomed out'
  $('.cam').setAttribute('aria-label','The camera’s picture of the bear is '+(b<.6?'too dark':b>1.3?'too bright':'bright enough')+' and '+(blur>1?'soft.':'sharp.'))
 }
 const choose=(set,next)=>{$('.set').hidden=true;const box=$('.picks');box.hidden=false;box.replaceChildren(...shuffle(PICKS[set]).map(([name,ok,why,look])=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{$$('.picks button').forEach(x=>x.classList.remove('nope'));if(!ok){extra=look;b.className='nope';paint();return say('Not yet',why+' Try another.',true)}extra='';next()};return b}))}
 const slide=(name,min,max,step,value,input,done)=>{$('.picks').hidden=true;$('.set').hidden=false;$('.set span').textContent=name;Object.assign(range,{min,max,step});range.value=value;range.oninput=()=>{input(+range.value);paint();range.setAttribute('aria-valuetext',name==='Lens opening'?STOPS[stop]:Math.abs(focus-SHARP)<4?'Sharp':'Soft')};range.onchange=()=>{range.oninput();done(+range.value)};range.focus({preventScroll:true})}
 const go=n=>{at=n;steps($('.steps'),Array(n).fill('ok'),5);paint()}
 const begin=()=>{stop=0;focus=12;lit=near=forward=false;extra='';$('.next').hidden=true;ui.unwin();go(0);say('The picture is dark and soft','What comes first?')
  choose('first',()=>{lit=true;go(1);say('The lights are done','Now open the lens until his face looks right.')
   slide('Lens opening',0,4,1,0,v=>{stop=v},v=>{if(v<3)return say('Still a little dark','Open it more. The f-number gets smaller.',true);if(v>3)return say('Too bright','His face has lost its detail. Close it a little.',true)
    go(2);say('That’s a good face','Now for the focus. What helps you see it?')
    choose('zoom',()=>{near=true;go(3);say('Right in on the eyes','Move the slider until they’re sharp.')
     slide('Focus',0,100,1,focus,v=>{focus=v},v=>{if(Math.abs(v-SHARP)>3)return say('Still soft',v<SHARP?'Keep going.':'You passed it. Come back a little.',true)
      near=false;forward=true;go(4);say('Sharp. Then he walks two steps forward','He’s soft again. What’s the best fix?')
      choose('soft',()=>{forward=false;stop=2;lit=true;at=6;steps($('.steps'),Array(5).fill('ok'),5);BRIGHT[2]=1.02;paint();BRIGHT[2]=.72;$('.picks').hidden=true;$('.next').hidden=false;say('Bright and sharp in both places','A smaller opening keeps more of the stage in focus. The extra light makes up for it.');ui.win('That’s a clear shot.','Lights, then exposure, then focus.');$('.next').focus({preventScroll:true})})
      $('.picks button').focus({preventScroll:true})})})
    $('.picks button').focus({preventScroll:true})})})}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
