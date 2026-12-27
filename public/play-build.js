// Build the Show: pick what goes in next, and the room fills up as you go.
import {game,steps,shuffle} from './play-kit.js'
// name, why it's right, why it can't happen yet, and the part of the picture it adds
const JOBS=[
 ['Hang the lights and speakers','Lifting needs an empty floor, so it always goes first.','','rig'],
 ['Put in the stage','The lifting is done, so the floor is free.','The lift still needs that floor.','deck'],
 ['Stand up the big screen','It needs a finished stage to stand on.','It has nothing to stand on yet.','wall'],
 ['Run and tape the cables','The heavy cases have stopped rolling, so nothing will crush them.','Heavy cases still have to roll through. They’d crush the cables.','cable'],
 ['Set out the chairs','The crew no longer needs the floor.','The crew still needs that floor. You’d have to move every chair twice.','chairs'],
 ['Test everything, one by one','That’s the line check. Now you know it all works.','Part of the room isn’t built yet.','on'],
 ['Open the doors','The room is ready, and so are you.','Guests should never walk into a room you haven’t finished and tested.','doors']]
const AFTER=[
 {ask:'The show is over, and the last guest has left. What do you pack first?',right:'The microphones and clickers',wrong:['The chairs','The empty road cases'],why:'Small, valuable things go missing first.',no:'Those can wait. Something small could go missing.',off:'on'},
 {ask:'The truck is nearly full. What goes in last?',right:'What you’ll need first next time',wrong:['The heaviest case','Whatever is broken'],why:'The last thing in is the first thing out.',no:'Think about the next show. You’ll open this door and need something right away.',off:'wall'}]
export function mount(host){
 const ui=game(host,{title:'Build the Show',intro:'It’s 7 a.m. and the room is empty. Pick the right job each time, and watch the show go up.',
  style:`.board svg{display:block;width:100%;height:auto}.picks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}.picks button{min-height:66px;padding:12px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);line-height:1.3}.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.picks button.yes{background:var(--signal);border-color:var(--deep);color:var(--white);opacity:1}
g[data-p]{opacity:0;transition:opacity .5s,transform .6s cubic-bezier(.2,.9,.3,1)}g[data-p=rig]{transform:translateY(-140px)}g[data-p=deck],g[data-p=wall]{transform:translateY(60px)}g[data-p].in{opacity:1;transform:none}@media(prefers-reduced-motion:reduce){g[data-p]{transition:none}}@media(max-width:600px){.picks{grid-template-columns:1fr}.picks button{min-height:54px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 440" role="img"><rect width="1000" height="440" fill="#c2e0ff"/><rect y="0" width="1000" height="22" fill="#0843b3"/><rect y="336" width="1000" height="104" fill="#3f9dff"/>'
  +'<g data-p="wall"><rect x="318" y="118" width="364" height="190" rx="8" fill="#0f1b36"/><rect class="pic" x="328" y="128" width="344" height="170" fill="#4a5a75"/></g>'
  +'<g data-p="on"><rect x="328" y="128" width="344" height="170" fill="#0b5ae8"/><path d="M328 236Q414 176 500 222T672 196V298H328Z" fill="#3f9dff"/><path d="M328 256Q428 214 510 250T672 234V298H328Z" fill="#7ccaff"/>'+[250,410,590,750].map((x,i)=>'<path d="M'+(x-13)+' 86L'+(x-60+(i<2?46:-46))+' 318H'+(x+60+(i<2?46:-46))+'L'+(x+13)+' 86Z" fill="#ffd27a" opacity=".38"/>').join('')+'</g>'
  +'<g data-p="rig"><path d="M160 22V48M840 22V48" stroke="#0f1b36" stroke-width="5"/><path d="M130 46H870M130 66H870" stroke="#0f1b36" stroke-width="6"/><path d="M130 66L160 46L190 66L220 46L250 66L280 46L310 66L340 46L370 66L400 46L430 66L460 46L490 66L520 46L550 66L580 46L610 66L640 46L670 66L700 46L730 66L760 46L790 66L820 46L850 66" stroke="#0f1b36" stroke-width="3" fill="none"/>'+[250,410,590,750].map(x=>'<rect x="'+(x-17)+'" y="66" width="34" height="32" rx="7" fill="#0f1b36"/><rect x="'+(x-13)+'" y="92" width="26" height="8" rx="3" fill="#ffd27a"/>').join('')+[150,850].map(x=>[0,1,2,3].map(i=>'<rect x="'+(x-26+(x<500?i*3:-i*3))+'" y="'+(74+i*28)+'" width="52" height="25" rx="4" fill="#4a5a75"/>').join('')).join('')+'</g>'
  +'<g data-p="deck"><rect x="210" y="306" width="580" height="42" rx="5" fill="#0b5ae8"/><rect x="210" y="306" width="580" height="10" rx="5" fill="#0843b3"/><rect x="792" y="326" width="36" height="22" rx="3" fill="#0843b3"/></g>'
  +'<g data-p="cable"><path d="M690 340C740 380 800 372 850 366H930" fill="none" stroke="#0f1b36" stroke-width="7" stroke-linecap="round"/><path d="M316 340C260 384 200 372 150 366H70" fill="none" stroke="#0f1b36" stroke-width="7" stroke-linecap="round"/>'+[120,200,810,890].map(x=>'<rect x="'+x+'" y="355" width="16" height="24" rx="3" fill="#ffd27a"/>').join('')+'</g>'
  +'<g data-p="chairs">'+[0,1].map(r=>Array.from({length:9-r},(_,i)=>{const x=214+r*34+i*68,y=384+r*30;return '<rect x="'+(x-18)+'" y="'+(y-26)+'" width="36" height="26" rx="7" fill="#0843b3"/><rect x="'+(x-22)+'" y="'+(y-4)+'" width="44" height="11" rx="5" fill="#0f1b36"/>'}).join('')).join('')+'</g>'
  +'<g data-p="doors"><rect x="884" y="196" width="86" height="142" rx="6" fill="#0f1b36"/><rect x="892" y="204" width="70" height="134" fill="#ffd27a"/><rect x="884" y="172" width="86" height="22" rx="5" fill="#0b5ae8"/><path d="M905 183h44" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/></g>'
  +'</svg></div><div class="picks" role="group" aria-label="What’s next?"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,say}=ui,picks=$('.picks'),next=$('.next'),part=(p,on)=>$('[data-p='+p+']').classList.toggle('in',on),TOTAL=JOBS.length+AFTER.length
 let at=0
 const names=()=>JOBS.slice(0,at).map(j=>j[0].toLowerCase())
 const label=()=>$('svg').setAttribute('aria-label',at>JOBS.length-1?'The finished show, ready to pack up.':at?'The room so far. Done: '+names().join(', ')+'.':'An empty ballroom.')
 const fill=(list,right,good,bad)=>picks.replaceChildren(...shuffle(list).map(n=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{if(n===right){b.className='yes';picks.querySelectorAll('button').forEach(x=>x.disabled=true);good()}else{b.className='nope';b.disabled=true;say('Not yet',bad(n),true);picks.querySelector('button:enabled').focus({preventScroll:true})}};return b}))
 const wait=(text)=>{next.textContent=text;next.hidden=false;next.focus({preventScroll:true})}
 const ask=()=>{
  next.hidden=true;ui.unwin();steps($('.steps'),Array(at).fill('ok'),TOTAL);label()
  if(at<JOBS.length){
   const j=JOBS[at],later=JOBS.slice(at+1),others=shuffle(later).slice(0,2).map(x=>x[0]);while(others.length<2)others.push(['Take the stage apart','Send the crew home'][others.length])
   say(at?'What’s next?':'The truck is unloaded. What’s first?',at?'':'Think about what needs the most empty space.')
   fill([j[0],...others],j[0],()=>{at++;part(j[3],true);label();steps($('.steps'),Array(at).fill('ok'),TOTAL);say(j[0]+'. Yes',j[1]);wait(at===JOBS.length?'Run the show':'Next')},n=>JOBS.find(x=>x[0]===n)?.[2]||'The guests haven’t even arrived.')
  }else{
   const a=AFTER[at-JOBS.length];part('doors',false)
   say(a.ask,'')
   fill([a.right,...a.wrong],a.right,()=>{at++;part(a.off,false);if(a.off==='wall')for(const p of ['chairs','cable','rig','deck'])part(p,false);steps($('.steps'),Array(at).fill('ok'),TOTAL);say('Yes. '+a.right,a.why);wait(at===TOTAL?'Build it again':'Next');if(at===TOTAL)ui.win('In, up, down, and out.','You ran the whole day in order.')},()=>a.no)
  }
 }
 next.onclick=()=>{if(at===TOTAL){at=0;for(const j of JOBS)part(j[3],false)}ask();picks.firstChild.focus({preventScroll:true})}
 ask()
}
