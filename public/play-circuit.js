// Share the Power: three circuits, six things to plug in. Used by the learning paths.
import {game,steps} from './play-kit.js'
// A 20-amp circuit at 120 volts tops out at 2,400 watts. For hours of use, crews plan for 80 percent of that.
const PLAN=1920,TOP=2400
const art={
 spot:'<path d="M7 18h17l7-5v22l-7-5H7zM15 18V7M9 7h12"/><path d="M37 17l6-3M38 24h7M37 31l6 3"/>',
 urn:'<path d="M14 14h20v24H14zM18 9h12v5H18zM19 38v4M29 38v4"/><circle cx="24" cy="31" r="2.5"/>',
 mover:'<path d="M15 40h18v-6H15zM17 34V20M31 34V20"/><rect x="17" y="10" width="14" height="18" rx="5"/><circle cx="24" cy="19" r="4"/>',
 led:'<path d="M5 28h38v10H5z"/><path d="M10 28l-3-17M19 28l-2-17M29 28l2-17M38 28l3-17"/>'}
const ITEMS=[['spot','Spotlight',575],['spot','Spotlight',575],['urn','Coffee urn',1500],['mover','Moving light',700],['spot','Spotlight',575],['led','Eight wall lights',450]]
const icon=k=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+art[k]+'</svg>',w=n=>n.toLocaleString('en-US')
export function mount(host){
 const ui=game(host,{title:'Share the Power',intro:'Three circuits, each with its own breaker. Keep every one under '+w(PLAN)+' watts.',
  style:`svg{display:block;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.item{display:flex;align-items:center;gap:16px;min-height:88px;margin:0 0 14px;padding:12px 20px;border-radius:16px;background:var(--mist)}.item svg{flex:none;width:56px;height:56px;color:var(--signal)}.item b{display:block;font-size:21px;line-height:1.25;letter-spacing:-.025em}.item span{font-size:17px;color:var(--slate)}
.lines{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.lines button{display:flex;flex-direction:column;gap:10px;min-height:196px;padding:14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:18px;color:var(--ink);text-align:left;font-size:17px}.lines button:disabled{background:var(--white);color:var(--ink)}.lines .nope{background:var(--blush)!important;border-color:#b4401f!important}
.lines em{font-style:normal;font-weight:500;font-size:15px;color:var(--slate);font-variant-numeric:tabular-nums}.bar{position:relative;width:100%;height:16px;border-radius:9px;background:var(--line)}.bar i{display:block;height:100%;border-radius:9px;background:var(--signal);transition:width .35s}.bar::after{content:"";position:absolute;left:80%;top:-5px;bottom:-5px;width:3px;border-radius:3px;background:var(--ink)}.nope .bar i{background:#b4401f}
.in{display:flex;flex-wrap:wrap;gap:8px;color:var(--signal)}.in svg{width:42px;height:42px;padding:5px;border-radius:10px;background:var(--mist)}
@media(max-width:600px){.lines{gap:8px}.lines button{min-height:190px;padding:10px;border-radius:14px;font-size:15px}.in svg{width:34px;height:34px;padding:4px}.lines em{font-size:14px}.item{min-height:76px;padding:8px 14px}}`,
  html:'<div class="steps"></div><div class="item"></div><div class="lines">'+['A','B','C'].map((n,i)=>'<button type="button" data-i="'+i+'"><span>Circuit '+n+'</span><span class="bar" aria-hidden="true"><i></i></span><em></em><span class="in" aria-hidden="true"></span></button>').join('')+'</div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;let at=0,lines
 const sum=i=>lines[i].reduce((n,x)=>n+x[2],0)
 const paint=(over=-1,much=0)=>{
  $$('.lines button').forEach((b,i)=>{const n=i===over?much:sum(i);b.classList.toggle('nope',i===over);b.querySelector('i').style.width=Math.min(100,n/TOP*100)+'%';b.querySelector('em').textContent=w(n)+' watts';b.querySelector('.in').innerHTML=lines[i].map(x=>icon(x[0])).join('')})
  const x=ITEMS[at];$('.item').innerHTML=x?icon(x[0])+'<p><b>'+x[1]+'</b><span>'+w(x[2])+' watts</span></p>':icon('spot')+'<p><b>All plugged in</b><span>Every circuit has room to spare</span></p>'
  steps($('.steps'),Array(at).fill('ok'),ITEMS.length)
 }
 const begin=()=>{at=0;lines=[[],[],[]];$('.next').hidden=true;ui.unwin();$$('.lines button').forEach(b=>{b.disabled=false});paint();say('Where does it plug in?','Tap a circuit.')}
 $$('.lines button').forEach((b,i)=>b.onclick=()=>{
  const x=ITEMS[at],n=sum(i)+x[2]
  if(n>PLAN){paint(i,n);return say(n>TOP?'Click! The breaker trips':'Too much for one circuit',w(sum(i))+' + '+w(x[2])+' is '+w(n)+' watts. Try a different one.',true)}
  lines[i].push(x);at++;paint()
  if(at<ITEMS.length)return say(ITEMS[at][0]==='urn'?'Catering needs an outlet too':'Next one',ITEMS[at][0]==='urn'?'It just makes coffee. Check the watts.':'Which circuit has room?')
  $$('.lines button').forEach(x=>{x.disabled=true});say('Nothing tripped','Anything that makes heat uses the most.');$('.next').hidden=false;ui.win('Power for the whole show.','You planned it. A qualified electrician checks and connects it.')
 })
 $('.next').onclick=()=>{begin();$('.lines button').focus({preventScroll:true})}
 begin()
}
