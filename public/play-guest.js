// Fix the Guest’s Picture: the audience complains, and you tell the guest what to change. Used by the remote speakers guide and the Stream an Event path.
import {game,steps,shuffle} from './play-kit.js'
import {avatars} from './avatars.js'
const I='#0f1b36',S='#0b5ae8',D='#0843b3',B='#7ccaff',P='#c2e0ff',W='#ffffff',M='#f1f7ff',G='#7488a6',K='#4a5a75',H='#ffd27a',N='#0a1a40'
const r=(x,y,w,h,f,q=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+k+'/>',l=(d,s,w)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const art=avatars.find(a=>a.id==='giraffe').art
const room='<g class="bg">'+r(0,0,1000,560,P)+r(0,470,1000,90,B)+r(660,60,230,300,W,10)+r(676,76,198,268,H)+l('M775 76v268M676 210h198',W,12)+'<g class="shut">'+r(636,44,146,340,S,8)+r(774,44,146,340,S,8)+[672,708,744,812,848,884].map(x=>l('M'+x+' 56v316',D,6)).join('')+'</g>'+r(90,250,210,14,K,5)+[[104,70,S],[128,86,W],[152,64,B],[182,92,D],[212,74,S]].map(([x,h,c])=>r(x,250-h,22,h,c,3)).join('')+'</g><rect class="glare" width="1000" height="560" fill="'+H+'"/>'
const guest='<g class="guest"><g transform="translate(270 70) scale(2.3)">'+art+'<g class="buds">'+l('M150 92c8 30-8 54-24 66v60',W,4)+r(145,80,12,20,W,6)+'</g></g></g>'
const pop=(y,t)=>'<g class="ping">'+r(600,y,370,84,W,18,'stroke="'+S+'" stroke-width="4"')+'<circle cx="646" cy="'+(y+42)+'" r="20" fill="'+S+'"/><text x="684" y="'+(y+54)+'" font-family="Inter,Arial,sans-serif" font-size="34" font-weight="650" fill="'+I+'">'+t+'</text></g>'
// What the audience says, the fix, why it works, and the class it sets on the picture.
const JOBS=[
 ['dark','“Who is that? I can only see a shadow.”','Close the curtain','The light was behind her. Put it in front.'],
 ['low','“Where did her head go?”','Raise the laptop','Put it on a stack of books, with the camera at eye level.'],
 ['froze','“She’s frozen again.”','Plug in a network cable','A cable holds steadier than Wi-Fi.'],
 ['echo','“We hear ourselves twice.”','Put in earbuds','Her mic was picking up her own speakers.'],
 ['pings','“Lunch at 12? Is that for us?”','Turn off pop-ups','Do it before you join. Silence the phone too.']
]
const EXTRA='Talk louder'
export function mount(host){
 const ui=game(host,{title:'Fix the Guest’s Picture',intro:'Your guest speaker joins by video in five minutes. Tell her what to change.',
  style:`.board svg{display:block;width:100%;height:auto}.glare,.shut,.buds{transition:opacity .5s}.guest{transition:transform .6s cubic-bezier(.3,1.2,.5,1),filter .5s}.shut{opacity:1}.glare{opacity:0}.dark .shut{opacity:0}.dark .glare{opacity:.35}.dark .guest{filter:brightness(.16)}.low .guest{transform:translateY(-390px) scale(1.15)}.echo .buds{opacity:0}.ring{opacity:0}.echo .ring{opacity:1}.ping{transition:opacity .3s,transform .4s;opacity:0;transform:translateX(60px)}.pings .ping{opacity:1;transform:none}.wait{opacity:0;transition:opacity .3s}.froze .wait{opacity:1}.froze .spin{animation:spin 1.6s linear infinite;transform-origin:500px 280px}@keyframes spin{to{rotate:1turn}}
.quote{margin:0;padding:15px 18px;background:var(--ink);color:var(--white);font-size:20px;font-weight:650;line-height:1.35;letter-spacing:-.02em}.fixes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.fixes button{min-height:60px;padding:9px 12px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink)}.fixes .used{background:var(--mist);color:var(--slate);border-style:dashed;border-bottom-width:2px}.fixes .no{animation:shake .3s}@keyframes shake{25%{translate:-5px}75%{translate:5px}}@media(max-width:600px){.fixes{grid-template-columns:1fr 1fr}.fixes button{font-size:15px;min-height:58px}.quote{font-size:17px;padding:12px 14px;min-height:70px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img" aria-label="A giraffe on a video call">'+room+guest+'<g class="ring">'+[60,96,132].map(q=>l('M'+(150-q*.5)+' '+(430-q)+'a'+q+' '+q+' 0 0 0 0 '+q*1.5,S,10)).join('')+'</g><g class="wait">'+r(0,0,1000,560,N,0,'opacity=".45"')+'<g class="spin">'+l('M500 210a70 70 0 1 1-70 70',W,18)+'</g></g>'+pop(34,'Lunch at 12?')+pop(132,'3 new messages')+'</svg><p class="quote"></p></div><div class="fixes"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,svg=$('.board svg');let n=0
 const ask=(head,more)=>{$('.quote').textContent=JOBS[n][1];steps($('.steps'),Array(n).fill('ok'),JOBS.length);say(head,more)}
 const begin=()=>{n=0;svg.setAttribute('class',JOBS.map(j=>j[0]).join(' '));ui.unwin();$('.next').hidden=true
  $('.fixes').replaceChildren(...shuffle([...JOBS.map(j=>j[2]),EXTRA]).map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>tap(b,t);return b}))
  ask('The audience has a complaint','What do you tell her?')}
 const tap=(b,t)=>{
  const j=JOBS[n]
  if(t!==j[2]){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return say(t===EXTRA?'She’s loud enough':'That won’t fix this one','Read what the audience said again.',true)}
  b.disabled=true;b.className='used';svg.classList.remove(j[0]);n++
  if(n<JOBS.length)return ask('Better!',j[3])
  steps($('.steps'),Array(n).fill('ok'),JOBS.length);$('.quote').textContent='“There she is! She looks great.”';$$('.fixes button').forEach(b=>{b.disabled=true});say('That’s all five',j[3]);$('.next').hidden=false;ui.win('She’s ready to go on.','Five small fixes, and she didn’t have to buy a thing.');$('.next').focus({preventScroll:true})
 }
 $('.next').onclick=()=>{begin();$('.fixes button').focus({preventScroll:true})};begin()
}
