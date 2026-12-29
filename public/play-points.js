// Check the Plan: nine labels on a rigging plan. Four of them need a question before anyone lifts anything.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,G,L,rect,dot,line,fill,word,base} from './play-art.js'
// where the label sits, what it says, is something wrong, a title, and why
const TAGS=[[150,214,'P1','950 lb','Trim 24 ft',false,'P1 is fine','It has a weight and a height, and it’s under the 1,000-pound limit.'],
 [500,214,'P2','? lb','Trim 24 ft',true,'P2 has no weight','Nobody can say if the ceiling will hold it. Ask for the number.'],
 [850,214,'P3','1,150 lb','Trim 24 ft',true,'P3 is too heavy','Each point on this ceiling holds up to 1,000 pounds. Stop and ask the venue.'],
 [270,434,'P4','700 lb','Trim 22 ft',false,'P4 is fine','It has a weight and a height, and it’s well under the limit.'],
 [730,434,'P5','700 lb','Trim 18 ft',true,'P5 doesn’t match P4','They hold the same truss. One end would hang four feet lower.']]
const EXTRA=[['The stage',false,'The stage is fine','It’s in the right place, and it lines up with the center line.'],['The date',true,'There’s no date','You can’t tell if this is the newest plan. Ask before you use it.'],['The limit',false,'The limit is there','It says each point holds up to 1,000 pounds.']]
const truss=(x,y,w)=>rect(x,y-20,w,40,W,3,'stroke="'+S+'" stroke-width="6"')+Array.from({length:Math.floor(w/40)},(_,i)=>line('M'+(x+4+i*40)+' '+(i%2?y-16:y+16)+'L'+(x+Math.min(w-4,(i+1)*40))+' '+(i%2?y+16:y-16),S,3)).join('')
export function mount(host){
 const ui=game(host,{title:'Check the Plan',intro:'This is a map of the ceiling. Four things on it need a question before anyone lifts anything. Tap them.',
  style:base+`.board{background:#f1f7ff}.found{margin:0;padding:0;list-style:none}.picks .hit:disabled{border-color:#b4401f;background:var(--blush);color:var(--ink)}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 720" role="img"></svg></div><div class="picks" style="--n:4"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let hit
 const ALL=[...TAGS.map(t=>[t[2],t[5],t[6],t[7]]),...EXTRA],bad=ALL.filter(a=>a[1]).length
 const draw=()=>{$('svg').innerHTML=Array.from({length:19},(_,i)=>line('M'+(50+i*50)+' 0V720',L,2)).join('')+Array.from({length:14},(_,i)=>line('M0 '+(50+i*50)+'H1000',L,2)).join('')
   +rect(24,20,952,76,K,10)+word(180,70,'Rigging Plan',W,36)+word(540,70,'Limit: 1,000 lb a point',B,30)+word(850,70,'Date:',W,30)+rect(894,42,64,34,hit.has(6)?C:'#4a5a75',5)
   +line('M500 130V660',C,4,'stroke-dasharray="22 14"')+truss(90,170,820)+truss(210,390,580)+rect(250,580,500,96,P,8,'stroke="'+K+'" stroke-width="6"')+word(500,642,'Stage',K,40)
   +TAGS.map(([x,y,p,w,t],i)=>{const h=hit.has(i),c=h?'#b4401f':K;return dot(x,y-44,30,h?C:Y,'stroke="'+K+'" stroke-width="6"')+word(x,y-33,p,K,27)+rect(x-92,y,184,92,W,12,'stroke="'+c+'" stroke-width="'+(h?7:4)+'"')+word(x,y+38,w,c,33)+word(x,y+76,t,c,30)}).join('')
  $('svg').setAttribute('aria-label','A plan with two trusses. '+TAGS.map(t=>t[2]+': '+(t[3][0]==='?'?'no weight':t[3])+', '+t[4]).join('. ')+'. The limit is 1,000 pounds a point. The date is blank.');steps($('.steps'),Array(hit.size).fill('ok'),bad,hit.size+' of '+bad+' found')}
 const tap=(i,b)=>{const [,wrong,t,x]=ALL[i];if(!wrong)return say(t,x);hit.add(i);b.disabled=true;b.classList.add('hit');draw();say(t,x);if(hit.size===bad){$$('.picks button').forEach(z=>{z.disabled=true});$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('Four questions, asked in time.','You found them on paper. That’s the safest place to find them.')}}
 $('.picks').append(...ALL.map(([name],i)=>{const b=document.createElement('button');b.type='button';b.textContent=i<5?'Point '+name:name;b.onclick=()=>tap(i,b);return b}))
 const begin=()=>{hit=new Set();ui.unwin();$$('.picks button').forEach(b=>{b.disabled=false;b.classList.remove('hit')});$('.next').hidden=true;draw();say('What would you ask about?','Read each label, then tap the ones that don’t look right.')}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
