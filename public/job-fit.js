// Which Job Fits You? Four questions, then two jobs to look at. It's for fun: nothing is saved or sent.
const JOBS={sound:['Sound Engineer','You listen closely, and you care how things feel to a crowd.','how-to-mix-sound','Read how to mix sound','run-sound','Play Run Sound'],
 light:['Lighting Technician','You think in color, and you like changing a whole room at once.','stage-lighting','Read about stage lighting','light-a-stage','Play Light a Stage'],
 video:['Video Operator','You’re quick, calm, and always watching the next shot.','video-switchers','Read about switchers','run-the-screens','Play Run the Screens'],
 stage:['Stagehand','You like to build things, and you’d rather move than sit.','first-day-on-a-crew','Read about your first day','join-a-crew','Play Join a Show Crew'],
 plan:['Event Planner','You see the whole day, and you remember who needs what.','conference-av','Read how to plan AV','plan-an-event','Play Plan an Event'],
 call:['Show Caller','You stay calm, speak clearly, and like it when everything lands together.','show-calling','Read how to call a show','','']}
const ASK=[['You walk into a concert. What do you notice first?',[['How it sounds',{sound:2}],['The lights',{light:2}],['The big screens',{video:2}],['How the crew got it all in here',{stage:2}]]],
 ['Which sounds like the most fun?',[['Stopping a squeal',{sound:2}],['Painting the stage with color',{light:2}],['Cutting between cameras',{video:2}],['Keeping the whole day on time',{plan:2,call:1}]]],
 ['Pick your kind of busy.',[['On my feet, building things',{stage:2,light:1}],['At a desk, with good headphones',{sound:1,video:1}],['On the phone, keeping people together',{plan:2}],['On a headset, giving the cues',{call:3}]]],
 ['A friend is having a party. What’s your job?',[['The playlist',{sound:1}],['The lights',{light:1}],['The slideshow',{video:1}],['The plan',{plan:1,call:1}],['Moving the tables',{stage:1}]]]]
const box=document.querySelector('#job-fit'),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
if(box){
 const area=el('div','fit');box.append(area);let at=0,score={}
 const button=(text,go)=>{const b=el('button','',text);b.type='button';b.onclick=go;return b}
 const ask=focus=>{
  const [q,list]=ASK[at],h=el('h3','',q),set=el('div','fit-set');h.tabIndex=-1
  set.append(...list.map(([text,points])=>button(text,()=>{for(const k in points)score[k]=(score[k]||0)+points[k];at++;at<ASK.length?ask(true):done()})))
  area.replaceChildren(el('small','','Question '+(at+1)+' of '+ASK.length),h,set);if(focus)h.focus({preventScroll:true})
 }
 const done=()=>{
  const top=Object.keys(JOBS).sort((a,b)=>(score[b]||0)-(score[a]||0)).slice(0,2),h=el('h3','','Two to look at first'),two=el('div','fit-two');h.tabIndex=-1
  two.append(...top.map(k=>{const [name,why,guide,read,path,play]=JOBS[k],c=el('div'),img=new Image(480,270),a=el('a','',read);img.src='/'+guide+'-card.webp';img.alt='';a.href='/guides/'+guide+'/'
   const t=el('div','fit-words');t.append(el('b','',name),el('p','',why),a);if(path){const l=el('a','',play);l.href='/learn/'+path+'/';t.append(l)}c.append(img,t);return c}))
  const again=button('Start over',()=>{at=0;score={};ask(true)});again.className='fit-again'
  area.replaceChildren(h,two,again);h.focus({preventScroll:true})
 }
 ask()
}
