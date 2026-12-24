// Slow beams and sound meters over a still of the stage with its lights off.
// Points are fractions of the 1920 x 1040 picture: where a light hangs, where it aims, how strong.
const W=1920,H=1040
const lights=[
 [.4532,.2181,.1173,.8524,'18,110,225',.5],[.5264,.2184,.2856,.8517,'120,195,255',.36],
 [.5957,.2187,.4445,.8511,'18,110,225',.42],[.7415,.2192,.8961,.8492,'120,195,255',.36],
 [.8104,.2195,1.0525,.8486,'18,110,225',.5],[.883,.2198,1.2169,.8479,'120,195,255',.36],
 [.3605,.0978,.6033,.6113,'18,110,225',.5],[.977,.1012,.7341,.6112,'18,110,225',.5]]
const meters=[
 [[.7415,.7637],[.8317,.7634],[.8364,.8535],[.7436,.8539]],
 [[.9531,.763],[1.0428,.7628],[1.0533,.8527],[.9611,.853]]]
export async function start(show,hold){
 if(!hold||show.querySelector('.live'))return
 const still=new Image()
 still.src='/stage-still.webp'
 await still.decode()
 const c=document.createElement('canvas'),x=c.getContext('2d')
 if(!x)return
 c.className='live';c.setAttribute('aria-hidden','true')
 show.querySelector('.show-frame').insertBefore(c,show.querySelector('.cue'))
 let t=0,last=0,held=false,seen=true,frame=0,scale=1,ox=0,oy=0
 const level=Array.from({length:32},()=>.4)
 function size(){
  const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)
  c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)
  // Same crop as the picture: cover, anchored at 88% 50%.
  scale=Math.max(c.width/W,c.height/H);ox=(c.width-W*scale)*.88;oy=(c.height-H*scale)*.5
  draw()
 }
 function beam([a,b,p,q,color,power],i){
  const sway=Math.sin(t*.32+i*1.7)*.085+Math.sin(t*.19+i)*.04
  const aim=Math.atan2(q*H-b*H,p*W-a*W),angle=aim+sway,X=a*W+Math.cos(aim)*9,Y=b*H+Math.sin(aim)*9,reach=Math.hypot(q*H-Y,p*W-X)*1.02,glow=power*(.86+.14*Math.sin(t*.5+i*2.1))
  x.save();x.translate(X,Y);x.rotate(angle)
  // Nested cones give the beam a soft edge.
  for(let k=0;k<7;k++){
   const w=(k+1)/7,g=x.createLinearGradient(0,0,reach,0)
   g.addColorStop(0,`rgba(${color},${glow*.42})`);g.addColorStop(.35,`rgba(${color},${glow*.2})`);g.addColorStop(1,`rgba(${color},0)`)
   x.fillStyle=g;x.beginPath();x.moveTo(0,-5*w);x.lineTo(reach,-62*w);x.lineTo(reach,62*w);x.lineTo(0,5*w);x.fill()
  }
  x.restore()
  const s=x.createRadialGradient(X,Y,0,X,Y,16)
  s.addColorStop(0,'rgba(255,255,255,.95)');s.addColorStop(.35,`rgba(${color},.7)`);s.addColorStop(1,`rgba(${color},0)`)
  x.fillStyle=s;x.fillRect(X-16,Y-16,32,32)
 }
 function meter(q,m){
  const at=(u,v)=>{const l=(a,b,k)=>a+(b-a)*k;return [l(l(q[0][0],q[1][0],u),l(q[3][0],q[2][0],u),v)*W,l(l(q[0][1],q[1][1],u),l(q[3][1],q[2][1],u),v)*H]}
  for(let i=0;i<16;i++){
   const n=Math.round(level[m*16+i]*22)
   for(let s=0;s<n;s++){
    const [ax,ay]=at((18+i*38)/640,(300-s*9)/360),[bx]=at((40+i*38)/640,(300-s*9)/360)
    x.fillStyle=s<14?'#3cd296':s<19?'#ffbe50':'#ff5a50';x.fillRect(ax,ay-1.6,bx-ax,1.5)
   }
  }
 }
 function draw(){
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over'
  x.setTransform(scale,0,0,scale,ox,oy);x.drawImage(still,0,0,W,H)
  meters.forEach(meter)
  x.globalCompositeOperation='lighter';lights.forEach(beam)
 }
 function tick(now){
  frame=0
  if(held||!seen||document.hidden||show.classList.contains('up'))return
  frame=requestAnimationFrame(tick)
  // 30 pictures a second is smooth enough at this pace.
  if(now-last<32)return
  t+=Math.min(now-last,60)/1000;last=now
  level.forEach((v,i)=>{const n=.42+.24*Math.sin(t*2.1+i*.9)+.2*Math.sin(t*5.3+i*2.3)+.1*Math.sin(t*9.1+i*5);level[i]=v+(Math.max(.08,Math.min(.98,n))-v)*(n>v?.5:.14)})
  draw()
 }
 const run=()=>{if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}}
 size();addEventListener('resize',size)
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)run()}).observe(c)
 document.addEventListener('visibilitychange',run)
 show.querySelector('.cue').addEventListener('click',()=>setTimeout(run,60))
 hold.hidden=false
 hold.onclick=()=>{held=!held;hold.classList.toggle('still',held);hold.setAttribute('aria-label',held?'Play moving lights':'Pause moving lights');run()}
 show.classList.add('moving');run()
}
