// Open the Doors: a room before guests arrive. Six things would shut someone out. Tap one to fix it.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,G,L,rect,dot,line,fill,word,base} from './play-art.js'
// name, does it need fixing, a title, and why
const ITEMS=[['The stage steps',1,'Now there’s a ramp','A speaker who uses a wheelchair can get up there, too. Ramps take space, so plan them early.'],
 ['The slides',1,'Bigger words, strong contrast','Now the back row can read them. The speaker should still say what’s on the slide.'],
 ['The cable',1,'Out of the path','It runs along the wall now, so nobody has to roll or step over it.'],
 ['The front row',1,'Room for a wheelchair','There’s an open space with a clear view. Leave some in other rows, too, so guests have a choice.'],
 ['The strobe light',1,'The strobe is off','Flashing can set off a seizure for some people. If a show needs it, tell guests in advance.'],
 ['The welcome desk',1,'Part of it is lower','Now a guest who’s sitting down can talk, sign in, and pick up a receiver.'],
 ['The captions',0,'The captions are on','Big words, strong contrast, and nothing in the way.'],
 ['The door',0,'The door is fine','It’s wide, step-free, and clear.']]
export function mount(host){
 const ui=game(host,{title:'Open the Doors',intro:'Guests arrive soon. Six things in this room would make it hard for someone. Tap them to fix them.',
  style:base+'.board{background:#f1f7ff}.picks .hit:disabled{border-color:#0b6b43;background:#e6f7ef;color:var(--ink)}@media(max-width:600px){.picks{--n:2!important}}',
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 600" role="img"></svg></div><div class="picks" style="--n:4"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let hit
 const chair=(x,y)=>rect(x-22,y-52,44,36,S,9)+rect(x-27,y-20,54,14,D,6)+rect(x-22,y-8,7,20,K)+rect(x+15,y-8,7,20,K)
 const draw=()=>{const f=i=>hit.has(i)
  $('svg').innerHTML=rect(0,0,1000,400,'#f1f7ff')+rect(0,400,1000,200,'#c2e0ff')
   +rect(24,150,120,250,M,6)+rect(36,162,96,238,D,4)+dot(120,290,7,Y)+word(84,138,'Welcome',K,25)
   +rect(300,40,270,160,K,10)+rect(312,52,246,136,f(1)?'#0a1a40':W,4)+(f(1)?word(435,112,'Our Plan',Y,46)+word(435,162,'for 2027',W,38):[0,1,2,3,4,5,6,7].map(i=>line('M330 '+(70+i*14)+'H'+(530-i%3*34),'#dae5f3',5)).join(''))
   +rect(596,70,240,130,K,10)+rect(608,82,216,106,'#0a1a40',4)+word(716,130,'Good morning,',Y,27)+word(716,166,'everyone.',Y,27)
   +rect(922,40,12,40,K)+rect(894,72,68,50,K,10)+(f(4)?rect(906,116,44,8,E,3):fill('M928 124L862 240H994Z','#fff6db')+[[-58,8],[-30,40],[30,40],[58,8]].map(([a,b])=>line('M'+(928+a*.8)+' '+(130+b)+'l'+a*.3+' '+(b*.3+8),C,8)).join(''))
   +rect(290,330,560,76,T,6)+rect(290,322,560,16,'#ffd27a',4)+rect(690,232,70,90,K,6)+rect(676,220,98,16,K,4)+line('M745 220Q750 190 728 184',K,5)
   +(f(0)?fill('M850 338L996 406H850Z',S)+line('M860 300L996 364',K,7)+line('M868 304V340M930 332V370M990 362V400',K,6):rect(850,362,44,44,S)+rect(894,384,44,22,S))
   +(f(2)?line('M0 408H284V350',K,7):line('M0 470Q120 430 200 492T380 470T520 560',K,9))
   +[0,1,2,3,4,5,6].map(i=>f(3)&&i===3?rect(560,428,74,76,Y,10,'stroke="'+K+'" stroke-width="4" stroke-dasharray="10 8"')+dot(597,456,9,K)+line('M597 468V484H614',K,7)+'<circle cx="596" cy="486" r="14" fill="none" stroke="'+K+'" stroke-width="5"/>':chair(330+i*90-(i>3&&f(3)?0:0),492)).join('')+[0,1,2,3,4,5,6,7].map(i=>chair(290+i*90,574)).join('')
   +(f(5)?rect(30,440,96,140,S,8)+rect(24,430,108,16,K,5)+rect(126,506,92,74,S,8)+rect(120,496,104,14,K,5):rect(30,440,188,140,S,8)+rect(24,430,200,16,K,5))+word(f(5)?78:124,520,f(5)?'Hello':'Hello',W,30)
  $('svg').setAttribute('aria-label','A room with a stage. '+ITEMS.map((x,i)=>x[0]+(x[1]?f(i)?': fixed':': not checked yet':': fine')).join('. ')+'.');steps($('.steps'),Array(hit.size).fill('ok'),6,hit.size+' of 6 fixed')}
 const tap=(i,b)=>{const [,wrong,t,x]=ITEMS[i];if(!wrong)return say(t,x);hit.add(i);b.disabled=true;b.classList.add('hit');draw();say(t,x);if(hit.size===6){$$('.picks button').forEach(z=>{z.disabled=true});$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('More people can come in, and stay.','Six small changes, made before the doors opened.')}}
 $('.picks').append(...ITEMS.map(([n],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>tap(i,b);return b}))
 const begin=()=>{hit=new Set();ui.unwin();$$('.picks button').forEach(b=>{b.disabled=false;b.classList.remove('hit')});$('.next').hidden=true;draw();say('What would make it hard for someone?','Think about sitting, seeing, hearing, and getting around.')}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
