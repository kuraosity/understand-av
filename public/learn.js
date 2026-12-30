// Learning paths: what someone has finished, the map of steps, and the quick choices. Everything works as a guest.
import {emblem} from './rank-art.js'
import {share} from './share.js'
import {LEVELS,TOP,dress} from './levels.js'
import {crown,learn,settle,standing} from './progress.js'
import {mine as plan} from './start-plan.js'
import {career,crew,playAs,shell,shuffle} from './play-kit.js'
export {learn,standing}

const data=document.querySelector('#learn-data'),info=data&&JSON.parse(data.textContent)
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const calm=matchMedia('(prefers-reduced-motion:reduce)')

// The badge: one piece of the rim for each finished step, and the middle for the last challenge
const fill=(box,s)=>{$$('.rim',box).forEach((x,i)=>x.classList.toggle('on',!!(s.steps[i]||s.earned)));$('.face',box).classList.toggle('on',!!(s.final||s.earned));const art=$('.face',box).parentElement;dress(art,s.level)}
// A badge is blank until someone earns it, piece by piece, whether or not they're signed in.

// ---- The cards on the Learning Paths page, the homepage, and My Profile, and the badge list on the Learning Paths page
function cards(){
 const save=$('#learn-save');if(save)save.hidden=!info.paths.some(p=>standing(p).started)
 // The link to the three questions becomes their plan once they've answered
 const link=$('[data-start-link]'),mine=link&&plan.plan(),fit=mine&&info.paths.find(p=>p.slug===mine.path)
 if(link){$('b',link).textContent=fit?'Your starting point: '+fit.title:'Not sure which one?';$('small',link).textContent=fit?'See your plan, or change your answers.':'Answer three quick questions to find your starting point.'}
 for(const p of info.paths){
  const c=$('[data-path-card="'+p.slug+'"]');if(!c)continue
  const s=standing(p)
  fill(c,s);$('i',$('.learn-meter',c)).style.width=100*(s.n+(s.final?1:0))/(p.steps.length+1)+'%';$('.learn-meter',c).hidden=!s.started
  $('small',c).textContent=s.earned?LEVELS[s.level]+' earned'+(s.level<TOP-1?'. Next: '+LEVELS[s.level+1]:''):s.started?s.n+' of '+p.steps.length+' steps done':'Earn the '+p.badge+' badge'
 }
}

// ---- Two fast choices after each game. The next one arrives with the reason for the last, so there's no Next button.
const css=`.ask{margin-top:18px;padding:18px 20px 20px;border:2px solid #c2e0ff;border-radius:18px;background:var(--mist)}p{min-height:24px;color:var(--signal);font-weight:600}p.no{color:#b4401f}h4{margin:2px 0 14px;font-size:clamp(20px,2.4vw,24px);line-height:1.28;letter-spacing:-.03em;font-weight:680;outline:0;text-wrap:balance}
.picks{display:grid;grid-template-columns:1fr 1fr;gap:12px}.picks button{min-height:66px;padding:12px 16px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:16px;background:var(--white);color:var(--ink);font-size:18px;line-height:1.25}.picks button:disabled{background:var(--blush);border-color:#b4401f;color:#b4401f}@media(hover:hover){.picks button:enabled:hover{border-color:var(--signal);background:var(--white)}}
@media(max-width:480px){.ask{padding:14px 14px 16px}.picks{gap:9px}.picks button{padding:10px;font-size:17px}}`
class Ask extends HTMLElement{
 start(list,done){
  const root=this.shadowRoot||shell(this,css);let box=root.querySelector('.ask')
  if(!box){box=document.createElement('div');box.className='ask';box.innerHTML='<p role="status"></p><h4 aria-level="3" tabindex="-1"></h4><div class="picks"></div>';root.append(box)}
  const p=$('p',box),h=$('h4',box),say=(t,bad)=>{p.textContent=t;p.classList.toggle('no',!!bad)}
  let at=0
  const ask=why=>{
   const [q,yes,no]=list[at];say(why);h.textContent=q
   $('.picks',box).replaceChildren(...shuffle([yes,no]).map(a=>{const b=document.createElement('button');b.type='button';b.textContent=a;b.onclick=()=>{
    if(a!==yes){b.disabled=true;return say('Tempting. '+list[at][3],true)}
    const reason=list[at][3];if(++at<list.length){ask(reason);h.focus({preventScroll:true})}else done(reason)
   };return b}))
  }
  ask('Two quick ones')
 }
}
if(info&&!customElements.get('quick-ask'))customElements.define('quick-ask',Ask)

// ---- One path
// Which file each step plays. The one in OWN was made for the paths, so it doesn't count on the crew pass.
const PLAY={'choose-captions':'asklist','accessible-events':'open','live-captions-setup':'relay','captioners-and-interpreters':'seats','rigging-plan':'points','big-show-power':'legs','wireless-frequency-plan':'plan-rf','media-servers':'blend','gain-structure':'stages','av-troubleshooting':'half','artist-riders':'rider','concert-speakers':'array','stage-monitors':'wedge','concert-lighting':'song','stage-effects':'clear','festival-changeovers':'swap','microphone-choice':'rounds','how-to-use-a-microphone':'mic',feedback:'feedback','wireless-microphones':'channel','how-to-mix-sound':'mix','first-day-on-a-crew':'coil','av-cables':'cables','load-in-and-load-out':'build','run-of-show':'rounds','show-calling':'show','pa-system':'cover','stage-plot':'marks','stage-lighting':'light',uplighting:'wash','led-vs-projection':'beam','color-temperature':'color','event-power':'circuit','event-wifi':'rounds','dmx-lighting':'dmx','projection-screen-size':'size','hdmi-vs-sdi':'rounds','no-signal':'wake','slide-size':'fit','confidence-monitor':'notes','video-switchers':'switch','conference-av':'plan','av-rfp':'plan','compare-av-quotes':'plan','conference-av-equipment-checklist':'plan','venue-walkthrough':'walk','breakout-rooms':'crew','cameras-for-live-events':'frame','live-stream-sound':'home','remote-speakers':'guest','record-an-event':'backup','live-streaming':'upload',captions:'words'},OWN=['circuit']
function path(p){
 const items=$$('.trail .stop'),bar=$('.learn-now'),go=$('.learn-go'),last=items.length-1
 const goTo=i=>{const el=items[i],trail=el.parentElement;trail.classList.add('jump');setTimeout(()=>trail.classList.remove('jump'),600);for(const x of items)$('details',x).open=x===el;requestAnimationFrame(()=>{el.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});$('summary',el).focus({preventScroll:true})})}
 // Each badge opens a picture for their profile
 let had
 const prize=on=>{
  const spot=$('#badge-pic');if(!on||had)return;had=true
  import('./me.js').then(async({me})=>{
   const {avatars,avatar}=await import('./avatars.js'),a=avatars.find(x=>x.earn===p.slug);if(!a||me.get().a===a.id)return
   $('span',spot).innerHTML=avatar(a.id,'night');$('small',spot).textContent=a.name;spot.hidden=false
   $('button',spot).onclick=()=>{if(!me.set({a:a.id,c:'night'}))return;$('b',spot).textContent='That’s your picture now';$('button',spot).hidden=true;$('a',spot).hidden=false;$('a',spot).focus({preventScroll:true})}
  }).catch(()=>{had=false})
 }
 const paint=()=>{
  const s=standing(p),next=s.steps.indexOf(false),at=next<0?last:next
  s.steps.forEach((on,i)=>{items[i].classList.toggle('done',on);items[i].classList.toggle('now',i===at)})
  items[last].classList.toggle('done',s.final);items[last].classList.toggle('now',next<0&&!s.final)
  $('i',bar).style.width=100*(s.n+(s.final?1:0))/items.length+'%'
  $('span',bar).textContent=s.earned?[,'You finished the path. Now try for Silver.','Silver! The tough show is open.','Gold! Now run the tough show with no wrong turns.','Platinum! '+s.hint+'.',LEVELS[TOP]+'. That’s the top level.'][s.level]:next<0?'One challenge left.':s.n?s.n+' of '+p.steps.length+' steps done':'About two minutes a step'
  go.textContent=s.earned?[,'Go for Silver','Go for Gold','Go for Platinum',s.open?'Play the encore':'Play it again','Play it again'][s.level]:next<0?'Play '+p.final:s.started?'Continue':'Start playing';go.dataset.at=at;go.href='#'+items[at].id
  const b=$('.learn-badge');b.classList.toggle('earned',s.earned);fill(b,s);$('.badge-do').hidden=!s.earned;$('small',b).textContent=s.earned?LEVELS[s.level]+' earned':s.final?'Finish every step to earn it':s.n?s.n+' of '+p.steps.length+' pieces filled':'Each step fills in a piece'
  // The list shows how to earn the next level. The one after Platinum joins it once someone has Platinum.
  $$('.levels li').forEach((x,i)=>{
   x.classList.toggle('on',i<s.level);x.hidden=i+1===TOP&&s.level<TOP-1;if(x.hidden)return
   $('b',x).textContent=LEVELS[i+1]
   $('span',x).textContent=i+1===TOP?s.level===TOP?'Play the encore with no wrong turns.':s.hint+'.':i<=s.level?['Finish the path.','Run '+p.final+' with no wrong turns.','Beat the tough show.','Beat the tough show with no wrong turns.'][i]:'Opens after '+LEVELS[i]+'.'
  })
  $('#badge-save').hidden=!s.earned;prize(s.earned)
  $('#path-save').hidden=s.earned||!s.n
  return s
 }
 // The step scrolls on to the next one, so the badge comes to the reader for a moment with its new piece.
 let pop,gone,told=false
 const reveal=(i,was)=>{
  const s=standing(p),r=career();clearTimeout(gone);pop?.remove()
  pop=document.createElement('div');pop.className='badge-pop off';pop.setAttribute('role','status');pop.innerHTML='<span></span><span><b></b><small></small></span>'
  pop.firstChild.append($('.learn-badge svg').cloneNode(true));fill(pop,s);$$('.rim',pop)[i]?.classList.add('new')
  if(r.at>was){const up=document.createElement('span');up.className='new-rank';up.innerHTML=emblem(r.at);pop.append(up)}
  // A guest hears once per visit that this is saved here only.
  const guest=!document.documentElement.dataset.account&&!told;told=true
  if(guest){const b=document.createElement('button');b.type='button';b.textContent='Save it free';b.setAttribute('aria-haspopup','dialog');b.onclick=()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:$('summary',items[+go.dataset.at])}));pop.append(b);pop.classList.add('offer')}
  document.body.append(pop);requestAnimationFrame(()=>{pop.classList.remove('off');$('b',pop).textContent=r.at>was?'New rank: '+r.name:s.n+' of '+p.steps.length+' pieces';$('small',pop).textContent=s.earned?'Your '+p.badge+' badge is complete':s.n===p.steps.length?'One challenge left':p.badge+' badge'})
  gone=setTimeout(leave,guest?7000:3200)
 }
 const leave=()=>{const x=pop;if(x.matches(':hover,:focus-within'))return void(gone=setTimeout(leave,1500));x.classList.add('off');setTimeout(()=>x.remove(),400)}
 // A new metal: the badge itself comes up, not only its name.
 const shine=level=>{
  clearTimeout(gone);pop?.remove();pop=document.createElement('div');pop.className='badge-pop metal off';pop.setAttribute('role','status');pop.innerHTML='<span></span><span><b></b><small></small></span>'
  pop.firstChild.append($('.learn-badge svg').cloneNode(true));document.body.append(pop)
  requestAnimationFrame(()=>{pop.classList.remove('off');$('b',pop).textContent=LEVELS[level];$('small',pop).textContent=p.badge+' badge'});gone=setTimeout(leave,4200)
 }
 // One game at a time. It loads when its step opens, and closes when another step takes over.
 let live=-1
 async function open(i){
  if(live===i)return
  if(live>=0){const old=items[live];$('.stop-play',old).replaceChildren();$('quick-ask',old)?.setAttribute('hidden','')}
  live=i;const el=items[i],place=$('.stop-play',el)
  const spot=document.createElement('av-play');spot.dataset.path=''
  spot.setAttribute('role','group');spot.setAttribute('aria-label',$('h2',el).textContent);place.replaceChildren(spot)
  try{
   if(i===last){
    const m=await import('./play-final.js');if(live!==i)return
    spot.dataset.ready='yes';return m.mount(spot,p.slug,(slips,mode)=>{
     const had=standing(p).level
     if(mode===2){if(!slips)crown('path/'+p.slug);else if(had<TOP){paint();return [LEVELS[TOP]+' takes no wrong turns.','Try again']}}
     else{learn.add(p.slug+'/final');if(mode){learn.add(p.slug+'/gold');if(!slips)learn.add(p.slug+'/flawless')}else if(!slips)learn.add(p.slug+'/clean')}
     const l=paint().level;settle().catch(()=>{});if(l>had)shine(l);return l?['You earned the '+p.badge+' badge in '+LEVELS[l]+'. '+[,'Run it with no wrong turns for Silver.','Beat the tough show for Gold.','Beat it with no wrong turns for Platinum.',LEVELS[TOP]+' opens in a week.','That’s the top level.'][l],[,'Go for Silver','Go for Gold','Go for Platinum','Play again','Play again'][l]]:['Finish the other steps to earn your badge.','Play again']
    },()=>{const s=standing(p);return s.open||s.level===TOP?2:s.level>1?1:0})
   }
   const slug=p.steps[i],file=PLAY[slug],m=await import('./play-'+file+'.js');if(live!==i)return
   playAs(slug,!OWN.includes(file));m.mount(spot,null,slug);spot.dataset.ready='yes'
   // They've played this one before, so the quick choices are ready too.
   if(crew.list().includes(slug)||standing(p).steps[i])choices(i)
  }catch{if(live===i){live=-1;place.textContent='This game couldn’t load. Refresh the page to try again.'}}
 }
 function choices(i,show){
  const ask=$('quick-ask',items[i]);if(!ask.hidden)return
  ask.hidden=false;ask.start(info.questions[p.steps[i]],()=>{const was=career().at,had=learn.has(p.slug+'/'+p.steps[i]);learn.add(p.slug+'/'+p.steps[i]);if(!had)reveal(i,was);settle().catch(()=>{});const s=paint(),next=s.steps.indexOf(false);goTo(next<0?last:next)})
  if(show)ask.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'nearest'})
 }
 addEventListener('uav-solved',e=>{if(live>=0&&e.detail===p.steps[live])choices(live,true)})
 items.forEach((el,i)=>$('details',el).addEventListener('toggle',e=>{if(!e.target.open)return;items.forEach((x,j)=>{if(j!==i)$('details',x).open=false});open(i)}))
 const send=$('[data-badge-share]');send.onclick=()=>share(send,{url:location.pathname,text:'I earned the '+p.badge+' badge in '+LEVELS[standing(p).level]+' on Understand AV.'})
 const keep=$('[data-badge-pic]');keep.onclick=async()=>{
  const say=t=>{keep.textContent=t;setTimeout(()=>keep.textContent='Save picture',2600)}
  try{const [{save},{me}]=await Promise.all([import('./badge-picture.js'),import('./me.js')]);if(await save($('.learn-badge svg'),{badge:p.badge,level:LEVELS[standing(p).level],can:p.can,name:me.get().n})==='saved')say('Picture saved')}catch{say('Couldn’t make the picture')}
 }
 go.onclick=e=>{e.preventDefault();goTo(+go.dataset.at)}
 const s=paint(),want=items.findIndex(x=>'#'+x.id===location.hash),first=want>=0?want:+go.dataset.at
 items.forEach((x,i)=>{$('details',x).open=i===first});open(first)
 for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,()=>paint())
}
if(info){
 if(info.questions)path(info.paths[0])
 else{cards();for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,cards)}
}
