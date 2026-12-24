// Stop the Squeal: a room seen from above. Work out why the mic rings, then watch the fix.
import {rounds} from './play-rounds.js'
// Picture notes for each round: mics are [x, y]. from is the speaker that feeds the mic, and to is the mic it reaches.
// After the answer, move carries the mic to a new place, mute lists the mics to close, and calm quiets a speaker.
const L=[70,104],R=[410,104],M=[240,98]
const ROUNDS=[
 ['The host walks to the front row and the mic starts to ring.','Bring the mic back behind the speakers',['Turn the speakers up','Point the mic at a speaker'],'The main speakers belong in front of the mic, pointed away from it.',{mics:[[196,150]],from:L,move:[[240,58]]}],
 ['One person is talking. All five panel mics are open, and the room is close to ringing.','Mute the mics nobody is using',['Turn all five up','Add a sixth mic'],'Every open mic adds to the problem. Open each one when it’s needed.',{mics:[[240,58],[140,58],[190,58],[290,58],[340,58]],from:R,to:4,mute:[1,2,3,4]}],
 ['You pulled the main speakers down, but the ringing goes on.','Turn the mic down in the stage monitor',['Pull the main speakers down again','Open another mic'],'The stage monitor has its own feed, so the main fader may not touch it.',{mics:[[240,48]],from:M,wedge:1,down:1,calm:1}],
 ['A runner takes the audience mic past the left speaker and it squeals.','Send the runner down the center aisle',['Walk the same way, faster','Turn the audience mic up'],'The center aisle keeps the mic away from both speakers. Walk the route in rehearsal.',{mics:[[66,168]],from:L,move:[[240,190]]}],
 ['You’re setting the lectern mic. Which spot is least likely to ring?','Spot B',['Spot A','Spot C'],'Spot B is behind the main speakers. A and C sit right in front of one.',{mics:[],spots:[[84,168],[240,56],[392,172]],move:[[240,56]]}],
 ['A mic starts to ring in the middle of a talk. What do you do first?','Turn that mic down',['Start adjusting the EQ','Move the speakers'],'Stop the ring first. Then find out why it started.',{mics:[[128,58]],from:L,calm:1}],
 ['The mic is far from the talker’s mark, so you keep turning it up. Now it rings.','Move the mic closer to the mouth',['Turn it up a little more','Add a second speaker'],'Up close, the voice is louder at the mic, so the system can come down.',{mics:[[240,88]],from:R,mark:[240,36],move:[[240,54]]}],
 ['Placement is good and the spare mics are muted. One note still rings a little.','Cut that one narrow band with EQ',['Turn every band down','Boost the other bands'],'EQ comes last. A small, narrow cut leaves the rest of the voice alone.',{mics:[[240,58]],from:L,calm:1}],
 ['Which spot is best for the audience question mic?','Spot B',['Spot A','Spot C'],'The center aisle is the farthest spot from both speakers. Test it before doors open.',{mics:[],spots:[[64,150],[240,206],[416,150]],move:[[240,206]]}]]
const seats=[180,206,232].map(y=>[100,122,144,166,188,276,298,320,342,364].map(x=>'<rect x="'+x+'" y="'+y+'" width="15" height="13" rx="4"/>').join('')).join('')
const box=([x,y],w=30,h=24)=>'<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="5" fill="#1255a8"/><path d="M'+(x-w/2+6)+' '+(y+h/2-5)+'h'+(w-12)+'" stroke="#8fd0ff" stroke-width="3" stroke-linecap="round"/>'
const pic='<figure class="pic"><svg viewBox="0 0 480 262" role="img" aria-label="A room from above: a stage with a speaker on each side, facing rows of seats"><rect width="480" height="262" fill="#ffffff"/><rect x="96" y="12" width="288" height="104" rx="8" fill="#eff7ff" stroke="#56a9e8" stroke-width="2"/><g class="tags"><text x="108" y="106">Stage</text><text x="240" y="256">Aisle</text></g><rect x="176" y="17" width="128" height="7" rx="3" fill="#1b2430"/><g fill="#d8e3ee">'+seats+'</g><g class="mains"><path class="cone" d="M60 116L6 262H190L82 116zM420 116L474 262H290L398 116z" fill="#8fd0ff"/>'+box(L)+box(R)+'</g><g class="wedge"><path class="cone" d="M226 88L190 26H290L254 88z" fill="#8fd0ff"/>'+box(M,38,18)+'</g><g class="live"></g></svg><figcaption><span><i class="s"></i>Speaker</span><span><i class="m"></i>Open mic</span><span><i class="r"></i>Feedback</span></figcaption></figure>'
const mic=([x,y],i)=>'<g class="mic" style="transform:translate('+x+'px,'+y+'px)" data-i="'+i+'"><circle r="9" fill="#ffffff" stroke="#1b2430" stroke-width="3"/><circle class="core" r="4"/></g>'
// A curve from the speaker face to the mic.
const path=([a,b],[x,y])=>{const side=a<240?-1:1,mid=a===240?[a+34,(b+y)/2]:[(a+x)/2,Math.max(b,y)+44];return 'M'+a+' '+(b+(a===240?-10:14))+'Q'+mid+' '+(x+(a===240?9:side*8))+' '+(y+(a===240?4:9))}
const draw=(ui,r,done)=>{
 const p=r[4],live=ui.$('.live'),svg=ui.$('.pic svg')
 svg.classList.toggle('mon',!!p.wedge);svg.classList.toggle('down',!!p.down);svg.classList.toggle('calm',done&&!!p.calm)
 if(!done){
  const to=p.mics[p.to||0]
  live.innerHTML=(p.mark?'<circle cx="'+p.mark[0]+'" cy="'+p.mark[1]+'" r="8" fill="none" stroke="#7c8ea1" stroke-width="2" stroke-dasharray="4 3"/>':'')+(p.from?'<path class="loop" d="'+path(p.from,to)+'"/><g class="rings" style="transform:translate('+to[0]+'px,'+to[1]+'px)"><circle r="16"/><circle r="24"/></g>':'')+p.mics.map(mic).join('')+(p.spots||[]).map(([x,y],i)=>'<g class="spot" data-i="'+i+'"><circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+6.5)+'">'+'ABC'[i]+'</text></g>').join('')
  return
 }
 live.classList.remove('off');live.querySelectorAll('.loop,.rings').forEach(x=>x.classList.add('gone'))
 live.querySelectorAll('.spot').forEach((x,i)=>x.classList.add('ABC'[i]===r[1].slice(-1)?'best':'gone'))
 if(p.move&&!p.spots)live.querySelector('.mic').style.transform='translate('+p.move[0][0]+'px,'+p.move[0][1]+'px)'
 for(const i of p.mute||[])live.querySelector('.mic[data-i="'+i+'"]').classList.add('shut')
}
export const mount=host=>rounds(host,()=>({title:'Stop the Squeal',kick:'Picture quiz',total:6,plain:true,rounds:ROUNDS,scene:pic,draw,win:'The room is quiet.',
 intro:'Look down at the room and find what makes the mic ring. Six quick calls, and the picture shows each fix.',
 style:`.pic{margin:0 0 18px}.pic svg{display:block;width:100%;border:1px solid var(--line);border-radius:12px}figcaption{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:9px;font-size:14px;color:var(--slate)}figcaption span{display:flex;gap:7px;align-items:center}figcaption i{width:15px;height:12px;border-radius:3px;background:var(--signal)}figcaption .m{width:14px;height:14px;border:3px solid var(--ink);border-radius:50%;background:var(--signal)}figcaption .r{width:20px;height:0;border-radius:0;border-top:3px dashed #b4401f;background:none}
.cone{opacity:.42;transition:opacity .5s}.down .mains .cone,.calm .cone{opacity:.14}.wedge{display:none}.mon .wedge{display:block}.mic{transition:transform .9s cubic-bezier(.4,0,.2,1)}.core{fill:#1255a8;transition:fill .3s}.shut{opacity:.38}.shut .core{fill:#ffffff}
.loop{fill:none;stroke:#b4401f;stroke-width:3.5;stroke-linecap:round;stroke-dasharray:7 8;animation:run .7s linear infinite;transition:opacity .4s}.rings circle{fill:none;stroke:#b4401f;stroke-width:2.5;animation:beat 1s ease-in-out infinite}.rings circle+circle{opacity:.5;animation-delay:.2s}.rings{transition:opacity .4s}.gone{opacity:0}
.tags text{font:600 15px Inter,Arial,sans-serif;fill:var(--slate)}.tags text+text{text-anchor:middle}.spot circle{fill:var(--white);stroke:var(--signal);stroke-width:3}.spot text{font:700 19px Inter,Arial,sans-serif;text-anchor:middle;fill:var(--signal)}.spot{transition:opacity .4s}.spot.gone{opacity:.3}.best circle{fill:var(--signal)}.best text{fill:var(--white)}
@keyframes run{to{stroke-dashoffset:-15}}@keyframes beat{50%{opacity:.15}}.q{min-height:4.2em}.picks{grid-template-columns:1fr}.picks button{min-height:52px;text-align:left}
@media(min-width:760px){.card{display:grid;grid-template-columns:1.15fr 1fr;gap:26px;align-items:center}.pic{margin:0}}`}))
