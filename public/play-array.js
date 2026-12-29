// Aim the Speakers: two sliders tilt and curve a line array until every row lights up. Then hold back a delay tower until the sound from the stage reaches it.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6',G='#3cd296'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>',n=v=>+v.toFixed(1)
const N=8,X=150,TOP=88,HALF=5.6,FEET=226,NEED=200
const seat=(x,y,on)=>rect(n(x-11),n(y-24),22,20,on?S:'#8fa1b8',6)+rect(n(x-13),n(y-6),26,7,on?D:'#7488a6',3)
const span=(a,b,k)=>Array.from({length:k},(_,i)=>a+(b-a)*i/(k-1))
const ROOMS=[
 {name:'A long, flat floor',ask:'Tilt the speakers, then curve them, until every row is blue.',rows:span(262,930,18).map(x=>[x,440]),start:[2,6],good:'Nearly straight at the top, and curved at the bottom. That’s the shape you see at concerts.'},
 {name:'Now there’s a balcony',ask:'The top row is higher here. Keep the sound off the ceiling.',rows:[...span(262,690,12).map(x=>[x,440]),...span(700,930,7).map((x,i)=>[x,286-i*9])],start:[36,20],roof:true,good:'One set of speakers, two levels, and a quiet ceiling.'}]
export function mount(host){
 const ui=game(host,{title:'Aim the Speakers',intro:'Reach every row in two rooms. Then time a tower at the back of a field.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.pull{display:grid;grid-template-columns:1fr 1fr;gap:8px 32px;margin-top:14px}.pull.one{grid-template-columns:1fr}@media(max-width:600px){.pull{grid-template-columns:1fr}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 500" role="img"></svg></div><div class="pull"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,v=[],done
 const boxes=([tilt,curve])=>Array.from({length:N},(_,i)=>tilt+curve*Math.pow(i/(N-1),1.4))
 const room=()=>{
  const r=ROOMS[at],a=boxes(v),lit=r.rows.map(([x,y])=>{const g=Math.atan2(y-30-TOP-30,x-X)*180/Math.PI;return a.some(b=>Math.abs(b-g)<=HALF)}),up=r.roof&&a[0]-HALF<1.5
  let k='<defs><linearGradient id="ray" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+M+'" stop-opacity=".5"/><stop offset="1" stop-color="'+B+'" stop-opacity=".1"/></linearGradient><clipPath id="in"><path d="M0 22H1000'+(r.roof?'V232L690 292V326H1000':'')+'V450H0Z"/></clipPath></defs>'+rect(0,0,1000,500,F)
  k+='<g clip-path="url(#in)">'+a.map(b=>'<path transform="translate('+X+' '+(TOP+30)+') rotate('+n(b)+')" d="M0 0L1100 '+n(-1100*Math.tan(HALF*Math.PI/180))+'V'+n(1100*Math.tan(HALF*Math.PI/180))+'Z" fill="url(#ray)"/>').join('')+'</g>'
  k+=rect(0,0,1000,22,up?'#b4401f':K)+rect(0,450,1000,50,P)+rect(0,404,214,48,D,6)+rect(0,398,214,10,K)
  if(r.roof)k+='<path d="M684 290L1000 230V262L700 322H684Z" fill="'+E+'"/>'
  k+=r.rows.map(([x,y],i)=>seat(x,y,lit[i])).join('')
  let x=X,y=TOP-22;k+='<path d="M'+(X-4)+' 22V'+(y-2)+'" stroke="'+E+'" stroke-width="5"/>'
  a.forEach(b=>{k+='<g transform="translate('+n(x)+' '+n(y)+') rotate('+n(b)+')">'+rect(-42,0,46,17,K,3)+rect(0,2,4,13,B,1)+'</g>';const t=(b+90)*Math.PI/180;x+=18.5*Math.cos(t);y+=18.5*Math.sin(t)})
  $('svg').innerHTML=k;const c=lit.filter(Boolean).length,t=lit.length;$('svg').setAttribute('aria-label','Speakers hanging beside a stage, seen from the side. '+c+' of '+t+' rows are covered.')
  if(done)return
  if(c===t&&!up){win(r.good)}
  else say(c+' of '+t+' rows',up?'The top speaker is hitting the ceiling. That sound bounces back as mush.':!lit.at(-1)?'The back can’t hear. '+(a[0]>12?'Tilt up a little.':'Check the tilt.'):!lit[0]?'The front can’t hear. Add some curve.':'There’s a gap in the middle. Balance the two.',up)
 }
 const tower=()=>{
  const wait=v[0],px=700/FEET,sx=130,tx=sx+FEET*px*.86,front=sx+wait*1.13*px*.86,off=wait-NEED
  let k=rect(0,0,1000,500,F)+'<path d="M0 430Q500 410 1000 430V500H0Z" fill="'+G+'"/>'+rect(0,380,120,60,D,6)+rect(0,372,120,10,K)+[0,1,2,3,4,5].map(i=>'<g transform="rotate('+i*5+' 120 '+(120+i*20)+')">'+rect(84,120+i*20,42,17,K,3)+rect(122,122+i*20,4,13,B)+'</g>').join('')+rect(100,66,6,54,E)+rect(60,56,90,10,K)+rect(60,56,8,330,E)
  k+=[.35,.6,.82,1].map((o,i)=>{const r=Math.max(12,front-sx-(3-i)*26);return '<path d="M'+n(sx+r*Math.cos(-.62))+' '+n(210+r*Math.sin(-.62)*.8)+'A'+n(r)+' '+n(r*.8)+' 0 0 1 '+n(sx+r*Math.cos(.62))+' '+n(210+r*Math.sin(.62)*.8)+'" fill="none" stroke="'+S+'" stroke-width="'+(i===3?8:5)+'" stroke-linecap="round" opacity="'+o+'"/>'}).join('')
  k+=rect(n(tx-6),180,12,250,T)+rect(n(tx-34),420,80,14,K,4)+[0,1,2].map(i=>rect(n(tx-22),150+i*24,46,21,K,3)+rect(n(tx+20),153+i*24,4,15,Y)).join('')+[30,54,78].map((r,i)=>'<path d="M'+n(tx+30+r*.8)+' '+n(186-r*.6)+'A'+r+' '+r+' 0 0 1 '+n(tx+30+r*.8)+' '+n(186+r*.6)+'" fill="none" stroke="#c97f1c" stroke-width="'+(i===2?8:5)+'" stroke-linecap="round" opacity="'+[.5,.75,1][i]+'"/>').join('')
  k+=span(tx+70,970,5).map(x=>seat(x,428,off>=0&&off<=15)).join('')
  k+='<path d="M'+sx+' 470H'+n(tx)+'M'+sx+' 460v20M'+n(tx)+' 460v20" stroke="'+K+'" stroke-width="4" fill="none"/><rect x="'+n((sx+tx)/2-62)+'" y="452" width="124" height="36" rx="10" fill="'+W+'"/><text x="'+n((sx+tx)/2)+'" y="479" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="26" font-weight="700" fill="'+K+'">'+FEET+' feet</text>'
  $('svg').innerHTML=k;$('svg').setAttribute('aria-label','A stage on the left and a speaker tower '+FEET+' feet away. The tower waits '+wait+' milliseconds. The sound from the stage has traveled '+Math.round(wait*1.13)+' feet.')
  if(done)return
  if(off>=0&&off<=15)win('They arrive together. '+FEET+' ÷ 1,130 × 1,000 is 200 milliseconds.')
  else say('The tower waits '+wait+' ms',off<0?'The sound from the stage has only gone '+Math.round(wait*1.13)+' feet. People would hear the tower first.':'The stage sound already went past. Now the tower is late.')
 }
 let settle
 const win=good=>{clearTimeout(settle);const mine=at;settle=setTimeout(()=>{if(done||mine!==at)return;done=true;at++;steps($('.steps'),Array(at).fill('ok'),3);say(['Every row','Every row, both levels','Right on time'][at-1],good);const last=at===3;$('.next').textContent=last?'Play again':'Next';$('.next').hidden=false;at--;for(const x of $$('input'))x.disabled=true;at++;if(last)ui.win('The whole crowd hears one show.','Aim for the back, curve for the front, and make the tower wait.')},450);say(at===2?'They line up':'Every row is blue','Hold it there.')}
 const pull=(name,lo,hi,i,unit)=>{const l=document.createElement('label'),b=document.createElement('b'),r=document.createElement('input');r.type='range';r.min=lo;r.max=hi;r.step=i<0?5:1;r.value=v[Math.max(0,i)];const show=()=>{b.textContent=r.value+unit};l.append(name+' ',b,r);show();r.oninput=()=>{clearTimeout(settle);v[Math.max(0,i)]=+r.value;show();at<2?room():tower()};return l}
 const open=()=>{
  done=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),3);const p=$('.pull')
  if(at<2){v=[...ROOMS[at].start];p.className='pull';p.replaceChildren(pull('Tilt down',0,45,0,'°'),pull('Curve',0,75,1,'°'));room();say(ROOMS[at].name,ROOMS[at].ask)}
  else{v=[0];p.className='pull one';p.replaceChildren(pull('Make the tower wait',0,400,-1,' ms'));tower();say('A tower in the field','It should play just as the sound from the stage gets there.')}
 }
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('input').focus({preventScroll:true})}
 open()
}
