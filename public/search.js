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
   const tokens=[...new Set(normalize(input).trim().split(/\s+/).filter(Boolean))]
   return records.map((p,i)=>{
     const fields=[normalize(p.title),normalize(p.label),normalize(p.desc),normalize(p.body)]
     let score=0
     for(const t of tokens){
       let weight=0
       fields.forEach((s,k)=>{if(s.includes(t))weight+= [8,4,3,1][k]})
       if(!weight)return null
       score+=weight
     }
     return {p,i,score}
   }).filter(Boolean).sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,20).map(x=>x.p)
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
     status.textContent=matches.length?(matches.length===20?'Showing up to 20 matching guides.':matches.length+' matching guides.'):'No matching guides. Try a shorter term such as mic or slides, or browse all guides below.'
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
