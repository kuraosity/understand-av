// Follow the Speaker: you run the teleprompter. Six things happen in the speech, and the words have to keep up.
import {game,steps,calm} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,N,rect,dot,line,fill,word,base} from './play-art.js'
const CALLS=['Scroll','Slow down','Hold','Jump ahead']
const BEATS=[['The speaker starts reading at a steady pace.','“Good morning, and welcome.”',0,'The line stays in the middle, and they never have to hunt for it.'],['The crowd starts to clap. The speaker waits.','(Clapping)',2,'You both wait. The next line is ready when they are.'],['They slow down for an important number.','“Two… and a half… million.”',1,'You slowed down with them. The words never rush the speaker.'],['They start a story about their dog. It isn’t in the script.','“So Biscuit runs onto the stage…”',2,'Hold on the next scripted line. That’s where they’ll come back.'],['Time is short, so they skip a whole paragraph.','“Let me go straight to the plan.”',3,'You found the right line fast. The crowd never noticed.'],['They’re back to a steady pace for the ending.','“Thank you. Enjoy the day.”',0,'Right to the last word.']]
const WHY=['The words would run away from them.','They aren’t reading right now, so the line should stay put.','They’re still reading, and they’d run out of words.','They’d lose their place.']
const rows=[300,230,320,270,310,200,300,250,320,220,290,320,240,310,270,320,230,300]
export function mount(host){
 const ui=game(host,{title:'Follow the Speaker',intro:'You run the teleprompter. Listen to what the speaker does, then choose what the words should do.',
  style:base+`.roll{transition:transform 1.1s cubic-bezier(.4,0,.3,1)}@media(prefers-reduced-motion:reduce){.roll{transition:none}}.next{width:100%;margin-top:14px;min-height:54px}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 440" role="img"></svg></div><div class="picks" style="--n:4"></div><button type="button" class="main next" hidden>Next moment</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 $('svg').innerHTML=rect(0,0,1000,440,N)+rect(0,370,1000,70,T)+fill('M150 0H330L430 370H50Z','#3f9dff22')
  // the lectern and the speaker's words
  +rect(150,210,180,30,E,6)+fill('M168 240H312L300 370H180Z',K)+rect(212,268,56,62,S,8)+line('M240 210V150',E,7)+dot(240,142,13,W)+'<g class="talk">'+rect(40,30,400,84,W,18)+fill('M216 112H264L240 138Z',W)+word(240,82,'',K,25)+'</g>'
  // the glass
  +'<defs><clipPath id="pg"><rect x="560" y="42" width="380" height="266" rx="12"/></clipPath></defs>'+line('M750 310V392',E,9)+rect(680,390,140,14,E,6)+rect(560,42,380,266,'#02040b',12,'stroke="'+B+'" stroke-width="6"')+rect(566,142,368,58,D)+'<g clip-path="url(#pg)"><g class="roll">'+rows.map((w,i)=>rect(750-w/2,158+i*52,w,24,W,8)).join('')+'</g></g>'+fill('M548 158L570 171L548 184Z',Y)
 const POS=[0,1,2,3,3,9,11],roll=n=>{$('.roll').style.transform='translateY('+-52*n+'px)'}
 const open=()=>{const b=BEATS[at];$('.talk text').textContent=b[1];$('svg').setAttribute('aria-label','A lectern with a teleprompter beside it. The speaker: '+b[1]);$$('.picks button').forEach(x=>{x.disabled=false});$('.picks').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),BEATS.length);say(b[0],'What should the words do?')}
 const pick=i=>{const b=BEATS[at];if(i!==b[2])return say('Look at the speaker again',i===3&&b[2]!==3?'They haven’t skipped anything. '+WHY[3]:b[2]===2?WHY[1]:b[2]===3?'They’re already further down the page. The words need to get there.':i===2?WHY[2]:b[2]===1?WHY[0]:'They’re reading at a normal speed. Keep up with them.',true)
  at++;roll(POS[at]);const last=at===BEATS.length;steps($('.steps'),Array(at).fill('ok'),BEATS.length);say('That’s it',b[3]);$('.picks').hidden=true;$('.next').textContent=last?'Play again':'Next moment';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('The speech landed, and nobody saw the words.','The speaker sets the speed. You follow.')}
 $('.picks').append(...CALLS.map((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>pick(i);return b}))
 $('.next').onclick=()=>{if(at===BEATS.length){at=0;ui.unwin();roll(0)}open();$('.picks button').focus({preventScroll:true})}
 open()
}
