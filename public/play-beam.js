// Get Out of the Light! Drag the camera or the projector until the shadow leaves the picture.
import {game,steps} from './play-kit.js'
// Feet. The screen is at z=0 and the projector is at z=D. Straight-line beam only.
const W=17,DEEP=34,H=13,D=24,SW=12,SH=6.75,SB=3.5,TALL=6,HALF=.6
const EYE=[7.5,12.5,46],AT=[0,4.4,9],F=1180
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const fwd=unit(sub(AT,EYE)),right=unit(cross(fwd,[0,1,0])),up=cross(right,fwd)
const P=(x,y,z)=>{const v=sub([x,y,z],EYE),d=dot(v,fwd);return [500+dot(v,right)/d*F,300-dot(v,up)/d*F,F/d]}
const pts=a=>a.map(p=>{const [x,y]=P(...p);return x.toFixed(1)+','+y.toFixed(1)}).join(' ')
const poly=(a,c,k='')=>'<polygon points="'+pts(a)+'" fill="'+c+'" '+k+'/>'
const ring=(x,y,rx,ry,z=0)=>Array.from({length:28},(_,i)=>[x+Math.cos(i*Math.PI/14)*rx,y+Math.sin(i*Math.PI/14)*ry,z])
const wall=(x0,y0,x1,y1,z=0)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]]
const ROUNDS=[
 {move:'camera',ask:'The camera is in the light',tip:'Drag the camera out of the way.',win:['Clear!','Step out of the light and the shadow goes with you.']},
 {move:'projector',ask:'The camera has to stay in the middle',tip:'So drag the projector up.',win:['Over the top!','From up there, the light passes over the camera.']},
 {move:'back',ask:'Now the projector can’t move either',tip:'The camera can roll along the middle aisle. Where is it safe?',win:['Behind the projector!','Nothing back there can block the picture. Zoom in and keep filming.']}]
export function mount(host){
 const ui=game(host,{title:'Get Out of the Light!',intro:'Anything between a projector and its screen makes a shadow. Move it and watch the picture.',
  style:`svg{display:block;width:100%;height:auto;user-select:none;touch-action:pan-y}.grab{cursor:grab;touch-action:none;outline:none}.grab:active{cursor:grabbing}.grab:focus-visible .halo{stroke:var(--ink);stroke-width:5}.halo{fill:var(--white);opacity:.85}.arrows{fill:none;stroke:var(--signal);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.free .arrows,.free .halo{animation:nudge 1.5s ease-in-out infinite}@keyframes nudge{50%{opacity:.35}}@media(prefers-reduced-motion:reduce){.free *{animation:none!important}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 600" role="group"><g class="room"></g><g class="light"></g><g class="near"></g></svg></div><button type="button" class="main next" hidden></button>'})
 const {$,say}=ui,svg=$('svg'),next=$('.next')
 let at=0,marks=[],x=0,z=12,L=5,done=false,used=false,held=false
 const lost=()=>{if(z>=D-.5)return false;const k=D/(D-z);return Math.abs(x*k)-HALF*k<SW/2&&L+(TALL-L)*k>SB}
 $('.room').innerHTML=poly([[-W,0,0],[W,0,0],[W,0,DEEP+4],[-W,0,DEEP+4]],'#c2e0ff')+poly(wall(-W,0,W,H),'#f1f7ff')+poly([[-W,0,0],[-W,0,DEEP],[-W,H,DEEP],[-W,H,0]],'#dae5f3')+poly([[W,0,0],[W,0,DEEP],[W,H,DEEP],[W,H,0]],'#dae5f3')
  +[4,7,10,13,16,19].map(r=>[-1,1].map(s=>Array.from({length:4},(_,i)=>{const a=s*(4.5+i*3),q=a-1.05,b=a+1.05;return poly([[q,1.4,r],[b,1.4,r],[b,1.4,r+1.6],[q,1.4,r+1.6]],'#3f9dff')+poly([[q,1.3,r+1.6],[b,1.3,r+1.6],[b,3,r+1.8],[q,3,r+1.8]],'#0b5ae8')}).join('')).join('')).join('')
 const picture=()=>poly(wall(-SW/2-.35,SB-.35,SW/2+.35,SB+SH+.35),'#0f1b36')+'<clipPath id="pic"><polygon points="'+pts(wall(-SW/2,SB,SW/2,SB+SH))+'"/></clipPath><g clip-path="url(#pic)">'+poly(wall(-SW/2,SB,SW/2,SB+SH),'#7ccaff')+poly(ring(0,7,4.6,4.6),'#c2e0ff')+[-1.7,1.7].map(a=>poly(ring(a,8.7,.75,.75),'#6f4327')+poly(ring(a,8.65,.4,.4),'#b57f55')).join('')+poly(ring(0,3.4,2.2,1.5),'#0b5ae8')+poly(ring(0,6.9,2.35,2.2),'#865331')+poly(ring(0,6,1.15,.9),'#e8c8a2')+poly(ring(0,6.4,.48,.28),'#1d1512')+poly(ring(0,5.7,.34,.22),'#1d1512')+[-1.03,1.03].map(a=>poly(ring(a+.08,7.05,.28,.28),'#1d1512')+poly(ring(a+.17,7.15,.09,.09),'#ffffff')+poly(ring(a*2.35,6.8,.36,.7),'#0f1b36')).join('')
 const shade=()=>{
  if(z>=D-.5)return'</g>'
  const k=D/(D-z),s=a=>poly(a.map(([X,Y])=>[(x+X)*k,L+(Y-L)*k,0]),'#0f1b36')
  return s([[-.55,4.9],[.55,4.9],[.55,TALL],[-.55,TALL]])+s([[-.95,5.2],[-.5,5.2],[-.5,5.8],[-.95,5.8]])+s([[-.1,0],[.1,0],[.13,5],[-.13,5]])+[-1,1].map(q=>s([[q*1.25,0],[q*1.05,0],[0,4.900],[q*.25,4.9]])).join('')+'</g>'
 }
 const camera=()=>{
  const [a,b,s]=P(x,0,z),u=v=>(v*s).toFixed(1),me=!done&&ROUNDS[at].move!=='projector'
  return '<g class="'+(me?'grab':'')+(me&&!used?' free':'')+'" '+(me?'tabindex="0" role="slider" aria-label="Camera" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(ROUNDS[at].move==='back'?(z-5)/25*100:(x+13)/26*100)+'" aria-valuetext="'+words()+'"':'')+' transform="translate('+a.toFixed(1)+' '+b.toFixed(1)+')">'+(me?'<ellipse class="halo" rx="'+u(2.7)+'" ry="'+u(1)+'"/><path class="arrows" d="'+(ROUNDS[at].move==='back'?'M0 '+u(-.7)+'V'+u(.8)+'M'+u(-.5)+' '+u(.35)+'L0 '+u(.8)+'L'+u(.5)+' '+u(.35):'M'+u(-2.2)+' 0H'+u(2.2)+'M'+u(-1.7)+' '+u(-.4)+'L'+u(-2.2)+' 0L'+u(-1.7)+' '+u(.4)+'M'+u(1.7)+' '+u(-.4)+'L'+u(2.2)+' 0L'+u(1.7)+' '+u(.4))+'"/>':'')
   +'<path d="M0 '+u(-4.8)+'L'+u(-1.2)+' 0M0 '+u(-4.8)+'L'+u(1.2)+' 0M0 '+u(-4.8)+'V0" stroke="#4a5a75" stroke-width="'+u(.2)+'" stroke-linecap="round"/><rect x="'+u(-.75)+'" y="'+u(-6)+'" width="'+u(1.5)+'" height="'+u(1.2)+'" rx="'+u(.2)+'" fill="#0f1b36"/><rect x="'+u(-.45)+'" y="'+u(-6.35)+'" width="'+u(.9)+'" height="'+u(.4)+'" rx="'+u(.12)+'" fill="#4a5a75"/><circle cx="'+u(.42)+'" cy="'+u(-5.65)+'" r="'+u(.13)+'" fill="#ff5a50"/><rect x="'+u(-1.6)+'" y="'+u(-6.5)+'" width="'+u(3.2)+'" height="'+u(6.8)+'" fill="#ffffff" opacity="0"/></g>'
 }
 const projector=()=>{
  const [a,b,s]=P(0,L,D+.8),u=v=>(v*s).toFixed(1),me=!done&&ROUNDS[at].move==='projector',[,floor]=P(0,0,D+.8),[,roof]=P(0,H,D+.8)
  return (L>7?'<path d="M'+a.toFixed(1)+' '+roof.toFixed(1)+'V'+b.toFixed(1)+'" stroke="#4a5a75" stroke-width="'+u(.22)+'"/>':'<path d="M'+a.toFixed(1)+' '+b.toFixed(1)+'V'+floor.toFixed(1)+'" stroke="#4a5a75" stroke-width="'+u(.5)+'"/><ellipse cx="'+a.toFixed(1)+'" cy="'+floor.toFixed(1)+'" rx="'+u(1.3)+'" ry="'+u(.4)+'" fill="#4a5a75"/>')
   +'<g class="'+(me?'grab':'')+(me&&!used?' free':'')+'" '+(me?'tabindex="0" role="slider" aria-orientation="vertical" aria-label="Projector height" aria-valuemin="3" aria-valuemax="11" aria-valuenow="'+L+'" aria-valuetext="'+words()+'"':'')+' transform="translate('+a.toFixed(1)+' '+b.toFixed(1)+')">'+(me?'<circle class="halo" r="'+u(2.4)+'"/><path class="arrows" d="M0 '+u(-2.1)+'V'+u(2.1)+'M'+u(-.45)+' '+u(-1.65)+'L0 '+u(-2.1)+'L'+u(.45)+' '+u(-1.65)+'M'+u(-.45)+' '+u(1.65)+'L0 '+u(2.1)+'L'+u(.45)+' '+u(1.65)+'"/>':'')+'<rect x="'+u(-1.4)+'" y="'+u(-.6)+'" width="'+u(2.8)+'" height="'+u(1.1)+'" rx="'+u(.25)+'" fill="#ffffff" stroke="#0f1b36" stroke-width="'+u(.12)+'"/><path d="M'+u(-.9)+' '+u(-.15)+'H'+u(.2)+'M'+u(-.9)+' '+u(.12)+'H'+u(.2)+'" stroke="#7488a6" stroke-width="'+u(.1)+'"/><circle cx="'+u(.9)+'" cy="0" r="'+u(.17)+'" fill="#3cd296"/></g>'
 }
 const words=()=>lost()?'Shadow on the screen':'The picture is clear'
 const draw=()=>{
  const bad=lost(),c=wall(-SW/2,SB,SW/2,SB+SH),lens=[0,L,D],tone=bad?'#ffbe50':'#ffd27a'
  $('.light').innerHTML=picture()+shade()+c.map((q,i)=>poly([lens,q,c[(i+1)%4]],tone,'opacity=".17"')).join('')
  // Whatever is nearer to us is drawn last.
  $('.near').innerHTML=z>D?projector()+camera():camera()+projector()
  svg.setAttribute('aria-label','A room with a projector, a camera, and a screen. '+words()+'.')
 }
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const put=(a,b,c)=>{x=clamp(a,-13,13);z=clamp(b,5,30);L=clamp(c,3,11);used=true;const f=!!svg.getRootNode().activeElement?.closest?.('.grab');draw();if(f)$('.grab')?.focus({preventScroll:true})}
 const settle=()=>{
  if(done)return
  if(lost())return say(at===2&&z>13?'The shadow is growing':'Still a shadow',at===2?(z>13?'The closer to the projector, the bigger the shadow. Keep rolling, or go back?':'Try rolling it all the way back.'):at?'Take it higher.':'Keep going, all the way out of the yellow light.')
  done=true;marks.push('ok');steps($('.steps'),marks,3);draw();say(...ROUNDS[at].win)
  next.textContent=at<2?'Next':'Start again';next.hidden=false
  if(at===2)ui.win('Three ways to save the picture.','Move aside, go over the top, or get behind the projector.')
 }
 const open=n=>{at=n;x=0;z=n===2?9:12;L=5;if(!n){marks=[];x=1}done=used=false;next.hidden=true;ui.unwin();draw();steps($('.steps'),marks,3);say(ROUNDS[n].ask,ROUNDS[n].tip)}
 next.onclick=()=>{open(at<2?at+1:0);$('.grab').focus({preventScroll:true})}
 // From a point on the drawing back to a place in the room.
 const aim=e=>{
  const b=svg.getBoundingClientRect(),X=(e.clientX-b.left)/b.width*1000,Y=(e.clientY-b.top)/b.height*600,m=ROUNDS[at].move
  const best=(lo,hi,f)=>{let v=lo,g=1e9;for(let q=lo;q<=hi;q+=.1){const d=Math.abs(f(q)-Y);if(d<g){g=d;v=q}}return v}
  if(m==='projector')return put(x,z,best(3,11,q=>P(0,q,D+.8)[1]))
  if(m==='back')return put(0,best(5,30,q=>P(0,0,q)[1]),L)
  const d=[0,1,2].map(i=>fwd[i]*F+right[i]*(X-500)+up[i]*(300-Y)),t=-EYE[1]/d[1]
  if(t>0)put(EYE[0]+d[0]*t,clamp(EYE[2]+d[2]*t,5,20),L)
 }
 let off=0
 svg.addEventListener('pointerdown',e=>{
  if(done||!e.target.closest('.grab'))return
  held=true;svg.setPointerCapture(e.pointerId);e.preventDefault()
  // Keep hold of the spot that was grabbed.
  const b=svg.getBoundingClientRect(),spot=ROUNDS[at].move==='projector'?P(0,L,D+.8):P(x,0,z);off=[e.clientX-b.left-spot[0]/1000*b.width,e.clientY-b.top-spot[1]/600*b.height]
 })
 svg.addEventListener('pointermove',e=>held&&aim({clientX:e.clientX-off[0],clientY:e.clientY-off[1]}))
 for(const n of ['pointerup','pointercancel'])svg.addEventListener(n,()=>{if(held){held=false;settle()}})
 svg.addEventListener('keydown',e=>{
  const s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key]
  if(!s||done)return
  e.preventDefault()
  const m=ROUNDS[at].move
  if(m==='projector')put(x,z,L+(s[1]||s[0])*.5);else if(m==='back')put(0,z-(s[1]||-s[0]),L);else put(x+s[0],clamp(z-s[1],5,20),L)
  if(!lost())settle();else say('Still a shadow',ROUNDS[at].tip)
 })
 open(0)
}
