/* Site search. It runs on the visitor's device. No tracking, no external APIs. */
(()=>{
 let recordsPromise
 const normalize=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'')
 const spaced=s=>' '+normalize(s).replace(/[^a-z0-9]+/g,' ').trim()+' '
 // Short forms and trade names, turned into the words the site uses.
 const same=[[/\b(?:lavs?|lapels?|lavaliers?)\b/g,'lavalier'],[/\bros\b/g,'run of show'],[/\bp\.?a\.?\b/g,'pa'],[/\bbeamers?\b/g,'projector'],[/\bvideo walls?\b/g,'led wall'],[/\ba\/v\b/g,'av'],[/\bmics?\b/g,'microphone'],[/\bfoh\b/g,'front of house'],[/\brfps?\b/g,'request for proposal'],[/\bwi-?fi\b/g,'wifi'],[/\b(?:powerpoint|ppt)s?\b/g,'slides'],[/\bq ?& ?a\b/g,'questions'],[/\btech(?:s|ie|ies)?\b/g,'technician']]
 // Small words that say nothing about the topic, so a whole question works.
 const small=new Set('a an and any are be can could did do does for from get gets getting go goes had has have how i if in into is it its keep keeps make makes me mine more my need no not of on or our out should so some that the their them there these they thing this to too up us use using want was we what whats when where which who whos why will with without would you your'.split(' '))
 const stem=w=>w.length>4?w.replace(/(?:ings?|ed|es|s)$/,m=>w.length-m.length>2?'':m):w
 function tokens(input){
  let q=normalize(input)
  for(const [from,to] of same)q=q.replace(from,to)
  const all=[...new Set(q.replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean))],kept=all.filter(t=>!small.has(t))
  return {list:(kept.length?kept:all).map(stem),phrase:(kept.length?kept:all).join(' ')}
 }
 const prepared=new WeakMap()
 const fields=p=>{let f=prepared.get(p);if(!f)prepared.set(p,f={title:spaced(p.title),also:spaced(p.also),desc:spaced(p.desc),label:spaced(p.label),body:spaced(p.body)});return f}
 // A word counts when something starts with it. Titles count most, then plain-language words, then the text.
 function rank(records,input){
  const {list,phrase}=tokens(input)
  if(!list.length)return []
  let most=0
  const found=records.map((p,i)=>{
   const f=fields(p);let score=0,hits=0
   for(const t of list){
    const at=' '+t,whole=at+' ';let w=0
    if(f.title.includes(at))w+=f.title.includes(whole)||f.title.includes(at+'s ')?14:9
    if(f.also.includes(at))w+=10
    if(f.desc.includes(at))w+=4
    if(f.label.includes(at))w+=2
    const n=f.body.split(at).length-1
    if(n)w+=Math.min(4,.6+Math.log2(n))
    if(w){hits++;score+=w}
   }
   if(phrase.includes(' ')&&f.title.includes(phrase))score+=16
   if(f.title.trim()===phrase)score+=20
   if(f.also.includes(' '+phrase+' '))score+=12
   most=Math.max(most,hits)
   return {p,i,score,hits}
  })
  // Every word must match. If nothing has them all, show the closest instead.
  const near=most<list.length
  const good=found.filter(x=>x.hits&&x.hits===most&&(!near||x.score>=9)).sort((a,b)=>b.score-a.score||a.i-b.i)
  // Leave out pages that only mention the words in passing when others are clearly about them.
  return good.filter((x,i)=>i<5||x.score>=good[0].score*.2).map(x=>Object.assign(x.p,{score:x.score}))
 }
 window.uavRank=rank
 // The single-file offline edition carries its own copy of the list.
 const offline=()=>window.UAV_PREVIEW_INDEX
 const to=href=>offline()&&!href.includes('.')?'#'+href:href
 function getRecords(){
  if(offline())return Promise.resolve(offline())
  if(!recordsPromise)recordsPromise=fetch('/search-index.json').then(r=>{if(!r.ok)throw Error('Search unavailable');return r.json()}).catch(e=>{recordsPromise=null;throw e})
  return recordsPromise
 }
 const el=(tag,cls,...kids)=>{const n=document.createElement(tag);if(cls)n.className=cls;n.append(...kids);return n}
 const KINDS={guide:['Guides',4],tool:['Tools',3],file:['Downloads',3],term:['Glossary',3],page:['Pages',3]}
 const row=p=>{
  const a=el('a','hit',el('b','',p.title),el('span','',p.desc))
  a.href=to(p.href)
  if(p.k==='file'){a.setAttribute('download',p.href.slice(1));a.append(el('i','','Download '+p.label))}
  else a.append(el('i','',p.label))
  return a
 }
 const TRY=['Mic squeal','Screen size','Stage plot','DI box','Run of show','LED wall']
 const PAGES=[['/guides/what-is-av/','New to AV? Start here'],['/articles/','All guides'],['/tools/','Tools'],['/quiz/','Quiz'],['/downloads/','Downloads'],['/guides/av-glossary/','Glossary']]
 const links=list=>el('div','search-links',...list.map(([href,name])=>{const a=el('a','',name);a.href=to(href);return a}))
 const ideas=input=>el('div','search-try',...TRY.map(t=>{const b=el('button','',t);b.type='button';b.onclick=()=>{input.value=t;input.focus();render(input.closest('dialog'))};return b}))
 let sequence=0
 async function render(dialog){
  const current=++sequence
  const status=dialog.querySelector('[data-search-status]'),box=dialog.querySelector('[data-search-results]'),input=dialog.querySelector('input[type=search]'),query=input.value.trim()
  if(!query){
   status.textContent=''
   box.replaceChildren(el('h2','','Try One of These'),ideas(input),el('h2','','Go To'),links(PAGES))
   getRecords().catch(()=>{});return
  }
  let records
  try{records=await getRecords()}
  catch{
   if(current!==sequence)return
   status.textContent='Search is temporarily unavailable.'
   box.replaceChildren(el('p','search-none','Search is taking a break. These pages still work.'),links(PAGES));return
  }
  if(current!==sequence||!dialog.open)return
  const hits=rank(records,query)
  box.scrollTop=0
  if(!hits.length){
   status.textContent='No results for '+query+'.'
   box.replaceChildren(el('p','search-none','Nothing matches “'+query+'” yet. Try a shorter word, or one of these.'),ideas(input),links([['/articles/','Browse all guides'],['/contact/','Ask us a question']]));return
  }
  status.textContent=hits.length+(hits.length===1?' result.':' results.')
  // Groups follow their best match, so a search for a file shows the file first.
  const groups=Object.keys(KINDS).map(k=>hits.filter(p=>p.k===k)).filter(g=>g.length).sort((a,b)=>b[0].score-a[0].score)
  box.replaceChildren(...groups.flatMap(g=>{
   const [name,show]=KINDS[g[0].k],list=el('div','hits',...g.slice(0,show).map(row)),out=[el('h2','',name),list]
   if(g.length>show){const b=el('button','search-more','Show '+(g.length-show)+' more');b.type='button';b.onclick=()=>{const add=g.slice(show).map(row);list.append(...add);b.remove();add[0].focus()};out.push(b)}
   return out
  }))
 }
 const find=()=>document.querySelector('[data-guide-search]')
 function open(){
  const dialog=find()
  if(!dialog||!dialog.showModal){location.href=to('/articles/');return}
  if(dialog.open)return
  document.querySelectorAll('header details[open]').forEach(d=>d.open=false)
  dialog.showModal();const input=dialog.querySelector('input');input.focus();input.select();render(dialog)
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-search-open]'))return open()
  const dialog=find()
  if(!dialog?.open)return
  // A tap outside the box, or on a link to this same page, closes it.
  if(e.target===dialog||e.target.closest('dialog a'))dialog.close()
 })
 document.addEventListener('pointerover',e=>{if(e.target.closest?.('[data-search-open]'))getRecords().catch(()=>{})},{passive:true})
 document.addEventListener('input',e=>{if(e.target.matches('[data-guide-search] input[type=search]'))render(e.target.closest('[data-guide-search]'))})
 document.addEventListener('keydown',e=>{
  const dialog=find()
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!dialog?.open&&!e.target.closest?.('input,textarea,select,[contenteditable]')){e.preventDefault();return open()}
  if(!dialog?.open||!e.target.closest?.('[data-guide-search]'))return
  const rows=[...dialog.querySelectorAll('.search-body a')],at=rows.indexOf(document.activeElement)
  if(e.key==='Enter'&&e.target.matches('input')&&rows.length&&e.target.value.trim()){e.preventDefault();rows[0].click()}
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return
  e.preventDefault()
  const step=at+(e.key==='ArrowDown'?1:-1)
  if(step<0)dialog.querySelector('input').focus();else rows[Math.min(step,rows.length-1)]?.focus()
 })
})()
