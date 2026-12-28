// The Gaff Roll, Rug Roll, Truck Pack, and Room Flip pages. On a computer, the game opens in place. On phones and tablets, Play is a plain link to the full-window game.
const stage=document.querySelector('.golf-stage'),play=stage.querySelector('.golf-play'),full=document.querySelector('[data-gaff-full]'),note=document.querySelector('.golf-note')
const roomy=matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)')
const draws=()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}}
if(!draws()){
 play.hidden=true
 note.textContent='This browser can’t show 3D graphics, so the game won’t start here. Try another browser or device.'
}
play.addEventListener('click',e=>{
 if(!roomy.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return
 e.preventDefault()
 const bar=document.createElement('div'),back=document.createElement('button'),f=document.createElement('iframe')
 bar.className='gaff-top';back.type='button';back.textContent='Back to Website';bar.append(back)
 const leave=()=>document.exitFullscreen().then(()=>f.focus({preventScroll:true}))
 back.addEventListener('click',leave)
 f.src=play.getAttribute('href');f.title=stage.dataset.name+' game';f.allow='fullscreen; clipboard-write'
 // The game's own way back closes full screen first. Otherwise it leaves for the homepage in this window, not inside the frame.
 f.onload=()=>{f.contentDocument.addEventListener('click',e=>{const a=e.target.closest?.('#back');if(!a)return;if(document.fullscreenElement){e.preventDefault();leave()}else a.target='_top'},true);f.focus({preventScroll:true});f.contentWindow.focus()}
 stage.replaceChildren(bar,f);stage.classList.add('on');stage.scrollIntoView({block:'start'})
 if(document.fullscreenEnabled)full.hidden=false
})
full.addEventListener('click',()=>stage.requestFullscreen().then(()=>stage.querySelector('iframe').focus()).catch(()=>{full.hidden=true}))
