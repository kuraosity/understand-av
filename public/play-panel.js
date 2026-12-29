// Mic the Panel: hand out a short kit, space two microphones, then save a guest whose microphone stops.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,O,T,E,C,G,rect,dot,line,fill,word,base} from './play-art.js'
const hand=(x,y,a=-28,z=1)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+z+')">'+rect(-11,8,22,74,K,9)+rect(-15,0,30,14,E,5)+dot(0,-14,23,E)+line('M-17 -22H17M-20 -11H20M-7 -34V6M7 -34V6',T,3)+'</g>'
const lav=(x,y)=>line('M'+x+' '+(y+8)+'C'+(x+4)+' '+(y+44)+' '+(x+34)+' '+(y+34)+' '+(x+36)+' '+(y+62),K,5)+rect(x-13,y-6,26,16,E,4)+dot(x,y-12,11,K)+rect(x+20,y+58,34,44,K,7)+dot(x+37,y+70,4,G)
const head=(x,y)=>line('M'+(x-34)+' '+y+'C'+(x-34)+' '+(y-54)+' '+(x+34)+' '+(y-54)+' '+(x+34)+' '+y,K,8)+dot(x-34,y+4,10,K)+dot(x+34,y+4,10,K)+line('M'+(x+34)+' '+(y+6)+'Q'+(x+26)+' '+(y+44)+' '+(x-4)+' '+(y+42),K,6)+dot(x-8,y+42,10,E)
const MIC=[(x,y)=>hand(x-10,y),lav,head]
const chair=(x,on)=>line('M'+(x-46)+' 318V352M'+(x+46)+' 318V352',K,9)+rect(x-60,150,120,150,on?S:M,26)+rect(x-74,232,30,84,on?D:S,15)+rect(x+44,232,30,84,on?D:S,15)+rect(x-52,272,104,50,on?D:S,14)
const aisle=(x,on)=>[0,1,2].map(r=>[0,1].map(c=>rect(x-66+c*72+(r%2)*6,232+r*40,58,34,on?S:M,9)).join('')).join('')+line('M'+x+' 214V170',E,0)
// what sits on the chair tells you who is coming
const PROP=[
 x=>rect(x-30,196,46,62,W,5,'transform="rotate(-8 '+x+' 226)"')+rect(x-14,200,46,62,P,5,'transform="rotate(7 '+x+' 226)"')+line('M'+(x-2)+' 220h26M'+(x-3)+' 234h22',S,4),
 x=>rect(x-34,230,68,34,Y,8)+rect(x-12,204,36,30,O,6)+dot(x-20,266,11,K)+dot(x+20,266,11,K),
 x=>[-32,-18,0,18,32].map((d,i)=>dot(x+d,[196,216,224,216,196][i],[9,11,14,11,9][i],[C,Y,C,Y,C][i])).join(''),
 x=>fill('M'+(x-36)+' 192h72a12 12 0 0 1 12 12v30a12 12 0 0 1 -12 12h-44l-18 18v-18h-10a12 12 0 0 1 -12 -12v-30a12 12 0 0 1 12 -12z',W)+dot(x-16,219,4,S)+dot(x,219,4,S)+dot(x+16,219,4,S),
 ()=>'']
const NAMES=['Host','Engineer','Author','Student','Audience'],KIND=['Handheld','Lavalier','Headset'],KIT=[3,1,1]
const WHO=[
 ['The host holds question cards and walks over to each guest','Which microphone leaves their hands free?',1,'Clipped on, and both hands are free for the cards.',['They’d run out of hands. Keep the cards free.','','That would work, but someone else needs the only headset more.']],
 ['The engineer holds up a model and keeps turning to look at the screen','Both hands are busy, and their head is always moving.',2,'It moves with their head, so the sound stays the same when they turn.',['They need both hands for the model.','You gave the only lavalier to the host.','']],
 ['The author wears a big, chunky necklace','What stays clear of it?',0,'No rattling. The microphone never touches the necklace.']  ,
 ['The student has a very soft voice','Which one can get close?',0,'Held close to the mouth, it picks up a soft voice well.'],
 ['The audience has questions','What can a crew member carry down the aisle?',0,'A runner brings it to each person and never lets go of it.']]
export function mount(host){
 const ui=game(host,{title:'Mic the Panel',intro:'Five people need microphones, and the case holds five. Look at each person before you choose.',
  style:base+`.board{background:#f1f7ff}label{margin-top:14px}.go,.next{width:100%;margin-top:14px;min-height:54px;font-size:18px}.picks small{display:block;font-weight:500;font-size:14px;color:var(--slate)}.picks button:disabled{background:var(--mist)}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 400" role="img"></svg></div><label hidden><span></span><input type="range" min="2" max="28" step="1" value="24"></label><div class="picks" style="--n:3;--m:3"></div><button type="button" class="main go" hidden>Check it</button><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,given=[],spare=false
 const input=$('input'),X=i=>108+i*196,left=k=>KIT[k]-given.filter(g=>g===k).length
 const room=()=>{let s=rect(0,0,1000,400,'#f1f7ff')+rect(0,336,1000,64,'#d8935a')+rect(0,336,1000,6,'#8f5427')
  NAMES.forEach((n,i)=>{const on=at===i,x=X(i);s+=(i===4?aisle(x,on):chair(x,on))+PROP[i](x)
   if(given[i]!==undefined)s+=dot(x,104,62,W)+(at===6&&i===2&&!spare?'<g opacity=".35">'+MIC[0](x,96)+'</g>'+line('M'+(x-26)+' 78L'+(x+26)+' 130M'+(x+26)+' 78L'+(x-26)+' 130',C,10):MIC[given[i]](x,given[i]===0?88:given[i]===1?78:98))
   else if(on)s+='<circle cx="'+x+'" cy="104" r="60" fill="#fff" stroke="'+S+'" stroke-width="5" stroke-dasharray="14 12"/>'
   s+=word(x,388,n,K,30)});return s}
 // Two talkers, 36 inches apart. The upper bar is the room there is, and the lower one is the room they need.
 const space=()=>{const d=+input.value,q=7.6,x0=140,need=d*3,ok=need<=36
  let s=rect(0,0,1000,400,'#f1f7ff')
  ;[x0,x0+36*q].forEach((x,i)=>{const my=126+d*4.6;s+=line('M'+x+' 118V'+(my-16),E,4,'stroke-dasharray="4 10"')+fill('M'+(x-68)+' 18h136a16 16 0 0 1 16 16v44a16 16 0 0 1 -16 16h-52l-16 20l-16 -20h-52a16 16 0 0 1 -16 -16v-44a16 16 0 0 1 16 -16z',S)+word(x,68,['Guest 1','Guest 2'][i],W,32)+hand(x,my+8,0,.62)})
  s+=[[36,S,316,'36 inches apart'],[need,ok?G:C,358,'Need '+need+' inches']].map(([n,c,y,t])=>rect(x0,y,n*q,30,c,8)+'<text x="'+(x0+n*q+14)+'" y="'+(y+26)+'" font-family="Inter,Arial,sans-serif" font-size="29" font-weight="650" fill="'+K+'">'+t+'</text>').join('')
  $('label span').textContent='Mic to mouth: '+d+' inches'
  $('svg').setAttribute('aria-label','Two guests sit 36 inches apart. With each microphone '+d+' inches from its guest, they need to be '+need+' inches apart.');return s}
 const draw=()=>{if(at===5)$('svg').innerHTML=space();else{$('svg').innerHTML=room();$('svg').setAttribute('aria-label','Four chairs on a stage and seats for the audience. '+NAMES.map((n,i)=>n+': '+(given[i]===undefined?'no microphone yet':KIND[given[i]].toLowerCase())).join('. ')+'.')}}
 const bar=()=>steps($('.steps'),Array(at).fill('ok'),7)
 const buttons=(list,n)=>{const p=$('.picks');p.style.setProperty('--n',n);p.style.setProperty('--m',n===3&&at<5?3:1);p.replaceChildren(...list.map(([t,small,off,go])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.disabled=off;if(small){const e=document.createElement('small');e.textContent=small;b.append(e)}b.onclick=go;return b}))}
 const rest=(t,x,last)=>{bar();draw();say(t,x);$('.picks').hidden=true;$('.go').hidden=true;$('.next').textContent=last?'Play again':'Next';$('.next').hidden=false;$('.next').focus({preventScroll:true})}
 const pick=k=>{const w=WHO[at];if(k!==w[2])return say('Not for this one',(w[4]||[])[k]||(k===1?'You gave the only lavalier to the host.':'You gave the only headset to the engineer.'),true)
  given[at]=k;const x=w[3],t='The '+NAMES[at].toLowerCase()+' is ready';at++;const hold=at;at=-1;draw();at=hold;bar();say(t,x);$('.picks').hidden=true;$('.next').textContent='Next';$('.next').hidden=false;$('.next').focus({preventScroll:true})}
 const open=()=>{$('.next').hidden=true;$('label').hidden=$('.go').hidden=at!==5;$('.picks').hidden=at===5;bar()
  if(at<5){say(WHO[at][0],WHO[at][1]);buttons(KIND.map((t,k)=>[t,left(k)+' left',!left(k),()=>pick(k)]),3)}
  if(at===5){input.value=24;say('Two of them sound hollow','Each mic hears both guests. Bring the mics closer until the lower bar fits under the upper one.')}
  if(at===6){spare=false;say('The author’s mic just died','The show is live. What do you do first?');buttons([['Change the battery on stage','',false,()=>say('Everyone would be watching you','That can wait. Get the author talking again first.',true)],['Hand over the spare','',false,()=>{spare=true;at=7;rest('Ten seconds, and the show goes on','Now you can look at the broken one backstage.',true);ui.win('Everyone was heard.','Match the mic to the person, keep it close, and have a spare ready.')}],['Ask them to speak up','',false,()=>say('The back row still can’t hear','A louder voice won’t fill a big room or reach the recording.',true)]],3)}
  draw()}
 input.oninput=draw
 $('.go').onclick=()=>{if(+input.value>12)return say('They still hear each other','The guests sit 3 feet apart, so each mic has to be within 1 foot of its own guest.',true);at=6;const v=+input.value;at=5;draw();at=6;bar();say('Both voices are clear',v+' inches from the mouth, and the other mic is at least three times as far away.');$('.go').hidden=$('label').hidden=true;$('.next').textContent='Next';$('.next').hidden=false;$('.next').focus({preventScroll:true})}
 $('.next').onclick=()=>{if(at===7){at=0;given=[];ui.unwin()}open();(at===5?input:$('.picks button:enabled')).focus({preventScroll:true})}
 open()
}
