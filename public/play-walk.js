// Walk the Venue: five things in this ballroom will cause trouble. Tap one and see it fixed. Used by the venue walkthrough guide and the Plan an Event path.
import {game,steps} from './play-kit.js'
const I='#0f1b36',S='#0b5ae8',D='#0843b3',B='#7ccaff',P='#c2e0ff',W='#ffffff',M='#f1f7ff',G='#7488a6',O='#ffbe50',K='#4a5a75',L='#dae5f3',C='#b4401f'
const r=(x,y,w,h,f,q=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+k+'/>',c=(x,y,q,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+f+'"/>',l=(d,s,w,k='')=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+k+'/>',f=(d,q,k='')=>'<path d="'+d+'" fill="'+q+'" '+k+'/>'
const chair=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+r(-17,-46,34,30,S,7)+r(-21,-18,42,12,D,5)+l('M-14 -6v14M14 -6v14',I,5)+'</g>'
const crate=(x,y,w,h)=>r(x,y,w,h,K,6)+r(x+7,y+7,w-14,h-14,G,4)+l('M'+(x+w/2-13)+' '+(y+h/2)+'h26',I,5)
const drape=(x,w)=>r(x,58,w,238,D,6)+[.25,.5,.75].map(k=>l('M'+(x+w*k)+' 64v226',S,4)).join('')
const lamp=y=>l('M560 0V'+y,I,5)+f('M500 '+(y+34)+'q0-34 60-34t60 34z',O)+[508,543,577,612].map(x=>c(x,y+42,9,W)).join('')
// Each trouble spot: where to tap, how it looks before and after, what it's called, and what to do about it.
const SPOTS={
 window:{at:[42,48,330,236],name:'A big window',yes:'The morning sun lands right on the screen.',fix:'Close the curtains, and come back at 9 a.m. to check.',
  draw:on=>r(48,58,160,238,W,6)+r(56,66,144,222,B)+c(150,116,24,O)+l('M128 66v222M56 178h144',W,8)+(on?drape(42,86)+drape(128,86):drape(36,26)+drape(194,26)+f('M200 74L690 96V262L200 284z',O,'opacity=".42"'))},
 lamp:{at:[490,0,140,146],name:'A chandelier',yes:'It hangs in front of the screen, so the back rows lose the top line.',fix:'Ask the venue to raise it, or move the screen.',
  draw:on=>on?lamp(4):lamp(78)},
 column:{at:[742,20,72,418],name:'A column',yes:'Guests behind it can’t see the stage at all.',fix:'Leave those chairs out. Sit there yourself to be sure.',
  draw:on=>(on?'':chair(778,470)+chair(836,470))+r(752,24,52,408,L)+r(742,14,72,18,G,4)+r(742,424,72,18,G,4)},
 cable:{at:[236,396,122,142],name:'A cable on the floor',yes:'It’s in the aisle, right where people walk.',fix:'Run it along the wall. If it has to cross, cover it.',
  draw:on=>on?l('M264 380v11H330',I,6):l('M264 380v14c0 34 74 22 66 60s-66 26-44 86',I,8)},
 exit:{at:[846,120,140,300],name:'Cases by the exit',yes:'The way out has to stay clear, all day.',fix:'Find another home for empty cases before event day.',
  draw:on=>r(860,152,112,232,S,5)+r(870,162,92,222,D,3)+r(866,116,100,28,'#2fb57c',5)+'<text x="916" y="137" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="800" fill="'+W+'">EXIT</text>'+c(952,282,6,O)+(on?'':crate(852,322,76,92)+crate(914,346,66,68)+crate(864,262,54,60))}
}
// Things that look suspicious and are fine. Each answer still teaches something.
const FINE={
 stage:{at:[330,322,330,70],name:'The stage',text:'Solid, and high enough to see over the front row.'},
 lectern:{at:[352,236,62,92],name:'The lectern',text:'It’s off to the side, so it doesn’t block the screen.'},
 screen:{at:[424,96,276,170],name:'The screen',text:'It’s high enough to see over heads. But look at what’s around it.'},
 outlet:{at:[236,326,56,56],name:'An outlet',text:'Handy! Still, ask which outlets share a circuit.'}
}
const LECTERN=r(374,256,20,68,D)+r(360,318,48,12,D,4)+f('M346 232l76 14v16l-76-6z',S)+l('M384 240c0-16 4-22 14-26',I,4)+c(400,212,6,I)
export function mount(host){
 const ui=game(host,{title:'Walk the Venue',intro:'It looks perfect. Tap five things that will cause trouble on the day.',
  style:`.board svg{display:block;width:100%;height:auto;touch-action:manipulation}.spot{cursor:pointer;outline:none}.spot .hit{fill:transparent}.spot:focus-visible .hit{stroke:var(--signal);stroke-width:5}.spot.got{cursor:default}.tick{animation:in .45s cubic-bezier(.2,1.8,.4,1) both;transform-box:fill-box;transform-origin:center}@keyframes in{from{scale:0}}.no-spot{animation:shake .3s}@keyframes shake{25%{translate:-4px}75%{translate:4px}}.say{min-height:104px}@media(max-width:560px){.say{min-height:150px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 540" role="group" aria-label="A hotel ballroom with a stage, a screen, a window, a chandelier, a column, chairs, and an exit"></svg></div><div class="row"><button type="button" class="main next" hidden>Play again</button><button type="button" class="hint">Give me a hint</button></div>'})
 const {$,$$,say}=ui,svg=$('svg'),names=Object.keys(SPOTS);let got=[]
 const back=()=>r(0,0,1000,400,M)+r(0,396,1000,144,P)+r(0,388,1000,10,L)
 const front=()=>r(424,96,276,170,I,5)+r(433,105,258,152,S,2)+'<text x="562" y="166" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="36" font-weight="700" fill="'+W+'">Welcome!</text>'+r(492,190,140,12,B,6)+r(516,214,92,12,B,6)+r(236,326,56,56,W,9,'stroke="'+G+'" stroke-width="4"')+l('M255 344v10M273 344v10M264 364v4',I,5)+f('M330 330h330l22 62H308z',K)+r(308,384,374,14,I,4)+LECTERN
 const paint=(focus)=>{
  const on=k=>got.includes(k),tick=k=>{const [x,y,w,h]=SPOTS[k].at,a=x+w/2,b=k==='lamp'?96:k==='cable'?y-8:y+h/2;return on(k)?'<g class="'+(k===got.at(-1)?'tick':'')+'">'+c(a,b,25,'#2fb57c')+l('M'+(a-11)+' '+b+'l8 9 14-17',W,6)+'</g>':''}
  svg.innerHTML=back()+front()+SPOTS.window.draw(on('window'))+SPOTS.lamp.draw(on('lamp'))+SPOTS.exit.draw(on('exit'))+[372,440,508,576,644].map(x=>chair(x,470,.98)).join('')+[60,128,196].map(x=>chair(x,470,.98)).join('')+[92,160,228,372,440,508,576,644,712].map(x=>chair(x+14,526,1.12)).join('')+SPOTS.cable.draw(on('cable'))+SPOTS.column.draw(on('column'))+names.map(tick).join('')
   +Object.entries({...FINE,...SPOTS}).map(([k,s])=>'<g class="spot'+(on(k)?' got':'')+'" data-k="'+k+'" role="button" tabindex="0" aria-label="'+s.name+(on(k)?', fixed':'')+'"><rect class="hit" x="'+s.at[0]+'" y="'+s.at[1]+'" width="'+s.at[2]+'" height="'+s.at[3]+'" rx="8"/></g>').join('')
  steps($('.steps'),got.map(()=>'ok'),5,got.length+' of 5 found')
  if(focus)svg.querySelector('[data-k="'+focus+'"]')?.focus({preventScroll:true})
 }
 const tap=k=>{
  if(got.length===5)return
  if(!SPOTS[k]){const g=svg.querySelector('[data-k="'+k+'"]');g.classList.remove('no-spot');void g.getBoundingClientRect();g.classList.add('no-spot');return say(FINE[k].name+' is fine',FINE[k].text)}
  if(got.includes(k))return say('You fixed that one',SPOTS[k].fix)
  got.push(k);paint(k);say(SPOTS[k].yes,SPOTS[k].fix)
  if(got.length===5){$('.hint').hidden=true;$('.next').hidden=false;ui.win('You found all five.','Each one is easy to fix before event day. On the morning, not so much.')}
 }
 svg.onclick=e=>{const g=e.target.closest('.spot');if(g)tap(g.dataset.k);else say('Nothing wrong there','Look at the light, the view, and the ways in and out.')}
 svg.onkeydown=e=>{const g=e.target.closest('.spot');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(g.dataset.k)}}
 const HINT={window:'It’s sunny out. Where does the light go?',column:'Sit in every chair in your head. Which one is no good?',lamp:'Look up.',cable:'Look down. Where will people walk?',exit:'How would everyone leave in a hurry?'}
 $('.hint').onclick=()=>{const k=names.find(x=>!got.includes(x));if(k)say(HINT[k],'You’ve found '+got.length+' of 5.')}
 const begin=()=>{got=[];paint();ui.unwin();$('.next').hidden=true;$('.hint').hidden=false;say('Where would you worry?','Tap anything in the room.')}
 $('.next').onclick=begin;begin()
}
