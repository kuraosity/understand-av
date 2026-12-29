// Send the Right Language: choose what each booth listens to. A booth can only work from a language it understands.
import {game,steps} from './play-kit.js'
import {S,B,M,W,K,Y,T,E,N,rect,dot,line,fill,word,base} from './play-art.js'
// the stage language, what's happening, then each listener: name, languages it knows, what it speaks
const EN=['English booth',['Spanish','Japanese'],'English'],ES=['Spanish booth',['English'],'Spanish'],FR=['French booth',['English'],'French'],EAR=['The speaker’s earpiece',['English'],'']
const ROUNDS=[['English','The first speaker talks in English.',[ES,FR]],['Japanese','The next speaker talks in Japanese.',[EN,ES,FR]],['Spanish','A guest asks a question in Spanish. The speaker on stage knows only English.',[EN,FR,EAR]]]
const SRC=[['The stage',null],['English booth','English'],['Spanish booth','Spanish'],['French booth','French']]
export function mount(host){
 const ui=game(host,{title:'Send the Right Language',intro:'Every booth needs a sound it can understand. Sometimes that’s the stage, and sometimes it’s another booth.',
  style:base+`.who{margin-top:14px;padding:14px 16px 16px;border:1px solid var(--line);border-radius:16px}.who p{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline}.who b{font-size:18px}.who span{color:var(--slate)}.who .picks{margin-top:10px}.who.ok{border-color:#3cd296;background:#e6f7ef}.who.no{border-color:#b4401f;background:var(--blush)}.check,.next{width:100%;margin-top:14px;min-height:54px;font-size:18px}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 220" role="img"></svg></div><div class="all"></div><button type="button" class="main check" disabled>Check the sound</button><button type="button" class="main next" hidden>Next speaker</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,pick
 const open=()=>{const [lang,text,list]=ROUNDS[at];pick=list.map(()=>-1)
  $('svg').innerHTML=rect(0,0,1000,220,N)+rect(0,180,1000,40,T)+fill('M400 0H600L690 180H310Z','#3f9dff2a')+rect(470,96,60,84,K,8)+rect(456,84,88,16,E,5)+line('M500 84V52',E,6)+dot(500,46,10,W)+rect(566,24,300,74,W,18)+fill('M568 70L540 86L574 92Z',W)+word(716,72,lang,S,38)+[0,1,2].map(i=>line('M'+(440-i*34)+' '+(66-i*14)+'A'+(50+i*34)+' '+(50+i*34)+' 0 0 0 '+(440-i*34)+' '+(120+i*14),B,7,'opacity="'+(1-i*.28)+'"')).join('')
  $('svg').setAttribute('aria-label','On stage, someone is speaking '+lang)
  $('.all').replaceChildren(...list.map(([name,knows,out],i)=>{const d=document.createElement('div');d.className='who';d.setAttribute('role','group');d.setAttribute('aria-label',name);d.innerHTML='<p><b>'+name+'</b><span>Understands '+knows.join(' and ')+(out?', speaks '+out:'')+'</span></p><div class="picks" style="--n:3;--m:3"></div>'
   d.lastChild.append(...SRC.map(([s],k)=>{if(s===name)return'';const b=document.createElement('button');b.type='button';b.textContent=s;b.setAttribute('aria-pressed','false');b.onclick=()=>{pick[i]=k;d.className='who';d.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.check').disabled=pick.includes(-1)};return b}).filter(Boolean));return d}))
  $('.check').hidden=false;$('.check').disabled=true;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),3);say(text,'What should each one listen to?')}
 $('.check').onclick=()=>{const [lang,,list]=ROUNDS[at];let bad=''
  list.forEach(([name,knows,out],i)=>{const [src,l]=SRC[pick[i]],hears=l||lang,on=!l||list.some(x=>x[0]===src),ok=on&&knows.includes(hears);$$('.who')[i].className='who '+(ok?'ok':'no');if(!ok&&!bad)bad=!on?'Nobody in the '+src+' is interpreting right now, because that’s the language on stage.':name+' would hear '+hears+', and can’t understand it.'})
  if(bad)return say('Someone’s lost',bad,true)
  at++;const last=at===3;steps($('.steps'),Array(at).fill('ok'),3);$$('.who button').forEach(b=>{b.disabled=true});$('.check').hidden=true;say('Everyone can follow',['Both booths work straight from the stage.','Two booths listened to the English booth. That’s called relay.','The question reached the stage, and the answer can go back.'][at-1]);$('.next').textContent=last?'Play again':'Next speaker';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('Everyone laughed at the same joke.','Ask one question for each booth: can it understand what it hears?')}
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('.who button').focus({preventScroll:true})}
 open()
}
