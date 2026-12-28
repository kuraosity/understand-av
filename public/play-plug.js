// Get the Slides Up: from a bag of cables to slides with private notes, in five steps.
import {game,steps,shuffle} from './play-kit.js'
const STEP=[
 ['The laptop only has small oval sockets','They’re USB-C. The TV takes HDMI. What goes in between?',[
  ['HDMI cable on its own','It won’t go in. An HDMI plug is much wider than that socket.'],['USB-C to HDMI adapter',''],['USB drive','That holds files. It can’t carry a live picture.']],'The picture has a way out of the laptop.'],
 ['The TV says No Signal','The cable is in the socket marked HDMI 2. Which input do you pick?',[
  ['HDMI 1','That’s the one it’s on now. Nothing is plugged in there.'],['HDMI 2',''],['HDMI 3','Nothing is plugged in there, either. Match the name on the socket.']],'The TV is listening to the right socket.'],
 ['The TV shows only wallpaper','You’re showing a website, and you want the same thing on both screens.',[
  ['Extend','That’s what it’s doing now. The TV is a second, empty desktop.'],['Duplicate',''],['PC screen only','Now the TV gets nothing at all.']],'Look down, and you’ll see what they see.'],
 ['The video is silent on the TV','The sound is coming out of the laptop. Where should it go?',[
  ['Laptop speakers','That’s where it is now. The back row can’t hear it.'],['The TV',''],['Headphones','Now you’re the only one who can hear it.']],'HDMI carries sound, too. You just had to ask.'],
 ['Now your slides, with notes','You want the notes on your laptop and only the slide on the TV.',[
  ['Duplicate','Now everyone can read your notes.'],['Extend',''],['Second screen only','The TV is fine, but your laptop went dark.']],'Notes for you. A clean slide for them.']]
const words=(x,y,s,size,f='#ffffff',k='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+size+'" font-weight="700" letter-spacing="-.5" fill="'+f+'" '+k+'>'+s+'</text>'
// What a screen can show, drawn in a 320 by 180 box
const SHOW={
 off:'<rect width="320" height="180" fill="#0f1b36"/>',
 none:'<rect width="320" height="180" fill="#0f1b36"/>'+words(160,86,'No Signal',34)+words(160,124,'HDMI 1',24,'#7ccaff'),
 wall:'<rect width="320" height="180" fill="#0b5ae8"/><circle cx="250" cy="150" r="96" fill="#3f9dff"/><circle cx="70" cy="190" r="86" fill="#7ccaff"/>',
 site:'<rect width="320" height="180" fill="#ffffff"/><rect width="320" height="26" fill="#c2e0ff"/><circle cx="16" cy="13" r="5" fill="#0b5ae8"/><rect x="34" y="7" width="200" height="12" rx="6" fill="#ffffff"/><rect x="20" y="42" width="150" height="96" rx="8" fill="#0b5ae8"/><path d="M80 68l40 22-40 22z" fill="#ffffff"/><path d="M190 52h108M190 78h86M190 104h100" stroke="#7488a6" stroke-width="10" stroke-linecap="round"/>',
 slide:'<rect width="320" height="180" fill="#ffffff"/><rect width="320" height="50" fill="#0b5ae8"/>'+words(160,36,'Our Plan',30)+'<path d="M40 82h180M40 112h220M40 142h140" stroke="#7488a6" stroke-width="13" stroke-linecap="round"/>',
 notes:'<rect width="320" height="180" fill="#0f1b36"/><rect x="14" y="16" width="168" height="94" fill="#ffffff"/><rect x="14" y="16" width="168" height="27" fill="#0b5ae8"/><path d="M34 62h96M34 82h118" stroke="#7488a6" stroke-width="8" stroke-linecap="round"/><rect x="196" y="16" width="110" height="62" fill="#4a5a75"/><path d="M14 132h260M14 156h200" stroke="#ffbe50" stroke-width="10" stroke-linecap="round"/>'+words(251,108,'0:42',24)}
const put=(k,x,y,w)=>'<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+w*9/16+'" viewBox="0 0 320 180">'+SHOW[k]+'</svg>'
const waves=(x,y)=>'<g class="waves" fill="none" stroke="#ffbe50" stroke-width="8" stroke-linecap="round"><path d="M'+x+' '+(y-16)+'q12 16 0 32"/><path d="M'+(x+18)+' '+(y-30)+'q22 30 0 60"/></g>'
export function mount(host){
 const ui=game(host,{title:'Get the Slides Up',intro:'Doors open in ten minutes, and the big screen is dark. Five quick choices.',
  style:`.scene svg{display:block;width:100%;height:auto}.kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.kinds button{min-height:60px;padding:8px 10px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:16px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.kinds button.on{background:var(--signal);border-color:var(--deep);color:var(--white)}@media(max-width:600px){.kinds{grid-template-columns:1fr}.kinds button{min-height:52px}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"></div></div><div class="kinds"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next');let at=0
 // The scene for a step: before, after, or one wrong pick
 const look=(n,pick,ok)=>{
  let lap='site',tv='off',cable=false,sound=''
  if(n>0||ok)cable=true
  if(n===0)tv=ok?'none':'off'
  if(n===1)tv=ok?'wall':'none'
  if(n===2)tv=ok?'site':pick==='PC screen only'?'off':'wall'
  if(n===3){tv='site';sound=ok?'tv':pick==='Headphones'?'':'lap'}
  if(n===4){lap=ok||!pick?'notes':pick==='Duplicate'?'notes':'off';tv=ok?'slide':pick==='Duplicate'?'notes':pick?'slide':'wall'}
  return {lap,tv,cable,sound}
 }
 const paint=(pick='',ok=false)=>{
  const {lap,tv,cable,sound}=look(at,pick,ok),name={off:'dark',none:'showing No Signal',wall:'showing wallpaper',site:'showing a website',slide:'showing a slide',notes:'showing private notes'}
  $('.scene').innerHTML='<svg viewBox="0 0 950 430" role="img" aria-label="The laptop is '+name[lap]+'. The TV is '+name[tv]+'.'+(cable?' They’re connected.':' Nothing connects them.')+(sound?' Sound comes from the '+(sound==='tv'?'TV.':'laptop.'):'')+'"><rect width="950" height="430" fill="#f1f7ff"/><rect y="352" width="950" height="78" fill="#c2e0ff"/>'+
   (cable?'<path d="M382 330C470 372 520 372 570 330S640 250 676 262" fill="none" stroke="#0f1b36" stroke-width="12" stroke-linecap="round"/><rect x="376" y="318" width="54" height="24" rx="6" fill="#0b5ae8"/>':'<path d="M676 262C640 330 590 380 520 372" fill="none" stroke="#0f1b36" stroke-width="12" stroke-linecap="round"/><rect x="488" y="358" width="42" height="28" rx="5" fill="#4a5a75"/>')+
   '<rect x="66" y="124" width="308" height="184" rx="12" fill="#0f1b36"/>'+put(lap,78,134,284)+'<path d="M34 312H406L388 338H52Z" fill="#7488a6"/><rect x="180" y="312" width="80" height="8" rx="4" fill="#4a5a75"/>'+
   '<rect x="516" y="22" width="404" height="236" rx="10" fill="#0f1b36"/>'+put(tv,528,32,380)+'<path d="M660 258h116v26H660zM600 284h236v14H600z" fill="#4a5a75"/>'+(sound==='lap'?waves(420,250):sound==='tv'?waves(470,120).replace('<g ','<g transform="matrix(-1 0 0 1 960 0)" '):'')+'</svg>'
  steps($('.steps'),Array(at+(ok?1:0)).fill('ok'),STEP.length)
 }
 const ask=()=>{
  const [head,text,all]=STEP[at],picks=shuffle(all);next.hidden=true;paint();say(head,text)
  $('.kinds').innerHTML=picks.map(([n])=>'<button type="button">'+n+'</button>').join('')
  $$('.kinds button').forEach((b,i)=>b.onclick=()=>{
   const [n,no]=picks[i],ok=!no;$$('.kinds button').forEach(x=>x.className='');b.className=ok?'on':'nope';paint(n,ok)
   if(!ok)return say(head,no,true)
   $$('.kinds button').forEach(x=>x.disabled=true);next.hidden=false;next.textContent=at<STEP.length-1?'Next':'Play again';say('That’s it',STEP[at][3])
   if(at===STEP.length-1)ui.win('The slides are up.','Plug, input, screens, sound. The same order works in any room.')
   next.focus({preventScroll:true})
  })
 }
 next.onclick=()=>{at=(at+1)%STEP.length;if(!at)ui.unwin();ask();$('.kinds button').focus({preventScroll:true})}
 ask()
}
