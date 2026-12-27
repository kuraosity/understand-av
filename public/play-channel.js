// Find a Clear Channel: slide each microphone into a quiet space on the air, then pick a spot for the receiver.
import {game,steps} from './play-kit.js'
// The picture covers 470 to 608 MHz, where most event mics in the US work. Busy: [center, width, name].
const LO=470,HI=608,X=f=>(f-LO)/(HI-LO)*1000
const ROUNDS=[
 {ask:'Mic 1 needs a clear channel',more:'Two TV stations are on the air. Slide the mic into a quiet space.',start:500,busy:[[500,14,'TV'],[566,14,'TV']]},
 {ask:'Now add Mic 2',more:'Mic 1 stays where you put it. The meeting next door has a mic on, too.',start:null,busy:[[500,14,'TV'],[566,14,'TV'],[590,4,'Next door']]},
 {ask:'The crew turns on the headsets',more:'It’s getting crowded. Find one more space for Mic 3.',start:534,busy:[[500,14,'TV'],[566,14,'TV'],[590,4,'Next door'],[534,10,'Headsets'],[477,8,'Headsets']]}]
const GAP=5
const SPOTS=[['Behind the LED wall','The wall is full of metal, and it stands between the mic and the receiver.'],['On the floor under the seats','Once people sit down, the signal has to get through all of them.'],['On a stand by the control desk','']]
export function mount(host){
 const ui=game(host,{title:'Find a Clear Channel',intro:'Every wireless mic needs its own quiet space on the air. Find one for each, then place the receiver.',
  style:`.board svg{display:block;width:100%;height:auto}text{font-family:Inter,Arial,sans-serif;font-weight:700;letter-spacing:-.02em;text-anchor:middle}.work{margin-top:14px}.spots{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}.spots button{min-height:64px;padding:12px 14px;border-radius:14px;line-height:1.3}
.fuzz{opacity:0}.fuzz.on{opacity:1}@media(max-width:600px){.spots{grid-template-columns:1fr}text{font-size:34px!important}}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 330" role="img"></svg></div><div class="work"><label>Channel for <span class="who"></span> <b></b><input type="range" min="'+LO+'" max="'+HI+'" step="1"></label><div class="row"><button type="button" class="main lock">Use this channel</button></div></div><div class="spots" role="group" aria-label="Where to put the receiver" hidden>'+SPOTS.map(s=>'<button type="button">'+s[0]+'</button>').join('')+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,svg=$('svg'),range=$('input'),next=$('.next')
 let at=0,mine=[],f=500,over=false
 const clash=v=>ROUNDS[Math.min(at,2)].busy.find(([c,w])=>Math.abs(v-c)<w/2+GAP/2)||mine.find(m=>Math.abs(v-m)<GAP)
 const peak=(v,h,fill,name,i=0)=>'<path d="M'+(X(v)-26)+' 262Q'+(X(v)-6)+' 258 '+X(v)+' '+h+'Q'+(X(v)+6)+' 258 '+(X(v)+26)+' 262Z" fill="'+fill+'"/><text x="'+Math.max(64,Math.min(936,X(v)))+'" y="'+(h-14)+'" font-size="25" fill="'+(i?'#7ccaff':'#ffffff')+'">'+name+'</text>'
 const paint=()=>{
  const r=ROUNDS[Math.min(at,2)],bad=!over&&at<3&&clash(f),off=v=>v===470?38:v===608?-38:0
  svg.innerHTML='<path d="M0 262H1000" stroke="#7488a6" stroke-width="3"/>'+[470,500,530,560,590].map(v=>'<path d="M'+X(v)+' 262v12" stroke="#7488a6" stroke-width="3"/><text x="'+(X(v)+off(v))+'" y="306" font-size="24" fill="#c2e0ff">'+v+'</text>').join('')+'<text x="952" y="306" font-size="24" fill="#c2e0ff">MHz</text>'
   +r.busy.map(([c,w,n])=>w>12?'<rect x="'+X(c-w/2)+'" y="112" width="'+w/(HI-LO)*1000+'" height="150" rx="8" fill="#4a5a75"/><text x="'+X(c)+'" y="198" font-size="28" fill="#ffffff">'+n+'</text>':'<path d="M'+(X(c-w/2)-6)+' 262V'+(n==='Headsets'?168:176)+'H'+(X(c+w/2)+6)+'V262Z" fill="#4a5a75"/><text x="'+Math.max(70,Math.min(930,X(c)))+'" y="'+(n==='Headsets'?150:158)+'" font-size="22" fill="#dae5f3">'+n+'</text>').join('')
   +mine.map((m,i)=>peak(m,88,'#7ccaff','Mic '+(i+1),1)).join('')+(at<3&&!over?peak(f,62,bad?'#ff5a50':'#3cd296','Mic '+(at+1)):'')
  range.previousElementSibling.textContent=f+' MHz';range.value=f
  range.setAttribute('aria-valuetext',f+' megahertz, '+(bad?'busy':'quiet'))
  svg.setAttribute('aria-label','The air from 470 to 608 megahertz. In use: '+r.busy.map(b=>b[2]+' at '+b[0]).concat(mine.map((m,i)=>'Mic '+(i+1)+' at '+m)).join(', ')+'.')
 }
 const begin=()=>{
  if(at>3){at=0;mine=[]}
  over=false;next.hidden=true;ui.unwin();$('.work').hidden=at>2;$('.spots').hidden=at<3
  steps($('.steps'),Array(at).fill('ok'),4)
  if(at<3){const r=ROUNDS[at];f=r.start??mine[0];$('.who').textContent='Mic '+(at+1);range.disabled=false;$('.lock').hidden=false;paint();say(r.ask,r.more)}
  else{$$('.spots button').forEach(b=>{b.disabled=false;b.removeAttribute('aria-pressed')});paint();say('Three clear channels. Where does the receiver go?','It has to hear all three mics, even when the room is full.')}
 }
 const passed=(a,b)=>{over=true;at++;steps($('.steps'),Array(at).fill('ok'),4);say(a,b);next.textContent=at>3?'Play again':'Next';next.hidden=false;next.focus({preventScroll:true})}
 range.oninput=()=>{f=+range.value;paint()}
 $('.lock').onclick=()=>{
  const bad=clash(f)
  if(bad)return say('Someone’s already there',Array.isArray(bad)?(bad[2]==='TV'?'That’s a TV station, and it’s much stronger than your mic.':bad[2]==='Headsets'?'The crew’s headsets are using that space.':'The meeting next door is using that channel.')+' Slide away from it.':'That’s too close to a mic you’ve already set. Give each one some space.',true)
  mine.push(f);over=true;const n=at+1;range.disabled=true;$('.lock').hidden=true;passed('Mic '+n+' is clear',['Quiet on both sides. That’s what the Scan button looks for.','Two mics, two channels. They’ll never argue.','Always scan after everything else is switched on.'][n-1]);at--;paint();at++
 }
 $$('.spots button').forEach((b,i)=>b.onclick=()=>{
  if(i<2)return say('It can’t see the stage',SPOTS[i][1]+' Try another spot.',true)
  $$('.spots button').forEach(x=>{x.disabled=x!==b;x.setAttribute('aria-pressed',String(x===b))})
  passed('It can see every mic','High up, out in the open, with nothing in between.');ui.win('No dropouts tonight.','Three clear channels, and a receiver with a view.')
 })
 next.onclick=()=>{begin();(at<3?range:$('.spots button')).focus({preventScroll:true})}
 begin()
}
