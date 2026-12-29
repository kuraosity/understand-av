// What a win adds up to. After a solved tool or a topic quiz, this shows the topic's medal and the rank, and marks anything newly earned.
import {career,lists,medal,settle} from './progress.js'
import {LEVELS,PIECES,medalPieces,paintMedal} from './levels.js'
import {emblem} from './rank-art.js'
// These sit inside the tools, which can't see the site's styles.
export const css=`.gains{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 26px;margin:0;padding:12px 20px 14px 14px;border-radius:16px;background:var(--white);color:var(--ink);font-size:16px;line-height:1.35;text-align:left}
.gain{display:flex;align-items:center;gap:14px;min-width:0}.gain>svg,.gain>span:first-child svg{display:block;flex:none;width:76px;height:auto;overflow:visible}.gain>span:last-child{flex:1;min-width:0}.gain b{display:block;font-size:18px;letter-spacing:-.02em}.gain small{display:block;font-size:15px;color:var(--slate)}.gain i{display:block;height:8px;margin-top:8px;overflow:hidden;border-radius:9px;background:#c2e0ff}.gain i i{height:100%;margin:0;background:var(--signal)}
.gain.new b{color:var(--signal)}.gains a{grid-column:1/-1;justify-self:end;padding:4px 0;color:var(--signal);font-size:15px;font-weight:600;text-underline-offset:.2em}
[data-level="1"]{--metal:var(--bronze);--fold:var(--bronze-fold)}[data-level="2"]{--metal:var(--silver);--fold:var(--silver-fold)}[data-level="3"]{--metal:var(--gold);--fold:var(--gold-fold)}[data-level="4"]{--metal:var(--platinum);--fold:var(--platinum-fold)}[data-level="5"]{--metal:var(--last);--fold:var(--last-fold)}
.medal :is(.track,.got){fill:none;stroke:#c2e0ff;stroke-width:6;transform:rotate(-90deg);transform-origin:50px 45px}.medal .got{stroke:var(--signal)}.medal .disc{fill:#7488a6}.medal .shine{fill:var(--white);opacity:.1}.medal .line{fill:none;stroke:var(--white);opacity:.4}.medal .pic{fill:none;stroke:var(--white);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.medal:not(.lit) .band{fill:var(--white);stroke:#7488a6}.medal:not(.lit) .fold{fill:#c2e0ff}.medal:not(.lit) text{fill:var(--ink)}
.medal.lit .disc{fill:var(--metal)}.medal.lit .got{stroke:var(--fold)}.medal.lit .shine{opacity:.35}.medal.lit :is(.pic,.line){stroke:var(--ink)}.medal.lit .band{fill:var(--band,var(--metal))}.medal.lit .fold{fill:var(--fold)}.medal.lit text{fill:var(--ink)}.medal[data-level="5"] .disc{fill:#0a1a40}.medal[data-level="5"] :is(.pic,.line){stroke:var(--white)}
@media(max-width:620px){.gains{grid-template-columns:minmax(0,1fr);gap:8px;padding:12px 14px}.gain>svg,.gain>span:first-child svg{width:64px}}
@media(prefers-reduced-motion:no-preference){.gain.new svg{animation:gain .6s .3s cubic-bezier(.2,1.6,.4,1) both}@keyframes gain{from{transform:scale(.6) rotate(-14deg)}}}`
const row=(art,name,note,part,fresh)=>'<div class="gain'+(fresh?' new':'')+'">'+art+'<span><b>'+name+'</b><small>'+note+'</small><i aria-hidden="true"><i style="width:'+Math.round(100*part)+'%"></i></i></span></div>'
// The tool's guide, or the quiz's topic, picks the medal. Returns null if the numbers can't load, and the win still shows without them.
export async function gains(of){
 try{
  const all=await lists(),topic=all.topics.find(t=>t.key===of||t.guides.includes(of)),fresh=await settle(),r=career(),box=document.createElement('div'),up=fresh.includes('rank')&&r.at>0
  box.className='gains'
  let html=''
  if(topic){const m=medal(topic),is=fresh.includes('medal/'+topic.key);html=row(topic.art,is?'You earned '+LEVELS[m.level]+': '+topic.label+' badge':(m.level?LEVELS[m.level]+' ':'')+topic.label+' badge',m.hint||'That’s the top level.',medalPieces(m.n,m.score)/PIECES,is)}
  box.innerHTML=html+row('<span>'+emblem(r.at)+'</span>',up?'New rank: '+r.name:r.name,r.next?r.left+' more to '+r.next:'That’s the top rank.',r.next?r.into/r.need:1,up)+'<a href="/badges/">See all your badges</a>'
  if(topic){const m=medal(topic);paintMedal(box.querySelector('.medal'),medalPieces(m.n,m.score),m.level)}
  return box
 }catch{return null}
}
