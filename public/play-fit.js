// Fit the Slides: put an older slide, a photo, and a new deck on a wide screen, and see what each choice does. Used by the learning paths.
import {game,steps} from './play-kit.js'
const I='#0f1b36',S='#0b5ae8',B='#7ccaff',P='#c2e0ff',W='#ffffff',M='#f1f7ff',G='#7488a6',O='#ffbe50'
// Each round: what to do, what good looks like, then the choices with what the room sees. The first choice is the right one.
const ROUNDS=[
 ['An older slide, and a wide screen','Show all of it, and keep the circle round.','slide',[
  ['Fit','fit','Every word is there. Bars at the sides are fine.'],
  ['Fill','fill','The title and the bottom line got cut off.'],
  ['Stretch','stretch','Nothing is missing, but that circle is an egg.']]],
 ['A photo behind the host','Cover the whole screen. No bars.','photo',[
  ['Fill','fill','Only sky and floor got cut. Nobody misses them.'],
  ['Fit','fit','Those bars look odd around a background.'],
  ['Stretch','stretch','The moon went flat.']]],
 ['You’re making a brand-new deck','Pick the shape before you start.','deck',[
  ['16:9, wide','wide','Same shape as the screen, so nothing needs fixing later.'],
  ['4:3, older','older','You’d be back to bars at the sides.'],
  ['Square','square','Even bigger bars. Try another shape.']]]]
// The screen is 640 by 360. The older slide is 480 by 360 before it's resized.
const word=(x,y,t,s,c=I,a='start')=>'<text x="'+x+'" y="'+y+'" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="700" fill="'+c+'" text-anchor="'+a+'">'+t+'</text>'
const old='<rect width="480" height="360" fill="'+W+'"/>'+word(28,58,'Our Big Plan',34)+'<circle cx="150" cy="186" r="84" fill="'+S+'"/><path d="M150 186V102A84 84 0 0 1 234 186Z" fill="'+B+'"/>'+[140,186,232].map((y,i)=>'<rect x="282" y="'+y+'" width="'+(160-i*28)+'" height="20" rx="10" fill="'+P+'"/>').join('')+word(28,325,'Sales, January to June',22,'#4a5a75')
const photo='<rect width="480" height="360" fill="#0a1a40"/><circle cx="330" cy="120" r="42" fill="#fff1dc"/>'+[[60,96],[140,150],[210,80],[430,170],[40,190]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.500" fill="'+P+'"/>').join('')+'<path d="M0 270L110 170 200 250 300 180 480 280V360H0Z" fill="'+S+'"/><path d="M0 310L160 240 330 310 480 260V360H0Z" fill="#0843b3"/>'
const fresh=w=>'<rect width="'+w+'" height="360" fill="'+W+'"/>'+word(w/2,150,'Welcome!',w>400?64:54,I,'middle')+'<rect x="'+(w/2-90)+'" y="190" width="180" height="18" rx="9" fill="'+P+'"/><rect x="'+(w/2-60)+'" y="226" width="120" height="18" rx="9" fill="'+P+'"/>'
const put=(kind,how)=>{
 if(kind==='deck'){const w={wide:640,older:480,square:360}[how];return w?'<g transform="translate('+(640-w)/2+')">'+fresh(w)+'</g>':''}
 const art=kind==='slide'?old:photo,k=640/480
 return how==='fit'?'<g transform="translate(80)">'+art+'</g>':how==='fill'?'<g transform="translate(0 '+(360-360*k)/2+') scale('+k+')">'+art+'</g>':how==='stretch'?'<g transform="scale('+k+' 1)">'+art+'</g>':''
}
const scene=(kind,how)=>'<rect width="1000" height="480" fill="'+M+'"/><rect x="165" y="30" width="670" height="390" rx="12" fill="'+I+'"/><g clip-path="url(#pic)"><g transform="translate(180 45)"><rect width="640" height="360" fill="#02040b"/>'+put(kind,how)+(how?'':'<g>'+(kind==='deck'?word(320,196,'?',90,G,'middle'):'<g transform="translate(200 90) scale(.5)">'+(kind==='slide'?old:photo)+'</g>')+'</g>')+'</g></g><path d="M470 420h60l10 34h-80z" fill="'+G+'"/><rect x="400" y="450" width="200" height="12" rx="6" fill="'+G+'"/>'
export function mount(host){
 const ui=game(host,{title:'Fit the Slides',intro:'Not every slide is the shape of the screen. Try each choice and look.',
  style:`.board svg{display:block;width:100%;height:auto;border-radius:16px}.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:14px}.choices button{min-height:62px;padding:8px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:16px;background:var(--white);color:var(--ink);font-size:18px}.choices button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.choices button.yes{background:var(--signal);border-color:#0843b3;color:var(--white);opacity:1}@media(max-width:480px){.choices{gap:8px}.choices button{font-size:16px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 480" role="img"></svg></div><div class="choices"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,svg=$('svg'),next=$('.next');let at=0
 const draw=(how,note)=>{svg.innerHTML='<defs><clipPath id="pic"><rect x="180" y="45" width="640" height="360"/></clipPath></defs>'+scene(ROUNDS[at][2],how);svg.setAttribute('aria-label',ROUNDS[at][0]+'. '+(note||'Nothing chosen yet.'))}
 const open=()=>{
  const [name,goal,kind,list]=ROUNDS[at];draw();say(name,goal);next.hidden=true;steps($('.steps'),Array(at).fill('ok'),3)
  // Keep the usual order so the names are easy to find again
  const order=at===1?[list[1],list[0],list[2]]:at===2?[list[1],list[0],list[2]]:list
  $('.choices').replaceChildren(...order.map(x=>{const b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=()=>{
   $$('.choices button').forEach(y=>{y.className=''});draw(x[1],x[2])
   if(x!==list[0]){b.className='nope';return say('Not quite',x[2]+(kind==='deck'?'':' Try another.'),true)}
   b.className='yes';$$('.choices button').forEach(y=>{y.disabled=true});at++;steps($('.steps'),Array(at).fill('ok'),3);say('That’s the one',x[2])
   next.hidden=false;next.textContent=at<3?'Next':'Play again';if(at===3)ui.win('It fits.','Fit shows everything. Fill covers everything. Skip Stretch.');else next.focus({preventScroll:true})
  };return b}))
 }
 next.onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('.choices button').focus({preventScroll:true})}
 open()
}
