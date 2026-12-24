// Slow beams and sound meters over a still of the stage with its lights off.
// Points are fractions of the 1680 x 1176 picture: where a light hangs, where it aims, its color,
// how strong it is, and how far the lens sits from where it hangs. art/scene.py prints them.
const W=1680,H=1176
const lights=[
 [.2523,.2739,-.1365,.8428,'18,110,225',.5,15],[.3363,.2739,.0561,.8428,'120,195,255',.36,15],
 [.416,.2739,.2386,.8428,'18,110,225',.42,15],[.584,.2739,.7614,.8428,'120,195,255',.36,15],
 [.6637,.2739,.9439,.8428,'18,110,225',.5,15],[.7477,.2739,1.1365,.8428,'120,195,255',.36,15],
 [.1473,.172,.424,.6252,'18,110,225',.5,21],[.8527,.172,.576,.6252,'18,110,225',.5,21]]
const meters=[
 [[.3381,.7808],[.4348,.7808],[.4331,.8565],[.3338,.8565]],
 [[.5652,.7808],[.6619,.7808],[.6662,.8565],[.5669,.8565]]]
export async function start(show,hold){
 if(!hold||show.querySelector('.live'))return
 const still=new Image()
 still.src='/home-still.webp'
 await still.decode()
 const c=document.createElement('canvas'),x=c.getContext('2d')
 if(!x)return
 c.className='live';c.setAttribute('aria-hidden','true')
 show.querySelector('.show-frame').insertBefore(c,show.querySelector('.cue'))
 let t=0,last=0,held=false,seen=true,frame=0,scale=1
 const level=Array.from({length:32},()=>.4)
 function size(){
  const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)
  c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)
  scale=c.width/W
  draw()
 }
 function beam([a,b,p,q,color,power,lens],i){
  const sway=Math.sin(t*.32+i*1.7)*.085+Math.sin(t*.19+i)*.04
  const aim=Math.atan2(q*H-b*H,p*W-a*W),angle=aim+sway,X=a*W+Math.cos(aim)*lens,Y=b*H+Math.sin(aim)*lens,reach=Math.hypot(q*H-Y,p*W-X)*1.02,glow=power*(.86+.14*Math.sin(t*.5+i*2.1))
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
  x.setTransform(scale,0,0,scale,0,0);x.drawImage(still,0,0,W,H)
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
