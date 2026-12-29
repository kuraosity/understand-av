// Cover Every Room: two technicians, too many rooms. Tap a session to choose who goes. Used by the breakout rooms guide and the Plan an Event path.
import {game,steps} from './play-kit.js'
// Times are minutes after 9:00. A walk between rooms takes five.
const WALK=5,say2=m=>9+Math.floor(m/60)+':'+String(m%60).padStart(2,'0')
const DAYS=[
 {name:'Three rooms',goal:'One of these can’t be left alone.',from:0,to:45,jobs:[['Room A','Slide check',0,10],['Room B','Laptop with a video',15,25],['Room C','Live video call',0,40]],done:'A quick check can share a technician. A live call can’t.'},
 {name:'Four rooms',goal:'Everyone needs five minutes to walk.',from:0,to:55,jobs:[['Room A','Mic check',0,15],['Room B','Panel start',10,30],['Room C','Slide check',20,35],['Room D','Recording test',35,50]],done:'Swap the rooms back and forth, and there’s always time to walk.'},
 {name:'All at once',goal:'It won’t fit like this. Try starting one room later.',from:0,to:45,move:15,jobs:[['Room A','Speaker’s laptop',0,10,1],['Room B','Speaker’s laptop',0,10,1],['Room C','Live video call',0,40]],done:'Fifteen minutes on paper did the work of a third person.'}
]
export function mount(host){
 const ui=game(host,{title:'Cover Every Room',intro:'You have two technicians. Tap a session to choose who goes.',
  style:`.board{padding:14px 18px 16px;background:var(--white)}.team{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 6px;font-size:15px;font-weight:600}.team span{display:flex;align-items:center;gap:7px}.team i{width:24px;height:24px;border-radius:50%;background:var(--signal);color:var(--white);font:700 14px/24px Inter,Arial,sans-serif;text-align:center}.team .t2 i{background:#ffbe50;color:var(--ink)}
.clock{position:relative;height:24px;font-size:14px;color:var(--slate);font-variant-numeric:tabular-nums}.clock span{position:absolute;translate:-50%;white-space:nowrap}.clock span:first-child{translate:0}.clock span:last-child{translate:-100%}
.job{padding:10px 0 12px;border-top:1px solid var(--line)}.job p{display:flex;align-items:center;gap:6px 10px;min-height:34px;margin:0 0 6px;font-size:16px;font-weight:600}.job p small{font-size:15px;font-weight:400;color:var(--slate)}.job p button{min-height:34px;margin-left:auto;padding:4px 14px;font-size:14px}
.lane{position:relative;height:54px;border-radius:14px;background:repeating-linear-gradient(90deg,var(--mist) 0 calc(var(--tick) - 2px),var(--line) calc(var(--tick) - 2px) var(--tick))}
.lane button{position:absolute;inset:0 auto 0 var(--x);width:var(--w);min-height:0;padding:0 4px;border:2px dashed var(--edge);border-radius:14px;background:var(--white);color:var(--slate);font-size:15px;transition:left .4s cubic-bezier(.3,1.2,.5,1),background-color .16s}
.lane .p1{border:0;background:var(--signal);color:var(--white);box-shadow:0 4px 0 var(--deep)}.lane .p2{border:0;background:#ffbe50;color:var(--ink);box-shadow:0 4px 0 #c97f1c}.lane .bad{outline:4px solid #b4401f;outline-offset:2px}
@media(hover:hover){.lane .p1:enabled:hover{background:var(--deep);color:var(--white)}.lane .p2:enabled:hover{background:#ffd27a;color:var(--ink)}}
@media(max-width:560px){.board{padding:12px 12px 14px}.job p small{flex:1;min-width:0}}`,
  html:'<div class="steps"></div><div class="board"><div class="team"><span class="t1"><i>1</i>Technician 1</span><span class="t2"><i>2</i>Technician 2</span></div><div class="clock" aria-hidden="true"></div><div class="jobs"></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let day=0,who=[],late=[],won=false
 const time=i=>{const d=DAYS[day],j=d.jobs[i],m=late[i]?d.move:0;return [j[2]+m,j[3]+m]}
 // The first pair one person can't do: they overlap, or there's no time to walk.
 const clash=()=>{for(let i=0;i<who.length;i++)for(let j=i+1;j<who.length;j++)if(who[i]&&who[i]===who[j]){const a=time(i),b=time(j),[f,s,x,y]=a[0]<=b[0]?[a,b,i,j]:[b,a,j,i];if(s[0]<f[1]+WALK)return {x,y,over:s[0]<f[1]}}return null}
 const paint=()=>{
  const d=DAYS[day],span=d.to-d.from,bad=clash()
  $$('.job').forEach((row,i)=>{const [a,b]=time(i),btn=row.querySelector('.lane button'),mv=row.querySelector('p button');btn.style.setProperty('--x',100*(a-d.from)/span+'%');btn.style.setProperty('--w',100*(b-a)/span+'%')
   btn.className=(who[i]?'p'+who[i]:'')+(bad&&(bad.x===i||bad.y===i)?' bad':'');btn.textContent=who[i]||'Tap'
   btn.setAttribute('aria-label',d.jobs[i][0]+', '+d.jobs[i][1]+', '+say2(a)+' to '+say2(b)+'. '+(who[i]?'Technician '+who[i]:'Nobody yet'));btn.disabled=won
   if(mv){mv.textContent=late[i]?'Move it back':'Start '+d.move+' min later';mv.disabled=won}})
  return bad
 }
 const look=()=>{
  const d=DAYS[day],bad=paint(),name=i=>d.jobs[i][0]
  if(bad)return say(bad.over?name(bad.x)+' and '+name(bad.y)+' overlap':'No time to walk',bad.over?'One person can’t be in both.':name(bad.x)+' ends at '+say2(time(bad.x)[1])+'. The walk to '+name(bad.y)+' takes five minutes.',true)
  const open=who.filter(x=>!x).length
  if(open)return say(open===who.length?d.goal:open+(open===1?' room':' rooms')+' to go',open===who.length?'Tap once for Technician 1, and again for Technician 2.':d.goal)
  won=true;paint();steps($('.steps'),Array(day+1).fill('ok'),DAYS.length);say('Every room is covered',d.done)
  const n=$('.next');n.hidden=false;n.textContent=day<DAYS.length-1?'Next':'Play again';n.focus({preventScroll:true})
  if(day===DAYS.length-1)ui.win('That’s a plan.','Count the starts, not the rooms, and check the walk.')
 }
 const begin=()=>{
  const d=DAYS[day],span=d.to-d.from;won=false;who=d.jobs.map(()=>0);late=d.jobs.map(()=>false);$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(day).fill('ok'),DAYS.length)
  $('.board').style.setProperty('--tick',100*5/span+'%')
  $('.clock').innerHTML=[0,1,2,3].map(i=>i*15).filter(m=>m<=span).map(m=>'<span style="left:'+100*m/span+'%">'+say2(d.from+m)+'</span>').join('')
  $('.jobs').replaceChildren(...d.jobs.map((j,i)=>{const el=document.createElement('div');el.className='job';el.innerHTML='<p>'+j[0]+'<small>'+j[1]+'</small>'+(j[4]?'<button type="button"></button>':'')+'</p><div class="lane"><button type="button"></button></div>'
   el.querySelector('.lane button').onclick=()=>{who[i]=(who[i]+1)%3;look()}
   const mv=el.querySelector('p button');if(mv)mv.onclick=()=>{late[i]=!late[i];look()}
   return el}))
  look()
 }
 $('.next').onclick=()=>{day=(day+1)%DAYS.length;begin()}
 begin()
}
