// Paint the Wall: pick a surface, blend the lights, and keep the door clear. Used by the learning paths.
import {game,steps} from './play-kit.js'
const FLOOR=400,GOOD=[5,6]
const ROUNDS=[
 ['Where will blue light show best?','Tap a spot and try it.'],
 ['Four lights, with dark gaps between them','Slide them back until the color meets.'],
 ['One of these lights has to move','Which one is in the way?']]
const text=(x,y,t,c='#ffffff',s=22)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="700" fill="'+c+'">'+t+'</text>'
// One light on the floor. d is how far it sits from the wall.
const lamp=(x,d=0,on=true)=>{const s=1+d*.05,y=FLOOR+10+d*6;return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="17" rx="36" ry="6" fill="#0f1b36" opacity=".4"/><rect x="-26" y="-12" width="52" height="28" rx="7" fill="#0f1b36" stroke="#7488a6" stroke-width="2"/><rect x="-19" y="-16" width="38" height="8" rx="3" fill="'+(on?'#7ccaff':'#4a5a75')+'"/></g>'}
// The color it throws up the wall
const glow=(x,half,o=1,foot=.45)=>'<path d="M'+(x-half*foot)+' '+FLOOR+'L'+(x-half)+' 0H'+(x+half)+'L'+(x+half*foot)+' '+FLOOR+'Z" fill="url(#up)" opacity="'+o+'" filter="url(#soft)"/>'
const defs='<defs><linearGradient id="up" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7ccaff"/><stop offset=".35" stop-color="#3f9dff" stop-opacity=".95"/><stop offset="1" stop-color="#0b5ae8" stop-opacity=".55"/></linearGradient><filter id="soft" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="9"/></filter><clipPath id="wall"><rect width="1000" height="'+FLOOR+'"/></clipPath></defs>'
const ground='<rect y="'+FLOOR+'" width="1000" height="100" fill="#4a5a75"/><rect y="'+(FLOOR-10)+'" width="1000" height="10" fill="#dae5f3" opacity=".7"/>'
export function mount(host){
 const ui=game(host,{title:'Paint the Wall',intro:'The room looks plain. Color it with light from the floor.',
  style:`.board svg{display:block;width:100%;height:auto}.spot{position:absolute;min-height:0;padding:0;border:0;border-radius:14px;background:none;translate:-50% 0}@media(hover:hover){.spot:enabled:hover{background:#ffffff1f}}.spot:active{scale:1!important}.spot:focus-visible{outline-color:var(--white);outline-offset:-5px}.spot:disabled{background:none}.spot.nope{background:none!important;box-shadow:inset 0 0 0 4px #ff5a50}.spot.named{display:flex;align-items:flex-end;justify-content:center;padding-bottom:1.5%;color:var(--white);font-size:18px}@media(max-width:600px){.spot.named{padding-bottom:0;font-size:14px}}
.moved{transition:transform .7s cubic-bezier(.3,1.2,.5,1)}@media(prefers-reduced-motion:reduce){.moved{transition:none}}.set{margin-top:14px}.ends{display:flex;justify-content:space-between;font-size:15px;color:var(--slate)}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 500" role="img"></svg><div class="spots"></div></div><div class="set" hidden><label>Distance from the wall<input type="range" min="0" max="10" step="1"></label><div class="ends" aria-hidden="true"><span>Right against it</span><span>Far out</span></div></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,svg=$('svg'),range=$('input');let at=0,done=false
 const spots=(list,tap)=>{$('.spots').replaceChildren(...list.map(([name,x,w,y,h],i)=>{const b=document.createElement('button');b.type='button';b.className='spot';if(at)b.setAttribute('aria-label',name);else{b.classList.add('named');b.textContent=name};b.style.cssText='left:'+x+'%;width:'+w+'%;top:'+y+'%;height:'+h+'%';b.onclick=()=>{$$('.spot').forEach(s=>s.classList.remove('nope'));if(!tap(i))b.classList.add('nope')};return b}))}
 const on=(why,name)=>{at++;steps($('.steps'),Array(at).fill('ok'),3);if(at<3)return open(why);done=true;$$('.spot').forEach(s=>{s.disabled=true});say(name,why);$('.next').hidden=false;ui.win('The whole room feels different.','A pale wall, blended color, and clear doors.')}
 // Three places to put one light
 const places=lit=>{
  svg.innerHTML=defs+'<g clip-path="url(#wall)"><rect width="334" height="400" fill="#0f1b36"/>'+Array.from({length:9},(_,i)=>'<rect x="'+(i*37+4)+'" width="17" height="400" fill="#0843b3" opacity=".22"/>').join('')+(lit===0?glow(167,120,.16):'')+'<rect x="334" width="333" height="400" fill="#7488a6"/>'+(lit===1?glow(500,150):'')+'<rect x="667" width="333" height="400" fill="#4a5a75"/><rect x="700" y="70" width="268" height="290" rx="6" fill="#0f1b36"/><circle cx="900" cy="130" r="22" fill="#fff4dc"/><path d="M700 360V300L760 250 815 300 880 235 968 310V360Z" fill="#02040b"/><path d="M834 70V360M700 215H968" stroke="#dae5f3" stroke-width="10"/><rect x="700" y="70" width="268" height="290" rx="6" fill="none" stroke="#dae5f3" stroke-width="12"/>'+(lit===2?glow(834,130,.24):'')+'</g>'+ground+[167,500,834].map((x,i)=>lamp(x,0,lit===i)).join('')
  svg.setAttribute('aria-label','A dark curtain, a pale wall, and a window, each with a light on the floor')
 }
 const XS=[125,375,625,875]
 const wall=()=>{
  const d=+range.value,half=44+d*19
  svg.innerHTML=defs+'<g clip-path="url(#wall)"><rect width="1000" height="400" fill="#7488a6"/>'+XS.map(x=>glow(x,half,1-d*.035,.45+Math.min(5,d)*.1)).join('')+'</g>'+ground+XS.map(x=>lamp(x,d)).join('')
  const word=d<GOOD[0]?'Dark gaps between the lights':d>GOOD[1]?'The lights are in the walkway':'The color meets';range.setAttribute('aria-valuetext',word);svg.setAttribute('aria-label','A pale wall with four blue lights. '+word+'.')
 }
 const doors=ok=>{
  const four=[125,340,560,875]
  svg.innerHTML=defs+'<g clip-path="url(#wall)"><rect width="1000" height="400" fill="#7488a6"/>'+four.map((x,i)=>i===2&&ok?'':glow(x,130,.9,.9)).join('')+(ok?glow(735,130,.9,.9):'')+'<rect x="470" y="110" width="180" height="290" rx="5" fill="#dae5f3"/><rect x="482" y="122" width="156" height="278" fill="#0843b3"/><path d="M560 122V400" stroke="#0f1b36" stroke-width="4"/><path d="M500 268H545M575 268H620" stroke="#dae5f3" stroke-width="9" stroke-linecap="round"/><rect x="506" y="52" width="108" height="42" rx="7" fill="#ffffff"/>'+text(560,83,'EXIT','#b4401f',28)+'</g>'+ground+[0,1,3].map(i=>lamp(four[i],3)).join('')+'<g class="moved">'+lamp(560,3)+'</g>'
  if(ok){const m=$('.moved');m.getBoundingClientRect();m.style.transform='translate(175px,0)'}
  svg.setAttribute('aria-label','A wall with a double door marked Exit. '+(ok?'All the lights are clear of the door.':'Four lights stand along it, and one is in front of the door.'))
 }
 const open=why=>{
  $('.set').hidden=at!==1;$('.spots').replaceChildren()
  if(!at){places(-1);spots([['Dark curtain',16.7,31,2,94],['Pale wall',50,31,2,94],['Window',83.4,31,2,94]],i=>{places(i);if(i!==1){say(i?'Most of it goes out the window':'Barely there',i?'Glass lets light through. Try another spot.':'Dark cloth soaks up color. Try another spot.',true);return false}setTimeout(()=>{if(!at)on('A pale wall gives the color back.')},1300);say('There it is!','A pale wall gives the color back.');$$('.spot').forEach(s=>{s.disabled=true});return true})}
  if(at===1){range.value=0;wall();range.focus({preventScroll:true})}
  if(at===2){doors();spots([['First light',12.5,14,78,20],['Second light',34,14,78,20],['Third light, in front of the door',56,14,78,20],['Fourth light',87.5,14,78,20]],i=>{if(i!==2){say('That one’s fine','What happens when someone opens the door?',true);return false}doors(true);on('Nothing goes in front of an exit.','Clear, and still glowing');return true})}
  say(ROUNDS[at][0],(why&&at===2?why+' ':'')+ROUNDS[at][1])
 }
 const begin=()=>{at=0;done=false;$('.next').hidden=true;ui.unwin();steps($('.steps'),[],3);open()}
 range.oninput=wall
 range.onchange=()=>{const d=+range.value;if(d>=GOOD[0]&&d<=GOOD[1]){range.disabled=true;say('Look at that','Smooth, from end to end.');return void setTimeout(()=>{range.disabled=false;if(at===1)on('')},1300)};say(d<GOOD[0]?'Still some gaps':'Now guests will trip on them',d<GOOD[0]?'A little farther from the wall.':'Bring them back toward the wall.',true)}
 $('.next').onclick=()=>{begin();$('.spot').focus({preventScroll:true})}
 begin()
}
