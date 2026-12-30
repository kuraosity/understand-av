// Clear the Track: a ballroom from above, and an air wall that closes in ten minutes. Find the five things in its way.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,O,T,E,C,G,N,L,rect,dot,line,fill,word,base} from './play-art.js'
// name, is it a problem, what happens
const ITEMS=[['stand','The speaker on a stand',true,'It was right on the track. Now it covers the seats from inside the room.'],['cable','The long cable',true,'It crossed the track, and the wall would land on it. Each room gets its own cable now.'],['stage','The spare stage piece',true,'It was left lying across the track. Now it leans against the end wall.'],['chairs','The last row of chairs',true,'Panels swing as they travel. The crew needs that space.'],['cases','The road cases',true,'They were parked where the panels come out of the wall.'],
 ['lectern','The lectern',false,'It’s on the stage, well inside the room.'],['water','The water station',false,'It’s against the far wall, out of everyone’s way.'],['screen','The big screen',false,'It’s on the end wall, and the panels never go near it.']]
const seats=(x,y,c,r,f)=>Array.from({length:r*c},(_,i)=>rect(x+(i%c)*34,y+Math.floor(i/c)*36,24,24,f,6)).join('')
const pic=(f,shut)=>rect(0,0,1000,560,L)+rect(30,30,940,500,W,6)+line('M30 30H970V530H30Z',K,12)
 +rect(478,18,44,40,K,4)+(shut?'':[0,1,2,3,4].map(i=>rect(486+i*0,60+i*11,28,8,S,2)).join(''))
 // the track, and the panels once it's safe
 +line('M500 60V530',E,5,'stroke-dasharray="4 16"')+(shut?[0,1,2,3,4].map(i=>rect(488,62+i*93,24,90,S,5)+rect(494,68+i*93,12,78,B,3)).join(''):'')
 // left room: screen, stage, lectern, seats
 +rect(60,150,14,180,S,4)+rect(96,176,150,130,O,6)
 +(f.stage?rect(52,350,22,96,O,4):rect(392,396,150,58,O,4))
 +rect(200,206,26,44,K,5)
 +seats(290,96,f.chairs?4:4,8,M)+(f.chairs?'':seats(446,96,2,6,M))
 // right room
 +rect(926,150,14,180,S,4)+rect(750,176,150,130,O,6)+seats(560,96,5,8,M)
 +rect(880,440,60,50,B,8)+dot(910,465,14,S)
 +(f.stand?rect(96,120,36,30,K,6)+dot(114,135,8,E):rect(478,334,44,38,K,6)+dot(500,353,10,E))
 +(f.cable?line('M120 500H280',C,7):line('M120 500C300 480 420 516 760 500',C,7))+rect(76,482,56,36,T,6)+rect(748,484,40,30,T,6)
 +(f.cases?rect(860,56,40,30,D,4)+rect(906,56,40,30,D,4):rect(532,56,44,34,D,4)+rect(424,56,44,34,D,4))
 +(shut?word(265,448,'Room A',D,38)+word(735,448,'Room B',D,38):'')
export function mount(host){
 const ui=game(host,{title:'Clear the Track',intro:'This ballroom is about to become two rooms. The air wall comes out at the top and follows the dotted line. Find five things that are in the way.',style:base+'.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}',
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img"></svg></div><div class="picks" style="--n:4"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let f
 const draw=()=>{const n=Object.keys(f).length;$('svg').innerHTML=pic(f,n===5);$('svg').setAttribute('aria-label','A ballroom from above, with a dotted line down the middle. '+(n===5?'The wall is closed, and there are two rooms.':n+' of 5 things moved.'));steps($('.steps'),Array(n).fill('ok'),5,n+' of 5 moved')}
 const tap=(i,b)=>{const [id,name,bad,text]=ITEMS[i];$$('.picks button').forEach(x=>x.classList.remove('nope'));if(!bad){b.className='nope';return say('That can stay',text)}
  f[id]=true;b.disabled=true;draw();const n=Object.keys(f).length;say(n===5?'The track is clear, and the wall is closed':'Good catch',text);if(n===5){$$('.picks button').forEach(x=>{x.disabled=true});$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('One room is two.','Now play a video in one, and listen in the other.')}}
 $('.picks').append(...[0,5,1,3,7,2,6,4].map(i=>{const b=document.createElement('button');b.type='button';b.textContent=ITEMS[i][1].replace(/^The /,'').replace(/^./,c=>c.toUpperCase());b.onclick=()=>tap(i,b);return b}))
 const begin=()=>{f={};ui.unwin();$$('.picks button').forEach(b=>{b.disabled=false;b.className=''});$('.next').hidden=true;draw();say('Follow the dotted line','What would the wall hit?')}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
