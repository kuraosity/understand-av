// Slow beams, a moving picture on the video wall, and sound meters, drawn over a still of the stage with its lights off.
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
// The video wall, as a box in fractions of the picture. home-wall.webp is clear wherever the lectern, microphones, or chairs stand in front of it.
const wall=[740/2400,648/1680,920/2400,356/1680],TAU=Math.PI*2
// Slow pools of light behind the ribbon: color, size, brightness, and how each one wanders.
// The first number says how far around the color wheel each pool sits from the others.
const pools=[[0,.5,1,.18,.86,.17,.021],[.03,.46,.95,.72,.36,.2,.017],[-.05,.26,.62,.8,.7,.16,.029],[.1,.4,.6,.42,.15,.26,.013],[-.03,.24,.5,.35,.6,.24,.024]]
// One lap of the color wheel for the wall, starting at our blue. A lap takes two minutes.
const wheel=[[20,92,245],[92,70,240],[168,58,226],[226,52,150],[236,84,70],[226,134,34],[96,160,60],[20,160,130],[16,136,214]],LAP=120
const hue=(at,lift=0)=>{const q=((at%1+1)%1)*wheel.length,i=q|0,a=wheel[i],b=wheel[(i+1)%wheel.length];return a.map((v,k)=>{const c=v+(b[k]-v)*(q-i);return Math.round(c+(255-c)*lift)}).join()}
// Overhead light colors, in the order of the buttons on the desk: every other light gets the paler one.
const gels=[['18,110,225','120,195,255'],['112,60,255','178,150,255'],['240,40,150','255,140,205'],['255,140,20','255,200,110'],['20,200,110','140,245,190'],['214,226,245','255,244,224']].map(g=>g.map(c=>c.split(',').map(Number)))
// The desk's middle screen, as a box in fractions of the picture.
const screen=[1082/2400,1312/1680,236/2400,109/1680]
// A picture drawn once and used again. Filling gradients from scratch for every frame is what makes a slow computer struggle.
const plate=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return [c,c.getContext('2d')]}
// True when the browser draws with a graphics chip. Without one, the show starts in its simple form.
const strong=()=>{try{const g=document.createElement('canvas').getContext('webgl',{failIfMajorPerformanceCaveat:true});g?.getExtension('WEBGL_lose_context')?.loseContext();return !!g}catch{return false}}
export async function start(show,hold){
 if(!hold||show.querySelector('.live'))return
 const still=new Image()
 const cut=new Image(),small=matchMedia('(max-width:760px)').matches
 still.src=small?'/home-phone-still.webp':'/home-still.webp';cut.src='/home-wall.webp'
 await Promise.all([still.decode(),cut.decode()])
 // The bear's two faces, drawn once at the size he plays on the wall. Without them the wall still runs.
 const face=n=>{const i=new Image();i.src='/cast-'+n+'.svg';return i.decode().then(()=>{const k=document.createElement('canvas');k.width=small?170:340;k.height=k.width*.84;k.getContext('2d').drawImage(i,0,0,k.width,k.height);return k}).catch(()=>null)}
 const [head,wink]=await Promise.all([face('head'),face('wink')])
 const c=document.createElement('canvas'),x=c.getContext('2d')
 if(!x)return
 c.className='live';c.setAttribute('aria-hidden','true')
 const stage=show.querySelector('.stage'),desk=show.querySelector('.cue');stage.querySelector('picture').after(c)
 // Where the cursor is, as a fraction of the picture. "on" eases between 0 (gone) and 1 (here).
 const mouse={x:.5,y:.6,on:0,tx:.5,ty:.6,ton:0}
 const place=lights.map(([a],i)=>[a<.5?1:-1,i>5?0:3-Math.min(i,5-i)])
 // t is seconds since the start. drift is the same clock for the lights and the wall, which set off from a standstill over two seconds.
 let t=0,drift=0,last=0,held=false,seen=true,frame=0,scale=1,simple=!strong(),chosen=false,checks=0,slow=0,skip=2,quick=true
 const bounce=i=>.42+.24*Math.sin(t*2.1+i*.9)+.2*Math.sin(t*5.3+i*2.3)+.1*Math.sin(t*9.1+i*5),level=Array.from({length:32},(_,i)=>Math.max(.08,Math.min(.98,bounce(i))))
 function size(){
  const r=c.getBoundingClientRect(),d=simple?Math.min(1,900/r.width):Math.min(devicePixelRatio||1,1.5)
  c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)
  scale=c.width/W;based='';film.width=FW=Math.round(wall[2]*W*scale);film.height=FH=Math.round(wall[3]*H*scale)
  ;[lid,lidx]=plate(FW,FH);lidx.drawImage(cut,0,0,FW,FH)
  draw()
 }
 let based='',base,basex,lid,lidx,gel=0
 const lit=lights.map((l,i)=>[...gels[0][l[4].startsWith('18')?0:1]])
 // One beam of each color, drawn once at the size it plays, with soft edges from nested cones. It is stored at a third of its brightness, so the bright end isn’t clipped, and laid down three times. It is drawn again only while the color changes.
 const LONG=1000,cones=[0,1].map(()=>{const [c,g]=plate(1,1);return {c,g,key:'',at:0}})
 function cone(i){
  const o=cones[lights[i][4].startsWith('18')?0:1],color=lit[i].map(Math.round).join()
  const key=color+scale;if(o.key===key)return o.c
  o.key=key;const g=o.g;o.c.width=Math.ceil(LONG*scale);o.c.height=Math.ceil(126*scale);g.setTransform(scale,0,0,scale,0,63*scale);g.globalCompositeOperation='lighter'
  for(let k=0;k<7;k++){
   const w=(k+1)/7,f=g.createLinearGradient(0,0,LONG,0)
   f.addColorStop(0,`rgba(${color},.14)`);f.addColorStop(.35,`rgba(${color},.0667)`);f.addColorStop(1,`rgba(${color},0)`)
   g.fillStyle=f;g.beginPath();g.moveTo(0,-5*w);g.lineTo(LONG,-62*w);g.lineTo(LONG,62*w);g.lineTo(0,5*w);g.fill()
  }
  return o.c
 }
 function beam([a,b,p,q,tone,power,lens],i){
  const color=lit[i].map(Math.round).join()
  // Left and right lights mirror each other, and each pair follows the last one a moment later.
  const [side,pair]=place[i],sway=side*(Math.sin(drift*.42-pair*.6)*.055+Math.sin(drift*.17-pair*.9)*.03)
  const aim=Math.atan2(q*H-b*H,p*W-a*W),turn=Math.atan2(mouse.y*H-b*H,mouse.x*W-a*W)-aim,angle=aim+sway+Math.max(-.075,Math.min(.075,turn*.16))*mouse.on,X=a*W+Math.cos(aim)*lens,Y=b*H+Math.sin(aim)*lens,reach=Math.hypot(q*H-Y,p*W-X)*1.02,glow=power*(.86+.14*Math.sin(drift*.5+i*2.1))
  x.save();x.translate(X,Y);x.rotate(angle)
  x.globalAlpha=glow;const lamp=cone(i);for(let k=0;k<3;k++)x.drawImage(lamp,0,-63,reach,126);x.globalAlpha=1
  x.restore()
  const s=x.createRadialGradient(X,Y,0,X,Y,16)
  s.addColorStop(0,'rgba(255,255,255,.95)');s.addColorStop(.35,`rgba(${color},.7)`);s.addColorStop(1,`rgba(${color},0)`)
  x.fillStyle=s;x.fillRect(X-16,Y-16,32,32)
 }
 // What plays on the wall: a ribbon of light over a gradient, never quite repeating.
 const [film,f]=plate(1,1),[wash,w]=plate(116,45)
 let FW=1,FH=1
 const pool=plate(96,96);let spilt=''
 function play(){
  // The pools are soft, so they are painted small and stretched.
  const PW=wash.width,PH=wash.height
  w.globalCompositeOperation='source-over';w.fillStyle='#0a1a40';w.fillRect(0,0,PW,PH)
  w.globalCompositeOperation='screen'
  const now=drift/LAP
  pools.forEach(([off,size,power,px,py,range,speed],i)=>{
   const X=(px+Math.sin(drift*speed*TAU+i*2)*range)*PW,Y=(py+Math.cos(drift*speed*TAU*.8+i)*range)*PH,r=size*PW,g=w.createRadialGradient(X,Y,0,X,Y,r)
   const color=hue(now+off,i===2||i===4?.3:0);g.addColorStop(0,`rgba(${color},${power})`);g.addColorStop(1,`rgba(${color},0)`);w.fillStyle=g;w.fillRect(0,0,PW,PH)
  })
  f.globalCompositeOperation='source-over';f.drawImage(wash,0,0,FW,FH)
  f.globalCompositeOperation='lighter';f.lineWidth=FW/760
  const thread=hue(now-.02,.68)
  const step=simple?2:1
  for(let k=0;k<30;k+=step){
   const u=k/29*2-1
   f.beginPath()
   for(let n=0;n<=46;n+=step){
    const p=n/46,twist=Math.sin(p*5.4-drift*.24+.4)*.75+Math.sin(p*2.3+drift*.15)*.35
    const y=.53+.13*Math.sin(p*4.7-drift*.19)+.05*Math.sin(p*8.6+drift*.13)+u*twist*.2
    n?f.lineTo(p*FW,y*FH):f.moveTo(0,y*FH)
   }
   f.strokeStyle=k===21?'rgba(255,190,80,.5)':`rgba(${k>24?'255,255,255':thread},${(.2+.7*Math.max(0,u)**3).toFixed(2)})`;f.stroke()
  }
  visit()
  f.globalCompositeOperation='destination-in';f.drawImage(lid,0,0)
  x.drawImage(film,wall[0]*W,wall[1]*H,wall[2]*W,wall[3]*H)
  // The wall's color spills onto the stage floor and the front rows.
  const s=hue(now);if(s!==spilt){spilt=s;const g=pool[1].createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,`rgba(${s},1)`);g.addColorStop(1,`rgba(${s},0)`);pool[1].clearRect(0,0,96,96);pool[1].fillStyle=g;pool[1].fillRect(0,0,96,96)}
  // Only the part between the back wall and the front rows is lit.
  const R=W*.36,top=(H*.4-(H*.62-R))/(2*R),deep=H*.5/(2*R)
  x.globalCompositeOperation='lighter';x.globalAlpha=.13;x.drawImage(pool[0],0,96*top,96,96*deep,W/2-R,H*.4,2*R,H*.5);x.globalAlpha=1;x.globalCompositeOperation='source-over'
 }
 // The bear floats across soon after the page opens, then every 30 seconds, from a different side and height. Halfway, he winks.
 const EVERY=30,STAY=12
 let due=1.2,way=1,lane=.4
 function visit(){
  if(!head||!wink||t<due)return
  const p=(t-due)/STAY
  if(p>=1){due+=EVERY;way=Math.random()<.5?-1:1;lane=.34+Math.random()*.14;return}
  const w=FW*.185,h=w*.84,go=p+.1*Math.sin(p*TAU),X=way>0?-w+go*(FW+2*w):FW+w-go*(FW+2*w),Y=(lane+.06*Math.sin(p*TAU*1.5))*FH
  f.save();f.globalCompositeOperation='source-over';f.translate(X,Y);f.rotate(way*.1*Math.sin(p*TAU))
  f.drawImage(p>.46&&p<.56?wink:head,-w/2,-h/2,w,h);f.restore()
 }
 // Thin haze drifting through the beams.
 const [puff,pg]=plate(96,96);{const g=pg.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'rgba(70,140,255,1)');g.addColorStop(1,'rgba(70,140,255,0)');pg.fillStyle=g;pg.fillRect(0,0,96,96)}
 function haze(){
  x.globalAlpha=.055
  for(let i=0;i<5;i++){
   const X=((i*.23+drift*.006*(1+i*.3))%1.5-.25)*W,Y=(.5+.09*Math.sin(drift*.11+i*2))*H,r=300+i*34
   x.drawImage(puff,X-r,Y-r,r*2,r*2)
  }
  x.globalAlpha=1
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
 // The desk's middle screen shows the color of the overhead lights as a slow wave.
 function monitor(){
  const [X,Y,w,h]=[screen[0]*W,screen[1]*H,screen[2]*W,screen[3]*H],wave=k=>Y+h*(.55+.2*Math.sin(k*5.2+drift*.7)+.1*Math.sin(k*9-drift*.45)),color=n=>lit[n].map(Math.round).join()
  x.fillStyle='#02040b';x.fillRect(X,Y,w,h);x.beginPath();x.moveTo(X,Y+h)
  for(let k=0;k<=1.001;k+=.04)x.lineTo(X+k*w,wave(k))
  x.lineTo(X+w,Y+h);x.closePath();x.fillStyle=`rgba(${color(0)},.75)`;x.fill();x.beginPath()
  for(let k=0;k<=1.001;k+=.04)x.lineTo(X+k*w,wave(k))
  x.strokeStyle=`rgb(${color(1)})`;x.lineWidth=2;x.stroke()
 }
 // The lamps' own glow is blue in the picture, so it takes on the chosen color here.
 function lens([a,b],i){
  const x=basex,g=x.createRadialGradient(a*W,b*H,0,a*W,b*H,44),color=lit[i].map(Math.round).join()
  g.addColorStop(0,`rgba(${color},1)`);g.addColorStop(.5,`rgba(${color},.9)`);g.addColorStop(1,`rgba(${color},0)`)
  x.globalCompositeOperation='color';x.fillStyle=g;x.fillRect(a*W-44,b*H-44,88,88);x.globalCompositeOperation='source-over'
 }
 // The dark stage with its lamps in the chosen color, kept at the size it plays.
 function floor(){
  const key=lit.map(c=>c.map(Math.round)).join();if(key===based)return
  if(!based){[base,basex]=plate(c.width,c.height)}
  based=key;basex.setTransform(scale,0,0,scale,0,0);basex.drawImage(still,0,0,W,H);lights.forEach(lens)
 }
 function draw(){
  floor()
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.drawImage(base,0,0)
  x.setTransform(scale,0,0,scale,0,0)
  play()
  meters.forEach(meter);monitor()
  x.globalCompositeOperation='lighter';lights.forEach(beam);haze()
 }
 // Every dozen pictures, check how long they take. A computer that can't keep up gets the simple show, and one that can't keep up with that gets a still picture with the play button. Someone who presses play decides for themselves.
 function pace(gap){
  if(skip){skip--;return true}
  checks++;slow+=gap
  if(gap<400&&checks<(quick&&!simple?40:12))return true
  const each=slow/checks;checks=slow=0
  // Sixty pictures a second where the computer can, thirty where it can't.
  if(quick&&!simple&&each>23)quick=false
  if(each<(simple?115:58)||chosen)return true
  if(!simple){simple=true;skip=2;size();return true}
  stop(true);return false
 }
 function tick(now){
  frame=0
  if(held||!seen||document.hidden||show.classList.contains('house-on'))return
  frame=requestAnimationFrame(tick)
  if(now-last<(simple?64:quick?10:32))return
  if(!pace(now-last))return
  // The first frame matches the picture under it (art/hero.cjs makes one from the other), so nobody sees the change.
  const gap=Math.min(now-last,100)/1000,near=k=>1-Math.exp(-gap*k);t+=gap;drift=t<2?t*t/4:t-1;last=now
  for(const k of['x','y','on'])mouse[k]+=(mouse['t'+k]-mouse[k])*near(1.7)
  if(mouse.on>.001)stage.style.translate=desk.style.translate=((.5-mouse.x)*18*mouse.on).toFixed(2)+'px '+((.5-mouse.y)*8*mouse.on).toFixed(2)+'px'
  // A new color rolls in from the outside pair to the middle.
  lit.forEach((c,i)=>{const to=gels[gel][lights[i][4].startsWith('18')?0:1];if(t>rolled+place[i][1]*.16)c.forEach((v,k)=>{c[k]=v+(to[k]-v)*near(4.5)})})
  level.forEach((v,i)=>{const n=bounce(i);level[i]=v+(Math.max(.08,Math.min(.98,n))-v)*near(n>v?20:4.5)})
  draw();glow()
 }
 // The same lights cross the word "Explained", in the color picked on the desk. hero.css shapes them.
 const word=show.querySelector('h1 em')
 function glow(){
  const soft=(c,k)=>c.map(v=>Math.round(v+(255-v)*k)).join(' '),set=(k,v)=>word.style.setProperty(k,v)
  set('--w0',soft(lit[0],.26));set('--w1',soft(lit[1],.12))
  // The page opens with the beams standing still at 20% and 300%, set in hero.css. They start from there and pick up speed over three seconds, so nothing jumps.
  const go=t<3?t*t/6:t-1.5
  set('--ax',(50+150*Math.sin(go*.55-.2014)).toFixed(1)+'%');set('--bx',(50-480*Math.sin(go*.4+3.6894)).toFixed(1)+'%')
 }
 const run=()=>{if(!frame){skip=2;checks=slow=0;last=performance.now();frame=requestAnimationFrame(tick)}}
 size();addEventListener('resize',size)
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)run()}).observe(c)
 document.addEventListener('visibilitychange',run)
 // A mouse nudges the lights. Touch screens keep the drift alone.
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  show.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mouse.tx=(e.clientX-r.x)/r.width;mouse.ty=(e.clientY-r.y)/r.height;mouse.ton=1},{passive:true})
  show.addEventListener('pointerleave',()=>{mouse.ton=0})
 }
 show.querySelector('.cue').addEventListener('click',()=>setTimeout(run,60))
 const tint=show.querySelector('.tint'),swatches=[...tint.children]
 let rolled=0
 swatches.forEach((b,n)=>{
  b.onclick=()=>{
   gel=n;rolled=t;swatches.forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
   // The colors only show in the dark, so picking one starts the show. While paused, the change is instant.
   if(show.classList.contains('house-on'))show.querySelector('[data-room]:nth-of-type(2)').click()
   if(held){lit.forEach((c,i)=>gels[n][lights[i][4].startsWith('18')?0:1].forEach((v,k)=>{c[k]=v}));draw();glow()}
  }
 })
 hold.inert=false
 // A color picked before the lights could move rolls in now.
 const early=swatches.findIndex(b=>b.getAttribute('aria-pressed')==='true');if(early>0)gel=early
 const stop=on=>{held=on;hold.classList.toggle('still',held);hold.setAttribute('aria-label',held?'Play moving lights':'Pause moving lights')}
 hold.onclick=()=>{chosen=true;stop(!held);run()}
 show.classList.add('moving');run()
}
