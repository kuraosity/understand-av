// Go or Hold: six effects. Look at the clear zones and the crew's lights before you answer.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6',C='#ff5a50',G='#3cd296',O='#f0509e'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>',dot=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>',line=(d,c,w,k='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+k+'/>',fill=(d,f,k='')=>'<path d="'+d+'" fill="'+f+'" '+k+'/>'
const guitar=(x,y)=>'<g transform="translate('+x+' '+y+') rotate(10)">'+line('M-20 60L0 20L20 60',E,7)+rect(-6,-110,12,110,T,3)+rect(-11,-130,22,26,K,5)+fill('M-34 -8C-36 -28 -14 -24 -8 -14H8C14 -24 36 -28 34 -8C32 4 30 8 35 22C40 44 22 52 0 52S-40 44 -35 22C-30 8 -32 4 -34 -8Z',C)+rect(-14,16,28,6,W,2)+'</g>'
const banner='<g>'+line('M690 60V96M850 60V96',E,5)+fill('M676 96H864V262Q770 300 676 262Z',O)+'<text x="770" y="190" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="46" font-weight="700" fill="#ffffff">Tour</text></g>'
// the effect, what's in the way, the three crew lights (1 yes, 0 no answer), whether to go, and why
const ROUNDS=[
 ['Confetti','confetti','',[1,1,1],true,'Both zones are empty, and all three lights are green. Go!'],
 ['Flames','flame',guitar(230,330),[1,1,1],false,'A guitar on a stand is in the left zone. Someone will come back for it.'],
 ['CO2 jets','fog','',[1,0,1],false,'The right side never answered. No answer means no.'],
 ['Lasers','laser','',[1,1,1],true,'The beams stay high above the crowd, and everyone said yes. Go!'],
 ['Flames','flame',banner,[1,1,1],false,'That banner hangs right over the jet. Look up as well as down.'],
 ['CO2 jets','fog','',[1,1,1],true,'The floor is clear, nothing hangs overhead, and everyone answered. Go!']]
const bits=Array.from({length:70},(_,i)=>{const x=(i*137)%980+10,y=(i*83)%330+20;return '<g transform="translate('+x+' '+y+') rotate('+(i*47%180)+')">'+rect(-8,-4,16,8,[Y,B,O,W,G][i%5],1)+'</g>'}).join('')
const SHOW={confetti:bits,
 flame:[230,770].map(x=>fill('M'+(x-26)+' 372C'+(x-70)+' 280 '+(x-20)+' 250 '+x+' 150C'+(x+22)+' 250 '+(x+70)+' 280 '+(x+26)+' 372Z','#ffbe50')+fill('M'+(x-13)+' 372C'+(x-32)+' 310 '+(x-8)+' 290 '+x+' 230C'+(x+10)+' 290 '+(x+32)+' 310 '+(x+13)+' 372Z',Y)).join(''),
 fog:[230,770].map(x=>fill('M'+(x-10)+' 372L'+(x-54)+' 120Q'+x+' 60 '+(x+54)+' 120L'+(x+10)+' 372Z',W,'opacity=".85"')+[[-40,120,36],[0,92,44],[42,122,36]].map(([a,b,r])=>dot(x+a,b,r,W)).join('')).join(''),
 laser:[-74,-58,-42,-26,-10,10,26,42,58,74].map((a,i)=>line('M500 236L'+(500+900*Math.sin(a*Math.PI/180)).toFixed(0)+' '+(236-900*Math.cos(a*Math.PI/180)).toFixed(0),i%2?G:'#7ce8ff',5)).join('')}
const pic=(r,fired)=>rect(0,0,1000,520,'#0a1a40')+rect(40,70,920,300,'#0843b3',0,'opacity=".45"')+[160,330,670,840].map(x=>fill('M'+x+' 62L'+(x-60)+' 370H'+(x+60)+'Z','#3f9dff2e')).join('')+rect(40,48,920,14,E)+[160,330,500,670,840].map(x=>rect(x-12,56,24,22,T,5)).join('')
 // drums and a microphone
 +rect(420,300,160,14,T,4)+dot(500,268,34,W)+dot(500,268,27,M)+[[452,246],[548,246]].map(([x,y])=>rect(x-18,y-12,36,28,S,5)).join('')+rect(40,366,920,60,T)+rect(40,366,920,6,E)+rect(387,270,6,112,W)+rect(364,380,52,7,W,3)+dot(390,262,11,W)
 // the two clear zones
 +[230,770].map(x=>'<g>'+rect(x-88,378,176,40,'#ffd27a33',6,'stroke="'+Y+'" stroke-width="6" stroke-dasharray="18 12"')+rect(x-18,364,36,26,K,5)+rect(x-11,358,22,8,E,3)+'</g>').join('')
 +(fired&&!r[2]?'<g class="boom">'+SHOW[r[1]]+'</g>':'')+r[2]
 +Array.from({length:24},(_,i)=>dot(24+i*42,500+(i%2)*8,25,'#02040b')).join('')
export function mount(host){
 const ui=game(host,{title:'Go or Hold?',intro:'Six effects are coming up. Check the marked zones and the crew’s lights, then make the call.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.crew{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0;padding:10px;background:var(--ink);color:var(--white);list-style:none}.crew li{display:flex;gap:10px;align-items:center;justify-content:center;padding:8px;border-radius:10px;background:#0a1a40;font-size:16px;font-weight:600}.crew i{flex:none;width:18px;height:18px;border:2px solid #7488a6;border-radius:50%}.crew .yes i{background:#3cd296;border-color:#3cd296}.crew small{font-size:14px;font-weight:500;color:#c2e0ff}
.calls{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}.calls button{min-height:72px;border-width:2px;border-radius:18px;font-size:24px;font-weight:700}.calls .go{background:#0b6b43;border-color:#0b6b43;color:var(--white)}.calls .hold{background:#b4401f;border-color:#b4401f;color:var(--white)}@media(hover:hover){.calls .go:enabled:hover{background:#00606f;border-color:#00606f;color:var(--white)}.calls .hold:enabled:hover{background:#b5300f;border-color:#b5300f;color:var(--white)}}@media(max-width:560px){.crew li{flex-direction:column;gap:4px;padding:7px 2px;font-size:15px;line-height:1.2;text-align:center}}
@media(prefers-reduced-motion:no-preference){.boom{animation:boom .7s ease-out both;transform-origin:500px 372px}@keyframes boom{from{opacity:0;transform:scaleY(.3)}}}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 520" role="img"></svg><ul class="crew"></ul></div><div class="calls"><button type="button" class="go">Go</button><button type="button" class="hold">Hold</button></div><button type="button" class="main next" hidden>Next effect</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 const side=['Left side','Right side','Front']
 const view=(r,fired)=>{$('svg').innerHTML=pic(r,fired);$('svg').setAttribute('aria-label','A stage with drums, a microphone, and two marked zones at the front. '+(r[2]?r[2]===banner?'A cloth banner hangs above the right zone.':'A guitar on a stand is inside the left zone.':'Both zones are empty.'))}
 const open=()=>{const r=ROUNDS[at];view(r);$('.crew').innerHTML=side.map((s,i)=>'<li class="'+(r[3][i]?'yes':'')+'"><i></i><span>'+s+' <small>'+(r[3][i]?'Clear':'No answer')+'</small></span></li>').join('');$('.calls').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),ROUNDS.length);say(r[0]+' in five seconds','Go or hold?')}
 const call=go=>{const r=ROUNDS[at]
  if(go!==r[4])return say(go?'Stop! Look again.':'It was clear',go?'Something isn’t right. Check the zones, look up, and read the lights.':'A hold never hurts anyone, so that’s a fair call. Look once more. Is anything in the way?',true)
  at++;view(r,go);$('.calls').hidden=true;steps($('.steps'),Array(at).fill('ok'),ROUNDS.length);const last=at===ROUNDS.length;say(go?'Beautiful':'Good hold',r[5]);$('.next').textContent=last?'Play again':'Next effect';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('Everyone went home happy.','Three effects ran, and three didn’t. The crowd never knew.')}
 $('.go').onclick=()=>call(true);$('.hold').onclick=()=>call(false)
 $('.next').onclick=()=>{if(at===ROUNDS.length){at=0;ui.unwin()}open();$('.go').focus({preventScroll:true})}
 open()
}
