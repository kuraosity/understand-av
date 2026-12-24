/* Local, on-demand article search. No tracking, no external APIs. */
(()=>{
 let recordsPromise
 const normalize=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 function getRecords(){
   if(window.UAV_PREVIEW_INDEX)return Promise.resolve(window.UAV_PREVIEW_INDEX)
   if(!recordsPromise)recordsPromise=fetch('/search-index.json').then(r=>{if(!r.ok)throw Error('Search unavailable');return r.json()}).catch(e=>{recordsPromise=null;throw e})
   return recordsPromise
 }
 function rank(records,input){
   const tokens=[...new Set(normalize(input).trim().replace(/\b(?:lavs?|lapels?|lavaliers?)\b/g,'lavalier').replace(/\bros\b/g,'run of show').replace(/\bp\.?a\.? system\b/g,'pa system').replace(/\bbeamers?\b/g,'projector').replace(/\bstreaming\b/g,'stream').replace(/\bvideo walls?\b/g,'led wall').replace(/\bspeakers\b/g,'speaker').replace(/\ba\/v\b/g,'av').replace(/\bmics?\b/g,'microphone').replace(/\bfoh\b/g,'front of house').replace(/\brfp\b/g,'request for proposal').replace(/\bprojectors?\b/g,'project').split(/\s+/).filter(Boolean))]
   return records.map((p,i)=>{
     const fields=[normalize(p.title),normalize(p.label),normalize(p.desc),normalize(p.body),normalize(p.tool),normalize(p.task)]
     let score=0
     for(const t of tokens){
       let weight=0
       fields.forEach((s,k)=>{if(s.includes(t))weight+= [8,4,3,1,7,2][k]})
       if(!weight)return null
       score+=weight
     }
     return {p,i,score}
   }).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i).map(x=>x.p)
 }
 let sequence=0
 async function render(dialog){
   const current=++sequence
   const status=dialog.querySelector('[data-search-status]'),list=dialog.querySelector('[data-search-results]')
   const input=dialog.querySelector('input[type=search]').value
   if(!list.children.length)status.textContent='Loading guides…'
   try{
     const records=await getRecords(),matches=rank(records,input)
     if(current!==sequence||!dialog.isConnected||!dialog.open)return
     list.replaceChildren()
     for(const p of matches){
       const link=document.createElement('a')
       link.href=(window.UAV_PREVIEW_INDEX?'#':'')+p.href
       link.textContent=p.title
       const summary=document.createElement("span")
       summary.textContent=p.desc
       link.append?.(summary)
       list.append(link)
     }
     status.textContent=!input.trim()?'All '+records.length+' guides':matches.length?(matches.length+' matching '+(matches.length===1?'guide.':'guides.')):'No matching guides. Try a shorter term such as mic or slides, or browse all guides below.'
   }catch{
     if(current!==sequence)return
     list.replaceChildren()
     status.textContent='Search is temporarily unavailable. Browse all guides below.'
   }
 }
 document.addEventListener('click',e=>{
   if(!e.target.closest('[data-search-open]'))return
   const dialog=document.querySelector('[data-guide-search]')
   if(!dialog||!dialog.showModal){location.href=window.UAV_PREVIEW_INDEX?'#/articles/':'/articles/';return}
   dialog.showModal()
   dialog.querySelector('input').focus()
   render(dialog)
 })
 document.addEventListener('input',e=>{
   if(e.target.matches('[data-guide-search] input[type=search]'))render(e.target.closest('[data-guide-search]'))
 })
})()

function refreshLibrary(){
 const panel=document.querySelector('.library .sorters')
 if(!panel)return
 panel.hidden=false
 const topic=panel.querySelector('#filter-topic').value
 const alpha=panel.querySelector('#sort-guides').value==='alpha'
 const list=document.querySelector('#guide-list')
 const rows=Array.from(list.children)
 rows.sort((a,b)=>(alpha?0:b.dataset.date.localeCompare(a.dataset.date))||
  a.querySelector('h2').textContent.localeCompare(b.querySelector('h2').textContent,'en'))
 let count=0
 for(const row of rows){
  row.hidden=!!topic&&row.dataset.topic!==topic
  if(!row.hidden)count++
  list.append(row)
 }
 panel.querySelector('[role=status]').textContent=count+(count===1?' guide':' guides')
}
document.addEventListener('change',e=>{
 if(e.target.closest('.sorters'))refreshLibrary()
})
document.addEventListener('DOMContentLoaded',refreshLibrary)
