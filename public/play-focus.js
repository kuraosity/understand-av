// Focus the Spotlight: aim, size, edge, and trim, in the order a crew does it.
import {game,steps} from './play-kit.js'
const X=370,Y=262
const STEP=[
 ['Aim it at him','Slide the light until it’s on him.'],
 ['Now set the size','Give him room for one step each way, and no more.'],
 ['There’s a hard line on the curtain','It should blend with the light beside it. Which edge do you want?'],
 ['It’s hitting the screen','Push in one blade to cut the right side of the light. Careful, the picture is flipped inside the light.']]
export function mount(host){
 const ui=game(host,{title:'Focus the Spotlight',intro:'He’s on his mark, and the light isn’t. Fix it in four steps.',
  style:`.scene svg{display:block;width:100%;height:auto}.set{margin-top:14px;min-height:64px}.set span{display:block;margin-bottom:8px}.kinds{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px;min-height:64px}.kinds.two{grid-template-columns:1fr 1fr}.kinds button{min-height:60px;padding:8px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:17px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}@media(max-width:600px){.kinds{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene"></div></div><div class="set"><label><span></span><input type="range"></label></div><div class="kinds" hidden></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,range=$('input'),kinds=$('.kinds')
 let at=0,s
 const paint=()=>{
  const bear='<image href="/cast-stage.svg" x="'+(X-150)+'" y="118" width="300" height="315"/>'
  const cut=s.cut?{Left:'<rect x="0" y="0" width="522" height="500"/>',Right:'<rect x="'+(s.x-60)+'" y="0" width="950" height="500"/>',Top:'<rect y="0" width="950" height="330"/>',Bottom:'<rect y="190" width="950" height="500"/>'}[s.cut]:'<rect width="950" height="500"/>'
  const soft=s.soft?' filter="url(#s)"':''
  $('.scene').innerHTML='<svg viewBox="0 0 950 500" role="img" aria-label="'+['The bear on a dark stage beside a big screen. The light is '+(Math.abs(s.x-X)<=35?'on him.':'off to one side.'),'The light is on the bear. It’s '+(s.r<165?'small.':s.r>215?'very wide.':'about his size.'),'The light on the bear has a '+(s.soft?'soft':'sharp')+' edge.','The light on the bear '+(s.cut==='Left'?'stops before the screen.':'spills onto the screen.')][Math.min(at,3)]+'"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11"/></filter><clipPath id="c">'+cut+'</clipPath><clipPath id="p"><circle cx="'+s.x+'" cy="'+Y+'" r="'+s.r+'"/></clipPath></defs><rect width="950" height="500" fill="#0f1b36"/>'+[...Array(8)].map((_,i)=>'<path d="M'+(60+i*120)+' 0V430" stroke="#0843b3" stroke-width="26" opacity=".35"/>').join('')+'<rect y="430" width="950" height="70" fill="#0843b3"/><rect x="540" y="90" width="370" height="222" rx="8" fill="#4a5a75"/><rect x="552" y="102" width="346" height="198" fill="#0b5ae8"/><path d="M590 160H790M590 205H850" stroke="#c2e0ff" stroke-width="18" stroke-linecap="round"/><g opacity=".35">'+bear+'</g><g clip-path="url(#c)"><circle cx="'+s.x+'" cy="'+Y+'" r="'+s.r+'" fill="#ffd27a" opacity=".78"'+soft+'/><g clip-path="url(#p)">'+bear+'</g></g></svg>'
  steps($('.steps'),Array(at).fill('ok'),4)
 }
 const setup=(why='')=>{
  $('.set').hidden=at>1;kinds.hidden=at<2||at>3
  if(at<2){const [a,b,v]=at?[70,340,330]:[90,840,790];$('.set span').textContent=at?'Size of the light':'Aim, left to right';range.min=a;range.max=b;range.step=at?5:10;range.value=v;s[at?'r':'x']=at?v:s.x;if(at)s.r=v}
  if(at===2||at===3){kinds.classList.toggle('two',at===2);kinds.innerHTML=(at===2?['Sharp edge','Soft edge']:['Top blade','Bottom blade','Left blade','Right blade']).map(n=>'<button type="button">'+n+'</button>').join('');$$('.kinds button').forEach(b=>b.onclick=()=>press(b))}
  paint();say(STEP[at][0],(why?why+' ':'')+STEP[at][1])
 }
 const go=why=>{at++;if(at<4){setup(why);(at<2?range:$('.kinds button')).focus({preventScroll:true});return}
  $('.set').hidden=kinds.hidden=true;paint();say('Locked',why);$('.next').hidden=false;ui.win('That’s a clean focus.','Aim, size, edge, trim. It’s the same four steps for every light.')}
 const press=b=>{
  const n=b.textContent;$$('.kinds button').forEach(x=>x.classList.toggle('nope',x===b))
  if(at===2){s.soft=n==='Soft edge';paint();return s.soft?go('No more line. The two lights will blend.'):say(STEP[2][0],'That’s the edge it has now. Sharp is for patterns and logos.',true)}
  s.cut=n.split(' ')[0];paint()
  if(s.cut==='Left')return go('The left blade cuts the right side. It surprises everyone once.')
  say(STEP[3][0],{Right:'That cut the left side. The blades work backward.',Top:'That cut the bottom. The blades work backward.',Bottom:'That cut the top, and now his face is dark.'}[s.cut],true)
 }
 range.oninput=()=>{s[at?'r':'x']=+range.value;paint()}
 range.onchange=()=>{
  const v=+range.value
  if(at===0)return Math.abs(v-X)<=35?go('The brightest part is on his face.'):say(STEP[0][0],v<X?'Too far left.':'Still too far right.',true)
  if(at===1)return v<165?say(STEP[1][0],'One step and he’d be in the dark. Open it up.',true):v>215?say(STEP[1][0],'You’re lighting half the screen. Bring it in.',true):go('Room to move, and not much more.')
 }
 const begin=()=>{at=0;s={x:790,r:190,soft:false,cut:''};$('.next').hidden=true;ui.unwin();setup()}
 $('.next').onclick=()=>{begin();range.focus({preventScroll:true})}
 begin()
}
