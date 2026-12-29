// Find the Clear Channels: place three more mics where the extra signals from each pair won't land on anyone.
import {game,steps} from './play-kit.js'
import {S,B,M,W,K,Y,O,T,E,C,N,G,rect,dot,line,fill,word,base} from './play-art.js'
const LOW=524,HIGH=542,TV=[530,536],START=[5245,5259],NEAR=3,CLOSE=4
const X=f=>40+(f/10-LOW)/(HIGH-LOW)*920,show=f=>(f/10).toFixed(1)
// everything is kept in tenths of a megahertz, so the sums are exact
const extras=list=>list.flatMap((a,i)=>list.flatMap((b,j)=>i===j?[]:[[2*a-b,i,j]]))
export const clash=(list,f)=>{if(f>TV[0]*10-2&&f<TV[1]*10+2)return ['tv'];const near=list.findIndex(x=>Math.abs(x-f)<CLOSE);if(near>=0)return ['near',near];const all=[...list,f]
 for(const [e,i,j] of extras(all)){const hit=all.findIndex((x,k)=>k!==i&&k!==j&&Math.abs(x-e)<NEAR);if(hit>=0)return ['extra',i,j,hit,e]}return null}
export function mount(host){
 const ui=game(host,{title:'Find the Clear Channels',intro:'Two mics are on the air. Slide each new mic along until its marker turns green.',
  style:base+`label{display:block;margin-top:14px;font-weight:600}.fine{display:grid;grid-template-columns:56px 1fr 56px;gap:10px;align-items:center}.fine button{padding:0;font-size:24px}.go,.next{width:100%;margin-top:12px;min-height:54px;font-size:18px}.key{display:flex;flex-wrap:wrap;gap:4px 18px;margin:10px 0 0;font-size:15px;color:var(--slate)}.key i{display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:3px}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 330" role="img"></svg></div><p class="key"><span><i style="background:#3f9dff"></i>Your mics</span><span><i style="background:#ffbe50"></i>Extra signals</span><span><i style="background:#7488a6"></i>TV station</span></p><label><span aria-live="polite"></span><span class="fine"><button type="button" aria-label="A little lower">−</button><input type="range" min="5241" max="5419" step="1" value="5300"><button type="button" aria-label="A little higher">+</button></span></label><button type="button" class="main go">Use this channel</button><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let list
 const input=$('input'),f=()=>+input.value
 const draw=()=>{const live=list.length<5,bad=live&&clash(list,f()),tint=bad?C:G
  $('svg').innerHTML=rect(0,0,1000,330,N)+rect(X(TV[0]*10),70,X(TV[1]*10)-X(TV[0]*10),190,T,6)+word((X(5300)+X(5360))/2,170,'TV',W,40)
   +extras(list).filter(([e])=>e>LOW*10&&e<HIGH*10).map(([e])=>line('M'+X(e)+' 258V188',O,6)).join('')
   +list.map((x,i)=>fill('M'+(X(x)-15)+' 260L'+(X(x)-5)+' 90H'+(X(x)+5)+'L'+(X(x)+15)+' 260Z',M)+dot(X(x),78,21,S)+word(X(x),87,i+1,W,25)).join('')
   +rect(30,260,940,5,E)+[524,527,530,533,536,539,542].map(n=>word(Math.min(955,Math.max(45,X(n*10))),304,n,'#c2e0ff',26)).join('')
   +(live?line('M'+X(f())+' 36V260',tint,8)+fill('M'+(X(f())-14)+' 18H'+(X(f())+14)+'L'+X(f())+' 42Z',tint):'')
  $('svg').setAttribute('aria-label','Channels from 524 to 542 megahertz. Mics at '+list.map(show).join(', ')+'. A TV station fills 530 to 536.');$('label>span').textContent=live?'Mic '+(list.length+1)+': '+(!bad?'this spot is clear':bad[0]==='tv'?'the TV station is here':bad[0]==='near'?'too close to Mic '+(bad[1]+1):'an extra signal is in the way'):'All five are placed';steps($('.steps'),Array(list.length-2).fill('ok'),3)}
 input.oninput=draw;$$('.fine button').forEach((b,i)=>{b.onclick=()=>{input.value=f()+(i?1:-1);draw()}})
 $('.go').onclick=()=>{const x=f(),bad=clash(list,x),me=list.length;if(bad){const who=k=>k===me?'this mic':'Mic '+(k+1)
   return say(bad[0]==='tv'?'That’s the TV station':bad[0]==='near'?'Too close to Mic '+(bad[1]+1):'An extra signal gets in the way',bad[0]==='tv'?'Its signal fills everything from 530 to 536. Try either side of it.':bad[0]==='near'?'Leave a bit more space between them.':'Mic '+(Math.min(bad[1],bad[2])+1)+' and '+who(Math.max(bad[1],bad[2]))+' make one at '+show(bad[4])+', right by '+who(bad[3])+'.',true)}
  list.push(x);draw();if(list.length<5)return say('Mic '+list.length+' is clear','New extra signals just appeared. Find a spot for Mic '+(list.length+1)+'.')
  $('.go').hidden=true;$('label').hidden=true;$('.next').hidden=false;$('.next').focus({preventScroll:true});say('Five mics, all clear',list.map(show).join(', ')+'.');ui.win('Every mic has its own quiet spot.','Uneven gaps do the trick. For forty mics, let the software do the sums.')}
 const begin=()=>{list=[...START];input.value=5300;ui.unwin();$('.go').hidden=false;$('label').hidden=false;$('.next').hidden=true;draw();say('Where does Mic 3 fit?','Look for a green marker, away from the TV station and the orange lines.')}
 $('.next').onclick=()=>{begin();input.focus({preventScroll:true})}
 begin()
}
