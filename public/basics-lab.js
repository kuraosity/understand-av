customElements.define('basics-lab',class extends HTMLElement{
 connectedCallback(){
 if(this.dataset.topic==='terms'){
 const list=this.parentElement.querySelector('.term-list'),bar=this.parentElement.querySelector('.letters')
 if(!list)return
 const entries=[...list.children]
 this.innerHTML='<label>Search the glossary<input type="search" autocomplete="off" placeholder="Try FOH, monitor, or SDI"></label><label>Department<select><option>All</option><option>Audio</option><option>Lighting</option><option>Production</option><option>Video</option></select></label><button type="button">Clear</button><output aria-live="polite"></output>'
 const [query,dept]=this.querySelectorAll('input,select')
 const norm=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,'')
 const refresh=()=>{
 const words=query.value.trim().split(/\s+/).map(norm)
 let total=0,last=''
 for(const li of entries){
 const value=li.textContent
 li.hidden=!(words.every(w=>norm(value).includes(w))&&(dept.value==='All'||value.includes('· '+dept.value+' —')))
 if(li.hidden)continue
 total++
 // The big letter moves to the first term still showing.
 const letter=li.id[5].toUpperCase()
 if(letter!==last)li.dataset.letter=last=letter
 else delete li.dataset.letter
 }
 for(const a of bar?.children||[]){const first=entries.find(li=>!li.hidden&&li.dataset.letter===a.textContent);a.toggleAttribute('data-off',!first);if(first)a.href='#'+first.id;else a.removeAttribute('href')}
 this.querySelector('output').textContent=total?total+' of '+entries.length+' terms':'No matches. Try another term or clear the filters.'
 }
 this.oninput=this.onchange=refresh
 this.querySelector('button').onclick=()=>{query.value='';dept.selectedIndex=0;refresh();query.focus()}
 refresh();return
 }
 const paths=[
 ['Room speakers','Laptop audio','Mixer','Room speakers','Play the clip and listen from the back row. Check the playback channel if the trainer’s microphone works but the clip is silent.'],
 ['Audience screen','Slide deck','Video switcher','Audience screen','Show a slide with numbered corners. If one is missing, check the picture framing before editing the deck.'],
 ['Remote guest','Laptop audio','Call audio share','Guest headphones','Ask the guest to repeat a phrase from the clip. If only the trainer is audible, check the computer audio sharing option.'],
 ['Recording','Speech and clip','Recording mix','Saved audio track','Play the recorded file through headphones. Confirm that you hear both the question and the reply.']]
 this.innerHTML='<small>Signal path explorer</small><label>Who needs the signal?<select>'+paths.map(([name])=>'<option>'+name+'</option>').join('')+'</select></label><output aria-live="polite"></output>'
 const select=this.querySelector('select')
 const draw=()=>{
 const [,a,b,c,note]=paths[select.selectedIndex]
 this.querySelector('output').innerHTML='<div class="pathsteps">'+[a,b,c].map((v,i)=>'<div><small>'+['Source','Route','Destination'][i]+'</small><strong>'+v+'</strong></div>').join('')+'</div>'+note
 }
 const reset=document.createElement('button');reset.type='button';reset.textContent='Reset';reset.onclick=()=>{select.selectedIndex=0;draw()};this.append(reset);this.onchange=draw;draw()
 }
})
