// Clear the Crowd: a projector on a balcony. Pick the lens, lift the picture over everyone, then square it up.
import {game,steps,shuffle} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,T,E,C,N,L,rect,dot,line,fill,word,base} from './play-art.js'
// The room from the side, in feet: the screen is at 0, the lens at 90, and the floor at 0. One foot is 9.4 units.
const u=9.4,X=f=>70+f*u,H=f=>520-f*u,FAR=90,LENS=21,TALL=10.1,ROWS=[13,20,27,34,41,48,55,62,69]
const LENSES=[['1.5 to 1',1.5,'That picture is 60 feet wide. It covers the whole wall.'],['3 to 1',3,'That picture is 30 feet wide. It spills past both sides of the screen.'],['5 to 1',5,'90 ÷ 18 = 5. The picture is 18 feet wide, and it fits.']]
const FIX=[['Use lens shift',1,'The projector sits level, and the lens moves the picture down. It’s square and sharp.'],['Tilt the projector down more',0,'The bottom gets wider still.'],['Move the screen closer',0,'The picture gets smaller, and it’s still crooked.']]
const under=(low,x)=>low+(LENS-low)*x/FAR
export function mount(host){
 const ui=game(host,{title:'Clear the Crowd',intro:'The projector is on the balcony, 90 feet from an 18-foot screen. Fill the screen, and keep everyone out of the light.',style:base+'.set{margin-top:14px}.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}',
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 110 1000 460" role="img"></svg></div><div class="picks" style="--n:3;--m:1"></div><div class="set" hidden><label>Height of the screen<input type="range" min="2" max="16" step="1"></label></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,range=$('input');$('.board').before($('.say'));let at,lens,low,square,tilt
 const hits=()=>{const r=ROWS.map(x=>under(low,x)<6.6);return{rows:r,bear:under(low,6)<10.4}}
 const side=()=>{
  const h=lens?FAR/lens*9/16:0,mid=low+TALL/2,lo=mid-h/2,hi=mid+h/2,hit=hits(),fit=lens===5
  return rect(0,0,1000,570,N)+rect(0,110,1000,30,K)+rect(0,520,1000,50,T)
   +(lens?fill('M'+X(FAR)+' '+H(LENS)+'L'+X(0)+' '+Math.max(140,H(hi))+'V'+Math.min(520,H(lo))+'Z',Y,'opacity=".42"'):'')
   +rect(52,H(low+TALL),16,TALL*u,W,3)+line('M60 140V'+H(low+TALL),E,4)+(low<4?'':line('M60 '+H(low)+'V'+H(4),E,3,'stroke-dasharray="3 9"'))
   +rect(40,H(4),130,4*u,D,4)
   +'<image href="/cast-'+(lens&&at===1&&hit.bear?'oops':'stage')+'.svg" x="88" y="'+(H(4)-62)+'" width="62" height="65"/>'
   +ROWS.map((x,i)=>{const bad=at===1&&fit&&hit.rows[i],c=bad?C:i%2?M:B;return dot(X(x),H(5.7),9.5,c)+rect(X(x)-13,H(4.6),26,4.6*u,c,11)}).join('')
   +rect(X(73),H(12),X(92)-X(73)+60,16,E,4)+rect(X(73),H(16),9,40,E,4)+rect(X(90),H(12)+16,16,12*u-16,E)
   +rect(X(FAR)-14,H(LENS)-22,70,44,W,9)+dot(X(FAR)-12,H(LENS),12,B)+line('M'+(X(FAR)+4)+' '+(H(LENS)+22)+'V'+H(12)+'M'+(X(FAR)+38)+' '+(H(LENS)+22)+'V'+H(12),E,7)
   +word(500,556,'90 feet',W,24)
 }
 // What the audience sees: a picture that's wider at the bottom until it's squared up
 const face=()=>{const k=square?0:tilt?120:62;return rect(0,0,1000,570,N)+rect(0,495,1000,75,T)+'<g transform="translate(90 104) scale(.82)">'+rect(232,78,536,302,W,4)+fill('M'+(250)+' 96H750L'+(750+k)+' '+(362+k*.22)+'H'+(250-k)+'Z',S,'opacity=".92"')+word(500,250,'Hello',W,92)+line('M232 78H768V380H232Z',W,9)+[0,1,2,3,4,5,6,7,8].map(i=>dot(100+i*100,508,26,i%2?M:B)+rect(62+i*100,532,76,60,i%2?M:B,24)).join('')+'</g>'}
 const draw=()=>{$('svg').innerHTML=at<2?side():face();const h=hits();$('svg').setAttribute('aria-label',at<2?'A room from the side. A projector on a balcony points at a screen above the stage.'+(at===1?(h.rows.some(Boolean)?' People in the front rows are in the light.':'')+(h.bear?' The bear on stage is in the light.':'')+(!h.bear?' The light passes above everyone.':''):''):'The picture on the screen is '+(square?'square.':'wider at the bottom than at the top.'));steps($('.steps'),Array(Math.min(at,3)).fill('ok'),3)}
 const choose=(list,go)=>{$('.picks').hidden=false;$('.set').hidden=true;$('.picks').replaceChildren(...list.map(x=>{const b=document.createElement('button');b.type='button';b.textContent=x[0];b.onclick=()=>{$$('.picks button').forEach(y=>y.classList.remove('nope'));if(!go(x))b.className='nope'};return b}))}
 const third=()=>{at=2;draw();say('Everyone’s clear. But look at the picture','The projector points down, so the bottom is wider than the top. What do you try first?')
  choose(shuffle(FIX),([name,ok,why])=>{tilt=name.startsWith('Tilt');square=!!ok;draw();if(!ok){say('Still crooked',why+' Try another.',true);return false}
   at=3;draw();$('.picks').hidden=true;$('.next').hidden=false;say('Square, sharp, and clear of the crowd',why);ui.win('Every seat sees the whole picture.','Lens first, then height, then shape.');$('.next').focus({preventScroll:true});return true});$('.picks button').focus({preventScroll:true})}
 const begin=()=>{at=0;lens=0;low=3;square=tilt=false;range.value=3;$('.next').hidden=true;ui.unwin();draw();say('Which lens fits?','Divide the distance by the width of the screen.')
  choose(LENSES,([name,n,why])=>{lens=n;draw();if(n!==5){say('Too big',why,true);return false}
   at=1;draw();$('.picks').hidden=true;$('.set').hidden=false;say('It fits. Then everybody stands up',why+' Now raise the screen until nobody is in the light.');range.focus({preventScroll:true});return true})}
 range.oninput=()=>{low=+range.value;draw();range.setAttribute('aria-valuetext',low+' feet off the floor')}
 range.onchange=()=>{range.oninput();const h=hits();if(h.rows.some(Boolean))return say('There are heads in the picture','Keep raising it.',true);if(h.bear)return say('The crowd is clear, but he isn’t','He’ll walk through the light all night. A little higher.',true);if(low>13)return say('Too high','The front rows would look straight up all night. Bring it down a little.',true);third()}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
