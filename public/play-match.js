// Make Them Match: set a laptop to a picture the gear can take, then fix the one laptop that can't change.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,G,rect,dot,line,fill,word,base} from './play-art.js'
const SIZE=['4K','1080p'],RATE=['60','50']
// name, message, the laptop's first setting, the gear, and what works
const R=[
 {t:'The screen says “Unsupported”',x:'Read what it takes, then set the laptop to match.',from:[0,0],mid:'',outs:[['Screen',['1080p60','1080p50']]],win:['There’s the picture','The laptop was sending 4K, and this screen stops at 1080p.']},
 {t:'The switcher’s input is black',x:'This one was set up for a show in Europe. Check its list.',from:[1,0],mid:'Switcher',takes:['1080p50'],outs:[['Screen',['1080p50']]],win:['It takes the picture now','The size was right all along. Only the speed was wrong.']},
 {t:'One screen works, and the other is black',x:'The splitter sends both the same picture. Find one they can both show.',from:[0,0],mid:'Splitter',outs:[['Screen A',['4K60','1080p60']],['Screen B',['1080p60']]],win:['Both screens are on','1080p60 is the best picture they can both show.']},
 {t:'This old laptop only sends 1024 × 768',x:'It can’t be changed, and the switcher takes 1080p50. What do you add?',lock:'1024 × 768',mid:'Switcher',takes:['1080p50'],outs:[['Screen',['1080p50']]],win:['The scaler did it','It turned the old laptop’s picture into 1080p50.']}]
const list=(x,y,a)=>a.map((t,i)=>rect(x-74,y+i*50,148,42,W,10,'stroke="'+P+'" stroke-width="3"')+word(x,y+31+i*50,t,K,28)).join('')
const laptop=(x,y,t)=>rect(x-105,y-130,210,136,K,12)+rect(x-94,y-119,188,114,S,5)+word(x,y-50,t,W,t.length>7?30:t.length>5?37:42)+fill('M'+(x-132)+' '+(y+6)+'H'+(x+132)+'L'+(x+112)+' '+(y+26)+'H'+(x-112)+'Z',E)
const picture=(x,y,w,h)=>rect(x,y,w,h,B)+dot(x+w*.76,y+h*.3,h*.13,Y)+fill('M'+x+' '+(y+h)+'L'+(x+w*.32)+' '+(y+h*.38)+'L'+(x+w*.56)+' '+(y+h*.74)+'L'+(x+w*.7)+' '+(y+h*.56)+'L'+(x+w)+' '+(y+h)+'Z',S)
const screen=(x,y,on,black)=>rect(x-112,y-74,224,140,K,10)+(on?picture(x-102,y-64,204,120):rect(x-102,y-64,204,120,'#02040b')+(black?'':word(x,y+6,'Unsupported',Y,28)))+rect(x-10,y+66,20,18,E)+rect(x-46,y+82,92,10,E,5)
export function mount(host){
 const ui=game(host,{title:'Make Them Match',intro:'The cables are fine. The laptop is sending a picture the gear can’t take. Fix four of them.',
  style:base+`.board{background:#f1f7ff}.sets{display:grid;gap:12px;grid-template-columns:1fr 1fr;margin-top:14px}.sets[hidden]{display:none}.sets b{display:block;font-size:15px;margin-bottom:6px}.sets .picks{margin:0}.go,.next{width:100%;margin-top:14px;min-height:54px;font-size:18px}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 400" role="img"></svg></div><div class="sets"><div><b id="z">Size</b><div class="picks size" role="group" aria-labelledby="z"></div></div><div><b id="r">Pictures a second</b><div class="picks rate" role="group" aria-labelledby="r"></div></div></div><div class="picks add" style="--n:3;--m:1" hidden></div><button type="button" class="main go">Connect</button><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,set=[0,0],live=[0,0],box=false
 const sends=v=>SIZE[v[0]]+RATE[v[1]]
 // what each screen shows for the picture now being sent
 const shows=()=>{const r=R[at],f=r.lock?(box?'1080p50':'old'):sends(live),gate=!r.takes||r.takes.includes(f);return r.outs.map(o=>gate&&o[1].includes(f))}
 const draw=()=>{const r=R[at],on=shows(),two=r.outs.length===2,sy=two?[100,290]:[180],X=box?[150,355,560,830]:[160,0,490,820]
  let s=rect(0,0,1000,400,'#f1f7ff')
  if(r.mid){s+=line('M'+(X[0]+100)+' 210H'+X[2],K,9);sy.forEach(y=>{s+=line('M'+X[2]+' 210C'+(X[2]+110)+' 210 '+(X[3]-200)+' '+y+' '+(X[3]-108)+' '+y,on.every(Boolean)?S:K,9)})}else s+=line('M'+(X[0]+100)+' 210C480 210 520 180 '+(X[3]-108)+' 180',on[0]?S:K,9)
  s+=laptop(X[0],230,r.lock||sends(set))
  if(box)s+=rect(X[1]-62,170,124,80,Y,14)+word(X[1],220,'Scaler',K,30)
  if(r.mid){s+=rect(X[2]-88,166,176,88,K,14)+word(X[2],210,r.mid,W,32)+[0,1,2,3].map(i=>dot(X[2]-36+i*24,234,6,on.every(Boolean)?G:C)).join('');if(r.takes)s+=word(X[2],296,'Takes',T,28)+list(X[2],308,r.takes)}
  r.outs.forEach((o,i)=>{s+=screen(X[3],sy[i],on[i],!!r.takes||two);if(two)s+=list(X[3]-262+68,sy[i]+(i?18:-92),o[1].slice(0,2)).replace(/$/,'')
   else if(!r.takes)s+=word(X[3],312,'Takes',T,28)+o[1].map((t,k)=>rect(X[3]-154+k*158,326,150,44,W,10,'stroke="'+P+'" stroke-width="3"')+word(X[3]-79+k*158,358,t,K,28)).join('')})
  $('svg').innerHTML=s
  $('svg').setAttribute('aria-label','The laptop is set to '+(r.lock||sends(set))+'. '+(r.takes?'The switcher takes '+r.takes.join(' or ')+'. ':'')+r.outs.map((o,i)=>o[0]+(r.takes?'':' takes '+o[1].join(' or '))+(on[i]?' and shows a picture':' and shows no picture')).join('. ')+'.')}
 const press=()=>[['.size',0],['.rate',1]].forEach(([c,k])=>$$(c+' button').forEach((b,i)=>b.setAttribute('aria-pressed',set[k]===i)))
 const open=()=>{const r=R[at];box=false;set=[...(r.from||[0,0])];live=[...set];$('.next').hidden=true;$('.sets').hidden=$('.go').hidden=!!r.lock;$('.add').hidden=!r.lock;press();steps($('.steps'),Array(at).fill('ok'),4);say(r.t,r.x);draw()}
 const solved=()=>{const w=R[at].win;draw();const last=at===3;steps($('.steps'),Array(at+1).fill('ok'),4);say(...w);$('.sets').hidden=$('.go').hidden=$('.add').hidden=true;$('.next').textContent=last?'Play again':'Next';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('All four are on screen.','Ask what the gear takes, then set the laptop to match.')}
 const wrong=()=>{const r=R[at],f=sends(live);if(at===0)return['Still “Unsupported”','This screen can’t show 4K at any speed. Look at its list again.'];if(at===1)return live[0]===0?['Still black','It wants 1080p. Then check the speed.']:['Still black','The size is right. Now look at the speed on its list.'];return f==='4K60'?['Screen B is still black','It can’t show 4K. Look for something on both lists.']:['Now neither one works','Both lists say 60. Look at the size too.']}
 ;[['.size',SIZE,0],['.rate',RATE,1]].forEach(([c,a,k])=>$(c).append(...a.map((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{set[k]=i;press();draw()};return b})))
 $('.add').append(...[['A longer cable','The laptop would still send the same old picture.'],['A converter','That changes the plug. The picture inside stays the same size and speed.'],['A scaler','']].map(([t,no])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{if(no)return say('Still black',no,true);box=true;solved()};return b}))
 $('.go').onclick=()=>{live=[...set];if(shows().every(Boolean))return solved();draw();say(...wrong(),true)}
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}else at++;open();(R[at].lock?$('.add button'):$('.size button')).focus({preventScroll:true})}
 open()
}
