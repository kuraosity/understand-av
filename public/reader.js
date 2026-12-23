// Apply enhancements to the static page and to each offline preview route.
(()=>{
 function setup(){
  const article=document.querySelector('.reading article')
  if(!article||article.dataset.ready)return
  article.dataset.ready='yes'
  for(const label of article.querySelectorAll('p strong')){
   if(!/^Copy into (your|the room) brief/i.test(label.textContent))continue
   const inline=label.parentElement.textContent.slice(label.textContent.length).trim()
   const target=inline?label.parentElement:label.parentElement.nextElementSibling
   if(!target)continue
   const button=document.createElement('button')
   button.className='copy-brief'
   button.type='button'
   button.textContent='Copy Brief'
   button.setAttribute('aria-live','polite')
   button.onclick=async()=>{
    try{
     await navigator.clipboard.writeText(inline||target.innerText)
     button.textContent='Copied'
    }catch{
     button.textContent='Select the text above to copy'
    }
    setTimeout(()=>button.textContent='Copy Brief',3500)
   }
   target.after(button)
  }
  const workshop=article.querySelector('#workshop')
  if(workshop){
   const note=document.createElement('div')
   note.className='practice'
   const hints={
    'dmx-lighting':'Try 14 channels per fixture. The bar shows the occupied portion of one universe. Red means the requested block exceeds it.',
    'led-pixel-pitch':'Each tile represents one cabinet. Change the row count and compare the new shape with your slide format.',
    'projection-screen-size':'The diagram shows image proportions. Compare the top edge with the lowest obstruction in the room.',
    'slide-size':'Switch from Fit to Fill. Which edges would lose a sponsor logo?',
    'signal-flow':'After choosing a response, name the first point where you would listen to the recording feed.',
    'feedback':'Before resetting, identify which speaker can still feed sound back to the microphone.'
   }
   note.textContent=hints[workshop.dataset.topic]||'Practice here. Your entries stay in this browser and are not submitted.'
   workshop.after(note)
  }
 }
 document.addEventListener('keydown',e=>{
  const menu=document.querySelector('header details[open]')
  if(menu&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
 })
 document.addEventListener('click',e=>{
  const menu=document.querySelector('header details[open]')
  if(menu&&(!menu.contains(e.target)||e.target.closest('a')))menu.open=false
 })
 window.addEventListener('hashchange',()=>requestAnimationFrame(setup))
 setup()
})()
