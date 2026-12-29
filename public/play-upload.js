// Make It Fit: clear the internet line until the show uses no more than half. Used by the live streaming guide and the Stream an Event path.
import {game,steps} from './play-kit.js'
// Name, megabits per second, color, and what happens when you tap it.
const ROUNDS=[
 {line:20,ask:'The show can use half the line. Something has to go.',items:[['Your stream',6,'show'],['Guests’ phones',9,'move'],['Remote speaker',2,'show']],yes:'Guests get their own Wi-Fi',why:'Now a rush of photos can’t freeze the show.'},
 {line:20,ask:'New venue, same rule. Clear some space.',items:[['Your stream',6,'show'],['File backup',5,'move'],['Remote speaker',2,'show'],['Office computers',4,'move']],yes:'Plenty of room',why:'Big file backups can wait until the show is over.'},
 {line:12,ask:'This line is slow, and only the show is on it. Now what?',items:[['Your stream',6,'shrink',4],['Remote speaker',2,'show']],yes:'A smaller picture that never stops',why:'Viewers forgive a softer picture. They leave a frozen one.'}
]
export function mount(host){
 const ui=game(host,{title:'Make It Fit',intro:'The venue’s internet is one shared line. Keep the show inside the first half.',
  style:`.board{padding:34px 20px 20px;background:var(--white)}.pipe{position:relative;height:92px;border:3px solid var(--ink);border-radius:18px;background:var(--mist)}.fill{display:flex;height:100%;border-radius:15px;overflow:hidden}.fill i{display:block;flex:none;height:100%;width:calc(var(--n)*100%);border-right:3px solid var(--white);transition:width .5s cubic-bezier(.3,1.1,.5,1);background:var(--signal)}.fill i.other{background:repeating-linear-gradient(135deg,#7488a6 0 10px,#4a5a75 10px 20px)}.half{position:absolute;left:50%;top:-12px;bottom:-12px;border-left:4px dashed #b4401f}.half span{position:absolute;bottom:100%;left:0;translate:-50%;white-space:nowrap;font-size:15px;font-weight:650;color:#b4401f}.good .half{border-color:var(--signal)}.good .half span{color:var(--signal)}.ends{display:flex;justify-content:space-between;margin-top:14px;font-size:15px;font-weight:600;color:var(--slate)}
.items{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:10px;margin-top:16px}.items button{display:grid;grid-template-columns:22px 1fr;gap:0 12px;align-items:center;min-height:68px;padding:9px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);text-align:left}.items button::before{content:"";width:22px;height:22px;grid-row:span 2;border-radius:6px;background:var(--signal)}.items .other::before{background:repeating-linear-gradient(135deg,#7488a6 0 5px,#4a5a75 5px 10px)}.items small{font-size:15px;font-weight:500;color:var(--slate)}.items .gone{border-style:dashed;border-bottom-width:2px;background:var(--mist)}.items .gone::before{opacity:.25}.items button:disabled{color:var(--ink);background:var(--white)}.items button.gone:disabled{background:var(--mist);color:var(--slate)}.no{animation:shake .3s}@keyframes shake{25%{translate:-5px}75%{translate:5px}}@media(max-width:560px){.board{padding:34px 14px 16px}.items{grid-template-columns:1fr 1fr}.items button{padding:8px 10px;gap:0 9px;font-size:15px}.pipe{height:76px}}`,
  html:'<div class="steps"></div><div class="board"><div class="pipe" role="img"><div class="fill"></div><div class="half"><span>Stay under here</span></div></div><div class="ends"><span>0</span><span class="max"></span></div><div class="items"></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let n=0,now=[]
 const sum=()=>now.reduce((a,b)=>a+b,0)
 const paint=()=>{const q=ROUNDS[n];$('.fill').querySelectorAll('i').forEach((b,i)=>{b.style.setProperty('--n',now[i]/q.line)});$('.pipe').classList.toggle('good',sum()<=q.line/2);$('.pipe').setAttribute('aria-label','The line carries '+q.line+' megabits a second. '+sum()+' are in use. Half is '+q.line/2+'.')
  $$('.items button').forEach((b,i)=>{b.classList.toggle('gone',!now[i]);b.lastChild.textContent=now[i]?now[i]+' Mbps':'Moved to another line'})}
 const start=()=>{const q=ROUNDS[n];now=q.items.map(x=>x[1]);$('.max').textContent=q.line+' Mbps';$('.fill').innerHTML=q.items.map(x=>'<i class="'+(x[2]==='move'?'other':'')+'"></i>').join('');$('.items').style.setProperty('--c',q.items.length>3?2:q.items.length);$('.items').innerHTML=q.items.map(x=>'<button type="button" class="'+(x[2]==='move'?'other':'')+'"><span>'+x[0]+'</span><small></small></button>').join('')
  $$('.items button').forEach((b,i)=>{b.onclick=()=>tap(b,i)});paint();steps($('.steps'),Array(n).fill('ok'),ROUNDS.length);$('.next').hidden=true;ui.unwin();say(q.ask,q.items.some(x=>x[2]==='move')?'Tap something to take it off the line.':'Is there anything you could make smaller?')}
 const tap=(b,i)=>{
  const q=ROUNDS[n],[name,size,kind,small]=q.items[i]
  if(kind==='show'){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return say('The show needs that',i?'Without it, nobody can see or hear your guest.':'Without it, there’s nothing to watch.',true)}
  if(kind==='shrink')now[i]=small;else now[i]=now[i]?0:size
  paint()
  if(sum()>q.line/2)return say(now[i]?'It’s back on the line':'Better. Keep going',sum()+' of '+q.line+' Mbps in use. You need '+q.line/2+' or less.')
  $$('.items button').forEach(b=>{b.disabled=true});say(q.yes,q.why);n++;steps($('.steps'),Array(n).fill('ok'),ROUNDS.length);const go=$('.next');go.hidden=false;go.textContent=n<ROUNDS.length?'Next':'Play again'
  if(n===ROUNDS.length)ui.win('Your stream has room to breathe.','Internet speed goes up and down. The empty half covers the dips.')
  go.focus({preventScroll:true})
 }
 $('.next').onclick=()=>{if(n===ROUNDS.length)n=0;start();$('.items button').focus({preventScroll:true})}
 start()
}
