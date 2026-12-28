// My Games on My Profile: what each game has saved. The games keep these numbers; this page only reads them.
const COURSES=[['patch-bay','Patch Bay'],['white-balance','White Balance'],['dry-run','Dry Run'],['wavelength','Wavelength']]
const SHOWS=['Convention Hotel','Summer Festival','TV Studio','Stadium Show']
const MODES=[['classic','4 Player'],['giant4','Giant 4'],['giant8','Giant 8'],['duos','2v2'],['squads','4v4']]
const LEVELS=['School Gym','Beach Wedding','Desert Festival','Snowy Lodge','City Rooftop','Moon Base','Candy Land','Jungle Temple','Haunted Mansion','Coral Reef','Volcano','Cloud Castle']
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
const n=x=>Math.max(0,Math.round(Number(x))||0),say=x=>n(x).toLocaleString('en-US'),size=x=>Array.isArray(x)?x.length:0
function golf(){
 const books=COURSES.map(([id,name])=>{const b=read('av-golf:'+id),scores=Object.values(b.best||{}).map(n).filter(Boolean),r=b.bestRound;return {name,scores,round:r&&n(r.holes)>=18?n(r.strokes):0}})
 const all=books.flatMap(b=>b.scores);if(!all.length)return
 return {top:[[all.length,'Holes played','of 72'],[all.filter(s=>s===1).length,'Holes in one'],[books.filter(b=>b.scores.length>=18).length,'Courses done','of 4'],[(all.reduce((t,x)=>t+x,0)/all.length).toFixed(1),'Average','per hole']],
  head:['Course','Holes','Best round'],rows:books.map(b=>[b.name,b.scores.length+' of 18',b.round?b.round+' strokes':'–'])}
}
function gaff(){
 const g=read('uav.gaff.v1'),shows=[].concat(g.shows||[]),runs=shows.reduce((t,s)=>t+n(s?.runs),0),best=Math.max(0,...shows.map(s=>n(s?.best)));if(!runs&&!best)return
 return {top:[[say(best),'Best roll','ft'],[say(runs),'Rolls'],[shows.filter(s=>s?.won).length,'Shows finished','of 4'],[size(g.notes),'AV Notes found']],
  head:['Show','Rolls','Best roll'],rows:SHOWS.map((name,i)=>[name,say(shows[i]?.runs),n(shows[i]?.best)?say(shows[i].best)+' ft':'–'])}
}
function rug(){
 const r=read('uav.rugroll.v1');if(!n(r.n))return
 return {top:[[say(r.wins),'Wins'],[say(r.n),'Rounds'],[say(r.topStreak),'Best win streak'],[size(r.met),'Creatures met']],
  head:['Mode','Won','Most rug'],rows:MODES.map(([k,name])=>{const m=r.modes?.[k]||{};return [name,say(m.w)+' of '+say(m.n),n(m.n)?n(m.best)+'%':'–']})}
}
function truck(){
 const t=read('uav.truckpack.v1');if(!n(t.runs))return
 const stars=LEVELS.map((_,i)=>[].concat(t.stars?.[i]||[]).filter(Boolean).length)
 return {top:[[stars.filter(Boolean).length,'Levels beaten','of 12'],[stars.reduce((a,b)=>a+b,0),'Stars','of 36'],[say(t.tally?.flips),'Flips'],[say(t.tally?.perfect),'Perfect landings']],
  head:['Level','Stars'],rows:LEVELS.map((name,i)=>[name,stars[i]?stars[i]+' of 3':'–'])}
}
const VENUES=[['ballroom','Hotel'],['theater','Theater'],['expo','Expo Hall'],['studio','TV Studio'],['festival','Festival'],['arena','Arena']]
function flip(){
 const f=read('uav.roomflip.v1');if(!n(f.n))return
 const all=Object.entries(f.levels||{}).map(([id,l])=>[id,l||{}]),at=v=>all.filter(([id])=>!v||id.startsWith(v+'-')).map(x=>x[1]),stars=v=>at(v).reduce((t,l)=>t+n(l.stars),0),beat=v=>at(v).filter(l=>n(l.w)).length
 return {top:[[beat(),'Levels beaten','of 60'],[stars(),'Stars','of 180'],[say(f.wins),'Wins'],[say(f.topStreak),'Best win streak']],
  head:['Venue','Beaten','Stars'],rows:VENUES.map(([id,name])=>[name,beat(id)+' of 10',stars(id)+' of 30'])}
}
const el=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e}
export function paintGames(){
 for(const [key,get] of Object.entries({golf,gaff,rug,truck,flip})){
  const card=document.querySelector('[data-played='+key+']'),s=get();card.classList.toggle('new',!s)
  card.querySelector('.mg-none').hidden=!!s;card.querySelector('.mg-top').hidden=card.querySelector('details').hidden=!s;const go=card.querySelector('.mg-play');go.textContent=s?'Keep playing':'Play';go.setAttribute('aria-label',go.textContent+' '+card.querySelector('h3').textContent)
  if(!s)continue
  card.querySelector('.mg-top').replaceChildren(...s.top.map(([num,name,unit])=>{const d=el('div'),v=el('dd',num);if(unit)v.append(' ',el('small',unit));d.append(el('dt',name),v);return d}))
  const tr=(cells,tag)=>{const row=el('tr');row.append(...cells.map((c,i)=>{const e=el(i&&tag==='td'?'td':'th',c);if(e.tagName==='TH')e.scope=tag==='td'?'row':'col';return e}));return row}
  const head=el('thead'),body=el('tbody');head.append(tr(s.head,'th'));body.append(...s.rows.map(r=>tr(r,'td')));card.querySelector('table').replaceChildren(head,body)
 }
}
