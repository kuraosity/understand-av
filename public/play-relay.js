// Where Did the Words Stop? A caption chain with one fault. Ask up to three quick checks, then choose the fix.
import {game,steps} from './play-kit.js'
import {S,B,M,W,P,K,Y,T,E,C,G,rect,dot,line,word,base} from './play-art.js'
const PARTS=['Mic','Mixer','Captioner','Laptop','Big screen']
const CHECKS=['Can the room hear them?','Can the captioner hear them?','Are new words on the laptop?']
const FIXES=['Turn on their mic','Turn up the captioner’s feed','Reconnect the laptop’s internet','Turn off the screen saver','Fix the big screen’s cable']
// what's on the big screen, what the crew sees, the three answers, the fix, and why
const ROUNDS=[
 ['[Inaudible]','The host’s words appear. The guest’s don’t.',[0,0,0],0,'The mic was off, so nobody heard the guest, and that includes the captioner.'],
 ['','The room hears every word. The captions are empty.',[1,0,0],1,'The room has its own mix. The captioner’s feed was turned all the way down.'],
 ['Good morning, and wel','The words stopped halfway, a minute ago.',[1,1,0],2,'The captioner was still typing. The laptop had lost its connection.'],
 ['beach','The big screen is showing a sunny beach.',[1,1,1],3,'The words were still coming in behind it. Turn the screen saver off before the doors open.'],
 ['none','The laptop is fine. The big screen says “No signal.”',[1,1,1],4,'The words got all the way to the laptop. Only the last cable was loose.']]
const icon=[x=>rect(x-9,50,18,46,T,6)+dot(x,42,22,E)+rect(x-24,54,48,7,W,3),x=>rect(x-48,30,96,66,T,8)+[-30,-10,10,30].map((d,i)=>rect(x+d-3,38,6,48,K,3)+rect(x+d-8,[62,48,68,54][i],16,10,B,3)).join(''),x=>rect(x-46,64,92,32,T,8)+[-30,-15,0,15,30].map(d=>rect(x+d-5,72,10,8,W,2)).join('')+line('M'+(x-22)+' 58V44A22 22 0 0 1 '+(x+22)+' 44V58',S,9),x=>rect(x-38,30,76,52,K,6)+rect(x-31,37,62,38,M,2)+rect(x-52,82,104,12,E,6),x=>rect(x-52,26,104,62,K,6)+rect(x-45,33,90,48,S,2)+rect(x-6,88,12,12,E)]
export function mount(host){
 const ui=game(host,{title:'Where Did the Words Stop?',intro:'The captions have a problem. Ask a quick question or two, then choose the fix.',
  style:base+`.board{background:#f1f7ff}.sub{margin:16px 0 0;font-size:15px;font-weight:650;color:var(--slate)}.sub+.picks{margin-top:8px}.checks{--n:3}.checks button{min-height:64px}.checks .yes:disabled{border-color:#0b6b43;background:#e6f7ef;color:var(--ink)}.checks .no:disabled{border-color:#b4401f;background:var(--blush);color:var(--ink)}.checks b{display:block;font-size:16px}@media(max-width:600px){.checks{--n:1}.checks button{min-height:50px}.checks b{display:inline;margin-left:6px}.fixes{--n:1}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img"></svg></div><p class="sub">Ask first</p><div class="picks checks"></div><p class="sub">Then fix it</p><div class="picks fixes"></div><button type="button" class="main next" hidden>Next problem</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,known,fixed
 const screen=()=>{const [t]=ROUNDS[at],x=250,y=24,w=500,h=290,box=rect(x,y,w,h,K,16)+rect(x+14,y+14,w-28,h-28,'#0a1a40',6)
  if(fixed)return box+word(500,150,'Good morning,',Y,50)+word(500,216,'and welcome.',Y,50)
  if(t==='beach')return box+rect(x+14,y+14,w-28,150,B)+rect(x+14,y+150,w-28,64,M)+rect(x+14,y+206,w-28,h-220,Y)+dot(640,90,30,'#ffd27a')+line('M400 250Q420 190 412 140',T,12)+[[-52,-6],[-34,-34],[8,-44],[46,-22],[52,8]].map(([a,b])=>line('M412 140q'+a/2+' '+(b-14)+' '+a+' '+b,'#0b6b43',12)).join('')
  if(t==='none')return box+rect(380,130,240,70,'#4a5a75',10)+word(500,176,'No signal',W,38)
  return box+(t?word(500,180,t,Y,44):'')}
 // how far the words get: the chain is blue up to the last check that said yes
 const draw=()=>{const [,,ans,f]=ROUNDS[at],good=i=>fixed||i<3&&known[i]===true
  $('svg').innerHTML=screen()+[0,1,2,3].map(i=>line('M'+(160+i*190)+' 414H'+(230+i*190),fixed||i===0&&known[0]!==undefined&&ans[0]||i===1&&good(1)||i===2&&good(2)?S:P,12)).join('')+PARTS.map((n,i)=>{const x=110+i*195,c=fixed===true?i===f?G:P:P;return rect(x-84,336,168,156,W,16,'stroke="'+c+'" stroke-width="'+(c===G?8:5)+'"')+'<g transform="translate(0 322)">'+icon[i](x)+'</g>'+word(x,466,n,K,27)}).join('')
  $('svg').setAttribute('aria-label',(fixed?'The captions read: Good morning, and welcome.':ROUNDS[at][1])+' The chain runs from the mic to the mixer, the captioner, the laptop, and the big screen.')}
 const open=()=>{known={};fixed=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),5);$$('.checks button').forEach((b,i)=>{b.className='';b.disabled=false;b.textContent=CHECKS[i]});$$('.fixes button').forEach(b=>{b.disabled=false;b.classList.remove('ok')});draw();say(ROUNDS[at][1],'What would you like to know first?')}
 const check=(i,b)=>{const yes=!!ROUNDS[at][2][i];known[i]=yes;b.className=yes?'yes':'no';b.disabled=true;b.innerHTML=CHECKS[i]+' <b>'+(yes?'Yes':'No')+'</b>';draw();say(yes?'Yes':'No',yes?['So the mic is working. Look further along.','So the sound gets there. The problem is on the way back.','So the words reach the laptop. The problem is after that.'][i]:['Then nobody else can, either. Start with the mic.','The problem is somewhere before the captioner.','The problem is somewhere before the laptop’s screen.'][i])}
 const fix=(i,b)=>{const r=ROUNDS[at],f=r[3];if(i!==f){b.disabled=true;return say('That’s not it',r[2].slice(0,Math.min(i,2)+1).every(Boolean)&&i<f?'Everything is working up to there.':Object.keys(known).length?'Look at your answers again. Where do the words stop?':'Ask one of the questions first. It saves guessing.',true)}
  fixed=true;b.classList.add('ok');$$('.checks button,.fixes button').forEach(x=>{x.disabled=true});draw();at++;steps($('.steps'),Array(at).fill('ok'),5);say('The words are back',r[4]);$('.next').textContent=at===5?'Play again':'Next problem';$('.next').hidden=false;$('.next').focus({preventScroll:true});at--;if(at===4)ui.win('Everyone can read along again.','Follow the sound out, then the words back. The fault is where they stop.')}
 const make=(box,list,go)=>$(box).append(...list.map((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>go(i,b);return b}))
 make('.checks',CHECKS,check);make('.fixes',FIXES,fix)
 $('.next').onclick=()=>{if(at===4){at=0;ui.unwin()}else at++;open();$('.checks button').focus({preventScroll:true})}
 open()
}
