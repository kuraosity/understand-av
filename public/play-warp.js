// Fit the Picture: drag each corner until the projected picture lands on the shape. Arrow keys work, too.
import {game,steps} from './play-kit.js'
import {S,B,M,W,K,Y,T,E,N,G,rect,dot,line,fill,base} from './play-art.js'
// each round: its name, the four corners of the target, and where the picture starts
const ROUNDS=[['A screen that’s been bumped',[[300,140],[720,140],[720,400],[300,400]],[[240,90],[650,170],[790,430],[340,360]]],['The side of a box',[[330,90],[680,170],[680,410],[330,490]],[[250,150],[760,130],[740,450],[260,430]]],['The front of a little house',[[260,220],[500,70],[740,220],[500,470]],[[330,130],[600,110],[800,300],[430,400]]]]
const NAMES=['Top left','Top right','Bottom right','Bottom left'],TIPS=['Left','Top','Right','Bottom'],SNAP=24
const at4=(q,u,v)=>[0,1].map(k=>(1-u)*(1-v)*q[0][k]+u*(1-v)*q[1][k]+u*v*q[2][k]+(1-u)*v*q[3][k])
const poly=q=>'M'+q.map(p=>p.join(' ')).join('L')+'Z'
export function mount(host){
 const ui=game(host,{title:'Fit the Picture',intro:'The projector is on, but the picture misses the shape. Drag each corner to the yellow marks.',
  style:base+`.board{touch-action:none}.board svg{touch-action:none;user-select:none}.grip{cursor:grab;outline:0}.grip:focus-visible .ring{stroke:#ffffff;stroke-width:9}.grip.set{cursor:default}.next{width:100%;margin-top:14px;min-height:54px}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 560" role="group"><g class="back"></g><g class="light"></g><g class="grips"></g></svg></div><button type="button" class="main next" hidden>Next shape</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,q,set,hold=-1
 const names=()=>at===2?TIPS:NAMES
 const light=()=>{let s=fill(poly(q),S,'opacity=".82"');for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)s+=fill(poly([at4(q,i/6,j/4),at4(q,(i+1)/6,j/4),at4(q,(i+1)/6,(j+1)/4),at4(q,i/6,(j+1)/4)]),M,'opacity=".75"');s+=line(poly([at4(q,0,0),at4(q,1,0),at4(q,1,1),at4(q,0,1)]),W,4);$('.light').innerHTML=s
  $$('.grip').forEach((g,i)=>{g.setAttribute('transform','translate('+q[i].join(' ')+')');g.classList.toggle('set',set[i]);g.querySelector('.ring').setAttribute('fill',set[i]?G:'#0f1b36');g.setAttribute('aria-label',names()[i]+' corner'+(set[i]?', lined up':'. Use the arrow keys to move it.'))})}
 const back=()=>{const t=ROUNDS[at][1];$('.back').innerHTML=rect(0,0,1000,560,N)+rect(0,500,1000,60,T)+(at===1?fill('M330 90L680 170L860 130L520 60Z','#e3ebf5')+fill('M680 170L860 130V360L680 410Z','#8fa1b8'):'')+(at===2?rect(470,30,60,60,'#8fa1b8'):'')+fill(poly(t),'#dae5f3')+line(poly(t),Y,6,'stroke-dasharray="4 16"')+t.map(([x,y])=>dot(x,y,17,'none','stroke="'+Y+'" stroke-width="6"')).join('')}
 const drop=i=>{const [x,y]=ROUNDS[at][1][i];if(Math.hypot(q[i][0]-x,q[i][1]-y)>SNAP)return false;q[i]=[x,y];set[i]=true;light();const n=set.filter(Boolean).length
  if(n<4){say('That corner fits','Now the next one. '+(4-n)+' to go.');return true}
  at++;const last=at===3;steps($('.steps'),Array(at).fill('ok'),3);at--;light();at++;say('It fits',['Straight edges, square corners.','Now it looks like the picture belongs to the box.','A projector can cover any shape you can measure.'][at-1]);$('.next').textContent=last?'Play again':'Next shape';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('The whole house lit up.','Corners first, then the edges, then the small points in between.');return true}
 const move=(i,x,y)=>{q[i]=[Math.max(20,Math.min(980,x)),Math.max(20,Math.min(540,y))];light()}
 const open=()=>{q=ROUNDS[at][2].map(p=>[...p]);set=[0,0,0,0].map(()=>false);back();$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),3)
  $('.grips').innerHTML=[0,1,2,3].map(()=>'<g class="grip" tabindex="0" role="button">'+dot(0,0,44,'#ffffff','opacity="0"')+'<circle class="ring" r="21" stroke="'+B+'" stroke-width="7"/>'+line('M-9 0H9M0 -9V9',W,4)+'</g>').join('');light()
  $$('.grip').forEach((g,i)=>{g.onpointerdown=e=>{if(set[i])return;hold=i;g.focus({preventScroll:true});$('svg').setPointerCapture(e.pointerId);e.preventDefault()}
   g.onkeydown=e=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(!d||set[i])return;e.preventDefault();move(i,q[i][0]+d[0],q[i][1]+d[1]);drop(i)}})
  say(ROUNDS[at][0],'Drag a corner to its yellow mark.')}
 const svg=$('svg')
 svg.addEventListener('pointermove',e=>{if(hold<0)return;const r=svg.getBoundingClientRect();move(hold,Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*560))})
 for(const n of ['pointerup','pointercancel'])svg.addEventListener(n,()=>{if(hold<0)return;const i=hold;hold=-1;if(!drop(i))say('Not quite there','Bring it closer to the yellow mark.',true)})
 $('.next').onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('.grip').focus({preventScroll:true})}
 open()
}
