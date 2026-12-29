// Clear the View: the stage moved to the middle of the room. Find the five things that only work with a wall behind them.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,N,rect,dot,line,fill,word,base} from './play-art.js'
// name, does it have to change, what happens
const ITEMS=[['screen','The big screen',true,'It blocked half the room. Now four screens hang above, one for each side.'],['wall','The backdrop',true,'It was a wall between two groups of guests. It’s gone.'],['stand','The tall lectern',true,'A small thin table does the job, and everyone can see past it.'],['stack','The speakers',true,'They only faced one way. Now they hang overhead and point to all four sides.'],['chairs','The high-back chairs',true,'Low stools let people see faces from behind.'],['mark','The floor mark',false,'It’s flat, and it helps the presenter find the center.'],['notes','The small floor screens',false,'They’re low, and there’s one on every side.'],['steps','The stage steps',false,'They’re at a corner, out of everyone’s way.']]
const seats=(y,n,s,c)=>Array.from({length:n},(_,i)=>{const x=500+(i-(n-1)/2)*62*s;return rect(x-19*s,y,38*s,30*s,c,9*s)}).join('')
const pic=f=>rect(0,0,1000,560,N)+seats(196,11,.82,T)+seats(232,13,.86,E)
 +(f.wall?'':rect(330,120,340,190,D,6)+[0,1,2,3,4,5,6].map(i=>rect(344+i*48,120,10,190,'#0a1a40',0,'opacity=".35"')).join(''))
 +'<ellipse cx="500" cy="372" rx="330" ry="92" fill="'+K+'"/><ellipse cx="500" cy="356" rx="330" ry="92" fill="#d8935a"/><ellipse cx="500" cy="356" rx="330" ry="92" fill="none" stroke="'+M+'" stroke-width="6"/>'
 +(f.screen?[[500,0],[368,-1],[632,1]].map(([x,q])=>q?fill('M'+x+' 40L'+(x-q*46)+' 52V122L'+x+' 138Z',D):'').join('')+rect(414,34,172,104,K,6)+rect(422,42,156,88,S,4)+word(500,96,'Hello',W,34):rect(392,138,216,132,K,6)+rect(400,146,200,116,S,4)+word(500,216,'Hello',W,42)+rect(430,270,10,60,E)+rect(560,270,10,60,E))
 +(f.stack?[[340,1],[660,-1]].map(([x,q])=>line('M'+x+' 0V34',E,5)+[0,1,2,3].map(i=>rect(x-26+q*i*i*1.6,34+i*22,52,19,'#02040b',4,'stroke="'+E+'" stroke-width="2"')).join('')).join(''):[222,778].map(x=>rect(x-32,214,64,130,'#02040b',8,'stroke="'+E+'" stroke-width="3"')+dot(x,246,14,E)+dot(x,302,24,E)+dot(x,302,9,K)).join(''))
 +(f.chairs?[620,690].map(x=>'<ellipse cx="'+x+'" cy="346" rx="24" ry="8" fill="'+W+'"/>'+line('M'+x+' 352V382M'+(x-16)+' 386H'+(x+16),E,6)).join(''):[612,692].map(x=>rect(x-28,272,56,94,W,14)+rect(x-34,344,68,32,P,9)).join(''))
 +(f.stand?'<ellipse cx="368" cy="336" rx="34" ry="9" fill="'+W+'"/>'+line('M368 340V382M350 386H386',E,6):fill('M330 288H406L396 384H340Z',K)+rect(322,276,92,16,E,5)+rect(350,308,36,42,S,6))
 +line('M484 384H516M500 370V398',C,8)+[[240,392],[760,392]].map(([x,y])=>fill('M'+(x-26)+' '+(y+16)+'L'+(x-14)+' '+(y-10)+'H'+(x+14)+'L'+(x+26)+' '+(y+16)+'Z',K)+rect(x-13,y-7,26,14,B,3)).join('')+rect(556,434,96,12,E,3)+rect(566,448,96,12,E,3)
 +seats(474,12,1.15,E)+seats(520,14,1.2,T)
export function mount(host){
 const ui=game(host,{title:'Clear the View',intro:'This stage was built for one end of a room, and now it’s in the middle. Five things have to change so every side can see and hear.',style:base,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 560" role="img"></svg></div><div class="picks" style="--n:4"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let f
 const draw=()=>{const n=Object.keys(f).length;$('svg').innerHTML=pic(f);$('svg').setAttribute('aria-label','A round stage with guests on all sides. '+n+' of 5 things changed.');steps($('.steps'),Array(n).fill('ok'),5,n+' of 5 changed')}
 const tap=(i,b)=>{const [id,name,change,text]=ITEMS[i];if(!change)return say(name+' can stay',text)
  f[id]=true;b.disabled=true;draw();const n=Object.keys(f).length;say(n===5?'Every side can see':'Much better',text);if(n===5){$$('.picks button').forEach(x=>{x.disabled=true});$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('There’s no bad side now.','In the round, things go up, stay low, or go away.')}}
 $('.picks').append(...ITEMS.map(([,name],i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>tap(i,b);return b}))
 const begin=()=>{f={};ui.unwin();$$('.picks button').forEach(b=>{b.disabled=false});$('.next').hidden=true;draw();say('Who can’t see?','Tap something that needs to change.')}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
