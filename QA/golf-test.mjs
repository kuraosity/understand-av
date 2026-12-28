// Run: node QA/golf-test.mjs dry-run 7   (7 is the hole to test, 1 to 18. Leave it out to test them all. The courses are patch-bay, white-balance, dry-run, and wavelength.)
import assert from 'node:assert/strict'
import fs from 'node:fs'
const id=process.argv[2],PLAY='public/mini-golf/play/',FILES={},ART={},game=fs.readFileSync(PLAY+'index.html','utf8').match(/<script id="game">([\s\S]*?)<.script>/)[1]
for(const code of [game,...(id==='patch-bay'?[]:[fs.readFileSync(PLAY+id+'.js','utf8')])])new Function('FILES','ART',code)(FILES,ART)
const P=FILES.physics({}),{PLACES}=FILES[id+'/map']({chart:{}}),H=FILES[id+'/holes']({physics:P}),{HOLES,PORTS,FACE}=H
P.use(H)
for(const h of HOLES){const p=PLACES[h.no-1];assert.deepEqual([p.key,p.name,p.par],[h.key,h.name,h.par],'map and holes agree on '+h.name)}
assert.equal(PLACES.filter(p=>p.key).length,HOLES.length)
const only=+process.argv[3]
let rnd=1;const r=()=>(rnd=rnd*16807%2147483647)/2147483647,bell=()=>Math.sqrt(-2*Math.log(r()))*Math.cos(6.2832*r())
// Rafts, lit bridges, and planks lie outside the edges of the grass. On those holes the game says where a ball is lost.
const inside=(h,x,z,b)=>b&&h.lost&&!h.lost(b)||h.land&&Math.abs(x)<3.5&&Math.abs(z)<2.7||h.course.some(({pts})=>{let c=false;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];if((p[1]>z)!==(q[1]>z)&&x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0])c=!c});return c})
function run(b,h,right,tap=h.loop?.best){
 for(let i=0;i<240*60;i++){const e=P.step(b,h);if(e?.type==='port'){P.leavePort(b,e.port,e.port===right,e.speed,e.angle);b.port=e.port}else if(e&&(e.type==='cup'||e.type==='stop'))return e.type;else if(e?.type==='hop')P.leavePit(b,h,e);else if(e?.type==='splash'){P.rescue(b,h);run.wet++;return 'splash'}if(b.loop===1&&P.speed(b)>=tap)P.mute(b)}
 throw Error('ball never stopped')
}
// On ice and powder, players read the dots: this is the pull that rolls a distance over the ground along the line.
const pull=(h,b,a,d)=>{if(!h.ice&&!h.fade)return d;const open={...h,walls:[],rails:0,slides:null,knock:0,doors:[],posts:[],buttons:[],mark:null,tiles:null,cases:h.cases&&[],cup:[1e3,1e3]};let lo=0,hi=P.FAR;for(let i=0;i<9;i++){const m=(lo+hi)/2,g=P.newBall(h,b.t);g.x=b.x;g.z=b.z;P.putt(g,a,m);for(let k=0;k<9e3&&g.moving;k++)P.step(g,open);if(Math.hypot(g.x-b.x,g.z-b.z)<d)lo=m;else hi=m}return hi}
HOLES.forEach((h,n)=>{
 if(only&&only!==n+1)return
 console.log(`\n${n+1}. ${h.name}, par ${h.par}`)
 if(h.ports)PORTS.forEach((p,i)=>{
  const a=Math.atan2(p.z,-FACE-h.tee[0]),b=P.newBall(h);P.putt(b,a,8.5);run(b,h,i);assert(b.port===i&&b.x>FACE,p.name+' reaches the green')
  const c=P.newBall(h);P.putt(c,a,8.5);run(c,h,(i+1)%3);assert(c.x<-5&&c.z<1,'a wrong port brings the ball back near the tee')
 })
 // Random putts: nothing escapes, including while the ball waits and things move around it.
 let sunk=0;run.wet=0
 for(let g=0;g<500;g++){const b=P.newBall(h,r()*20,g%3);for(let s=0;s<12;s++){
  P.putt(b,r()*7,r()*P.FAR);const end=run(b,h,g%3);assert(inside(h,b.x,b.z,b),`escaped at ${b.x},${b.z}`);if(end==='cup'){sunk++;break}
  for(let w=0;w<60;w++)if((P.wait(b,h,1/30)?.type==='splash'&&P.rescue(b,h),b.moving)&&run(b,h,g%3)==='cup')break
  assert(inside(h,b.x,b.z,b),`pushed out at ${b.x},${b.z}`)}}
 // The aiming marks are honest: the ball stops where the resting mark says.
 let checked=0
 for(let i=0;i<150;i++){const a=r()*7,d=.5+r()*9,b=P.newBall(h,r()*20),{rest}=P.preview(b,a,d,h);if(!rest)continue;P.putt(b,a,d);run(b,h,0);assert(Math.hypot(b.x-rest[0],b.z-rest[1])<1e-9);checked++}
 assert(checked>10,'only checked '+checked)
 // Ordinary players with shaky hands, who aim at the next sensible spot.
 // Long holes have more putts to get wrong, so they get a little more room.
 for(const [deg,off,slack] of h.path?[[2,.08,.6],[4,.15,1.6],[6,.22,2.6]]:[[2,.08,.6],[4,.15,1],[6,.22,1.7]]){
  let total=0;run.wet=0;const N=300,spread={}
  for(let g=0;g<N;g++){const b=P.newBall(h,r()*20,g%3),right=g%3;let s=0,end
   do{for(let w=0;w<150&&P.riding(b,h);w++)P.wait(b,h,1/30)
    s++;const t=h.goal(b,right),cup=t[0]===h.cup[0]&&t[1]===h.cup[1],d=Math.hypot(t[0]-b.x,t[1]-b.z),port=h.ports&&b.x<0&&b.z<1.5
    // Three players in four watch the dots and wait while they show a splash.
    if(h.key==='ratio'&&r()<.75)for(let w=0;w<90&&P.preview(b,Math.atan2(t[1]-b.z,t[0]-b.x),d+.2,h).end==='splash';w++)if(P.wait(b,h,1/30)?.type==='splash')P.rescue(b,h)
    if(h.ready&&r()<.75)for(let w=0;w<400&&!h.ready(b);w++)P.wait(b,h,1/30) // and most wait for a green light
    const line=Math.atan2(t[1]-b.z,t[0]-b.x);P.putt(b,line+bell()*deg*Math.PI/180,pull(h,b,line,d+(cup?.4:port?2:h.rooms.length?1.2:h.rise&&!h.ice?.2+3.6*Math.max(0,h.rise(t[0],t[1],b)-h.rise(b.x,b.z,b)):.2))*Math.max(.1,1+bell()*off));end=run(b,h,right,h.loop&&h.loop.best+bell()*off*7)
    if(end!=='cup')for(let w=r()*100;w>0;w--)if(P.wait(b,h,1/30)?.type==='splash')P.rescue(b,h);else if(b.moving){end=run(b,h,right);if(end==='cup')break}
   }while(end!=='cup'&&s<30)
   total+=s;spread[Math.min(s,9)]=(spread[Math.min(s,9)]||0)+1}
  console.log(`aim off by ${deg} degrees, distance by ${Math.round(off*100)}%: ${(total/N).toFixed(2)} strokes, ${(run.wet/N).toFixed(2)} splashes`,JSON.stringify(spread))
  // Loose Ends is meant to be tough: it is the first puzzle on the hardest course.
  if(!process.env.TUNE)assert(total/N<h.par+slack+(h.key==='loose'?.4:0),'too hard for its par')
 }
 // The best single putt a player could find.
 let ace=0,tries=0;for(let a=-1.5;a<1.6;a+=.05)for(let d=8;d<=P.FAR;d+=1)for(let t=0;t<5;t+=.7){tries++;const b=P.newBall(h,t,n%3);P.putt(b,a,d);if(run(b,h,n%3)==='cup')ace++}
 console.log(`hole in one putts: ${ace} of ${tries}; random players who finished: ${sunk} of 500`)
})
console.log('\nok')
