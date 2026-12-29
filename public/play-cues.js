// Run Four Cues: build each look, save it, then run the show and choose how fast each one changes.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',W='#ffffff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>'
const LIGHTS=[['front','Front light'],['back','Back light'],['wall','Wall color'],['room','Room lights']]
// name, what it's for, a test of the lights that are on, and hints for what's missing
const LOOKS=[
 ['Walk-in','People are finding their seats. Light the room and color the wall. Leave the lectern dark.',l=>l.room&&l.wall&&!l.front&&!l.back,l=>!l.room?'People can’t find their seats yet.':!l.wall?'The stage looks closed. Give the wall some color.':'Leave the lectern dark for now.'],
 ['Speaker','The host is talking. Light the lectern from the front and the back, and dim the room.',l=>l.front&&l.back&&!l.room,l=>!l.front?'Nobody can see a face yet.':!l.back?'The lectern blends into the wall. Add light from behind.':'The room is still bright. Bring it down.'],
 ['Video','A film is on the screen. Turn off anything that shines on the stage or the room.',l=>!l.front&&!l.back&&!l.room,l=>l.room?'The room is washing out the film.':'There’s still light on the stage.'],
 ['Room up','It’s time for a break. People need to see the way out.',l=>l.room,()=>'It’s still too dark to walk.']]
// what happens, the three times, which one works, and what each one feels like
const RUN=[
 ['The host walks to the lectern','Go to Speaker. How fast?',['0 seconds','3 seconds','1 minute'],1,['A snap. The host jumped.','Smooth. Nobody noticed, and that’s the point.','The host talked in the dark for a whole minute.']],
 ['The drummer hits the last beat, and the film starts','Go to Video. How fast?',['0 seconds','10 seconds','1 minute'],0,['Right on the beat.','The film started while the stage was still bright.','The film is half over, and the lights are still moving.']],
 ['The film ends, and it’s break time','Go to Room up. How fast?',['0 seconds','5 seconds','1 minute'],1,['Ouch. Everyone covered their eyes.','Gentle. Their eyes had time to adjust.','People are feeling around for the door.']]]
const SAVED=[{room:1,wall:1},{front:1,back:1,wall:1},{wall:1},{room:1,wall:1}]
const art='<defs><linearGradient id="up" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7ccaff"/><stop offset="1" stop-color="#0b5ae8" stop-opacity=".25"/></linearGradient><linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd27a" stop-opacity=".12"/></linearGradient></defs>'
 +rect(0,0,1000,520,K)+rect(90,40,820,330,'#0843b3',0,'opacity=".28"')
 +'<g data-l="wall">'+[150,290,430,570,710,850].map(x=>'<path d="M'+(x-34)+' 370L'+(x-86)+' 40H'+(x+86)+'L'+(x+34)+' 370Z" fill="url(#up)"/>').join('')+'</g>'
 +rect(330,72,340,192,T,8)+rect(338,80,324,176,K,4)+'<g class="film">'+rect(338,80,324,176,B,4)+'<path d="M338 230L430 150L500 210L570 130L662 220V256H338Z" fill="'+S+'"/><circle cx="600" cy="116" r="18" fill="'+Y+'"/></g>'
 +rect(60,366,880,36,'#4a5a75')+rect(60,366,880,6,E)
 +'<g data-l="back"><path d="M500 20L418 372H582Z" fill="url(#dn)" opacity=".75"/></g>'+rect(60,20,880,8,E)+[500].map(x=>rect(x-16,20,32,34,T,8)).join('')
 // the lectern, dark first and then lit
 +'<g>'+rect(452,276,96,14,T,4)+rect(466,290,68,80,T,4)+'<path d="M500 276V250" stroke="#7488a6" stroke-width="5"/>'+'</g><g data-l="back"><path d="M450 276H550M464 290V368M536 290V368" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/></g>'
 +'<g data-l="front"><path d="M70 520L440 270H560L300 520Z" fill="#ffd27a" opacity=".22"/><path d="M930 520L560 270H440L700 520Z" fill="#ffd27a" opacity=".22"/><ellipse cx="500" cy="376" rx="120" ry="14" fill="#ffd27a" opacity=".6"/>'+rect(452,276,96,14,W,4)+rect(466,290,68,80,S,4)+rect(480,312,40,36,W,8,'opacity=".9"')+'<circle cx="500" cy="244" r="10" fill="#c2e0ff"/></g>'
 // the seats
 +[0,1].map(r=>[...Array(11+r).keys()].map(i=>rect(60+i*82-r*36,424+r*50,58,50,'#4a5a75',14)).join('')).join('')
 +'<g data-l="room">'+[0,1].map(r=>[...Array(11+r).keys()].map(i=>rect(60+i*82-r*36,424+r*50,58,50,S,14)+rect(60+i*82-r*36,424+r*50,58,12,'#7ccaff',6)).join('')).join('')+'<path d="M0 0H1000V520H0Z" fill="#ffd27a" opacity=".16"/></g>'
export function mount(host){
 const ui=game(host,{title:'Run Four Cues',intro:'Build four looks for the stage and save them. Then run the show.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}[data-l],.film{opacity:0;transition:opacity var(--fade,.35s) linear}.has-front [data-l=front],.has-back [data-l=back],.has-wall [data-l=wall],.has-room [data-l=room],.show .film{opacity:1}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.keys button{min-height:58px;padding:8px;border-width:2px;border-radius:14px;font-size:17px}.keys button[aria-pressed=true]{background:#ffd27a;border-color:#ffbe50;color:var(--ink)}
.go{display:block;width:100%;min-height:56px;margin-top:12px;font-size:18px}.stack{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px;padding:0;list-style:none}.stack li{padding:8px 12px;border:2px solid var(--line);border-radius:12px;color:var(--slate);font-size:15px;font-weight:600;line-height:1.25}.stack b{display:block;color:var(--signal);font-size:14px}.stack .now{border-color:var(--signal);background:var(--mist);color:var(--ink)}.stack .ok{color:var(--ink)}
.keys.three{grid-template-columns:repeat(3,1fr)}@media(max-width:600px){.keys:not(.three){grid-template-columns:1fr 1fr}.stack{gap:5px}.stack li{padding:6px 4px 6px 6px;font-size:14px;letter-spacing:-.03em}}`,
  html:'<div class="steps"></div><ol class="stack">'+LOOKS.map((l,i)=>'<li><b>Cue '+(i+1)+'0</b>'+l[0]+'</li>').join('')+'</ol><div class="board night"><svg viewBox="0 0 1000 520" role="img" aria-label="A stage with a lectern, a screen, a wall behind it, and two rows of seats in front">'+art+'</svg></div><div class="keys"></div><button type="button" class="main go">Save this look</button><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.stack').before($('.say'));const svg=$('svg'),keys=$('.keys');let at=0,on={},wait
 const total=LOOKS.length+RUN.length
 const light=(l,fade=.35,film=false)=>{svg.style.setProperty('--fade',fade+'s');svg.setAttribute('class',Object.keys(l).filter(k=>l[k]).map(k=>'has-'+k).join(' ')+(film?' show':''))}
 const row=(done,now)=>{$$('.stack li').forEach((x,i)=>{x.className=(i<done?'ok ':'')+(i===now?'now':'')});steps($('.steps'),Array(at).fill('ok'),total)}
 const build=more=>{
  row(at,at);say('Cue '+(at+1)+'0: '+LOOKS[at][0],(more?more+' ':'')+LOOKS[at][1]);light(on,.35,at===2)
  keys.className='keys';keys.replaceChildren(...LIGHTS.map(([k,name])=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',!!on[k]);b.onclick=()=>{on[k]=!on[k];b.setAttribute('aria-pressed',on[k]);light(on,.35,at===2)};return b}))
  $('.go').hidden=false
 }
 const run=()=>{
  const i=at-LOOKS.length,r=RUN[i];row(4,i);say(r[0],r[1]);$('.go').hidden=true;light(SAVED[i],0,i===1&&false)
  keys.className='keys three';keys.replaceChildren(...r[2].map((t,k)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{
   clearTimeout(wait);const ok=k===r[3],long=[0,i===1?1.6:1.2,2.4][k]
   if(!ok){light(SAVED[i],0);svg.getBoundingClientRect();light(SAVED[i+1],k===2?5:k===1?4:0,i===0?false:i===1);b.disabled=true;say('Not quite',r[4][k]+' Try another.',true);wait=setTimeout(()=>{if(b.isConnected)light(SAVED[i],.3)},k?2600:1500);return}
   light(SAVED[i+1],k?long:0,i===1);at++;row(4,i+1);keys.querySelectorAll('button').forEach(x=>{x.disabled=true})
   if(at<total){say(r[4][k],'');const n=document.createElement('button');n.type='button';n.className='main';n.style.gridColumn='1/-1';n.textContent='Stand by for the next one';n.onclick=()=>{run();keys.querySelector('button').focus({preventScroll:true})};keys.replaceChildren(n);n.focus({preventScroll:true})}
   else{keys.replaceChildren();say(r[4][k],'That’s the show.');$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('You ran the show.','Four looks, saved once, and the right time for each change.')}
  };return b}))
 }
 $('.go').onclick=()=>{const l=LOOKS[at];if(!l[2](on))return say('Not yet',l[3](on),true);at++;if(at<LOOKS.length)return build('Saved.');run();keys.querySelector('button').focus({preventScroll:true})}
 const begin=()=>{clearTimeout(wait);at=0;on={};$('.next').hidden=true;ui.unwin();build()}
 $('.next').onclick=()=>{begin();keys.querySelector('button').focus({preventScroll:true})}
 begin()
}
