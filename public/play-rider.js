// Check the Rider: what the artist asks for beside what the venue has. Find the lines that need a phone call.
import {game,steps} from './play-kit.js'
const ROUNDS=[
 ['The Night Owls','A five-piece band in a small club',[
  ['Stage','24 feet wide','24 feet wide'],
  ['Mixer','16 channels','24 channels'],
  ['Monitors','4 different mixes','2 different mixes','Four people want their own sound, and you can make two. Ask who can share.'],
  ['Drum kit','Venue provides it','We don’t have one','Nobody is bringing drums. That’s good to know today.'],
  ['Sound check','4:00 p.m.','The building opens at 5:00','They’d be standing in the parking lot. Agree on a new time.'],
  ['Vocal mic','Artist brings it','Okay'],
  ['Parking','One van','Two spaces']]],
 ['Neon Harbor','The headliner on a festival’s indoor stage',[
  ['Height','18 feet, clear','20 feet, clear'],
  ['Haze','During the whole set','Smoke alarms stay on','Haze can set off an alarm. The venue and the fire department have to agree on a plan first.'],
  ['Inputs','32','32'],
  ['Drum riser','8 by 8 feet, on wheels','8 by 8 feet, with locks'],
  ['Flames','In the last song','Not allowed in this building','Tell them today, so they can plan a different ending.'],
  ['Power','200 amps, stage left','100 amps, stage left','That’s half of what they need. A qualified electrician has to plan it with them.'],
  ['Towels','8','12']]]]
export function mount(host){
 const ui=game(host,{title:'Check the Rider',intro:'Compare what the artist needs with what the venue has. Tap the three lines that need a phone call.',
  style:`.say{margin:0 0 14px}.paper{border:2px solid var(--line);border-radius:18px;background:var(--white);overflow:hidden}.cap{padding:14px 18px;background:var(--signal);color:var(--white);font-size:15px;line-height:1.35}.cap b{display:block;font-size:21px;letter-spacing:-.025em}
.cols,.lines button{display:grid;grid-template-columns:130px 1fr 1fr 34px;gap:14px;align-items:center;text-align:left}.cols{padding:10px 18px;font-size:14px;font-weight:600;color:var(--slate);background:var(--mist)}.lines button{width:100%;min-height:56px;padding:9px 18px;border:0;border-top:1px solid var(--line);border-radius:0;color:var(--ink);font-weight:500;font-size:17px;line-height:1.3}.lines b{font-weight:650}.lines button:active:enabled{scale:1}.lines i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;font-style:normal;font-size:17px;font-weight:700}
.lines .call{background:#fff6db;color:var(--ink)}.lines .call i{background:#ffc928}.lines .fine{background:var(--white);color:var(--slate)}.lines .fine i{background:var(--mist);color:var(--signal)}.cols+.lines button:focus-visible{outline-offset:-4px}
@media(max-width:600px){.cols{display:none}.lines button{grid-template-columns:1fr 1fr 28px;gap:2px 10px;padding:9px 12px 10px 14px;font-size:16px}.lines b{grid-column:1/3;font-size:14px;color:var(--slate)}.lines i{grid-area:1/3/3/4;width:28px;height:28px}.lines span::before{content:attr(data-h);display:none}}`,
  html:'<div class="steps"></div><div class="paper"><div class="cap"><b></b><span></span></div><div class="cols"><span>Line</span><span>The artist needs</span><span>The venue has</span></div><div class="lines"></div></div><button type="button" class="main next" hidden>Next rider</button>'})
 const {$,$$,say}=ui;$('.paper').before($('.say'));let at=0,found=0,total=0
 const all=ROUNDS.reduce((n,r)=>n+r[2].filter(l=>l[3]).length,0)
 const open=()=>{
  const [who,what,lines]=ROUNDS[at];found=0;$('.next').hidden=true;$('.cap b').textContent=who;$('.cap span').textContent=what+'. Their list is first, and yours is beside it.';steps($('.steps'),Array(total).fill('ok'),all,total+' of '+all+' found');say('Which three lines don’t match?','More than they asked for is fine. Less isn’t.')
  $('.lines').replaceChildren(...lines.map(([name,need,have,why])=>{const b=document.createElement('button');b.type='button';b.innerHTML='<b></b><span></span><span></span><i aria-hidden="true"></i>';b.children[0].textContent=name;b.children[1].textContent=need;b.children[2].textContent=have;b.setAttribute('aria-label',name+'. The artist needs: '+need+'. The venue has: '+have+'.')
   b.onclick=()=>{
    if(b.className)return;b.className=why?'call':'fine';b.lastChild.textContent=why?'!':'✓';b.disabled=true
    if(!why)return say(name+' is fine','They asked for “'+need+',” and you have it covered.')
    found++;total++;steps($('.steps'),Array(total).fill('ok'),all,total+' of '+all+' found')
    if(found<3)return say(name+': good catch',why)
    $$('.lines button').forEach(x=>{if(!x.className){x.className='fine';x.lastChild.textContent='✓'}x.disabled=true});at++
    const last=at===ROUNDS.length;say(name+': good catch',why);$('.next').textContent=last?'Play again':'Next rider';$('.next').hidden=false;$('.next').focus({preventScroll:true})
    if(last)ui.win('No surprises on show day.','Six problems found while there was still time to fix them.')
   };return b}))
 }
 $('.next').onclick=()=>{if(at===ROUNDS.length){at=total=0;ui.unwin()}open();$('.lines button').focus({preventScroll:true})}
 open()
}
