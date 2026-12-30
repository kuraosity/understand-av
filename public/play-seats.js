// Set the Stage: a room seen from above. Choose where the interpreter, the captions, the captioner, and the guests go.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,G,L,rect,dot,line,fill,word,base} from './play-art.js'
// what to place, then each spot: x, y, is it right, a title, and why
const JOBS=[
 ['Interpreter','Where should the interpreter stand?','Think about what’s behind them, and who can see them.',[
  [440,196,1,'Right beside the speaker','Guests see both at once, and there’s a plain curtain behind.'],
  [890,196,0,'There’s a window behind them','Bright light from behind hides their face and hands.'],
  [120,470,0,'Nobody can see them there','They’d be at the side of the room, far from the speaker.']]],
 ['Captions','Where should the caption screen go?','Guests are watching the speaker, the interpreter, and the slides.',[
  [840,72,0,'That’s a long way from the speaker','Guests would have to keep turning their heads.'],
  [512,72,1,'Beside the slides, near the speaker','One glance takes in all of it.'],
  [884,610,0,'That’s behind the guests','They’d have to turn around to read.']]],
 ['Captioner','Where should the captioner sit?','They need to hear, see the stage, and work without being bumped.',[
  [90,628,0,'That’s the doorway','People will walk past all day, and it has to stay clear.'],
  [650,206,0,'That’s in front of the slides','They’d block the picture, and the light would be in their eyes.'],
  [128,340,1,'At the side, near the front','They can see the stage, and there’s a wall outlet and a sound cable close by.']]],
 ['Seats','Which seats would you save?','Three guests are using the interpreter and the captions.',[
  [440,360,1,'In front, facing the interpreter','A clear view of the speaker, the hands, and the words.'],
  [820,360,0,'The interpreter is too far to the side','They’d see the interpreter from an angle.'],
  [440,610,0,'That’s behind everyone','Heads get in the way back there.']]],
 ['Light','A video is about to play, and the room goes dark. Which light stays on?','Someone is still signing.',[
  [440,130,1,'The one on the interpreter','Without it, they disappear, and so does every word.'],
  [250,130,0,'The speaker isn’t talking now','They can wait in the dark. Someone else can’t.'],
  [680,470,0,'That one lights the audience','It would wash out the video, and it doesn’t help anyone see the signing.']]]]
export function mount(host){
 const ui=game(host,{title:'Set the Stage',intro:'This is the room from above. Put everyone where guests can follow every word.',
  style:base+`.board{background:#f1f7ff}.board svg [role=button]{cursor:pointer;outline:none}.board svg [role=button]:focus-visible circle{stroke:${K};stroke-width:9}.picks{--n:3}@media(hover:hover){.board svg [role=button]:hover circle{fill:${D}}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 680" role="group" aria-label="A room seen from above, with the stage at the top and the seats below"></svg></div><div class="picks"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at,ok,wrong
 const tag=(x,y,t,c=S,ink=W)=>{const w=t.length*15+34;return rect(x-w/2,y-24,w,48,c,24)+word(x,y+9,t,ink,26)}
 const draw=()=>{const dark=at===4,done=i=>at>i||at===i&&ok,job=JOBS[at]
  let s=rect(0,0,1000,680,'#f1f7ff')+rect(150,40,700,230,dark?'#3a4a86':'#ffd27a',14)+rect(150,40,700,26,dark?K:S)
   +rect(866,70,20,210,B,6)+line('M900 90L960 70M900 175H964M900 260L960 280',Y,9)+word(934,320,'Window',T,24)
   +rect(16,590,20,80,'#ffffff')+line('M26 590A70 70 0 0 1 96 660',E,5)+word(96,560,'Door',T,24)
   +rect(590,54,210,24,K,5)+rect(598,60,194,12,dark?Y:W,2)+word(695,112,'Slides',dark?W:K,26)
   +rect(216,186,68,34,T,8)+word(250,254,'Speaker',dark?W:K,26)
  for(let r=0;r<5;r++)for(let c=0;c<12;c++){const x=246+c*46,y=330+r*62,save=done(3)&&r===0&&c>=3&&c<=5;s+=rect(x-15,y,30,32,save?Y:'#8fa1b8',8)+(save?word(x,y+25,'✓',K,24):'')}
  if(done(0))s+=(dark&&ok||!dark?dot(440,196,46,Y,'opacity=".55"'):'')+tag(440,206,'Interpreter')
  if(done(1))s+=rect(410,54,170,24,K,5)+rect(418,60,154,12,Y,2)+word(495,112,'Captions',dark?W:K,26)
  if(done(2))s+=rect(94,320,72,34,T,8)+word(108,392,'Captioner',K,24)
  if(!ok)s+=job[3].map(([x,y],i)=>wrong.has(i)?dot(x,y,26,L,'stroke="#b4401f" stroke-width="5"')+line('M'+(x-9)+' '+(y-9)+'l18 18m0-18l-18 18','#b4401f',6):'<g role="button" tabindex="0" data-i="'+i+'" aria-label="Spot '+'ABC'[i]+'">'+dot(x,y,30,S,'stroke="'+W+'" stroke-width="6"')+word(x,y+12,'ABC'[i],W,34)+'</g>').join('')
  $('.board svg').innerHTML=s;$$('.board [data-i]').forEach(g=>{const i=+g.dataset.i;g.onclick=()=>tap(i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap(i)}}})
  $('.picks').replaceChildren(...job[3].map((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent='Spot '+'ABC'[i];b.disabled=ok||wrong.has(i);b.onclick=()=>tap(i);return b}))}
 const tap=i=>{const [,,right,t,why]=JOBS[at][3][i];if(ok||wrong.has(i))return
  if(!right){wrong.add(i);draw();say(t,why,true);return $('.picks button:enabled').focus({preventScroll:true})}
  ok=true;draw();steps($('.steps'),Array(at+1).fill('ok'),5);say(t,why);$('.next').textContent=at===4?'Play again':'Next';$('.next').hidden=false;$('.next').focus({preventScroll:true})
  if(at===4)ui.win('Every guest can follow along.','One glance takes in the speaker, the interpreter, and the words.')}
 const open=()=>{ok=false;wrong=new Set();$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),5);draw();say(JOBS[at][1],JOBS[at][2])}
 $('.next').onclick=()=>{if(at===4){at=0;ui.unwin()}else at++;open();$('.picks button').focus({preventScroll:true})}
 at=0;open()
}
