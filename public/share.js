// Share buttons. A phone opens its own share sheet, and a computer copies the link. Nothing is tracked and nothing leaves the page until someone picks where to send it.
export async function share(button,{url,text}){
 const label=button.querySelector('span')||button,was=label.dataset.was??=label.textContent
 const say=t=>{label.textContent=t;clearTimeout(button.back);button.back=setTimeout(()=>label.textContent=was,2600)}
 url=new URL(url,location.origin).href
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{return await navigator.share({title:document.title,text,url})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText((text?text+' ':'')+url);say('Link copied')}catch{say('Couldn’t copy the link')}
}
