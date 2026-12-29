// Set the Levels: three controls in a row. The first one decides how much hiss comes along.
import {game,steps} from './play-kit.js'
import {S,B,M,W,K,Y,O,T,E,C,G,N,rect,dot,line,fill,word,base} from './play-art.js'
// who's talking, how strong the mic signal is, what the room needs, and where the controls start
const ROUNDS=[['A quiet speaker, reading softly',-54,0,[20,0,0],'Turn up the mic gain until the first meter reaches the green box.'],['A host who shouts “Hello, everybody!”',-30,0,[54,0,0],'The first meter is in the red. Bring it back to the green box.'],['A big hall. The last crew left it like this.',-48,6,[26,10,18],'Start with the first meter, then work to the right.']]
const KN=[['Mic gain',0,60],['Channel fader',-40,10],['Speakers',-20,20]]
export function mount(host){
 const ui=game(host,{title:'Set the Levels',intro:'Get all three meters into their green boxes. Work from left to right.',
  style:base+`.set{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:14px}.set label{font-weight:600}.set span{display:block}.set b{color:var(--signal)}.go,.next{width:100%;margin-top:12px;min-height:54px;font-size:18px}@media(max-width:600px){.set{grid-template-columns:1fr;gap:4px}}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 360" role="img"></svg></div><div class="set">'+KN.map(([n,a,b])=>'<label><span>'+n+': <b></b></span><input type="range" min="'+a+'" max="'+b+'" step="1"></label>').join('')+'</div><button type="button" class="main go">Listen</button><button type="button" class="main next" hidden>Next voice</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 const v=()=>$$('input').map(i=>+i.value)
 const work=()=>{const [g,f,s]=v(),r=ROUNDS[at],pre=r[1]+g,ch=pre+f,room=ch+s-r[2];return{pre,ch,room}}
 const meter=(x,label,val,lo,hi)=>{const n=Math.max(0,Math.min(14,Math.round((val+30)/3)));return rect(x-74,30,148,268,'#02040b',12)+Array.from({length:14},(_,i)=>rect(x-52,270-i*17,104,12,i<n?(i<hi?i<lo?B:G:i<hi+2?O:C):'#4a5a75',3)).join('')+'<rect x="'+(x-64)+'" y="92" width="128" height="62" rx="9" fill="none" stroke="'+G+'" stroke-width="5"/>'+word(x,338,label,W,30)}
 const draw=()=>{const w=work(),[g,f,s]=v();$('svg').innerHTML=rect(0,0,1000,360,N)+line('M60 164H940',S,10)+meter(200,'After the gain',w.pre,9,11)+meter(500,'After the fader',w.ch,9,11)+meter(800,'In the room',w.room,9,11)
   +[[350,'M-14 -18L16 0L-14 18Z'],[650,'M-14 -18L16 0L-14 18Z']].map(([x,d])=>'<g transform="translate('+x+' 164)">'+fill(d,B)+'</g>').join('')
  $('svg').setAttribute('aria-label','Three meters. After the gain: '+(w.pre>3?'too loud':w.pre<-3?'too quiet':'healthy')+'. After the fader: '+(w.ch>3?'too loud':w.ch<-3?'too quiet':'healthy')+'. In the room: '+(w.room>3?'too loud':w.room<-3?'too quiet':'just right')+'.')
  $$('b').forEach((b,i)=>{b.textContent=[g,(f>0?'+':'')+f,(s>0?'+':'')+s][i]})}
 $$('input').forEach(i=>{i.oninput=draw})
 $('.go').onclick=()=>{const {pre,ch,room}=work(),f=v()[1]
  if(pre>3)return say('It sounds harsh','The first meter is in the red. Turn the mic gain down before you touch anything else.',true)
  if(pre<-3)return say(room>=-3?'Loud enough, but hissy':'Quiet and hissy','The mic gain is low, so everything after it turns up the hiss. Raise the gain.',true)
  if(Math.abs(f)>3)return say(f<0?'The fader is nearly closed':'The fader has no room left','Bring it close to 0. Then you can move it both ways during the show.',true)
  if(room>3)return say('Too loud for the room','The mixer is right. Turn the speakers down.',true);if(room<-3)return say('The back row can’t hear','The mixer is right. Turn the speakers up.',true)
  at++;const last=at===3;steps($('.steps'),Array(at).fill('ok'),3);say('Clean and clear',['A soft voice needs more gain, not more speaker.','A strong voice needs less gain. Everything after it stayed the same.','Gain up, fader back to 0, speakers down. Same volume, no hiss.'][at-1]);$$('input').forEach(i=>{i.disabled=true});$('.go').hidden=true;$('.next').textContent=last?'Play again':'Next voice';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('Three voices, and not a hiss.','Gain first, faders at 0, speakers last.')}
 const open=()=>{const r=ROUNDS[at];$$('input').forEach((i,k)=>{i.disabled=false;i.value=r[3][k]});$('.go').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),3);draw();say(r[0],r[4])}
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('input').focus({preventScroll:true})}
 open()
}
