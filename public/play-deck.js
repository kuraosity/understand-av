// Build the Stage: seven gaps, three choices each. The last one is about who, not what.
import {game,steps,shuffle} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',C='#ff5a50',T='#4a5a75',E='#7488a6'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>'
const line=(d,c,w,k='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+k+'/>'
const fill=(d,f,k='')=>'<path d="'+d+'" fill="'+f+'" '+k+'/>'
const gap=(x,y,w,h)=>'<rect class="gap" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12"/>'
// Box truss seen from the side: two long tubes with a zigzag between them
const truss=(x,y,n,up)=>{let d='';for(let i=0;i<n;i++){const a=i*34,b=a+17,c=a+34;d+=up?'M'+x+' '+(y+a)+'L'+(x+30)+' '+(y+b)+'L'+x+' '+(y+c):'M'+(x+a)+' '+(y+30)+'L'+(x+b)+' '+y+'L'+(x+c)+' '+(y+30)}return line(d,E,5)+(up?line('M'+x+' '+y+'v'+n*34+'M'+(x+30)+' '+y+'v'+n*34,T,8):line('M'+x+' '+y+'h'+n*34+'M'+x+' '+(y+30)+'h'+n*34,T,8))}
const light=(x,y,cable)=>rect(x-5,y,10,26,K)+rect(x-24,y+22,48,54,K,12)+rect(x-29,y+70,58,14,K,5)+rect(x-20,y+82,40,8,Y,4)+(cable?line('M'+(x+18)+' '+(y+30)+'q30 -20 6 -46',B,5):'')
const sandbag=x=>fill('M'+(x-30)+' 560q0 -30 30 -30t30 30z',E)
// How much is built so far
const scene=n=>{const up=n>6?0:190
 return rect(0,0,1000,600,F)+[...Array(18).keys()].map(i=>rect(80+i*50,60,26,n>3?430:430,i%2?P:'#dae5f3')).join('')+rect(0,560,1000,40,E)
 +truss(120,86,14,1)+truss(884,86,14,1)
 +(n>4?rect(82,546,106,16,K,4)+rect(846,546,106,16,K,4)+sandbag(98)+sandbag(174)+sandbag(870)+sandbag(938):'')
 +'<g class="lift" style="transform:translateY('+up+'px)">'+truss(136,96,22)+[260,420,580,740].map(x=>light(x,126,n>5)).join('')+'</g>'
 +(n>2?line('M250 380V452M390 380V452M530 380V452M670 380V452M750 380V452M250 380H750M250 416H750',T,8):'')
 +[250,376,502,628].map(x=>rect(x,452,122,20,K,3)).join('')
 +(n>0?[258,372,498,624,742].map(x=>rect(x-5,472,10,88,T)).join('')+line('M262 556L368 476M632 476L738 556',E,5):'')
 +(n>0&&n<4?rect(420,510,70,50,D,6)+rect(500,524,54,36,S,6):'')
 +(n>3?rect(246,470,508,90,D,2)+[...Array(20).keys()].map(i=>rect(256+i*25,470,8,90,S)).join(''):'')
 +(n>1?rect(752,482,34,14,K)+rect(752,508,64,14,K)+rect(752,534,94,14,K)+line('M752 494h30M752 520h60M752 546h90',W,3)+line('M770 470V400L842 470V546',T,8):'')
 +[gap(244,474,512,88),gap(750,392,104,170),gap(240,368,520,86),gap(244,470,512,92),gap(76,528,118,40)+gap(840,528,118,40),gap(228,296,64,110)+gap(708,296,64,110),gap(130,276,768,50),''][n]}
const ROUNDS=[
 ['The decks need something under them','','Legs',['A skirt','Truss'],['A skirt is only fabric. It can’t hold anyone up.','Truss goes overhead. Something shorter goes here.'],'swap them to change the height.'],
 ['How do people get up there?','','Stairs with a handrail',['A ladder','A base plate'],['Not in dress shoes, and not in the dark.','That’s a foot for a tower.'],'white tape on each step helps people see the edge.'],
 ['Someone could step off the back','It’s dark behind the drape.','A railing',['A sign that says “Careful”','More light on the audience'],['Nobody reads a sign in the dark.','That makes the back of the stage look even darker.'],'it goes along the back and the sides, wherever there’s a drop.'],
 ['The front row can see the empty cases','','A skirt',['A railing','A safety cable'],['They’d see right through it.','That’s for lights, not for hiding things.'],'it hides the legs, the cases, and the cables.'],
 ['The towers need wide feet','They hold up everything overhead.','Base plates with weight',['A folded towel','Taller towers'],['Please don’t.','Taller makes it lean more easily, not less.'],'they spread the load, and the weight keeps them down.'],
 ['What if a clamp on a light fails?','Someone will be standing under it.','A safety cable on each light',['A second light','Stronger tape'],['Now two things could fall.','Tape doesn’t hold up lights.'],'if the clamp lets go, the steel cable catches the light.'],
 ['Time to lift the truss','Who’s in charge?','A qualified rigger',['Whoever is closest','The host'],['Closest isn’t the same as trained.','The host has a speech to practice.'],'The rigger checks the weight, clears the floor, and gives the word.']]
export function mount(host){
 const ui=game(host,{title:'Build the Stage',intro:'Fill in the missing pieces from the floor up. Tap the one that fits.',
  style:`.board svg{display:block;width:100%;height:auto}.gap{fill:#ffd27a59;stroke:#0f1b36;stroke-width:5;stroke-dasharray:14 10}.lift{transition:transform 1.8s cubic-bezier(.4,0,.2,1)}@media(prefers-reduced-motion:reduce){.lift{transition:none}}.say{margin:0 0 14px}.fact{margin:12px 0 0;color:var(--slate)}.fact:empty{display:none}.picks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}.picks button{min-height:64px;border-width:2px;border-bottom-width:5px;border-radius:16px;font-size:18px}.picks .nope{background:var(--blush);border-color:#b4401f;color:#b4401f}@media(max-width:600px){.picks{grid-template-columns:1fr;gap:9px}.picks button{min-height:52px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 600" role="img" aria-label="A stage seen from the front, with decks, two truss towers, a truss with four lights, and a curtain behind"></svg></div><p class="fact"></p><div class="picks"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,say}=ui;$('.board').before($('.say'));let at=0
 const open=(head,more)=>{
  $('svg').innerHTML=scene(at);steps($('.steps'),Array(at).fill('ok'),ROUNDS.length)
  const r=ROUNDS[at];if(!r)return
  say(r[0],r[1]||'Which piece goes here?');$('.fact').textContent=more||''
  $('.picks').replaceChildren(...shuffle([r[2],...r[3]]).map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{const i=r[3].indexOf(t);if(i>=0){b.classList.add('nope');b.disabled=true;return say('Not that one',r[4][i],true)}next(r)};return b}))
 }
 const next=r=>{
  at++
  if(at<ROUNDS.length)return open('',r[2]+': '+r[5]),$('.picks button').focus({preventScroll:true})
  // Draw the old height first, so the truss can be seen going up.
  const lift=$('.lift');lift.style.transform='translateY(0px)';$('svg').querySelectorAll('.gap').forEach(g=>g.remove());steps($('.steps'),Array(at).fill('ok'),ROUNDS.length)
  $('.picks').replaceChildren();$('.fact').textContent='';say('Up it goes',r[5]);$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('That stage is ready.','Built from the floor up, with a rigger for anything overhead.')
 }
 const begin=()=>{at=0;$('.next').hidden=true;ui.unwin();open()}
 $('.next').onclick=()=>{begin();$('.picks button').focus({preventScroll:true})}
 begin()
}
