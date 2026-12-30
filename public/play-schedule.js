// Build the Schedule: five jobs, five people, and a truck that runs late.
import {game,steps} from './play-kit.js'
const HOURS=8,CREW=5
// name, short, hours, people, color
const JOBS=[['Hang the lights',2,4,'#0b5ae8'],['Stage and screens',2,3,'#8b6cf0'],['Cameras and desk',1,2,'#2fb57c'],['Test everything',1,3,'#16b8d4'],['Rehearsal',1,4,'#ffbe50']]
const clock=h=>{const t=8+h;return (t>12?t-12:t)+(t<12?' a.m.':' p.m.')}
export function mount(host){
 const ui=game(host,{title:'Build the Schedule',intro:'You have five people, and doors open at 4. Slide each job to the right time.',
  style:`.crew{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 12px;font-weight:600}.crew b{color:var(--signal)}.chart{padding:14px 16px 16px;border:1px solid var(--line);border-radius:16px;background:var(--white)}.hours,.track{display:grid;grid-template-columns:repeat(8,1fr)}.hours{margin:0 0 8px;font-size:13px;font-weight:600;color:var(--slate)}.job+.job{margin-top:10px}.name{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-bottom:5px;font-size:16px;font-weight:650}.name small{font-size:14px;font-weight:500;color:var(--slate)}.go{display:flex;gap:8px}.go button{display:grid;place-items:center;width:46px;min-height:46px;padding:0}.go svg{width:20px}.track{position:relative;height:38px;overflow:hidden;border-radius:10px;background:repeating-linear-gradient(90deg,var(--mist) 0 calc(12.5% - 2px),var(--line) calc(12.5% - 2px) 12.5%)}.bar{position:absolute;inset:4px auto 4px 0;border-radius:8px;transition:left .2s}.late{position:absolute;inset:0 auto 0 0;background:repeating-linear-gradient(45deg,#dae5f3 0 8px,#f1f7ff 8px 16px)}.job.nope .track{outline:3px solid #b4401f}.check{min-width:min(100%,220px);min-height:56px;font-size:18px}@media(max-width:600px){.chart{padding:12px}.name{flex-wrap:wrap}}`,
  html:'<div class="steps"></div><div class="crew"><span>Truck arrives: <b class="truck"></b></span><span>Crew: <b>5 people</b></span><span>Doors: <b>4 p.m.</b></span></div><div class="chart"><div class="hours" aria-hidden="true">'+[...Array(HOURS)].map((_,h)=>'<span>'+(8+h>12?h-4:8+h)+'</span>').join('')+'</div><div class="jobs"></div></div><div class="row"><button type="button" class="main check">Try this plan</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let round=0,start,truck
 const arrow=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 $('.jobs').innerHTML=JOBS.map(([n,h,p,c],i)=>'<div class="job" role="group" aria-label="'+n+'"><div class="name"><span>'+n+' <small>'+h+(h>1?' hours, ':' hour, ')+p+' people</small></span><span class="go"><button type="button" data-d="-1" aria-label="'+n+' earlier">'+arrow(-1)+'</button><button type="button" data-d="1" aria-label="'+n+' later">'+arrow(1)+'</button></span></div><div class="track"><div class="late"></div><div class="bar" style="width:'+h*12.5+'%;background:'+c+'"></div></div><span class="sr when" role="status"></span></div>').join('')
 const row=i=>$$('.job')[i]
 const draw=i=>{const [,h]=JOBS[i],el=row(i);el.querySelector('.bar').style.left=start[i]*12.5+'%';el.querySelector('.late').style.width=truck*12.5+'%';const [a,b]=el.querySelectorAll('button');a.disabled=start[i]<=0;b.disabled=start[i]+h>=HOURS}
 const clear=()=>$$('.job').forEach(j=>j.classList.remove('nope'))
 $$('.job').forEach((el,i)=>el.querySelectorAll('button').forEach(b=>{b.onclick=()=>{start[i]=Math.max(0,Math.min(HOURS-JOBS[i][1],start[i]+ +b.dataset.d));clear();draw(i);el.querySelector('.when').textContent=JOBS[i][0]+' starts at '+clock(start[i])}}))
 const end=i=>start[i]+JOBS[i][1]
 const bad=(i,head,more)=>{row(i).classList.add('nope');say(head,more,true)}
 $('.check').onclick=()=>{
  clear()
  const early=start.findIndex(s=>s<truck);if(early>=0)return bad(early,'The truck isn’t here yet.',JOBS[early][0]+' can’t start before '+clock(truck)+'.')
  for(const i of [1,2])if(start[i]<end(0))return bad(i,'Not under the lights.','The floor has to be empty while anything is being hung.')
  for(const i of [1,2])if(start[3]<end(i))return bad(3,'There’s nothing to test yet.',JOBS[i][0]+' has to be finished first.')
  if(start[4]<end(3))return bad(4,'Test first.','You don’t want to find a dead microphone in the rehearsal.')
  for(let h=0;h<HOURS;h++){const on=JOBS.map((_,i)=>i).filter(i=>start[i]<=h&&h<end(i)),n=on.reduce((a,i)=>a+JOBS[i][2],0);if(n>CREW)return bad(on.at(-1),'You need '+n+' people at '+clock(h)+'.','You have five. Move something.')}
  $$('.job button').forEach(b=>{b.disabled=true});$('.check').hidden=true;$('.next').hidden=false;round++;steps($('.steps'),Array(round).fill('ok'),2)
  const spare=HOURS-end(4)
  if(round===1){say('It works.',spare>1?'You have '+spare+' spare hours before doors. You’ll be glad of them.':spare?'You even have a spare hour before doors.':'It’s tight. A spare hour before doors would help.');$('.next').textContent='Show day'}
  else{say('Ready by doors.','You put two jobs side by side, and nobody skipped the test.');$('.next').textContent='Play again';ui.win('You saved the schedule.','When time runs short, look for jobs that can share an hour.')}
  $('.next').focus({preventScroll:true})
 }
 const begin=()=>{ui.unwin();clear();if(round===2)round=0;truck=round?2:0;if(!round)start=[0,0,0,0,0];$('.truck').textContent=clock(truck);$('.check').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(round).fill('ok'),2);JOBS.forEach((_,i)=>draw(i));round?say('The truck is two hours late.','Doors are still at 4. Fix the plan.'):say('What has to happen first?','Use the arrows to move each job.')}
 $('.next').onclick=()=>{begin();$$('.job button').find(b=>!b.disabled).focus({preventScroll:true})}
 begin()
}
