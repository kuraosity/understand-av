// The Patch Bay page. On a computer, the game opens in place. On phones and tablets, Play is a plain link to the full-window game.
const stage=document.querySelector('.golf-stage'),play=stage.querySelector('.golf-play'),full=document.querySelector('[data-golf-full]'),note=document.querySelector('.golf-note')
const roomy=matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)')
const draws=()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}}
if(!draws()){
 play.hidden=true
 note.textContent='This browser can’t show 3D graphics, so the game won’t start here. Try another browser or device.'
}
play.addEventListener('click',e=>{
 if(!roomy.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return
 e.preventDefault()
 const f=document.createElement('iframe')
 f.src='/patch-bay/play/';f.title='Patch Bay mini golf game';f.allow='fullscreen; clipboard-write'
 // Guide links inside the game open as a normal page, not inside the frame.
 f.onload=()=>{f.contentDocument.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)a.target='_top'},true);f.focus({preventScroll:true});f.contentWindow.focus()}
 stage.replaceChildren(f);stage.classList.add('on');stage.scrollIntoView({block:'start'})
 if(document.fullscreenEnabled)full.hidden=false
})
full.addEventListener('click',()=>stage.requestFullscreen().then(()=>stage.querySelector('iframe').focus()).catch(()=>{full.hidden=true}))
