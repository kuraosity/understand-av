// Pick the Light: five jobs and five lights. Every wrong pick shows what that light would do.
import {game,steps,shuffle} from './play-kit.js'
const KINDS=[['spot','Spotlight'],['wash','Fresnel'],['bar','LED bar'],['move','Moving light'],['follow','Follow spot']]
// What to say when a light isn't the right one for the job
const NO={spot:'That makes one sharp shape in one place.',wash:'That’s soft and wide. It spreads past the edges.',bar:'That colors the wall, not the people.',move:'Great for a big moment, but it’s more than this job needs.',follow:'Someone has to steer that one the whole time.'}
const JOBS=[
 ['spot','Light the speaker, and stay off the screen','screen','It has blades inside that cut a straight edge.'],
 ['wash','Light the whole choir, with no hard edges','choir','A soft edge blends across the stage.'],
 ['bar','Turn the back wall blue, from side to side','wall','A row of small lights makes one smooth sheet.'],
 ['follow','Stay on the singer as she walks through the seats','seats','An operator keeps it on her, wherever she goes.'],
 ['move','Sweep the stage and change color on the chorus','band','Motors turn it, tilt it, and change its color.']]
const bear=(x,h,y=430)=>'<image href="/cast-stage.svg" x="'+(x-h*.476)+'" y="'+(y-h*.952)+'" width="'+h*.952+'" height="'+h+'"/>'
const chair=(x,y)=>'<path d="M'+(x-26)+' '+y+'v-44q0-14 14-14h24q14 0 14 14v44z" fill="#7488a6"/>'
const SETS={
 screen:['<rect x="600" y="120" width="290" height="176" rx="8" fill="#c2e0ff"/><rect x="612" y="132" width="266" height="152" fill="#0b5ae8"/><path d="M640 182H800M640 220H850" stroke="#ffffff" stroke-width="16" stroke-linecap="round"/>',bear(455,300)],
 choir:['',bear(255,240)+bear(475,240)+bear(695,240)],
 wall:['',''],
 seats:['',[90,190,290].map(x=>chair(x,430)).join('')+bear(475,300)+[670,770,870].map(x=>chair(x,430)).join('')],
 band:['',[140,810].map(x=>'<rect x="'+(x-52)+'" y="250" width="104" height="180" rx="12" fill="#4a5a75"/><circle cx="'+x+'" cy="370" r="36" fill="#0f1b36"/><circle cx="'+x+'" cy="294" r="19" fill="#0f1b36"/>').join('')+bear(475,280)]}
const BEAMS={
 spot:'<path d="M460 -10L330 445H575V-10Z" fill="url(#y)"/>',
 wash:'<path d="M400 -10H550L880 460H70Z" fill="url(#y)" filter="url(#s)"/>',
 bar:'<rect width="950" height="432" fill="url(#w)"/><rect x="40" y="426" width="870" height="16" rx="8" fill="#0f1b36"/>'+Array.from({length:19},(_,i)=>'<circle cx="'+(70+i*45)+'" cy="432" r="7" fill="#7ccaff"/>').join(''),
 move:'<path d="M130 -10L300 450H480L190 -10Z" fill="#7ccaff" opacity=".6"/><path d="M445 -10L390 450H560L505 -10Z" fill="#ffd27a" opacity=".6"/><path d="M820 -10L470 450H650L760 -10Z" fill="#ff5a50" opacity=".5"/>',
 follow:'<path d="M-10 60L330 210L390 440L-10 90Z" fill="#ffd27a" opacity=".3"/><ellipse cx="475" cy="288" rx="172" ry="172" fill="#ffd27a" opacity=".85"/>'}
export function mount(host){
 const ui=game(host,{title:'Pick the Light',intro:'Five jobs, and one light made for each. Pick one and see what it does.',
  style:`.scene svg{display:block;width:100%;height:auto}.kinds{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:14px}.kinds button{min-height:60px;padding:8px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:16px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.kinds button.on{background:var(--signal);border-color:var(--deep);color:var(--white)}@media(max-width:700px){.kinds{grid-template-columns:1fr 1fr}.kinds :last-child{grid-column:1/-1}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"></div></div><div class="kinds">'+shuffle(KINDS).map(([k,n])=>'<button type="button" data-k="'+k+'">'+n+'</button>').join('')+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next');let at=0
 const paint=(k='',ok=false)=>{
  const [,job,set]=JOBS[at],[back,front]=SETS[set],[,name]=KINDS.find(x=>x[0]===k)||[]
  $('.scene').innerHTML='<svg viewBox="0 0 950 500" role="img" aria-label="A dark stage. The job: '+job.toLowerCase()+'. '+(name?name+' is on.':'No light is on yet.')+'"><defs><linearGradient id="y" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity=".45"/></linearGradient><linearGradient id="w" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#7ccaff"/><stop offset="1" stop-color="#0b5ae8" stop-opacity=".4"/></linearGradient><filter id="s"><feGaussianBlur stdDeviation="22"/></filter></defs><rect width="950" height="500" fill="#0f1b36"/>'+[...Array(8)].map((_,i)=>'<path d="M'+(60+i*120)+' 0V430" stroke="#0843b3" stroke-width="26" opacity=".35"/>').join('')+'<rect y="430" width="950" height="70" fill="#0843b3"/>'+back+(BEAMS[k]||'')+'<g opacity="'+(ok?1:k==='bar'||!k?.45:.7)+'">'+front+'</g></svg>'
  steps($('.steps'),Array(at+(ok?1:0)).fill('ok'),JOBS.length)
 }
 const ask=()=>{next.hidden=true;$$('.kinds button').forEach(b=>{b.disabled=false;b.className=''});paint();say(JOBS[at][1],'Which light would you hang?')}
 $$('.kinds button').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k,ok=k===JOBS[at][0];$$('.kinds button').forEach(x=>x.className='');b.className=ok?'on':'nope';paint(k,ok)
  if(!ok)return say(JOBS[at][1],NO[k]+' Try another.',true)
  $$('.kinds button').forEach(x=>x.disabled=true);next.hidden=false;next.textContent=at<JOBS.length-1?'Next':'Play again';say('That’s the one',JOBS[at][3])
  if(at===JOBS.length-1)ui.win('You can read a rig.','Look at the shape of the beam, and you’ll know the light.')
  next.focus({preventScroll:true})
 })
 next.onclick=()=>{at=(at+1)%JOBS.length;if(!at)ui.unwin();ask();$('.kinds button').focus({preventScroll:true})}
 ask()
}
