// Blend the Screens: overlap two projectors, fade the bright band away, then find the seams in a wider picture.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,K,Y,T,E,N,rect,dot,line,fill,word,base} from './play-art.js'
export function mount(host){
 const ui=game(host,{title:'Blend the Screens',intro:'Two projectors, one wide picture. Bring them together, then make the seam disappear.',
  style:base+`label{display:block;margin-top:14px;font-weight:600}.go,.next{width:100%;margin-top:14px;min-height:54px;font-size:18px}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 400" role="img"></svg></div><label><span></span><input type="range"></label><div class="picks" style="--n:3;--m:1" hidden></div><button type="button" class="main go">Check it</button><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at,done
 const input=$('input'),v=()=>+input.value
 // each picture is 440 wide; the overlap is a share of that
 const draw=()=>{const over=at===0?v():18,fade=at===0?0:at===1?v():100,ow=440*over/100,x0=500-(880-ow)/2,x1=x0+440-ow,top=60,h=230
  const wave=(x,w)=>line(Array.from({length:Math.ceil(w/10)+1},(_,i)=>{const X=Math.min(x+w,x+i*10);return (i?'L':'M')+X.toFixed(1)+' '+(175+44*Math.sin((X-x0)/62)).toFixed(1)}).join(''),B,9)
  let s=rect(0,0,1000,400,N)+rect(40,40,920,270,'#e3ebf5',6)
  if(at===2){for(const [i,x] of [70,345,620].entries())s+=rect(x,80,310,190,S,0,'opacity=".62"')+word(x+[138,155,172][i],192,i+1,W,64);s+=rect(345,80,35,190,Y,0,'opacity=".55"')+rect(620,80,35,190,Y,0,'opacity=".55"')}
  else{s+=rect(x0,top,440,h,S)+rect(x1,top,440,h,S)+wave(x0,880-ow)
   if(!over)s+=rect(x0+437,top,6,h,'#f1f7ff')
   if(over)s+=rect(x1,top,ow,h,W,0,'opacity="'+(.5*(1-fade/100)).toFixed(2)+'"')
   if(at===0)s+=line('M'+x0+' 48H'+(x0+440),Y,7)+line('M'+x1+' 302H'+(x1+440),B,7)
   s+=[x0+220,x1+220].map((x,i)=>rect(x-44,346,88,40,T,8)+dot(x,346,13,W)+fill('M'+(x-6)+' 340L'+(x-(i?90:90))+' 312H'+(x+90)+'L'+(x+6)+' 340Z','#7ccaff33')).join('')}
  $('svg').innerHTML=s;$('svg').setAttribute('aria-label',at===2?'Three pictures side by side. The first meets the second, and the second meets the third.':'Two projected pictures. Overlap '+Math.round(over)+' percent. Fade '+Math.round(fade)+' percent.')
  $('label span').textContent=at===0?'Overlap: '+(v()<10?'a bit more':v()>20?'a bit less':'just right'):'Fade: '+(v()<90?'still too bright':'just right')}
 const open=()=>{done=false;$('.next').hidden=true;$('label').hidden=at===2;$('.picks').hidden=at!==2;$('.go').hidden=at===2;steps($('.steps'),Array(at).fill('ok'),3)
  if(at===0){input.min=0;input.max=50;input.step=1;input.value=0;say('There’s a line down the middle','Slide the pictures together until there’s room for a good fade.')}
  if(at===1){input.min=0;input.max=100;input.step=5;input.value=0;say('Now the overlap is too bright','Two projectors are hitting the same spot. Fade one out while the other fades in.')}
  if(at===2){$$('.picks button').forEach(b=>{b.disabled=false});say('Now add a third projector','How many seams need a fade?')}
  draw()}
 const pass=(t,x)=>{at++;done=true;const last=at===3;steps($('.steps'),Array(at).fill('ok'),3);say(t,x);$('.go').hidden=true;$('.next').textContent=last?'Play again':'Next';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('Three projectors, and it looks like one.','Overlap the pictures, then fade every seam.')}
 input.oninput=()=>{if(!done)draw()}
 $('.go').onclick=()=>{const x=v();if(at===0){if(x<10)return say('That’s too thin','A fade needs more room. Aim for 10 to 20 percent of the width.',true);if(x>20)return say('That’s more than you need','You’re giving away width and light. Aim for 10 to 20 percent.',true);return pass('Good overlap',x+' percent leaves plenty of room for a fade.')}
  if(x<90)return say('You can still see a bright band','Make the fade as wide as the overlap.',true);pass('Where did it go?','One picture fades out exactly as the other fades in.')}
 $('.picks').append(...[['One','There’s a seam on each side of the middle picture.'],['Two',''],['Three','Count the places where two pictures meet.']].map(([t,no])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{if(no)return say('Not quite',no,true);$$('.picks button').forEach(x=>{x.disabled=true});pass('That’s it','One seam on each side of the middle picture.')};return b}))
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}open();(at===2?$('.picks button'):input).focus({preventScroll:true})}
 at=0;open()
}
