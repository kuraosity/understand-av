/* dry-run: part of AV Mini Golf. index.html loads this file when the course is played. */
var FILES=FILES||{}
/* ==================== DRY-RUN/HOLES: the layout of each hole, as plain data ==================== */
FILES['dry-run/holes']=parts=>{'use strict'
// Dry Run: the layout of each hole. Long holes, played in sections, with a safe way and a risky one.
// Seen from above: x runs from the tee to the cup, z runs from the back toward the side camera.
const {solid,within}=parts.physics

// Power Up: a dry creek crosses the green. A wide bridge and a narrow plank go over it.
const CREEK=[3,6]
const BRIDGE=[[3,-3.8],[6,-3.8],[6,-.6],[3,-.6]],PLANK=[[3,3.2],[6,4.9],[6,6.3],[3,4.6]]
const generator={kind:'generator',bounce:.86}
const GENERATOR={x:-1.6,z:.05,w:2.6,d:1.5}

// Site Walk: rock ledges split the cactus field into three routes, and prickly pear is a hazard.
const LEDGES=[[[-6.4,-3],[-5,-1.5],[2.6,-1.5],[3.4,-2.6],[2.6,-4.2],[-5,-4.2]],[[-4.2,1.5],[2.8,1.5],[3.4,2.4],[2.4,3.4],[-1.4,3.4]]]
const PEARS=[[-7.4,5.4,1.25],[4.3,6.4,.86],[-1.9,6.85,.8]]
const ledge={kind:'ledge',bounce:.6}
const ring=(pts,what)=>pts.map((p,i)=>{const n=pts[(i+1)%pts.length];return [...p,...n,.05,what]})

// Long Run: a lane that follows a line of points. a and b are the directions it starts and ends in.
function lane(points,half,a,b){
 const dir=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[0]-p[0])/L,(q[1]-p[1])/L]},n=points.length
 const side=points.map((p,i)=>{const u=!i?a:i<n-1?dir(points[i-1],p):b,v=!i?a:i<n-1?dir(p,points[i+1]):b,m=[u[0]+v[0],u[1]+v[1]],L=Math.hypot(...m),k=half/((m[0]*v[0]+m[1]*v[1])/L);return [-m[1]/L*k,m[0]/L*k]})
 return {pts:[...points.map((p,i)=>[p[0]-side[i][0],p[1]-side[i][1]]),...points.map((p,i)=>[p[0]+side[i][0],p[1]+side[i][1]]).reverse()],open:[n-1,2*n-1]}
}
const LIP=-3.9,LANDING=-1,TRAY=[[-7,4.5],[-3.2,4.5],[-3.2,8.3],[-7,8.3]]
const RAMP=[LIP-1.5,LIP,.34] // where the ramp starts and ends, and how high it gets
const RUN=[
 {pts:[[-21.6,-2.4],[-14,-2.4],[-14,-.1],[-14,.5],[-14,4.3],[-20.2,4.3],[-21.6,2.9]],open:[1,3]},
 {pts:[[-14,-2.4],[RAMP[0],-2.4],[RAMP[0],-.1],[-14,-.1]],open:[1,3]},
 {pts:[[RAMP[0],-2.4],[LIP,-2.4],[LIP,-.1],[RAMP[0],-.1]],open:[1,3],own:true},
 lane([[-14,2.4],[-12.4,2.8],[-9.9,5.7],[-7,6.4]],1.9,[1,0],[1,0]),
 {pts:TRAY,open:[0,1,2,3],own:true},
 lane([[-3.2,6.4],[.6,6.4],[3.4,4.2],[3.6,1.8]],1.9,[1,0],[0,-1]),
 {pts:[[LANDING,-3.2],[8,-3.2],[8,1.8],[5.5,1.8],[1.7,1.8],[LANDING,1.8]],open:[1,3,5]},
 {pts:[[8,-3.2],[12,-3.2],[13.6,-4.6],[21,-4.6],[22.4,-3.2],[22.4,3.4],[21,4.8],[13.8,4.8],[12,1.6],[8,1.8]],open:[9]}
]

const ease=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)}
// If a cactus is in the way, aim past the side of it instead.
function around(h,b,to){
 const dx=to[0]-b.x,dz=to[1]-b.z,L=Math.hypot(dx,dz)||1,ux=dx/L,uz=dz/L
 for(const p of h.posts){
  const t=(p.x-b.x)*ux+(p.z-b.z)*uz,off=(p.x-b.x)*-uz+(p.z-b.z)*ux,gap=p.r+.34
  if(t<=0||t>=L||Math.abs(off)>=gap)continue
  const past=s=>[p.x-uz*s*(p.r+.75)+ux*.6,p.z+ux*s*(p.r+.75)+uz*.6],side=off>0?-1:1,open=q=>h.course.some(c=>within(c.pts,...q))
  return open(past(side))?past(side):past(-side)
 }
 return to
}
const outside=(pieces,b)=>![[0,0],[.001,.001],[-.001,-.001]].some(([a,c])=>pieces.some(p=>within(p.pts,b.x+a,b.z+c)))

// Line Array: a half circle with a bank that gets steeper toward the speakers. A wall splits the way out:
// the high lane runs down to the cup, and the low lane has a bowl in it.
const BEND={x:7,z:1,r1:2,r2:6.2},SPLIT={z:5.1,x1:-1.5,x2:5.6}
const arc=(r,from,to,n)=>[...Array(n+1)].map((_,i)=>{const a=from+(to-from)*i/n;return [BEND.x+Math.cos(a)*r,BEND.z+Math.sin(a)*r]})
const OUTER=arc(BEND.r2,-Math.PI/2,Math.PI/2,18),INNER=arc(BEND.r1,Math.PI/2,-Math.PI/2,10)
function bank(x,z){
 const r=x>BEND.x?Math.hypot(x-BEND.x,z-BEND.z):Math.abs(z-BEND.z),up=x>BEND.x?1:z<BEND.z?ease(1,7,x):ease(-1,7,x)
 return .092*Math.max(0,r-3.2)**2*up-(x<6&&x>0&&z>BEND.z&&z<SPLIT.z?.5*Math.sin(Math.PI*x/6)**2:0)
}

// Delay Towers: a canyon with two bends, and a drop along one side, and a corner before the cup.
const CANYON=[
 {pts:[[-22,-6.2],[-8,-6.2],[4.6,.4],[12,.4],[16.6,.4],[16.6,-6.2],[18,-7.6],[21.6,-7.6],[23,-6.2],[23,5],[21.4,6.6],[13.6,6.6],[12,5.6],[5.6,5.6],[3.4,5.6],[-9.4,-1.2],[-22,-1.2]],open:[12]}
]

// DI Box Canyon: bumps on the way in with a ledge above them, then the box, then a slick lane out.
const OUT=lane([[2,-3.5],[7,-3.5],[14,.8],[16.4,.8]],2.1,[1,0],[1,0])
OUT.open.push(1)
const LEDGE={z:-4.3,high:.55}
const DI=[
 {pts:[[-22,-5.6],[-6,-5.6],[-6,-1.4],[-6,1.4],[-22,1.4]],open:[1]},
 {pts:[[-6,-5.6],[2,-5.6],[2,-1.4],[-6,-1.4]],open:[1,3]},OUT,
 {pts:[[16.4,-2.2],[22,-2.2],[23.4,-.8],[23.4,3],[22,4.4],[16.4,4.4],[16.4,2.9],[16.4,-1.3]],open:[6]}
]
const bumps=(x,z)=>{
 const on=ease(-18,-16.4,x)*(1-ease(-8.4,-6.8,x)),up=ease(-18.6,-16.2,x)*(1-ease(-9.4,-7,x)),side=1-ease(LEDGE.z-.1,LEDGE.z+.4,z)
 return LEDGE.high*up*side+.1*on*(1-side)*Math.cos(2.5*x)*Math.cos(2.7*(z-1.04))
}

// Mirage: a pool that is only a picture, and three cups that take turns being the real one.
const POOL={x:-4.2,z:1.9,rx:4.3,rz:2.5}
// How strong the sun is, 0 to 1. It comes out for 3 seconds of every 9.
const SUN=9,sunny=t=>{const p=(t%SUN+SUN)%SUN;return ease(5.4,6,p)*(1-ease(8.6,9,p))}

// Last Row: a riverbed with two screens lying in it. Small ramps go from one to the next, and a big one flies over it all.
const SCREENS={one:[[-6.1,-.4],[3.4,-.4],[3.4,3.5],[3.4,6.1],[-6.1,6.1]],two:[[-2.8,-5.4],[17.6,-5.4],[19.4,-3.6],[19.4,4.6],[17.8,6.2],[4.8,6.2],[4.8,-1.6],[-2.8,-1.6]]}
const RAMPS=[{x1:-9.4,x2:-7.6,z:1.9,half:1.5,high:.34},{x1:-10.8,x2:-7.6,z:-3.5,half:1,high:.7},{x1:1.6,x2:3.4,z:4.8,half:1.3,high:.34}]
const ROWS=[
 {pts:[[-18,-3.6],[-16.6,-5],[RAMPS[1].x1,-4.5],[RAMPS[1].x1,-2.5],[RAMPS[0].x1,-2.2],[RAMPS[0].x1,.4],[RAMPS[0].x1,3.4],[RAMPS[0].x1,5],[-16.6,5],[-18,3.6]],open:[2,5]},
 ...RAMPS.slice(0,2).map(r=>({pts:[[r.x1,r.z-r.half],[r.x2,r.z-r.half],[r.x2,r.z+r.half],[r.x1,r.z+r.half]],open:[1,3],own:true})),
 {pts:SCREENS.one,open:[2,4],own:true},{pts:SCREENS.two,open:[5,7],own:true}
]
const seat={kind:'seats',bounce:.5}
const SEATS=[12.8,4.2,12.8,6.2]

// Billboard: letters lie on the green and their strokes are walls. Each stroke is a line of points, u across and v up.
const LETTERS={
 G:[[[1,2.75],[.62,3.25],[-.62,3.25],[-1,2.8],[-1,.5],[-.62,.05],[.62,.05],[1,.5],[1,1.5],[.25,1.5]]],
 O:[[[-.82,.05],[-1.2,.5],[-1.2,2.8],[-.82,3.25]],[[.82,.05],[1.2,.5],[1.2,2.8],[.82,3.25]]],
 B:[[[-.9,.05],[-.9,3.25],[.55,3.25],[.9,2.85],[.9,2.1],[.6,1.7],[-.9,1.7]],[[.6,1.7],[.95,1.3],[.95,.45],[.6,.05],[-.9,.05]]],
 I:[[[0,.05],[0,3.25]]],
 W:[[[-1.1,3.25],[-.62,.05],[0,2.1],[.62,.05],[1.1,3.25]]]
}
const SIGNS=[{word:'GO',x:-16.6,at:[-3,1.15]},{word:'BIG',x:-4.6,at:[-2.5,.35,2.9]},{word:'WOW',x:8.4,at:[-3.95,0,3.95]}]
const STROKES=SIGNS.flatMap((s,sign)=>[...s.word].flatMap((c,k)=>LETTERS[c].map(line=>({sign,letter:k,c,pts:line.map(([u,v])=>[s.x+v,s.at[k]+u])}))))
const BOARD=[{pts:[[-23,-4],[-21.8,-5.2],[-9.4,-5.2],[-9.4,-2.4],[-9.4,2.6],[-9.4,3.4],[-21.8,3.4],[-23,2.2]],open:[3]},
 {pts:[[-9.4,-4.4],[4.2,-4.4],[4.2,-1.5],[4.2,1.5],[4.2,5.4],[-9.4,5.4],[-9.4,2.6],[-9.4,-2.4]],open:[2,6]},
 {pts:[[4.2,-6],[20.6,-6],[22.4,-4.2],[22.4,4.2],[20.6,6],[4.2,6],[4.2,1.5],[4.2,-1.5]],open:[6]}]

// Windsock: an open mesa top. The wind blows toward the open side for part of every 7 seconds.
const GUST=7,gust=t=>{const p=(t%GUST+GUST)%GUST;return ease(3.2,3.9,p)*(1-ease(6.2,6.9,p))}
const MESA=[{pts:[[-20.4,-6.6],[-19.2,-7.6],[10.8,-7.6],[12.6,-5.8],[12.6,6.4],[11,8],[4.8,8],[3.2,6.4],[3.2,1.4],[3.2,-1.2],[-12.4,-1.2],[-19.2,-1.2],[-20.4,-2.2]],open:[8,9]}]

// Dust Devil: two rock fins make the green a zigzag, and a whirlwind circles over the first one.
const FINS=[[-.2,-7.4,-.2,3.6],[8.6,-1.6,8.6,7.4]]
const fin={kind:'fin',bounce:.6}

// Clear Channel: a ridge with a drop on one side, and patches of static on it.
const RIDGE=[{pts:[[-20,-3.2],[-18.8,-4.4],[-11.4,-4.4],[-10.4,-3.4],[2.4,-3.4],[3.4,-4.6],[8.4,-4.6],[9.4,-3.4],[13.4,-3.4],[14.4,-4.8],[20.6,-4.8],[21.8,-3.6],[21.8,3.8],[20.6,5],[14.4,5],[13.4,3.2],[9.4,3.2],[8.4,4.8],[3.4,4.8],[2.4,3.2],[-10.4,3.2],[-11.4,4.4],[-18.8,4.4],[-20,3.2]],open:[15,19]}]

// Golden Hour: two lines of light cross the green. Warm is 0 and cool is 1.
const TONES={pools:[{x:-1.2,z:-2.9,r:1.35,tone:1}],gates:[{x:-6.4,z1:.5,z2:4.9,tone:0},{x:-6.4,z1:-4.9,z2:-.5,tone:1},{x:5,z1:-4.9,z2:-1.3,tone:1},{x:5,z1:1.3,z2:4.9,every:3}]}
const PILLARS=[[-6.4,-.5,-6.4,.5],[5,-1.3,5,1.3]]

// Saguaro Lights: bump all three to open the gate.
const LAMPS=[{x:-9.2,z:-1.2},{x:-6.4,z:2.9},{x:1.6,z:-4.3}]
const SPINES=[[4.6,5.4,1.05]]

// Shadow Canyon: each wall has a wide way around one end and a narrow gap in the middle.
const SLOTS=[-9.6,-.6,8.4].flatMap((x,i)=>i%2?[[x,-2.2,x,-.85],[x,.85,x,5.6]]:[[x,-5.6,x,-.85],[x,.85,x,2.2]])
const BEAM={r:4.1,every:12},beam=t=>{const a=t/BEAM.every*Math.PI*2;return [-1+15.5*Math.sin(a),2.4*Math.sin(a*2+.6)]}

// Stand By: a cue light counts down, then three gates open one after another. b.x tells which are still ahead.
const CUE={every:8,go:3},HATCH=[{x:-7.6,from:3,to:5.4},{x:-3,from:3.4,to:6.5},{x:1.4,from:3.9,to:6.9}]
const cuePhase=t=>(t%CUE.every+CUE.every)%CUE.every
const hatch=(g,t)=>{const p=cuePhase(t);return 1-ease(g.from,g.from+.22,p)*(1-ease(g.to-.22,g.to,p))} // 1 is shut, 0 is open

// Big Screen Mesa: the way around the back can only be seen on the big screen. TRACK is the camera's smooth rail.
const TRACK=[-17.4,5.2,-7.2,-5.5],BUTTE=[-7.5,-2.2,8.7,4.3],SCREEN={x:.6,y:4.7,z:5.1,w:10.4,h:7.2}
const BUMPER=[-18.3,-4.9,-16.1,-7.1] // springy, for the bank shot
const BEHIND=[[-.6,-4.5,-.6,-2.8],[6,-7.2,6,-5.5],[9.4,-1,13,-1]]

// The Headliner: a crowd, a ramp up to the stage, and a photo pit in front of it.
const DECK=.8,KICKER={x1:.9,x2:3.1,z:-2.6,half:1.1,high:.45},SHOW=[
 {pts:[[-19.6,-3.6],[-18,-5.2],[3.2,-5.2],[3.2,1.6],[.6,1.6],[.6,4.8],[-18,4.8],[-19.6,3.2]],open:[2,3,4]},
 {pts:[[.6,1.6],[5.6,1.6],[5.6,4.8],[.6,4.8]],open:[1,3],own:true},
 {pts:[[5.6,-5.2],[17.2,-5.2],[18.8,-3.6],[18.8,3.2],[17.2,4.8],[5.6,4.8],[5.6,1.6]],open:[5,6],own:true}
]
const CARPET=[-4.8,KICKER.x2,KICKER.z-KICKER.half,KICKER.z+KICKER.half] // a slick run-up to the jump
const wave=(t,period,shift=0)=>Math.sin((t/period+shift)*Math.PI*2)
const FANS=[[-13.2,-2.5,1.5,5.2,0],[-13.2,2.3,1.5,5.2,.5],[-8.6,0,2.6,6.4,.25],[-2.4,.1,.8,4.8,.1],[-3.4,2.4,1.4,4.8,.6]]

// Finds the way to the cup around any walls, for holes that are more like a maze. It aims at the farthest point
// on the shortest way that the ball can reach in a straight line.
function guide(h,b,far=10){
 const S=.2,X0=-23.4,Z0=-8.4,NX=235,NZ=85
 if(!h.map){
  const near=(x,z,gap=.5)=>h.walls.some(w=>{const dx=w[2]-w[0],dz=w[3]-w[1],L=dx*dx+dz*dz,k=L?Math.max(0,Math.min(1,((x-w[0])*dx+(z-w[1])*dz)/L)):0;return Math.hypot(x-w[0]-k*dx,z-w[1]-k*dz)<w[4]+gap})
  const free=new Uint8Array(NX*NZ),far=new Float32Array(NX*NZ).fill(1e9)
  for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const x=X0+i*S,z=Z0+j*S;free[j*NX+i]=h.course.some(c=>within(c.pts,x,z))&&!near(x,z)&&!h.avoid?.(x,z)&&!(h.lost&&[[.6,0],[-.6,0],[0,.6],[0,-.6]].some(([a,c])=>h.lost({x:x+a,z:z+c})))}
  let edge=[Math.round((h.cup[1]-Z0)/S)*NX+Math.round((h.cup[0]-X0)/S)];far[edge[0]]=0
  while(edge.length){const next=new Set;for(const q of edge)for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=q+a+c*NX,d=far[q]+Math.hypot(a,c);if(free[n]&&d<far[n]-1e-6){far[n]=d;next.add(n)}}edge=[...next]}
  h.map={far,free,near}
 }
 const {far:away,near}=h.map,at=(x,z)=>Math.round((z-Z0)/S)*NX+Math.round((x-X0)/S)
 const clear=(x,z)=>{const n=Math.ceil(Math.hypot(x-b.x,z-b.z)/.2);for(let i=1;i<=n;i++){const k=i/n,px=b.x+(x-b.x)*k,pz=b.z+(z-b.z)*k;if(Math.hypot(px-b.x,pz-b.z)>.5&&(near(px,pz,.36)||h.avoid?.(px,pz)||h.lost?.({x:px,z:pz})))return false}return true}
 let q=at(b.x,b.z)
 if(away[q]>1e8){let best=1e9;for(let a=-7;a<=7;a++)for(let c=-7;c<=7;c++){const n=q+a+c*NX;if(away[n]+3*Math.hypot(a,c)<best){best=away[n]+3*Math.hypot(a,c);q=n}}}
 let to=[X0+q%NX*S,Z0+Math.floor(q/NX)*S]
 while(away[q]>0){let n=q;for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])if(away[q+a+c*NX]<away[n])n=q+a+c*NX;if(n===q)break;q=n;const p=[X0+q%NX*S,Z0+Math.floor(q/NX)*S];if(Math.hypot(p[0]-b.x,p[1]-b.z)>far)break;if(clear(...p))to=p}
 return away[q]<3&&clear(...h.cup)?h.cup:to
}

const DEFS=[
 {
  key:'power',no:1,name:'Power Up',par:4,y:.4,
  tee:[-17,3.1],cup:[15,2.5],
  span:{x:0,z:.6,w:38,r:25},
  path:[[-17,3.1],[-4.2,2.4],[-3.9,-3],[9.2,-2.3],[15,2.5]],
  course:[
   {pts:[[-18.4,1.2],[-6,1.2],[-6,-4.7],[3,-4.7],[3,5.5],[-6,5.5],[-6,5],[-18.4,5]],open:[3]},
   {pts:BRIDGE,open:[0,1,2,3],own:true},{pts:PLANK,open:[0,1,2,3],own:true},
   {pts:[[6,-3.8],[8,-3.8],[8,-.6],[6,-.6]],open:[1,3]},
   {pts:[[6,4.8],[8,4],[8,6.5],[6,6.5]],open:[1,3]},
   {pts:[[8,-5],[16.6,-5],[18.2,-3.4],[18.2,4.9],[16.6,6.5],[8,6.5],[8,4],[8,-.6],[8,-3.8]],open:[5,7]}
  ],
  extra:[[-2.9,.8,-.3,.8,.05,generator],[-2.9,-.7,-.3,-.7,.05,generator],[-2.9,-.7,-2.9,.8,.05,generator],[-.3,-.7,-.3,.8,.05,generator]],
  posts:[{x:.5,z:3.6,r:.5,kind:'cactus'},{x:-.1,z:4.85,r:.45,kind:'cactus'},{x:12.4,z:-2.9,r:.45,kind:'cactus'}],
  slow:[{x:11.6,z:2.3,r:.85,kind:'sand'}],
  // Three pads. The gate opens when all of them are lit.
  buttons:[{x:-12.6,z:3.1,r:1.2,opens:[0]},{x:-3.9,z:-3,r:1.25,opens:[1]},{x:4.5,z:-2.2,r:1.2,opens:[2]}],
  doors:[{x:7.4,z:-2.2,half:1.6,need:7}],
  lost:b=>b.x>CREEK[0]&&b.x<CREEK[1]&&!within(BRIDGE,b.x,b.z)&&!within(PLANK,b.x,b.z),
  flags:[{at:[-4.4,2.6],reached:b=>b.x>-5.6},{at:[9.2,-2.2],reached:b=>b.x>8.3}],
  goal(b){
   if(b.x>8)return this.cup
   if(!(b.open&1))return b.x<-6?[-4,2.5]:[-12.6,3.1]
   if(b.x<-6)return [-4.1,2.4]
   if(b.x>6&&b.z>3)return this.cup
   if(b.x>2.4&&b.z>2.9)return [7,5.6]
   if(!(b.open&2))return b.x>-3&&b.z>.5?[-4.2,2.3]:[-3.9,-3]
   return b.x>-3.2&&b.z>-.9?[-4.2,b.z>.9?2.3:-2.6]:[9.4,-2.2]
  },
  // The risky line: off the generator's side and over the cable ramp. There's a button to look along it.
  bold:{here:b=>b.x<-2.9&&b.x>-6&&b.z>1.1&&!(b.open&2),aim:-.57,eye:[-9.8,8,5.4],look:[-1.1,.2,2.2],say:'Bank off the generator’s arrows, then over the cable ramp. Give it most of a full pull.'}
 },
 {
  key:'walk',no:2,name:'Site Walk',par:5,y:.4,
  tee:[-17.4,0],cup:[14.6,-2.6],
  span:{x:-1,z:0,w:38,r:24},
  path:[[-17.4,0],[-8.3,0],[-7.2,-5.7],[4.2,-4.9],[8,-1.4],[14.6,-2.6]],
  course:[
   {pts:[[-19,-1.7],[-11.4,-1.7],[-11.4,-5.6],[-9.4,-7.6],[4.4,-7.6],[6,-6],[6,-4.2],[6,2.8],[6,6],[4.4,7.8],[-9.4,7.8],[-11.4,5.8],[-11.4,1.7],[-19,1.7]],open:[6]},
   {pts:[[6,-4.2],[9.6,-4.2],[10.6,-4.8],[16,-4.8],[17.4,-3.4],[17.4,1.4],[16,2.8],[6,2.8]],open:[7]}
  ],
  extra:LEDGES.flatMap(l=>ring(l,ledge)),
  posts:[{x:-3.4,z:.95,r:.42,kind:'cactus'},{x:-.4,z:-.95,r:.42,kind:'cactus'},{x:2.2,z:.95,r:.42,kind:'cactus'},{x:-2.2,z:-6.9,r:.5,kind:'cactus'},{x:9.6,z:1.6,r:.45,kind:'cactus'},{x:11.4,z:.7,r:.4,kind:'cactus'}],
  slow:[{x:13.4,z:.9,r:.95,kind:'sand'}],
  lost:b=>PEARS.some(p=>Math.hypot(b.x-p[0],b.z-p[1])<p[2]),
  flags:[{at:[7.4,0],reached:b=>b.x>6.6}],
  goal(b){
   if(b.x>10&&b.x<11.2&&b.z>.9)return [10.4,-1] // between two cactuses
   if(b.x>6.4)return b.x<10&&b.z>1.2?[9.4,-1.6]:this.cup
   // Behind a patch of prickly pear: step clear of it first
   if(b.z>5.2&&b.x<-5.3)return b.x>-7.6?[-4.6,5.6]:[-9.9,5.2]
   if(b.z>6&&b.x<-2.5)return [-3.4,4.6]
   if(b.z>6&&b.x>2.4&&b.x<4.3)return [1.9,4.9]
   if(b.x<-10.2)return [-8.4,0]
   if(b.x>3.2)return Math.abs(b.z)<2.2?this.cup:b.z<0?[8,-1.4]:[7.6,0]
   if(b.x<=-5&&b.z>2.2)return [-8.6,.2]
   if(Math.abs(b.z)<1.6&&b.x>-5.4)return [5.6,b.z*.3]
   if(b.z>1.3&&b.x>-5)return b.x>-.6?[7.6,.4]:[1,5.4]
   if(b.z<-1.4&&b.x>-6.6||b.z<-4.2)return b.x>2.2?[8,-1.4]:[4.4,-5]
   return [-7.3,-5.6]
  },
  // Three routes from the entrance to the field. The button steps through them.
  bold:{here:b=>b.x>-11.2&&b.x<-6.6&&Math.abs(b.z)<2.4,back:'See the yellow route',safe:'Yellow is the long way round the back. Safe, with one more putt.',routes:[
   {show:'See the blue route',aim:.53,eye:[-14.9,8.4,-3.6],look:[-5.2,.2,2.6],say:'Blue goes around the front in one putt. Keep clear of the prickly pear!'},
   {show:'See the pink route',aim:0,say:'Pink is straight through the middle. Tight, but it’s the fastest way.'}]}
 },
 {
  key:'run',no:3,name:'Long Run',par:5,y:.4,
  tee:[-19.8,-.6],cup:[19.4,1.6],
  span:{x:.4,z:1.2,w:45,r:28},
  path:[[-19.8,-.6],[-10.2,5.3],[1,6.4],[3.9,-.8],[13.2,-2],[19.4,1.6]],
  course:RUN,
  posts:[{x:10.4,z:-.3,r:.45,kind:'cactus'},{x:15.4,z:2.9,r:.45,kind:'cactus'},{x:16.4,z:-3.4,r:.45,kind:'cactus'}],
  slow:[{x:18.4,z:-2,r:1.1,kind:'sand'}],
  rise:(x,z)=>x>RAMP[0]&&x<LIP+.1&&z<.5?Math.min(1,(x-RAMP[0])/(LIP-RAMP[0]))*RAMP[2]:0,
  jumps:[{x:LIP,z:-1.25,half:1.4,high:RAMP[2]}],
  lost:b=>![[0,0],[.001,.001],[-.001,-.001]].some(([a,c])=>RUN.some(p=>within(p.pts,b.x+a,b.z+c))),
  flags:[{at:[-.4,6.5],reached:b=>!b.air&&(b.x>-2.6&&b.z>3||b.x>LANDING+.4)},{at:[3.9,-.5],reached:b=>!b.air&&b.x>LANDING+.4&&b.z<1.6}],
  goal(b){
   if(b.x>11)return b.x>13&&b.x<15.3&&b.z>2.3?[14.4,1]:this.cup
   if(b.x>7&&b.z>.2)return [13.2,.4]
   if(b.x>LANDING&&b.z<1.8)return [13.2,-2.1]
   if(b.x>-3.2)return b.x>.4?[3.8,-.6]:[1.5,6.2]
   if(b.z<.1&&b.x>-14)return b.x<-8.2?[-6.9,-1.25]:[4.4,-1.25]
   if(b.x>-11.6&&(b.z>4.6||b.x>-9))return [1.3,6.4]
   return [-10.2,5.3]
  },
  bold:{here:b=>b.x<-14,aim:-.05,eye:[-24.4,5.6,-1.6],look:[-9,.2,-1.1],say:'Down the HDMI lane first. Stop just before the ramp, then full pull to jump the gap!'}
 },
 {
  key:'array',no:4,name:'Line Array',par:4,y:.9,
  tee:[-8.4,-3.1],cup:[-10.6,4.6],
  span:{x:-.4,z:1,w:32,r:20},
  path:[[-8.4,-3.1],[7,-3.6],[10.5,-1.8],[11.8,1],[10.5,3.8],[7,5.6],[-10.6,4.6]],
  course:[
   {pts:[[-11.4,-5.2],[1,-5.2],[4,-5.2],[7,-5.2],[7,-1],[-11.4,-1]],open:[3],own:true},
   {pts:[...OUTER,...INNER],open:[OUTER.length-1,OUTER.length+INNER.length-1],own:true},
   {pts:[[7,3],[7,7.2],[3,7.2],[-1,7.2],[-3,7.2],[-3,3]],open:[0,4],own:true},
   {pts:[[-3,1.4],[-3,3],[-3,7.2],[-3,8.2],[-12.6,8.2],[-14,6.8],[-14,2.8],[-12.6,1.4]],open:[1]}
  ],
  extra:[[SPLIT.x1,SPLIT.z,SPLIT.x2,SPLIT.z,.1,{kind:'split'}]],
  posts:[{x:-5.6,z:3.4,r:.42,kind:'cactus'},{x:-7.4,z:6.6,r:.42,kind:'cactus'}],
  slow:[],rise:bank,slick:b=>b.x>5?.15:b.x>-2&&b.z>SPLIT.z?.35:1,
  flags:[{at:[12,1],reached:b=>b.x>BEND.x&&b.z>1}],
  goal(b){
   const {x,z}=b,r=Math.hypot(x-BEND.x,z-BEND.z)
   if(x<-1.6&&z>1.2)return around(this,b,this.cup)
   if(x>4.6&&x<7.4&&Math.abs(z-SPLIT.z)<.5)return [4.4,6.4]
   if(x<=BEND.x&&z>1)return z>SPLIT.z?[-4.4,6]:x<.4?[-3.6,4.5]:[-3.4,4.1]
   if(x<=BEND.x)return x<1.6?[4.2,-3.5]:[x+12.6,z-.1]
   const a=Math.atan2(z-BEND.z,x-BEND.x)
   if(a>.75)return r>4.4?[3.6,6.1]:[2.6,4]
   const to=Math.min(1.5,a+1.05),far=Math.max(4,Math.min(5,r));return [BEND.x+Math.cos(to)*far,BEND.z+Math.sin(to)*far]
  }
 },
 {
  key:'towers',no:5,name:'Delay Towers',par:5,y:1.2,
  tee:[-20.4,-3.7],cup:[19.8,-5],
  span:{x:.5,z:-.4,w:47,r:28},
  path:[[-20.4,-3.7],[-8.6,-3.7],[4.4,3],[12.4,3],[19.4,2.8],[19.8,-5]],
  course:CANYON,
  posts:[{x:-3.4,z:-1.3,r:.45,kind:'cactus'},{x:9,z:1.6,r:.45,kind:'cactus'},{x:18.4,z:-1.6,r:.45,kind:'cactus'}],
  slow:[{x:21.4,z:-3,r:1,kind:'sand'}],
  pulses:{speed:12,every:4.5,reach:12,push:4.2,towers:[
   {x:-17,z:-7.4,delay:0,dir:[1,0],from:-22,to:-8},{x:-6.4,z:-6.6,delay:1.8,dir:[.886,.464],from:-8,to:4},{x:4.8,z:-.8,delay:3.6,dir:[1,0],from:4,to:14}]},
  lost:b=>outside(CANYON,b),
  flags:[{at:[-8.4,-3.6],reached:b=>b.x>-9.4},{at:[4.6,3],reached:b=>b.x>3.6}],
  goal(b){
   if(b.x>16.9&&b.z<.6||b.x>18.9)return b.x<18.2&&b.z>-1.6?[19.8,-.8]:around(this,b,this.cup)
   if(b.x>7.6)return [19.8,2.6]
   if(b.x>2.6)return around(this,b,[13.4,3])
   if(b.x>-10)return around(this,b,[4.8,2.9])
   return [-8.6,-3.7]
  }
 },
 {
  key:'dibox',no:6,name:'DI Box Canyon',par:5,y:1.2,
  tee:[-19.8,-4.4],cup:[20.2,2],
  span:{x:.6,z:-.4,w:47,r:28},
  path:[[-19.8,-4.4],[-13,-2],[-4,-3.5],[7,-3.5],[14,.8],[20.2,2]],
  course:DI.map((p,i)=>i?p:{...p,own:true}),
  posts:[{x:17.8,z:3.2,r:.45,kind:'cactus'}],slow:[],
  rise:bumps,slick:b=>b.x>2&&b.x<16.4?.5:b.z<LEDGE.z&&b.x>-19&&b.x<-7?.45:1,
  lost:b=>outside(DI,b),
  flags:[{at:[-3.4,-3.5],reached:b=>b.x>-5},{at:[17.4,1],reached:b=>b.x>16.6}],
  goal(b){
   const middle=x=>x<7?-3.5:x<14?-3.5+(x-7)*.614:.8
   if(b.x>14.4)return around(this,b,this.cup)
   if(b.x>3.6)return [b.x+4.4,middle(b.x+4.4)]
   if(b.x>-6.4)return [5.6,-3.5]
   if(b.x>-8.2&&b.z>-1.9)return [-7.8,-3.2]
   if(b.x>-12.4)return [-1.8,-3.5]
   return b.x<-18.6?[-9.4,-1.8]:[-9,-2]
  },
  bold:{here:b=>b.x<-18.6,aim:-.045,eye:[-25,5.4,-4],look:[-12,.8,-3.4],say:'There’s a ledge along the back wall. Hug the rail, and it skips every bump!'}
 },
 {
  key:'mirage',no:7,name:'Mirage',par:4,y:.4,live:true,
  tee:[-15.4,2.6],cup:[17,.6],cups:[[16.4,-5],[17.2,.6],[14.8,5.4]],
  span:{x:.7,z:0,w:40,r:25},
  path:[[-15.4,2.6],[-4.8,-3.4],[5.8,1],[16.4,.4]],
  course:[{pts:[[-18,-1.2],[-12.6,-1.2],[-9.8,-6],[3.6,-6],[5,-4.6],[5,-1.2],[7.4,-1.2],[7.4,-6],[9,-7.6],[17.8,-7.6],[19.4,-6],[19.4,6],[17.8,7.6],[9,7.6],[7.4,6],[7.4,3.4],[5,3.4],[5,4.4],[3.6,5.6],[-16.6,5.6],[-18,4.2]]}],
  posts:[{x:1.5,z:-1.75,r:.8,kind:'rock',bounce:.6},{x:11.8,z:-1.4,r:.45,kind:'cactus'},{x:12.4,z:3,r:.45,kind:'cactus'}],
  slow:[{x:11,z:-5.2,r:1,kind:'sand'}],
  flags:[{at:[6.2,1.1],reached:b=>b.x>5.2}],
  goal(b){
   if(b.x>5)return around(this,b,this.cup)
   if(b.x>1.6)return Math.abs(b.z-1)<2.2||b.x<4?[7.6,1.1]:[3.4,1]
   if(b.x<-8.6)return b.z<-1.4?[-3,-4.2]:[-4.8,-3.5]
   return around(this,b,b.x<1.4&&b.z<-1.4&&b.z>-3.6?[1.4,.6]:[6.8,1.1])
  },
  // On the last green the camera looks at the middle cup, so it never gives away which one is real.
  look:b=>b.x>5&&b.x<13?[17.2,.4]:null
 },
 {
  key:'lastrow',no:8,name:'Last Row',par:5,y:1.1,
  tee:[-13.4,1.9],cup:[16.8,-.6],
  span:{x:.7,z:.4,w:41,r:26},
  path:[[-13.4,1.9],[-1.8,1.9],[-1.8,4.8],[9,4.8],[16.8,-.6]],
  course:ROWS,extra:[[...SEATS,.3,seat]],
  posts:[{x:-15.6,z:-.7,r:.45,kind:'cactus'},{x:11.4,z:-1.9,r:.45,kind:'cactus'}],slow:[{x:15.4,z:2.6,r:1,kind:'sand'}],
  rise:(x,z)=>{for(const r of RAMPS)if(x>r.x1&&x<r.x2+.1&&Math.abs(z-r.z)<r.half+.05)return Math.min(1,(x-r.x1)/(r.x2-r.x1))*r.high;return 0},
  slick:b=>b.z<-2.2&&b.x>-15&&b.x<-7?.3:1,
  jumps:RAMPS.map((r,i)=>({x:r.x2,z:r.z,half:r.half,high:r.high,kick:i===1?.6:0})),
  lost:b=>outside(ROWS,b),
  flags:[{at:[-4.2,1.9],reached:b=>!b.air&&b.x>-5.4},{at:[7.4,3.4],reached:b=>!b.air&&b.x>5.6}],
  goal(b){
   if(b.x<-7.6)return Math.abs(b.z-1.9)<1&&b.x>-14.4?[Math.min(.9,b.x+12.8),1.9]:around(this,b,[-12,1.9])
   if(b.x<3.5&&b.z>-.6)return Math.abs(b.z-4.8)<.75&&b.x<.9?[10.4,4.8]:[-1.8,4.8]
   return b.x>10.8&&b.x<12.8&&b.z>3.4?[11.6,2]:around(this,b,this.cup)
  },
  bold:{here:b=>b.x<-10.8,aim:0,eye:[-21,6,-3.6],look:[-6,.4,-3.2],say:'See the steep ramp at the back? Putt over to the metal lane first, then full pull. It flies right over the first screen!'}
 },
 {
  key:'billboard',no:9,name:'Billboard',par:6,y:.4,
  tee:[-21,1.15],cup:[19.4,0],
  span:{x:-.3,z:0,w:47,r:28},
  path:[[-21,1.15],[-9.4,-.4],[-3,-.6],[4.2,0],[19.4,0]],
  course:BOARD,
  extra:STROKES.flatMap(s=>s.pts.slice(1).map((p,i)=>[...s.pts[i],...p,.16,{kind:'letter',sign:s.sign,letter:s.letter,bounce:.62}])),
  posts:[{x:7,z:4.4,r:.45,kind:'cactus'},{x:15.4,z:-2.6,r:.45,kind:'cactus'}],
  slow:[{x:15,z:3.4,r:1,kind:'sand'}],
  avoid:(x,z)=>SIGNS.some(s=>[...s.word].some((c,k)=>c==='O'&&x>s.x-.2&&x<s.x+3.5&&Math.abs(z-s.at[k])<1.2)),
  flags:[{at:[-8.4,0],reached:b=>b.x>-9},{at:[5.4,0],reached:b=>b.x>4.6}],
  goal(b){return guide(this,b)},
  bold:{here:b=>b.x>4.2&&b.x<8.2&&Math.abs(b.z)<2||b.x<-18,aim:0,say:'The letter O has a gap at both ends. Line up straight and putt right through it!'}
 },
 {
  key:'windsock',no:10,name:'Windsock',par:4,y:1.2,live:true,
  tee:[-17.8,-4.4],cup:[9.6,5.8],
  span:{x:-3.8,z:0,w:43,r:27},
  path:[[-17.8,-4.4],[-3,-5],[7.6,-4.4],[9.6,5.8]],
  course:MESA,
  posts:[{x:-7.6,z:-3.2,r:.42,kind:'cone'},{x:1.4,z:-6,r:.42,kind:'cone'},{x:8.6,z:2.4,r:.42,kind:'cone'}],
  slow:[{x:11,z:3.4,r:.95,kind:'sand'}],
  gust:{at:gust,force:2.3,over:b=>b.x>-13},
  lost:b=>!within(MESA[0].pts,b.x,b.z),
  flags:[{at:[-4,-5.2],reached:b=>b.x>-5},{at:[7.8,-3.6],reached:b=>b.x>4.4}],
  goal(b){
   if(b.x>3.8)return b.x<5.4&&b.z<.4&&b.z>-3?[8,-2.4]:around(this,b,this.cup)
   if(b.x>-8)return around(this,b,[7.6,-5])
   return around(this,b,[-3.4,-5.4])
  },
  bold:{here:b=>b.x>-8&&b.x<2.6,aim:.02,eye:[-9.6,6,-6.4],look:[4,.4,-1.2],say:'Putt hard past the corner while the wind is up. It bends your ball right around to the cup!'}
 },
 {
  key:'devil',no:11,name:'Dust Devil',par:5,y:.4,live:true,
  tee:[-17,-3.4],cup:[16.2,3.6],
  span:{x:0,z:.2,w:42,r:26},
  path:[[-17,-3.4],[-6.6,3.4],[-.2,5.6],[4.4,3],[8.6,-4.4],[16.2,3.6]],
  course:[{pts:[[-19.2,-6],[-17.6,-7.4],[-.2,-7.4],[8.6,-7.4],[17.6,-7.4],[19.2,-5.8],[19.2,5.8],[17.6,7.4],[8.6,7.4],[-10.4,7.4],[-13,3],[-17.6,1.4],[-19.2,0]]}],
  extra:FINS.map(f=>[...f,.38,fin]),
  posts:[{x:-9.6,z:-1.2,r:.45,kind:'cactus'},{x:13.2,z:-.6,r:.45,kind:'cactus'}],
  slow:[{x:12.4,z:5.4,r:1,kind:'sand'}],
  devil:{x:-.2,z:-2.2,rx:5.2,rz:2.7,every:8,r:1.25},
  flags:[{at:[2.4,5.4],reached:b=>!b.air&&b.x>.6},{at:[10.4,-4.4],reached:b=>!b.air&&b.x>9.4}],
  goal(b){return guide(this,b,11)},
  look:b=>b.x<-12?[-6.6,-1]:null, // faces the whirlwind and the way around it
  bold:{here:b=>b.x<-3.4,aim:-.12,say:'See the gold dashes? Roll into the whirlwind there, and it carries you over the rock!'}
 },
 {
  key:'channel',no:12,name:'Clear Channel',par:5,y:1.2,live:true,
  tee:[-15.4,0],cup:[18.2,1.2],
  span:{x:.9,z:.1,w:46,r:27},
  path:[[-15.4,0],[-11.6,0],[5.4,0],[11.4,0],[18.6,1.2]],
  course:RIDGE,
  posts:[{x:5.8,z:-2.9,r:.45,kind:'cactus'},{x:16.4,z:-1.6,r:.45,kind:'cactus'}],slow:[{x:17.4,z:3.9,r:.8,kind:'sand'}],
  // Two groups take turns, then the whole ridge goes quiet.
  static:{every:6,quiet:[3.8,6],patches:[{x:-8,z:-1.2,r:1.4,from:0,to:1.9,push:3.4},{x:-3.4,z:1.1,r:1.3,from:1.9,to:3.8,push:-3.4},{x:11.4,z:1.2,r:1.3,from:1.9,to:3.8,push:-3.4}]},
  avoid(x,z){return this.static.patches.some(p=>Math.hypot(x-p.x,z-p.z)<p.r+.1)},
  lost:b=>!within(RIDGE[0].pts,b.x,b.z),
  flags:[{at:[4.6,0],reached:b=>b.x>3.2},{at:[15,1.4],reached:b=>b.x>14.6}],
  goal(b){return guide(this,b,11)},
  bold:{here:b=>b.x<-10.6,aim:0,say:'Watch the bars on the tower. When they all drop, putt straight down the middle!'}
 },
 {
  key:'golden',no:13,name:'Golden Hour',par:4,y:.4,live:true,
  tee:[-16.4,2.7],cup:[15.6,2.2],
  span:{x:0,z:0,w:40,r:25},
  path:[[-16.4,2.7],[-3.4,2.7],[-1.2,-2.9],[9.4,-2.9],[15.6,2.2]],
  course:[{pts:[[-18.6,-3.4],[-17,-4.9],[-6.4,-4.9],[5,-4.9],[17,-4.9],[18.6,-3.4],[18.6,3.4],[17,4.9],[5,4.9],[-6.4,4.9],[-17,4.9],[-18.6,3.4]]}],
  extra:PILLARS.map(f=>[...f,.38,fin]),
  posts:[{x:-11.4,z:-.6,r:.45,kind:'cactus'},{x:11.6,z:.2,r:.45,kind:'cactus'}],
  slow:[{x:13.4,z:-3.2,r:.95,kind:'sand'}],
  tones:TONES,
  flags:[{at:[-4.2,2.7],reached:b=>b.x>-5.6},{at:[6.6,-2.9],reached:b=>b.x>5.8}],
  goal(b){
   if(b.x>5.2)return around(this,b,this.cup)
   if(b.x<-6.4)return around(this,b,b.tone?[-2.6,-2.9]:[-3.2,2.7])
   if(!b.tone)return [-1.2,-2.9]
   return b.z>-1.6||b.x>3.6&&b.z>-1.9?[b.x>3?2.6:Math.min(1.6,b.x+1),-3]:[9.6,-2.9]
  },
  bold:{here:b=>!b.tone&&b.x>-6&&b.x<4&&b.z>.8,aim:0,say:'The gate ahead swaps between warm and cool. Putt while it glows warm, like your ball, and go straight through!'}
 },
 {
  key:'lights',no:14,name:'Saguaro Lights',par:5,y:.4,
  tee:[-16.4,.4],cup:[15.6,1.6],
  span:{x:-.2,z:0,w:42,r:27},
  path:[[-16.4,.4],[-9.2,.6],[-4.6,1.6],[1.6,-1.6],[8.4,0],[15.6,1.6]],
  course:[{pts:[[-19,-3],[-16.4,-5],[-11,-6.8],[6.4,-6.8],[8.4,-5],[8.4,-2.7],[10.2,-4.4],[17.4,-4.4],[19,-2.8],[19,3.6],[17.4,5.2],[10.2,5.2],[8.4,2.7],[8.4,5],[6.4,6.8],[-11,6.8],[-16.4,5],[-19,3]]}],
  posts:[...LAMPS.map((p,i)=>({...p,r:.92,kind:'lamp',lamp:i,bounce:.92})),{x:12.6,z:-1.4,r:.45,kind:'cactus'}],
  slow:[{x:14,z:3.8,r:.9,kind:'sand'}],
  doors:[{x:8.4,z:0,half:2.7,need:7}],
  lost:b=>SPINES.some(([x,z,r])=>Math.hypot(b.x-x,b.z-z)<r),
  flags:[{at:[-3.4,0],reached:b=>b.x>-4.2},{at:[9.8,0],reached:b=>b.x>9}],
  goal(b){
   if(b.x>8.5)return around(this,b,this.cup)
   const i=[0,1,2].find(i=>!(b.open>>i&1))
   if(i===undefined)return around(this,b,b.x>5.8&&Math.abs(b.z)>2.2?[6.6,0]:Math.hypot(b.x-12.6,b.z-.6)>13?[8.9,0]:[12.6,.6])
   const {x,z}=LAMPS[i],L=Math.hypot(x-b.x,z-b.z)||1;return [x+(x-b.x)/L*1.4,z+(z-b.z)/L*1.4] // a little past it, for a good bump
  },
  bold:{here:b=>b.x<-12&&!b.open,aim:-.077,say:'Clip the first cactus on its near side, and your ball can bounce right into the second!'}
 },
 {
  key:'canyon',no:15,name:'Shadow Canyon',par:5,y:.4,live:true,
  tee:[-17.6,0],cup:[17,-.8],
  span:{x:0,z:0,w:42,r:26},
  path:[[-17.6,0],[-9.6,3.9],[-.6,-3.9],[8.4,3.9],[17,-.8]],
  course:[{pts:[[-20,-3.4],[-18.4,-5.2],[-9.6,-5.6],[-.6,-5.6],[8.4,-5.6],[18,-5.2],[19.8,-3.4],[19.8,3.4],[18,5.2],[8.4,5.6],[-.6,5.6],[-9.6,5.6],[-18.4,5.2],[-20,3.4]]}],
  extra:SLOTS.map(f=>[...f,.36,fin]),
  posts:[],slow:[{x:14.4,z:3.4,r:1,kind:'sand'}],
  avoid:(x,z)=>Math.abs(z)<.9&&[-9.6,-.6,8.4].some(a=>Math.abs(a-x)<.8),
  // Only what the spotlight or the ball's own glow reaches can be seen.
  shown(x,z,t,b){const [a,c]=beam(t);return Math.hypot(x-a,z-c)<BEAM.r||Math.hypot(x-b.x,z-b.z)<3.4},
  flags:[{at:[-8,3.4],reached:b=>b.x>-8.8},{at:[1,-3.4],reached:b=>b.x>.2}],
  goal(b){
   const gap=[-9.6,-.6,8.4].find(a=>Math.abs(b.x-a)<1.1&&Math.abs(b.z)<1) // stopped in a gap: carry on through it
   return gap===undefined?guide(this,b,12):gap>8?this.cup:[gap+5,0]
  },
  look:b=>b.x<-14?[-8,.9]:null, // straight down the canyon, so the spotlight is in view
  bold:{here:b=>b.x<9&&Math.abs(b.z)<1.6,aim:0,say:'Each wall has a narrow gap right in the middle. Line up straight and cut across the dark!'}
 },
 {
  key:'standby',no:16,name:'Stand By',par:5,y:.4,live:true,
  tee:[-17,1.4],cup:[14.6,2.4],
  span:{x:-.6,z:0,w:41,r:25},
  path:[[-17,1.4],[-9.6,0],[4.6,0],[14.6,2.4]],
  course:[{pts:[[-19.4,-2.8],[-18,-4.4],[-10.6,-4.4],[-8.6,-2.1],[3.4,-2.1],[5.2,-5],[16.8,-5],[18.2,-3.6],[18.2,3.6],[16.8,5],[5.2,5],[3.4,2.1],[-8.6,2.1],[-10.6,4.4],[-18,4.4],[-19.4,2.8]]}],
  posts:[{x:-14,z:-1.6,r:.45,kind:'cactus'},{x:9.8,z:.2,r:.5,kind:'case'}],
  slow:[{x:12,z:-3.2,r:1,kind:'sand'}],
  gates:HATCH.map(g=>({x:g.x,z:0,half:2.1,kind:'hatch',soft:.35,up:t=>hatch(g,t)})),
  // The moment to putt: the next gate has just opened.
  ready(b){const g=HATCH.find(g=>g.x>b.x),p=cuePhase(b.t);return !g||b.x<-11.6||p>g.from+.1&&p<g.from+.7},
  flags:[{at:[-5.2,0],reached:b=>b.x>-6.8},{at:[4.6,0],reached:b=>b.x>3}],
  goal(b){
   if(b.x>2.4)return around(this,b,this.cup)
   if(b.x<-11.6)return around(this,b,[-9.4,0])
   return b.x<-7.6?[-.7,0]:b.x<-3?[4.4,0]:[7.4,b.z*.3-1.3]
  },
  bold:{here:b=>b.x>-11.6&&b.x<-7.8,aim:0,say:'Give it a full pull the moment the light turns green, straight down the middle. You can catch all three!'}
 },
 {
  key:'imag',no:17,name:'Big Screen Mesa',par:5,y:.4,live:true,
  tee:[-16.9,.6],cup:[13.8,3],
  span:{x:-.4,z:-.6,w:40,r:25},
  path:[[-16.9,.6],[-10.6,-4.2],[-.6,-5.8],[6,-4.1],[14.9,-2.4],[14.9,.4],[13.8,3]],
  course:[{pts:[[-18.4,-4.8],[-16,-7.2],[1.4,-7.2],[15,-7.2],[16.8,-5.4],[16.8,3.4],[15.2,5],[9.4,5],[9.4,-2.8],[6,-2.8],[-8.2,-2.8],[-8.2,2.2],[-10,4.2],[-17,4.2],[-18.4,2.8]]}],
  extra:[...BEHIND.map(f=>[...f,.36,fin]),[...BUMPER,.16,{kind:'bumper',bounce:1}]],
  posts:[{x:-11.6,z:-1.2,r:.45,kind:'cactus'},{x:10.7,z:1.4,r:.45,kind:'cactus'}],
  slow:[{x:11,z:3.8,r:.8,kind:'sand'}],
  slick:b=>b.x>TRACK[0]&&b.x<TRACK[1]&&b.z<TRACK[3]?.16:1,
  // Behind the mesa, the camera stays out front and the ball only shows on the big screen.
  hidden:b=>b.x>-8.4&&b.x<9.6&&b.z<-2.4,
  front(tall,shape){const S=SCREEN,d=Math.max(S.h*1.3,S.w*(tall?1.04:1.2)/shape)/.9326;return [[S.x,S.y+.6,S.z+d],[S.x,S.y-(tall?1.6:.5),S.z]]},
  flags:[{at:[-6.4,-4.4],reached:b=>b.x>-7.4},{at:[10.6,-4.8],reached:b=>b.x>9.8}],
  goal(b){return guide(this,b,12)},
  bold:{here:b=>b.x<-14.4&&b.z>-2,aim:-Math.PI/2,say:'Bank it off the angled corner at the back. The camera track is smooth, so your ball glides a long way behind the mesa!'}
 },
 {
  key:'headliner',no:18,name:'The Headliner',par:6,y:.4,live:true,
  tee:[-18,.4],cup:[14.8,-1.2],
  span:{x:0,z:0,w:42,r:26},
  path:[[-18,.4],[-6.6,.4],[-.4,3.2],[5.6,3.2],[9.2,3],[14.8,-1.2]],
  course:SHOW,
  posts:[{x:11,z:.9,r:.45,kind:'wedge'},{x:12.8,z:-3.4,r:.45,kind:'wedge'}],slow:[],
  movers:FANS.map(([x,z,far,every,shift])=>({kind:'fan',r:.46,at:t=>[x,z+far*wave(t,every,shift)]})),
  slick:b=>b.x>CARPET[0]&&b.x<CARPET[1]&&b.z>CARPET[2]&&b.z<CARPET[3]?.1:1,
  deck:x=>x>5.6?DECK:0,
  rise:(x,z)=>x>5.3&&(z<1.6||x>5.6)?DECK:z>=1.6?Math.max(0,Math.min(1,(x-.6)/5))*DECK:x>KICKER.x1&&x<KICKER.x2+.1&&Math.abs(z-KICKER.z)<KICKER.half+.05?Math.min(1,(x-KICKER.x1)/(KICKER.x2-KICKER.x1))*KICKER.high:0,
  jumps:[{x:KICKER.x2,z:KICKER.z,half:KICKER.half,high:KICKER.high,kick:.85}],
  lost:b=>b.x>3.2&&b.x<5.6&&b.z<1.6||outside(SHOW,b),
  flags:[{at:[-6.2,.4],reached:b=>b.x>-7.4},{at:[8,3],reached:b=>!b.air&&b.x>6.2}],
  goal(b){
   if(b.x>5.6)return around(this,b,this.cup)
   if(b.z>1.8&&b.x>-1.8)return [9,3.2]
   if(b.x>.2)return [-1,b.z>-1?2.8:.4]
   return b.x<-9?[Math.min(-6.4,b.x+12),.8]:[-.6,3.2]
  },
  bold:{here:b=>b.x>-9&&b.x<.6&&b.z<1.2,aim:b=>Math.atan2(KICKER.z-b.z,Math.max(3,2.2-b.x)),say:'See the yellow ramp by the stage? Line up straight with it, then putt hard. You’ll fly right over the photo pit!'}
 }
]
const HOLES=DEFS.map(solid)
return {CREEK,GENERATOR,LEDGES,PEARS,LIP,LANDING,TRAY,RAMP,BEND,SPLIT,LEDGE,POOL,SUN,sunny,SCREENS,RAMPS,SEATS,SIGNS,STROKES,gust,FINS,PILLARS,SLOTS,LAMPS,SPINES,BEAM,beam,HATCH,CUE,cuePhase,hatch,TRACK,BUTTE,BEHIND,BUMPER,SCREEN,DECK,KICKER,CARPET,FANS,CANYON,GUST,HOLES,SHOW,TONES,bank,bumps}}

/* ==================== DRY-RUN/DESERT: rocks and cactus shared by the desert holes ==================== */
FILES['dry-run/desert']=parts=>{'use strict'
// Desert scenery for Dry Run: red rock, cactus, sky, and first looks at holes still to be built.
const {T,std,matte,flat,texture,inside,add,box,rod,ball,lay,group,many,plant,glow,soft,cable}=parts.draw
const {course,cupAndFlag,art}=parts.kit
const {rand,mix,shell,dome,bulbs,truss,tower,hung}=parts.outdoors

const STRATA=['#b5472c','#c8603a','#9c3a28','#dc8450','#b9502f','#e6a06a','#a8412b']
const stone=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true})
// A mesa: a skirt of fallen rock, then steep banded cliffs, then a flat top. far mixes it into the sky.
function mesa(x,z,r,h,seed,{haze='#f0c9a8',far=0,long=1,skirt=1.5}={}){
 const q=rand(seed),N=30,bump=Array.from({length:N},()=>q(.84,1.14)),steps=[[0,skirt],[.16,skirt*.86],[.32,1.06],[.36,1.02],[.5,1],[.53,.94],[.7,.93],[.73,.88],[.93,.86],[1,.8],[1.005,0]]
 const rows=steps.map(([y,k])=>Array.from({length:N+1},(_,i)=>{const a=i/N*Math.PI*2,b=bump[i%N]*(y>.33?1:.5)+(y>.33?0:.5);return [x+Math.cos(a)*r*k*b*long,y*h+(y>.9||!y?0:q(-.012,.012)*h),z+Math.sin(a)*r*k*b]}))
 add(shell(rows,(y,j,i)=>mix(j<2?'#c4683f':j>8?'#d98a58':STRATA[(j+seed)%7],haze,far).multiplyScalar(.93+(i*7%5)*.035)),stone(),0,0,0,far<.3)
}
// A sandstone arch across the green, from z1 to z2
function arch(x,z1,z2,high,thick,seed){
 const q=rand(seed),N=26,M=11,cz=(z1+z2)/2,w=(z2-z1)/2,rows=[]
 for(let j=0;j<=N;j++){const a=Math.PI*j/N,k=thick*(1.05+.75*Math.abs(Math.cos(a))**2.2),c=[x,Math.sin(a)*high,cz-Math.cos(a)*w]
  rows.push(Array.from({length:M+1},(_,i)=>{const b=-(i%M)/M*Math.PI*2,n=k*(.86+.28*Math.abs(Math.sin(j*2.3+(i%M)*4.1+seed)));return [c[0]+Math.cos(b)*n*1.1,Math.max(0,c[1]+Math.sin(b)*n*Math.sin(a)),c[2]-Math.cos(a)*Math.sin(b)*n]}))}
 const m=stone();add(shell(rows,(y,j,i)=>mix(STRATA[Math.floor(y*2.1+(i*3%4)*.2+seed)%7],'#ffcf9e',.08)),m)
}
const RIBS=()=>texture(256,64,(g,w,h)=>{g.fillStyle='#4f8a4c';g.fillRect(0,0,w,h);for(let i=0;i<14;i++){g.fillStyle='#2f6238';g.fillRect(i*w/14,0,8,h);g.fillStyle='#7db36a';g.fillRect(i*w/14+10,0,3,h)}})
function saguaro(x,z,h,arms=[[1,.45,.4],[-1,.58,.3]],turn=0,skin=std('#fff',{map:RIBS(),roughness:.85})){
 return group(x,0,z,turn,()=>{const r=h*.085,buds=[];add(new T.CapsuleGeometry(r,h-r*2,6,18),skin,0,h/2,0)
  for(const [s,at,up] of arms){const y=h*at,o=h*.21,m=add(new T.CapsuleGeometry(r*.68,o,5,14),skin,0,y,s*o*.6);m.rotation.x=Math.PI/2;add(new T.CapsuleGeometry(r*.68,h*up,5,14),skin,0,y+h*up/2,s*o*1.12);for(let i=0;i<3;i++)buds.push([Math.cos(i*2)*r*.4,y+h*up+r*.55,s*o*1.12+Math.sin(i*2)*r*.4,r*.3,r*.3,i%2?'#fff4f8':'#ffd45c'])}
  for(let i=0;i<5;i++)buds.push([Math.cos(i*1.26)*r*.6,h-r*.25,Math.sin(i*1.26)*r*.6,r*.32,r*.32,i%2?'#fff4f8':'#ffd45c']);plant(new T.SphereGeometry(1,8,6),matte('#fff'),buds).castShadow=false})
}
function floor(color,line,wide=900){ // sand with wind ripples
 const t=texture(512,512,(g,w)=>{g.fillStyle=color;g.fillRect(0,0,w,w);const q=rand(7);for(let i=0;i<22;i++){g.strokeStyle=line;g.globalAlpha=q(.12,.34);g.lineWidth=q(2,5);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,i*w/22+Math.sin(x/w*6.283*(1+i%2)+i)*7);g.stroke()}g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=i%2?'#ffffff16':'#5a1f0a18';g.fillRect(q(0,w),q(0,w),2,2)}})
 t.wrapS=t.wrapT=1000;t.repeat.set(wide/9,wide/9);lay(new T.PlaneGeometry(wide,wide),new T.MeshStandardMaterial({map:t,roughness:1}),0,0,0).receiveShadow=true
}
function scrub(seed,spots){ // sage, golden barrel cactus, agave and stones
 const q=rand(seed),sage=[],barrels=[],buds=[],rocks=[],spikes=[]
 for(const [x,z,n,w,d] of spots)for(let i=0;i<n;i++){const px=x+q(-w,w),pz=z+q(-d,d),k=q(.5,1.1),kind=q()
  if(kind<.4)for(let j=0;j<9;j++)sage.push([px+q(-.5,.5)*k,q(.1,.42)*k,pz+q(-.5,.5)*k,q(.14,.26)*k,q(.14,.26)*k,['#8fa37e','#a9b88f','#6f8a68','#c7a9d8'][j%4]])
  else if(kind<.62){barrels.push([px,k*.34,pz,k*.38,k*.36,'#6d9a4a']);for(let j=0;j<6;j++)buds.push([px+Math.cos(j)*k*.14,k*.69,pz+Math.sin(j)*k*.14,k*.06,k*.06,'#ffc02e'])}
  else if(kind<.8)rocks.push([px,k*.2,pz,k*q(.4,.8),k*q(.3,.55),STRATA[Math.floor(q(0,7))]])
  else spikes.push([px,pz,k])}
 plant(new T.SphereGeometry(1,7,5),matte('#fff'),sage);plant(new T.SphereGeometry(1,14,10),matte('#fff'),barrels);plant(new T.SphereGeometry(1,6,4),matte('#fff'),buds).castShadow=false;plant(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({roughness:1,flatShading:true}),rocks)
 const leaf=matte('#6fa08c');for(const [x,z,k] of spikes)for(let j=0;j<11;j++){const a=j*.571,m=rod(.005,k*.95,leaf,x+Math.cos(a)*k*.26,k*.32,z+Math.sin(a)*k*.26,.07);m.rotation.set(Math.sin(a)*.75,0,-Math.cos(a)*.75)}
}

const pic=()=>texture(1280,720,(g,w,h)=>{const {bearArt}=art(),k=g.createLinearGradient(0,0,0,h);k.addColorStop(0,'#4b1d6b');k.addColorStop(.5,'#e0457b');k.addColorStop(1,'#ffb347');g.fillStyle=k;g.fillRect(0,0,w,h);g.fillStyle='#ffe9a8';g.beginPath();g.arc(w*.5,h*.56,170,0,7);g.fill();g.fillStyle='#5b1f4d';g.beginPath();g.moveTo(0,h);g.lineTo(0,470);g.lineTo(190,470);g.lineTo(230,560);g.lineTo(420,600);g.lineTo(860,600);g.lineTo(930,430);g.lineTo(1150,430);g.lineTo(1190,520);g.lineTo(w,540);g.lineTo(w,h);g.fill();g.drawImage(bearArt,w/2-190,190,380,380*bearArt.height/bearArt.width)})

const SKY={
 dawn:{back:'#f7c9a0',key:['#ffc489',3.6,[-9,7.5,9]],rim:['#ff9f7a',1.1,[14,8,-6]],air:['#ffe3cf','#b0603a',1.45]},
 noon:{back:'#e9c08d',key:['#fff0d0',3.4,[-5,15,8]],rim:['#ffd9a8',.7,[14,8,-6]],air:['#ffecd0','#b86f42',1.7]},
 night:{back:'#171338',key:['#a9b6ff',1.5,[-9,14,7]],rim:['#ff7fb8',1.5,[14,7,-5]],air:['#7f7fe0','#4a2340',1.35]}
}
const LOOKS={
 wind:{ // Hole 10: a dusty afternoon on top of the mesa
  sky:'noon',y:.4,tee:[-7.4,1.6],cup:[7,-1.6],posts:[{x:-1.6,z:-1.3,r:.42},{x:2.2,z:1.7,r:.42}],slow:[{x:4.9,z:-2.2,r:.62,kind:'sand'}],
  course:[{pts:[[-8.6,.1],[-5.4,.1],[-3.8,-2.9],[8.4,-2.9],[8.4,.4],[5.2,.4],[4,2.9],[-8.6,2.9]]}],
  draw(h){
   dome([[0,'#8fb1c4'],[.5,'#d9c6a0'],[.8,'#e9b67c'],[1,'#dd9a5e']],(g,w,H)=>{for(let i=0;i<9;i++){const x=300+i*190,y=430+(i%3)*22,s=g.createRadialGradient(x,y,5,x,y,190);s.addColorStop(0,'#e2a56acc');s.addColorStop(1,'#e2a56a00');g.fillStyle=s;g.fillRect(x-200,y-200,400,400)}})
   floor('#d68d55','#a85c30');const k={haze:'#e0a468'}
   mesa(70,-30,12,15,3,{...k,far:.62});mesa(88,16,15,18,5,{...k,far:.76,long:1.4});mesa(34,-22,6,9,4,{...k,far:.3});mesa(40,24,7,9,9,{...k,far:.38});mesa(4,-15,3.6,4,8,{long:2.2,skirt:1.3})
   // An LED wall on a ground stack, and the flags that show the gust
   tower(12.2,-5.6,7.2);tower(12.2,1.4,7.2);truss(12.2,12.2,7.1,-5.6,1.4)
   box(.35,3.9,6.2,std('#141a26'),12.1,4.5,-2.1);{const m=add(new T.PlaneGeometry(6,3.4),flat('#fff',{map:pic()}),11.9,4.5,-2.1,false);m.rotation.y=-Math.PI/2}
   for(const z of [-5.6,1.4])for(const s of [-1,1]){cable([[12.2,6.9,z],[13.2+s*.5,3.4,z+s*1.3],[14+s,.1,z+s*2.4]],'#4a3b36')}
   for(const z of [-5.6,1.4])box(1.1,.9,1.1,std('#c9ccd2',{roughness:.9}),12.2,.6,z+(z<0?-.95:.95))
   const cloth=(x,z,H,c,k)=>{rod(.05,H,std('#efe6da'),x,H/2,z);const g=new T.PlaneGeometry(2,.62,18,1),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=(a.getX(i)+1)/2;a.setY(i,a.getY(i)*(1-u*.55)+Math.sin(u*9+k)*.1);a.setZ(i,Math.sin(u*8+k)*.2*u)}g.computeVertexNormals();const m=add(g,std(c,{side:T.DoubleSide}),x-.12,H-.4,z+.98);m.rotation.y=-Math.PI/2+.12}
   cloth(-3.2,-4.3,3.4,'#e0457b',0);cloth(1.6,-4.3,3.4,'#ffc02e',1);cloth(6.4,-4.3,3.4,'#1f6fe6',2)
   // The windsock
   rod(.06,4.3,std('#efe6da'),-5.6,2.15,-2.1);group(-5.6,4.15,-2.1,0,()=>{for(let i=0;i<5;i++){const m=rod(.3-i*.045,.42,std(i%2?'#fff':'#ff6a2b'),0,-i*.05,.24+i*.4,.34-i*.045);m.rotation.x=-Math.PI/2-.12}})
   // The gust, blowing across the green
   for(let i=0;i<15;i++){const x=-7+i*1.15,z=-2.6+(i*7%9)*.62;for(let j=0;j<3;j++){const m=lay(new T.PlaneGeometry(.05,1.15-j*.25),flat('#fff6e2',{transparent:true,opacity:.62-j*.17,depthWrite:false}),x+j*.12,h.y+.35+(i%4)*.4,z+j*.35)}}
   for(let i=0;i<8;i++)add(new T.PlaneGeometry(9,2.6),flat('#efb67c',{alphaMap:soft,transparent:true,opacity:.4,depthWrite:false}),8+i*3,1.1,-13+i*3.6,false).rotation.y=-Math.PI/2
   for(const [x,z,r] of [[-1.7,4,.5],[8.8,3.4,.62],[-6.3,-3.4,.4]]){const q=rand(41+r*9),spots=[];for(let i=0;i<150;i++){const a=q(0,6.28),b=q(0,3.14);spots.push([x+Math.sin(b)*Math.cos(a)*r,r+Math.cos(b)*r,z+Math.sin(b)*Math.sin(a)*r,.035,q(.12,.34),['#9b6a3c','#c08a50','#7d5230'][i%3]])}plant(new T.CylinderGeometry(.6,.6,1,4),matte('#fff'),spots)}
   saguaro(9.6,-6.2,4.4,[[1,.45,.35],[-1,.58,.28]],.3);saguaro(-7.8,-3.8,2.9,[[-1,.5,.3]]);saguaro(17,6,5)
   scrub(33,[[2,4.6,7,7,1.1],[17,0,10,4,9],[-1,-6.4,7,7,1]])
   for(const p of h.posts){rod(p.r,.3,std('#ff6a2b'),p.x,h.y+.15,p.z);rod(p.r*.42,.62,std('#ff6a2b'),p.x,h.y+.55,p.z,p.r*.8);rod(p.r*.56,.16,flat('#fff'),p.x,h.y+.55,p.z,p.r*.68,false)}
  }},
 night:{ // Hole 18: the show, under the stars
  sky:'night',y:.4,tee:[-7.4,0],cup:[6.6,0],posts:[{x:.4,z:-1.5,r:.4},{x:.4,z:1.5,r:.4}],slow:[],
  course:[{pts:[[-8.6,-1.3],[-4.8,-1.3],[-3,-3],[3.4,-3],[5,-1.9],[8.2,-1.9],[8.2,1.9],[5,1.9],[3.4,3],[-3,3],[-4.8,1.3],[-8.6,1.3]]}],
  draw(h){
   dome([[0,'#0d0a2c'],[.5,'#2a1f63'],[.78,'#6a2f7f'],[.94,'#c14d7d'],[1,'#ff8a63']],(g,w,H)=>{const q=rand(12);for(let i=0;i<900;i++){const y=q(0,H*.46);g.fillStyle=`rgba(255,${240-q(0,40)|0},${255-q(0,60)|0},${q(.25,1)*(1-y/H*1.7)})`;const r=q(.35,1.1);g.beginPath();g.arc(q(0,w),y,r,0,7);g.fill()}
    // Two nested Us and a dot: our logo as a constellation
    const cx=w*.5,cy=H*.42,u=(s,n)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),a=Math.PI*(1-t*1);return t<.0?0:[cx+Math.cos(a)*13*s,cy+Math.sin(a)*13*s+4]});g.strokeStyle='#cfe0ff88';g.lineWidth=.8;for(const [s,up] of [[1.5,21],[.72,12]]){const p=u(s,7);p.unshift([p[0][0],p[0][1]-up]);p.push([p.at(-1)[0],p.at(-1)[1]-up]);g.beginPath();p.forEach(a=>g.lineTo(...a));g.stroke();g.fillStyle='#fff';for(const a of p){g.beginPath();g.arc(...a,1.7,0,7);g.fill()}}g.beginPath();g.arc(cx,cy-7,2.4,0,7);g.fill()})
   floor('#7c4a5c','#4e2a45');const k={haze:'#8a3f7c'}
   mesa(60,-32,13,15,3,{...k,far:.5,long:1.4});mesa(66,34,13,14,5,{...k,far:.5});mesa(150,0,26,17,9,{...k,far:.55,long:1.2});mesa(20,-15,6,9.5,4,{...k,far:.12});mesa(20,15.5,6,8.5,6,{...k,far:.12});mesa(-3,-13.5,3.8,4,8,{long:1.8})
   // The stage
   box(6,1,11,std('#161a2b'),14.4,.5,0);box(.05,.08,11,flat('#8fd0ff'),11.37,.98,0,false)
   for(const z of [-5.8,5.8]){tower(12,z,7.6);tower(17,z,7.6);truss(12,17,7.5,z,z)}truss(12,12,7.5,-5.8,5.8);truss(17,17,7.5,-5.8,5.8)
   {box(.3,4.1,7,std('#0b0e18'),16.6,3.7,0);const m=add(new T.PlaneGeometry(6.8,3.83),flat('#fff',{map:pic()}),16.42,3.7,0,false);m.rotation.y=-Math.PI/2}
   hung(11.9,7,-6.9,8,.12);hung(11.9,7,6.9,8,-.12);for(const z of [-6.9,6.9])truss(12,12,7.5,Math.sign(z)*5.8,Math.sign(z)*7.3)
   for(let i=0;i<4;i++)for(const s of [-1,1])box(.9,.8,1.1,std('#10131f'),10.9,.4,s*(2.6+i*1.15))
   const C=['#ff4f9a','#ffb03a','#6cc4ff','#b78bff','#7fe3a8','#ff4f9a','#ffb03a']
   C.forEach((c,i)=>{const z=-4.5+i*1.5,L=11,tilt=(i-3)*.17,b=add(new T.CylinderGeometry(.09,1.15,L,20,1,true),flat(c,{transparent:true,opacity:.17,blending:2,depthWrite:false,side:T.DoubleSide}),12+Math.cos(tilt)*-2.6,7.3-L/2*.86,z+Math.sin(tilt)*L/2,false);b.rotation.set(-tilt,0,-.5);box(.4,.45,.4,std('#10131f'),12,7.05,z);ball(.14,flat(c),11.85,6.85,z,false)})
   for(const [x,z,c] of [[0,-1.6,'#ff4f9a'],[0,1.6,'#6cc4ff'],[6.6,0,'#ffb03a'],[-5,0,'#b78bff']])glow(6,4.6,c,x,h.y+.03,z,.42)
   glow(26,34,'#b13d8f',14,.03,0,.45)
   // Uplit saguaros
   for(const [x,z,H,c] of [[3.5,-6,5.2,'#ff4f9a'],[-3.6,-5.2,3.6,'#6cc4ff'],[4.6,6,4.4,'#ffb03a'],[-6.2,4.4,3,'#7fe3a8']]){saguaro(x,z,H,[[1,.45,.36],[-1,.58,.28]],.2,std('#fff',{map:RIBS(),emissive:c,emissiveIntensity:.5}));glow(4.4,4.4,c,x,.03,z,.85);rod(.16,.22,std('#10131f'),x-.7,.11,z+.3);add(new T.PlaneGeometry(H*.75,H*1.4),flat(c,{alphaMap:soft,transparent:true,opacity:.35,blending:2,depthWrite:false}),x-.6,H*.45,z,false).rotation.y=-Math.PI/2}
   bulbs([[-8.6,2.7,-2.6],[-2.8,3,-4.1],[4.6,3,-4.1],[10.6,3.4,-5.6]]);for(const [x,z] of [[-8.6,-2.6],[-2.8,-4.1],[4.6,-4.1]])rod(.05,3,std('#3a2430'),x,1.5,z)
   scrub(51,[[-1,4.8,6,5,.9],[1,-7.4,7,8,1],[9,9,6,4,2]])
   for(const p of h.posts){box(.62,.42,.5,std('#10131f'),p.x,h.y+.21,p.z);const m=add(new T.PlaneGeometry(.4,.26),flat(p.z<0?'#ff4f9a':'#6cc4ff'),p.x-.32,h.y+.24,p.z,false);m.rotation.y=-Math.PI/2}
  }}
}
function buildLook(name,scene){
 const h=LOOKS[name],root=new T.Group();scene.add(root)
 inside(root,()=>{h.draw(h);course(h,0,[],{rail:name==='night'?'#cdb6c9':'#f3dcc0'});cupAndFlag(h).rotation.y=-.9
  ball(.3,std('#fff',{roughness:.25,emissive:'#fff',emissiveIntensity:.14}),h.tee[0],h.y+.3,h.tee[1]);lay(new T.RingGeometry(.42,.48,40),flat('#8fd0ff'),h.tee[0],h.y+.02,h.tee[1])})
 return h
}
return {STRATA,stone,mesa,arch,saguaro,floor,scrub,pic,RIBS}}

/* ==================== DRY-RUN/SCENES: what each hole looks like, its lights, and its hidden taps ==================== */
FILES['dry-run/scenes']=parts=>{'use strict'
// What each Dry Run hole looks like, how it lights up, and its hidden taps.
const {setSpot,T,std,matte,flat,texture,inside,add,box,rod,ball,lay,group,many,plant,soft,glow,cable,play,wobble,calm}=parts.draw
const {loadArt:loadShared,art,duck,course,speaker,buildHole:build}=parts.kit
const {within,devilAt,loud,toneAt}=parts.physics
const {rand,shell,dome,truss,tower,hung,bulbs}=parts.outdoors
const {STRATA,stone,mesa,arch,saguaro,floor,scrub,pic,RIBS}=parts['dry-run/desert']
const {CREEK,GENERATOR,LEDGES,PEARS,LIP,LANDING,TRAY,RAMP,BEND,SPLIT,LEDGE,POOL,SUN,sunny,SCREENS,RAMPS,SEATS,SIGNS,STROKES,gust,FINS,PILLARS,SLOTS,LAMPS,SPINES,BEAM,beam,HATCH,CUE,cuePhase,hatch,TRACK,BUTTE,BEHIND,BUMPER,SCREEN,DECK,KICKER,CARPET,FANS}=parts['dry-run/holes']

const loadArt=loadShared
const LIGHTS={
 power:{sky:'#f7c9a0',key:['#ffc489',3.5,[-9,8,9]],rim:['#ff9f7a',.9],fill:['#ffd9c0',.55],air:['#ffe3cf','#b0603a',1.4]},
 walk:{sky:'#f3cfa6',key:['#ffd9a3',3.5,[-8,11,8]],rim:['#ffb48a',.8],fill:['#ffe2c8',.55],air:['#ffead6','#b36a40',1.5]},
 run:{sky:'#efd2ac',key:['#ffe6bd',3.5,[-7,14,7]],rim:['#ffc49a',.7],fill:['#ffe8d0',.55],air:['#fff0dc','#b8744a',1.55]},
 array:{sky:'#cfe0ea',key:['#fff0d2',3.5,[-7,14,8]],rim:['#ffd2b0',.6],fill:['#e4ecff',.6],air:['#eef4ff','#c08463',1.6]},
 towers:{sky:'#cbdfec',key:['#fff1d6',3.5,[-6,15,7]],rim:['#ffd2b0',.6],fill:['#e4ecff',.6],air:['#eef4ff','#c08463',1.6]},
 dibox:{sky:'#c6ddf0',key:['#fff3dc',3.5,[-5,16,7]],rim:['#ffd2b0',.6],fill:['#e4ecff',.6],air:['#eef4ff','#c08463',1.65]},
 mirage:{sky:'#bfe3f2',key:['#fff6e2',3.7,[-4,18,6]],rim:['#ffe2c0',.5],fill:['#e8f1ff',.6],air:['#f2f8ff','#d9b083',1.7]},
 lastrow:{sky:'#bfe3f2',key:['#fff6e2',3.6,[-4,18,7]],rim:['#ffe2c0',.5],fill:['#e8f1ff',.6],air:['#f2f8ff','#d9b083',1.65]},
 windsock:{sky:'#e9c79a',key:['#ffe2b4',3.5,[-8,13,7]],rim:['#ffc890',.7],fill:['#ffe8cc',.55],air:['#ffecd0','#b86f42',1.65]},
 devil:{sky:'#e6c096',key:['#ffdca8',3.5,[-8,12,7]],rim:['#ffc890',.7],fill:['#ffe8cc',.55],air:['#ffecd0','#b86f42',1.6]},
 channel:{sky:'#e3b98f',key:['#ffd69c',3.5,[-9,11,7]],rim:['#ffb97e',.8],fill:['#ffe8cc',.55],air:['#ffe8cc','#b06a40',1.6]},
 golden:{sky:'#f0a06a',key:['#ffb469',3.6,[9,7,8]],rim:['#ff8f8f',1],fill:['#ffc8b0',.6],air:['#ffd9c2','#8f4a3c',1.45]},
 lights:{sky:'#b9688a',key:['#ff9f7c',2.5,[9,8,8]],rim:['#c58bff',1],fill:['#e0a8d8',.6],air:['#e8b6dc','#6b3550',1.35]},
 canyon:{sky:'#4a2c5c',key:['#a79af0',1.5,[-7,13,8]],rim:['#ff8a6a',.8],fill:['#8f7fe0',.5],air:['#9a86d8','#3a2040',1.2]},
 billboard:{sky:'#c4e4ef',key:['#fff2d8',3.6,[-6,17,8]],rim:['#ffe2c0',.5],fill:['#e8f1ff',.6],air:['#f2f8ff','#d9b083',1.65]},
 standby:{sky:'#171338',key:['#b9c2ff',1.7,[-9,14,7]],rim:['#ff7fb8',1.3],fill:['#8f7fe0',.5],air:['#8f8ff0','#4a2340',1.5]},
 imag:{sky:'#171338',key:['#b9c2ff',1.7,[-9,14,7]],rim:['#ff7fb8',1.3],fill:['#8f7fe0',.5],air:['#8f8ff0','#4a2340',1.5]},
 headliner:{sky:'#171338',key:['#b9c2ff',1.5,[-9,14,7]],rim:['#ff7fb8',1.3],fill:['#8f7fe0',.5],air:['#8f8ff0','#4a2340',1.5]}
}
const BOLT=[[.06,.24],[-.13,-.03],[-.01,-.03],[-.06,-.24],[.13,.04],[.01,.04]]
const shape=pts=>new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1]))))

/* ---------- the Starlight stage, at night ---------- */
function starlight(list){
 dome([[0,'#0d0a2c'],[.5,'#2a1f63'],[.78,'#6a2f7f'],[.94,'#c14d7d'],[1,'#ff8a63']],(g,w,H)=>{
  const q=rand(12);for(let i=0;i<900;i++){const y=q(0,H*.46);g.fillStyle=`rgba(255,${240-q(0,40)|0},${255-q(0,60)|0},${q(.25,1)*(1-y/H*1.7)})`;g.beginPath();g.arc(q(0,w),y,q(.35,1.1),0,7);g.fill()}
  // Our logo as a constellation: two nested Us and a dot
  const cx=w*.5,cy=H*.385;g.strokeStyle='#cfe0ff88';g.lineWidth=.8
  for(const [s,up] of [[1.5,21],[.72,12]]){const p=Array.from({length:7},(_,i)=>{const a=Math.PI*(1-i/6);return [cx+Math.cos(a)*13*s,cy+Math.sin(a)*13*s+4]});p.unshift([p[0][0],p[0][1]-up]);p.push([p.at(-1)[0],p.at(-1)[1]-up]);g.beginPath();p.forEach(a=>g.lineTo(...a));g.stroke();g.fillStyle='#fff';for(const a of p){g.beginPath();g.arc(...a,1.7,0,7);g.fill()}}
  g.beginPath();g.arc(cx,cy-7,2.4,0,7);g.fill()
 })
 floor('#7c4a5c','#4e2a45');list.forEach(([x,z,r,h,s,far,long=1])=>mesa(x,z,r,h,s,{haze:'#8a3f7c',far,long}))
}
const air=m=>{m.raycast=()=>{};m.castShadow=m.receiveShadow=false;return m} // light you can see through
// A colored beam from one point to another
function beamTo(a,b,r,color,opacity){
 const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=air(add(new T.CylinderGeometry(.08,r,L,22,1,true),flat(color,{transparent:true,opacity,blending:2,depthWrite:false}),(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,false))
 m.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize());return m
}
// A saguaro with a colored light at its feet
function uplit(toy,x,z,H,c,turn=.2,lines){
 const s=saguaro(x,z,H,[[1,.45,.36],[-1,.58,.28]],turn,std('#fff',{map:RIBS(),emissive:c,emissiveIntensity:.5}));glow(4.4,4.4,c,x,.03,z,.85).raycast=()=>{};rod(.16,.22,std('#10131f'),x-.7,.11,z+.3)
 if(lines)toy(x,H*.55,z,H*.3,fx=>{fx.rustle();fx.say(fx.pick(lines),'happy');shake(s,900,.09)});return s
}
// The night crew: an owl on headset
function owl(toy,x,y,z,turn,lines){
 const brown=std('#8a5f3c',{roughness:.9}),dark=std('#12161d'),blinks=[]
 const o=group(x,y,z,turn,()=>{const b=ball(.4,brown,0,.45,0);b.scale.set(.9,1.15,.95);const belly=ball(.3,std('#e2c49a',{roughness:1}),.13,.4,0,false);belly.scale.set(.9,1.1,.9)
  for(const s of [-1,1]){const e=add(new T.CircleGeometry(.15,24),flat('#ffd23c'),.36,.66,s*.16,false),p=add(new T.CircleGeometry(.075,20),flat('#160c26'),.38,.66,s*.15,false);e.rotation.y=p.rotation.y=Math.PI/2;blinks.push(e,p);const ear=add(new T.CylinderGeometry(0,.1,.24,6),brown,0,1,s*.2);ear.rotation.x=s*.35;const cup=rod(.13,.1,dark,0,.68,s*.39);cup.rotation.x=Math.PI/2;const w=ball(.26,brown,-.04,.4,s*.33);w.scale.set(.7,1.1,.35)}
  const beak=ball(.06,std('#ff8a2a'),.4,.55,0,false);beak.scale.y=1.4;const band=add(new T.RingGeometry(.4,.46,24,1,0,Math.PI),flat('#12161d',{side:T.DoubleSide}),0,.68,0,false);band.rotation.y=Math.PI/2;const arm=rod(.018,.34,dark,.24,.52,.3);arm.rotation.set(.5,0,1.1)})
 toy(x,y+.55,z,.85,fx=>{fx.note(0);setTimeout(()=>fx.note(1),220);fx.say(fx.pick(lines),'happy');play(800,k=>{const v=Math.max(.06,Math.abs(Math.cos(k*Math.PI*2)));blinks.forEach(m=>m.scale.y=v);o.rotation.z=Math.sin(k*Math.PI*2)*.12})});return o
}
// Small cactus people who came for the show. One draw call for each part.
function crowd(spots){
 const c=['#ff4f9a','#ffc02e','#6cc4ff','#7fe3a8','#b78bff'],body=[],shade=[],stick=[],halo=[]
 spots.forEach(([x,z,k,turn=0],i)=>{body.push([x,.55*k,z,k,k,['#4f8a4c','#5f9a56','#3f7a48'][i%3]]);shade.push([x+Math.cos(turn)*.27*k,.82*k,z+Math.sin(turn)*.27*k]);stick.push([x+.1,1.35*k,z+.34*k,k,k,c[i%5]]);halo.push([x,1.35*k,z+.34*k,c[i%5]])})
 plant(new T.CapsuleGeometry(.3,.56,5,12),matte('#fff',{emissive:'#3f8a5c',emissiveIntensity:.3}),body);many(new T.BoxGeometry(.1,.12,.44),std('#12161d'),shade);const s=plant(new T.CapsuleGeometry(.05,.42,3,8),flat('#fff'),stick);s.castShadow=false
 return t=>{stick.forEach((p,i)=>setSpot(s,i,p,0,Math.abs(Math.sin(t*2.6+i*1.7))*.22,Math.sin(t*2.6+i)*.12));s.instanceMatrix.needsUpdate=true}
}

/* ---------- parts for long desert holes ---------- */
// Sand with a dry creek cut through it. The creek follows middle(z) beside the green, then wanders off.
function creekbed(middle,w,straight){
 const c0=middle(0),wander=z=>{const d=Math.max(0,Math.abs(z)-straight),k=Math.min(1,d/16);return middle(z)+k*k*(3-2*k)*(7*Math.sin(d*.09+(z>0?.5:0))+d*.12)}
 const rows=[-420,-200,-120];for(let z=-80;z<=80;z+=1.25)rows.push(z);rows.push(120,200,420)
 const q=rand(17),cols=[[-420,0],[-120,0],[-40,0],[-12,0],[-w-.9,0],[-w-.02,-.02],[-w+.1,-.5],[-w+.34,-1.15],[-w+.8,-1.42],[0,-1.5],[w-.8,-1.42],[w-.34,-1.15],[w-.1,-.5],[w+.02,-.02],[w+.9,0],[12,0],[40,0],[120,0],[420,0]]
 const pos=[],uv=[],col=[],idx=[],C=new T.Color()
 rows.forEach((z,j)=>cols.forEach(([o,y],i)=>{
  const wall=i>5&&i<13,x=(Math.abs(o)>30?c0:wander(z))+o+(wall&&Math.abs(z)>straight?q(-.12,.12):0)
  pos.push(x,y,z);uv.push(x/9,z/9);C.set(i===6||i===12?'#cf8f70':i===7||i===11?'#e0a585':wall?'#fff0dc':'#ffffff');col.push(C.r,C.g,C.b)
  if(j&&i){const a=j*cols.length+i,b=a-cols.length;idx.push(b-1,a-1,b,b,a-1,a)}
 }))
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
 const sand=texture(512,512,(g,w)=>{g.fillStyle='#dd9a63';g.fillRect(0,0,w,w);const q=rand(7);for(let i=0;i<22;i++){g.strokeStyle='#b3683a';g.globalAlpha=q(.12,.34);g.lineWidth=q(2,5);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,i*w/22+Math.sin(x/w*6.283*(1+i%2)+i)*7);g.stroke()}g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=i%2?'#ffffff16':'#5a1f0a18';g.fillRect(q(0,w),q(0,w),2,2)}})
 sand.wrapS=sand.wrapT=1000;const m=add(g,new T.MeshStandardMaterial({map:sand,vertexColors:true,roughness:1}));m.castShadow=false
 // Pebbles along the bottom
 const pebbles=[];for(let i=0;i<150;i++){const z=q(-34,34),r=q(.05,.2);pebbles.push([wander(z)+q(-w*.7,w*.7),-1.42,z,r,r*.6,['#e9c39a','#c98a62','#fff0d6','#a8603f'][i%4]])}
 plant(new T.SphereGeometry(1,7,5),matte('#fff'),pebbles)
}
// A flat piece with straight sides, for bridges and ramps
function slab(pts,top,deep,mat,side){
 lay(shape(pts),mat,0,top,0).receiveShadow=true
 pts.forEach((p,i)=>{const n=pts[(i+1)%pts.length],L=Math.hypot(n[0]-p[0],n[1]-p[1]);box(L,deep,.06,side,(p[0]+n[0])/2,top-deep/2-.004,(p[1]+n[1])/2).rotation.y=-Math.atan2(n[1]-p[1],n[0]-p[0])})
}
// String lights that can be switched on. Returns a function that sets how bright they are, 0 to 1.
function strings(lines,hang=.45){
 const off=new T.Color('#c9a98a'),on=new T.Color('#ffe6a8'),bulb=flat('#c9a98a'),halo=flat('#ffbf5e',{alphaMap:soft,transparent:true,opacity:0,blending:2,depthWrite:false}),wire=[],spots=[]
 for(const pts of lines)pts.slice(1).forEach((b,i)=>{const a=pts[i],n=Math.max(6,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.62));let last;for(let k=0;k<=n;k++){const t=k/n,p=[0,1,2].map(m=>a[m]+(b[m]-a[m])*t);p[1]-=Math.sin(t*Math.PI)*hang;if(last)wire.push([last,p]);last=p;if(k%n)spots.push([p[0],p[1]-.09,p[2],.085,.1,'#fff'])}})
 const line=std('#3b1f1a'),g=new T.CylinderGeometry(.014,.014,1,5),seg=new T.InstancedMesh(g,line,wire.length),up=new T.Vector3(0,1,0),M=new T.Matrix4(),Q=new T.Quaternion()
 group(0,0,0,0,r=>r.add(seg));wire.forEach(([a,b],i)=>{const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length();seg.setMatrixAt(i,M.compose(new T.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),Q.setFromUnitVectors(up,d.normalize()),new T.Vector3(1,L,1)))})
 plant(new T.SphereGeometry(1,10,8),bulb,spots).castShadow=false
 const h=new T.PlaneGeometry(.8,.8);h.rotateY(-Math.PI/2);const glows=many(h,halo,spots.map(s=>[s[0]-.06,s[1],s[2]]));glows.castShadow=glows.receiveShadow=false
 return k=>{bulb.color.copy(off).lerp(on,k);halo.opacity=k*.5}
}
// A line painted on the turf that glows when power reaches it
function trace(pts,y){
 const m=flat('#cfe6c4',{transparent:true,opacity:.5})
 pts.forEach((p,i)=>{const n=pts[i+1];if(n){const L=Math.hypot(n[0]-p[0],n[1]-p[1]);lay(new T.PlaneGeometry(L,.11),m,(p[0]+n[0])/2,y,(p[1]+n[1])/2).rotation.z=-Math.atan2(n[1]-p[1],n[0]-p[0])}})
 return on=>{m.color.set(on?'#ffc02e':'#cfe6c4');m.opacity=on?1:.5}
}
// A cue flag: the pennant sits low until you reach it, then runs up the pole.
function cueFlag(x,z,n){
 rod(.05,2.7,std('#fff4e2'),x,1.35,z);ball(.09,std('#ffc02e'),x,2.74,z,false)
 const face=texture(256,160,(g,w,h)=>{g.fillStyle='#e0457b';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 118px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(n,w*.36,h*.77)})
 const s=new T.Shape([[0,.4],[1.15,0],[0,-.4]].map(p=>new T.Vector2(...p))),g=new T.ShapeGeometry(s),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/1.15,(p.getY(i)+.4)/.8)
 const m=add(g,flat('#fff',{map:face,side:T.DoubleSide}),x,1.05,z+.05,false);m.rotation.y=-Math.PI/2+.5
 return k=>m.position.y=1.05+k*1.2
}
// Golden barrel cactus with a flower crown, which the ball can bump
function barrel(p,y){
 return group(p.x,y,p.z,0,()=>{ball(p.r,std('#6d9a4a'),0,.34,0).scale.y=.95;const thorns=[];for(let i=0;i<16;i++){const a=i*.3927;for(let j=0;j<3;j++)thorns.push([Math.cos(a)*p.r*[.86,1,.86][j],.12+j*.22,Math.sin(a)*p.r*[.86,1,.86][j],1,.16,'#f4e3a0'])}
  plant(new T.CylinderGeometry(.018,.018,1,5),matte('#fff'),thorns);plant(new T.SphereGeometry(1,10,7),matte('#fff'),Array.from({length:7},(_,i)=>[Math.cos(i*.9)*p.r*.34,.34+p.r*.9,Math.sin(i*.9)*p.r*.34,.075,.075,i%2?'#ff6fa0':'#ffc4da'])).castShadow=false})
}
const shake=(o,ms=700,much=.12)=>play(ms,k=>{o.rotation.z=wobble(k,3)*much})
// A saguaro that wiggles when tapped
function wiggler(toy,x,z,h,arms,turn,lines){
 const s=saguaro(x,z,h,arms,turn);toy(x,h*.55,z,h*.3,fx=>{fx.rustle();if(lines)fx.say(fx.pick(lines),'happy');shake(s,900,.09)});return s
}
function truck(toy,x,z,turn){
 const {logo}=art(),white=std('#fffaf0',{roughness:.5}),blue=std('#1255a8'),dark=std('#1b2130')
 const t=group(x,0,z,turn,()=>{
  box(5,2.5,2.2,white,-.6,1.95,0);box(5.02,.3,2.22,std('#1f74ee'),-.6,1.1,0,false);box(5.2,.18,2,dark,-.5,.62,0)
  const side=texture(1024,512,(g,w,h)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,w,h);g.drawImage(logo,70,120,250,250);g.fillStyle='#0b1e3a';g.font='800 104px Inter,Arial,sans-serif';g.fillText('Understand',356,225,630);g.fillText('AV',356,345)})
  for(const s of [-1,1]){const m=add(new T.PlaneGeometry(3.7,1.85),flat('#fff',{map:side}),-.6,2.28,s*1.112,false);if(s<0)m.rotation.y=Math.PI}
  box(1.5,1.65,2.1,blue,2.75,1.45,0);box(.06,.75,1.75,std('#bfe0ff',{roughness:.15}),3.5,1.85,0,false);box(1.1,.6,2.14,std('#bfe0ff',{roughness:.15}),2.85,1.9,0,false);box(.1,.2,.4,flat('#fff3c4'),3.52,.95,.65,false);box(.1,.2,.4,flat('#fff3c4'),3.52,.95,-.65,false);box(.2,.3,2.2,dark,3.5,.62,0)
  for(const wx of [-2.2,-1.2,2.7])for(const s of [-1,1]){const r=rod(.45,.32,dark,wx,.45,s*.95);r.rotation.x=Math.PI/2;const c=rod(.2,.34,std('#c9ccd2'),wx,.45,s*.95,.2,false);c.rotation.x=Math.PI/2}
 })
 toy(x,1.8,z,2.2,fx=>{fx.honk();fx.say(fx.pick(['Beep beep! Load in at dawn, load out at never.','That’s our ride. It’s mostly cables.']),'happy');play(500,k=>{t.position.y=Math.abs(wobble(k,2))*.12})})
}
function lizard(toy,x,z){
 const green=std('#58b06a',{roughness:.6}),rock=add(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({color:'#c4683f',roughness:1,flatShading:true}),x,.12,z);rock.scale.set(.85,.34,.6)
 const l=group(x,.46,z,.5,()=>{const b=ball(.13,green,0,.09,0);b.scale.set(1.9,.7,.9);const h=ball(.12,green,.32,.17,0);h.scale.set(1.25,.85,.95);for(const s of [-1,1]){ball(.028,flat('#12161d'),.41,.22,s*.07,false);rod(.022,.18,green,.16,.02,s*.15).rotation.x=s*.7;rod(.022,.18,green,-.14,.02,s*.15).rotation.x=s*.7}
  for(let i=0;i<5;i++)ball(.055-i*.009,green,-.27-i*.1,.08-i*.012,Math.sin(i*1.2)*.05)
  box(.18,.045,.02,std('#ffc02e'),.3,.27,0,false)})
 toy(x,.5,z,.5,fx=>{fx.blip();fx.say(fx.pick(['That lizard does push-ups. Every. Morning.','Three more! Two more! The lizard is our stage manager.']),'happy');play(1500,k=>{l.position.y=.46+Math.abs(Math.sin(k*Math.PI*4))*.14;l.rotation.z=Math.sin(k*Math.PI*8)*.06})})
}
const sunrise=(g,w,H)=>{
 const s=g.createRadialGradient(w*.5+30,H*.452,7,w*.5+30,H*.452,250);s.addColorStop(0,'#fffbe6');s.addColorStop(.11,'#fff2c0');s.addColorStop(.19,'#ffe39c88');s.addColorStop(1,'#ffd58a00');g.fillStyle=s;g.fillRect(0,0,w,H)
 g.fillStyle='#ffffff55';for(const [x,y,a] of [[700,330,190],[1350,300,230],[1010,370,150],[300,340,170],[1800,320,200]]){g.beginPath();g.ellipse(x,y,a,7,0,0,7);g.fill()}
}

// A low sandstone ledge that fills a shape on the green
function outcrop(pts,y,h,seed){
 const turn=pts.reduce((a,p,i)=>{const n=pts[(i+1)%pts.length];return a+p[0]*n[1]-n[0]*p[1]},0),line=turn>0?pts:[...pts].reverse(),cut=[],q=rand(seed)
 line.forEach((p,i)=>{const n=line[(i+1)%line.length],k=Math.max(1,Math.round(Math.hypot(n[0]-p[0],n[1]-p[1])/.8));for(let j=0;j<k;j++)cut.push([p[0]+(n[0]-p[0])*j/k,p[1]+(n[1]-p[1])*j/k])})
 const cx=cut.reduce((a,p)=>a+p[0],0)/cut.length,cz=cut.reduce((a,p)=>a+p[1],0)/cut.length,rough=cut.map(()=>q(.8,1.15))
 const row=(k,up,j=0)=>{const r=cut.map(([x,z],i)=>{const d=Math.hypot(x-cx,z-cz)||1,s=(d-k*(j?rough[i]:1))/d;return [cx+(x-cx)*s,y+up*(j?rough[i]:1),cz+(z-cz)*s]});return [...r,r[0]]}
 const rows=[row(0,0),row(0,.24*h),row(.1,.36*h,1),row(.14,.7*h,1),row(.28,.86*h,1),row(.36,h,1),row(1e9,h*.98)];rows[6]=rows[6].map(()=>[cx,y+h,cz])
 add(shell(rows,(yy,j,i)=>new T.Color(j>4?'#dc9a66':STRATA[(j*2+seed)%7]).multiplyScalar(.93+(i*7%5)*.035)),stone())
}
// Prickly pear: a thick patch of green paddles with pink fruit, on bare sand inside a warning ring
function prickly(toy,[x,z,r],y,seed){
 const q=rand(seed),n=Math.round(r*r*17),g=new T.SphereGeometry(1,9,7),m=new T.InstancedMesh(g,matte('#fff'),n),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),fruit=[]
 lay(new T.CircleGeometry(r,48),matte('#d3935d'),x,y+.008,z).receiveShadow=true;lay(new T.RingGeometry(r-.03,r+.09,56),flat('#ff5a3c'),x,y+.012,z)
 const patch=group(x,y,z,0,o=>{o.add(m)
  for(let i=0;i<n;i++){const a=q(0,6.28),d=Math.sqrt(q())*(r-.24),h=q(.2,.34),up=i%3===2?h*2.1:h*.8,px=Math.cos(a)*d,pz=Math.sin(a)*d;m.setMatrixAt(i,M.compose(new T.Vector3(px,up,pz),Q.setFromEuler(E.set(q(-.35,.35),q(0,3.14),q(-.4,.4))),new T.Vector3(h*.8,h,h*.24)));m.setColorAt(i,new T.Color(['#5f9a55','#78ad5c','#4c8650'][i%3]));if(i%2)fruit.push([px,up+h*.95,pz,.06,.075,i%4===1?'#e0457b':'#ff8a5c'])}
  m.castShadow=m.receiveShadow=true;plant(new T.SphereGeometry(1,7,5),matte('#fff'),fruit).castShadow=false})
 toy(x,y+.5,z,r*.8,fx=>{fx.rustle();fx.say(fx.pick(['Pretty. Pointy. Mostly pointy.','Look, don’t touch. That’s the rule.']),'watch');play(700,k=>{patch.rotation.y=wobble(k,3)*.06})})
}
// Dashes painted on the turf along a route
function dashes(pts,color,y){
 const m=flat(color,{transparent:true,opacity:.9})
 pts.slice(1).forEach((b,i)=>{const a=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(L/.9),turn=-Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n;lay(new T.PlaneGeometry(.52,.17),m,a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t).rotation.z=turn}})
}
// Small wire flags, like the ones surveyors push into the ground: [x, z, color, height of the ground]
function pins(spots){
 many(new T.CylinderGeometry(.014,.014,.9,5),std('#e9e2d6'),spots.map(([x,z,,y=0])=>[x,y+.45,z]))
 for(const [x,z,c,y=0] of spots){const f=add(new T.PlaneGeometry(.42,.3),flat(c,{side:T.DoubleSide}),x+.05,y+.77,z+.2,false);f.rotation.y=-Math.PI/2+.25}
}
// Words painted on the green, facing the tee
function paint(text,x,z,w,color,y){
 const m=lay(new T.PlaneGeometry(w,w/3.2),flat('#fff',{map:texture(640,200,(g,W,H)=>{g.fillStyle=color;g.font='800 150px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(text,W/2,H*.76)}),transparent:true,depthWrite:false}),x,y,z);m.rotation.z=-Math.PI/2;return m
}
function tortoise(toy,x,z,turn){
 const skin=std('#8f9a5a',{roughness:.8}),shellMat=std('#7a5a34',{roughness:.7}),hat=std('#ffc02e',{roughness:.4});let head
 const t=group(x,0,z,turn,()=>{
  const s=ball(.5,shellMat,0,.34,0);s.scale.set(1.15,.72,.95);const rim=rod(.55,.08,std('#a57d49'),0,.22,0,.58);rim.scale.set(1.1,1,.92)
  for(const [a,b] of [[.2,.16],[.2,-.16],[-.2,.16],[-.2,-.16],[0,0]])ball(.13,std('#99703d'),a,.6-Math.hypot(a,b)*.22,b,false).scale.y=.4
  for(const a of [-1,1])for(const b of [-1,1])rod(.11,.22,skin,a*.38,.1,b*.34)
  head=group(.62,.36,0,0,()=>{const h=ball(.17,skin,.08,.06,0);h.scale.set(1.2,.95,.9);for(const s of [-1,1])ball(.03,flat('#12161d'),.24,.1,s*.1,false);const dome=add(new T.SphereGeometry(.2,18,9,0,Math.PI*2,0,Math.PI/2),hat,.05,.15,0);dome.scale.y=.85;rod(.25,.03,hat,.07,.15,0)})
 })
 toy(x,.45,z,.75,fx=>{fx.blip();fx.say(fx.pick(['Safety first! Even with a built-in roof.','The tortoise is our site inspector. Very thorough. Very slow.']),'happy');play(1900,k=>{const out=k<.15?1-k/.15:k<.6?0:(k-.6)/.4;head.position.x=.3+.32*out;head.scale.setScalar(.35+.65*out);t.position.y=k<.6&&k>.15?Math.abs(Math.sin(k*40))*.015:0})})
}
// A surveyor's tripod with a scope on top
function scope(toy,x,z){
 const leg=std('#ffc02e'),top=group(x,1.55,z,0,()=>{box(.34,.3,.28,std('#1f6fe6'),0,.1,0);const l=rod(.1,.42,std('#1b2130'),.06,.14,0);l.rotation.z=Math.PI/2;ball(.05,flat('#ff5a3c'),0,.31,0,false)})
 for(let i=0;i<3;i++){const a=i*2.094+.4,l=rod(.035,1.66,leg,x+Math.cos(a)*.34,.76,z+Math.sin(a)*.34);l.rotation.set(Math.sin(a)*-.42,0,Math.cos(a)*.42)}
 toy(x,1.4,z,.75,fx=>{fx.blip();fx.say(fx.pick(['Beep! Eighteen paces to the stage.','Everything’s level. Except the tortoise.']),'happy');play(1200,k=>{top.rotation.y=k*Math.PI*2})})
}
const cone=(x,z)=>{rod(.17,.06,std('#ff6a2b'),x,.03,z,.24);rod(.04,.5,std('#ff6a2b'),x,.3,z,.17);rod(.09,.12,flat('#fff'),x,.32,z,.125,false)}
// A wooden cable drum
function drum(toy,x,z,turn,r,color){
 const wood=std('#c98f5a',{roughness:.85}),d=group(x,r,z,turn,()=>{for(const s of [-1,1]){const p=rod(r,.12,wood,0,0,s*r*.55);p.rotation.x=Math.PI/2;const h=rod(r*.16,.13,std('#7d5230'),0,0,s*(r*.55+.005),r*.16,false);h.rotation.x=Math.PI/2}
  for(let i=0;i<6;i++){const c=rod(r*.74,r*.165,std(color,{roughness:.5}),0,0,(i-2.5)*r*.175);c.rotation.x=Math.PI/2;c.scale.set(1+(i%2)*.02,1,1+(i%2)*.02)}
  many(new T.SphereGeometry(.045,8,6),std('#5d3d25'),[-1,1].flatMap(s=>[...Array(8)].map((_,i)=>[Math.cos(i*.785)*r*.86,Math.sin(i*.785)*r*.86,s*(r*.55+.07)])))})
 toy(x,r,z,r,fx=>{fx.whirr();if(Math.random()<.6)fx.say(fx.pick(['That’s a lot of cable.','Over, under. Over, under.','Never lend out your good cable.']),'happy');play(1100,k=>{const s=wobble(k,1.5)*.4;d.rotation.z=s;d.position.x=x-Math.cos(turn)*s*r;d.position.z=z+Math.sin(turn)*s*r})})
}
function roadrunner(toy,from,to){
 const brown=std('#8a6a4a',{roughness:.8}),pale=std('#e8d9bd',{roughness:.8}),dark=std('#3b2c26'),legs=[];let at=0,going=false
 const heading=()=>-Math.atan2(to[1]-from[1],to[0]-from[0])+(at?Math.PI:0)
 const bird=group(from[0],0,from[1],heading(),()=>{
  const b=ball(.2,brown,0,.55,0);b.scale.set(1.6,.9,.85);const c=ball(.15,pale,.16,.5,0,false);c.scale.set(1.1,.9,.9);const n=rod(.07,.34,pale,.32,.76,0,.1);n.rotation.z=-.35;const h=ball(.12,brown,.41,.94,0);h.scale.set(1.25,.9,.85)
  const beak=rod(.012,.26,dark,.62,.92,0,.045);beak.rotation.z=-Math.PI/2-.12;for(let i=0;i<3;i++){const f=rod(.008,.2,dark,.32-i*.05,1.07-i*.02,0,.03);f.rotation.z=.6+i*.25}
  const tail=box(.72,.035,.13,dark,-.6,.72,0);tail.rotation.z=-.38;for(const s of [-1,1]){ball(.026,flat('#12161d'),.47,.96,s*.09,false);ball(.03,flat('#6cb4e8'),.4,.95,s*.095,false);legs.push(group(0,.45,s*.08,0,()=>{rod(.02,.45,std('#6f8fae'),0,-.22,0);box(.16,.02,.05,std('#6f8fae'),.05,-.44,0)}))}
 })
 const dash=()=>{if(going)return;going=true;const [a,b]=at?[to,from]:[from,to];play(1250,k=>{const e=k*k*(3-2*k),over=Math.max(0,1-Math.abs(e-.5)/.24);bird.position.set(a[0]+(b[0]-a[0])*e,Math.sin(Math.min(1,over)*Math.PI/2)*.9,a[1]+(b[1]-a[1])*e);legs.forEach((l,i)=>l.rotation.z=k<1?Math.sin(k*70+i*3.14)*.8:0);if(k===1){at=1-at;going=false;bird.rotation.y=heading()}})}
 const spots=[from,to].map((p,i)=>toy(p[0],.7,p[1],.7,fx=>{if(at!==i){return}fx.rustle();fx.say(fx.pick(['Fastest delivery in the desert!','And it’s across! No cable needed.','That bird has zero latency.']),'happy');dash()}))
 return {dash,home(){at=0;going=false;bird.position.set(from[0],0,from[1]);bird.rotation.y=heading()}}
}
// A monitor or sign on a stand, facing the player
function board(x,y,z,w,h,map,turn=0){return group(x,0,z,turn,()=>{for(const s of [-1,1])rod(.05,y+h/2,std('#2a2f3c'),.06,(y+h/2)/2,s*w*.36);box(.14,h+.16,w+.16,std('#141a26'),0,y,0);const m=add(new T.PlaneGeometry(w,h),flat('#fff',{map}),-.08,y,0,false);m.rotation.y=-Math.PI/2})}

/* ---------- slickrock canyon ---------- */
const SWIRL=['#e59a72','#f2c09b','#d67a57','#f6d6b8','#c9684a','#ebae88','#dd8a66'],swirls=new Map()
// Painted sandstone: thin wavy layers. Rocks farther away get a paler, bluer copy.
function layers(far,haze){
 const key=Math.round(far*8);if(swirls.has(key))return swirls.get(key)
 const t=texture(1024,1024,(g,w)=>{const q=rand(31),H=new T.Color(haze),tint=c=>'#'+new T.Color(c).lerp(H,far).getHexString();g.fillStyle=tint('#e8a880');g.fillRect(0,0,w,w)
  let y=0,n=0;const wave=(x,k)=>Math.sin(x/w*6.2832+k)*20+Math.sin(x/w*12.566+k*1.7)*10
  while(y<w-20){const tall=q(12,54),k=y/w*6.2832;g.fillStyle=tint(SWIRL[n++%7]);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+wave(x,k));for(let x=w;x>=0;x-=16)g.lineTo(x,y+tall+wave(x,(y+tall)/w*6.2832));g.fill()
   g.strokeStyle=tint('#a9553a');g.globalAlpha=.3;g.lineWidth=q(1.5,4);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+tall+wave(x,(y+tall)/w*6.2832));g.stroke();g.globalAlpha=1;y+=tall}})
 t.wrapS=t.wrapT=1000;swirls.set(key,t);return t
}
// Rounded sandstone, worn into soft terraces
function slickrock(x,z,r,h,seed,{far=0,long=1,haze='#e6d3c8'}={}){
 const N=48,M=22,pos=[],uv=[],idx=[],around=Math.max(1,Math.round(r*long/7))
 for(let j=0;j<=M;j++){const v=j/M,k=v<.06?1.16-v*2:Math.cos((v-.06)/.94*Math.PI/2)**.6*(1+.045*Math.sin(v*h*2.4+seed))
  for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,b=1+.15*Math.sin(a*3+seed)+.08*Math.sin(a*5+seed*2.3),y=h*(v<.06?v*.7:v)*(1-.12*Math.sin(a*2+seed)*v);pos.push(x+Math.cos(a)*r*k*b*long,y,z+Math.sin(a)*r*k*b);uv.push(i/N*around,y/13+seed*.13);if(j&&i){const q=j*(N+1)+i,p=q-N-1;idx.push(p-1,q-1,p,p,q-1,q)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()
 add(g,new T.MeshStandardMaterial({map:layers(far,haze),roughness:1,metalness:0}),0,0,0,far<.3)
}
const rocks=(list,o)=>list.forEach(([x,z,r,h,s,p])=>slickrock(x,z,r,h,s,{...o,...p}))
const bluesky=clouds=>dome([[0,'#2c7bd0'],[.42,'#6fb1ea'],[.74,'#bcd9ee'],[.92,'#efdcca'],[1,'#ffe6cd']],(g,w,H)=>{g.fillStyle='#ffffffa8';for(const [x,y,a] of clouds)for(let i=0;i<4;i++){g.beginPath();g.ellipse(x+i*a*.5,y-(i%2)*a*.1,a*.5,a*(.1+.05*(i%2)),0,0,7);g.fill()}})
// The rock a raised green stands on
function foot(h){
 const m=matte('#d58f69'),low=matte('#c0714f')
 for(const {pts,open=[]} of h.course)pts.forEach((p,i)=>{if(open.includes(i))return;const n=pts[(i+1)%pts.length],L=Math.hypot(n[0]-p[0],n[1]-p[1]),a=-Math.atan2(n[1]-p[1],n[0]-p[0]),nx=(n[1]-p[1])/L,nz=-(n[0]-p[0])/L,mx=(p[0]+n[0])/2,mz=(p[1]+n[1])/2,s=within(pts,mx+nx*.05,mz+nz*.05)?-1:1;for(const [out,tall,at,wide,mat,more] of [[.17,.5,.62,.3,m,.2],[.3,.4,.18,.56,low,.45]])box(L+more,h.y*tall,wide,mat,mx+nx*s*out,h.y*at,mz+nz*s*out).rotation.y=a})
}
// Turf that follows the height of the green. at(u,v) gives a point for u and v from 0 to 1.
function sheet(h,at,nu,nv,mat=new T.MeshStandardMaterial({map:art().turf,roughness:1}),up=0,shade=0){
 const pos=[],uv=[],idx=[],col=[],W=nu+1
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,z]=at(i/nu,j/nv);const y=h.rise(x,z),k=1+shade*y;pos.push(x,h.y+y+up,z);uv.push(x/7,-z/7);col.push(k,k,k*.9+.1)}
 const [a,b,d]=[at(0,0),at(1/nu,0),at(0,1/nv)],flip=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])>0
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*W+i,q=[k,k+1,k+W,k+1,k+W+1,k+W];if(flip)for(let n=0;n<6;n+=3)[q[n+1],q[n+2]]=[q[n+2],q[n+1]];idx.push(...q)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(shade){g.setAttribute('color',new T.Float32BufferAttribute(col,3));mat.vertexColors=true}g.setIndex(idx);g.computeVertexNormals()
 const m=add(g,mat);m.castShadow=false;return m
}
const across=(x1,x2,z1,z2)=>(u,v)=>[x1+(x2-x1)*u,z1+(z2-z1)*v]
// Repeated parts that each face their own way: [x, y, z, turn]
function placed(geo,mat,list,shadow=true){
 const m=new T.InstancedMesh(geo,mat,list.length),M=new T.Matrix4(),Q=new T.Quaternion(),U=new T.Vector3(0,1,0)
 m.set=(i,k=1,tall=1)=>{const [x,y,z,a,own=1]=list[i];tall*=own;m.setMatrixAt(i,M.compose(new T.Vector3(x,y*tall,z),Q.setFromAxisAngle(U,a),new T.Vector3(k,tall,k)));m.instanceMatrix.needsUpdate=true}
 list.forEach((_,i)=>m.set(i));m.castShadow=m.receiveShadow=shadow;group(0,0,0,0,g=>g.add(m));return m
}
const grille=(w,h,draw)=>texture(w,h,(g,W,H)=>{g.fillStyle='#20273a';g.fillRect(0,0,W,H);g.fillStyle='#0d111b';for(let y=6;y<H;y+=12)for(let x=6+(y/12%2|0)*6;x<W;x+=12){g.beginPath();g.arc(x,y,3.9,0,7);g.fill()}draw?.(g,W,H)})
// An open edge: bare rock with hazard tape along the top
function drop(a,b,y,color='#c0714f'){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=-Math.atan2(b[1]-a[1],b[0]-a[0]),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
 box(L,y+.004,.12,matte(color),x,y/2-.004,z).rotation.y=t
 const tape=texture(1024,32,(g,w,H)=>{g.fillStyle='#ffc02e';g.fillRect(0,0,w,H);g.fillStyle='#1a1420';for(let i=-1;i<38;i++){g.beginPath();g.moveTo(i*28,H);g.lineTo(i*28+14,H);g.lineTo(i*28+34,0);g.lineTo(i*28+20,0);g.fill()}})
 lay(new T.PlaneGeometry(L,.2),flat('#fff',{map:tape}),x,y+.014,z).rotation.z=t
}
// Arrows on the turf: [x, z, direction]
function arrows(list,y,color,size=.5){
 const s=new T.Shape([[-.5,-.62],[0,-.62],[.55,0],[0,.62],[-.5,.62],[.05,0]].map(p=>new T.Vector2(p[0]*size,p[1]*size))),g=new T.ShapeGeometry(s);g.rotateX(-Math.PI/2)
 return placed(g,flat(color,{transparent:true,opacity:.75}),list.map(([x,z,a])=>[x,y,z,-a]),false)
}
function chair(x,z,turn,color){
 group(x,0,z,turn,()=>{const c=std(color,{roughness:.8});box(.62,.06,.6,c,0,.5,0);const b=box(.07,.62,.6,c,-.36,.82,0);b.rotation.z=.22;many(new T.CylinderGeometry(.022,.022,.56,6),std('#aab2bf'),[[-.26,.25,-.27],[.26,.25,-.27],[-.26,.25,.27],[.26,.25,.27]]);many(new T.BoxGeometry(.6,.04,.07),std('#2a2f3c'),[[0,.72,-.32],[0,.72,.32]])})
}
// A stage with a banner and a line array on each side. It faces the way turn points.
function stage(x,z,turn,word){
 const {tile}=art();group(x,0,z,turn,()=>{
  box(4.4,1,9.4,std('#1b2130'),0,.5,0);box(.05,.08,9.4,flat('#8fd0ff'),2.23,.97,0,false);for(const s of [-1,1]){tower(1.7,s*4.9,6.4);truss(1.7,1.7,6.3,s*4.9,s*6.6)}truss(1.7,1.7,6.3,-4.9,4.9)
  const m=add(new T.PlaneGeometry(8.6,4.3),flat('#fff',{map:texture(1024,512,(g,w,H)=>{const k=g.createLinearGradient(0,0,w,H);k.addColorStop(0,'#0b5ae8');k.addColorStop(1,'#0b5ae8');g.fillStyle=k;g.fillRect(0,0,w,H);g.drawImage(tile,w/2-115,30,230,230);g.fillStyle='#fff';g.font='800 128px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(word,w/2,390)})}),-1.6,3.3,0,false);m.rotation.y=Math.PI/2
  for(const s of [-1,1])hung(1.8,5.9,s*6.5,6,Math.PI)
  for(const s of [-1,1])for(let i=0;i<3;i++)box(.9,.8,1.1,std('#10131f'),2.8,.4,s*(1.6+i*1.2))
 })
}

/* ---------- sun flats ---------- */
// A dry lake bed with cracks in it
function flats(){
 const t=texture(1024,1024,(g,w)=>{
  g.fillStyle='#f3dcb6';g.fillRect(0,0,w,w);const q=rand(12),N=9,S=w/N,pt=[...Array(N*N)].map(()=>[q(.18,.82),q(.18,.82)]),at=(i,j)=>{const [a,b]=pt[((j%N+N)%N)*N+(i%N+N)%N];return [(i+a)*S,(j+b)*S]}
  for(let i=0;i<700;i++){g.fillStyle=i%2?'#ffffff1c':'#c98f5a14';g.beginPath();g.ellipse(q(0,w),q(0,w),q(8,60),q(4,20),q(0,3),0,7);g.fill()}
  g.lineCap='round';for(let j=-1;j<=N;j++)for(let i=-1;i<=N;i++){const [x,y]=at(i,j);for(const [a,b] of [[1,0],[0,1]]){if(q()<.12)continue;const [x2,y2]=at(i+a,j+b);for(const [c,lw,o] of [['#fff6df',7,3],['#c79a6b',3.2,0]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+o,y+o);g.quadraticCurveTo((x+x2)/2+Math.sin(i*3+j*5)*16+o,(y+y2)/2+Math.cos(i*5+j*2)*16+o,x2+o,y2+o);g.stroke()}}}
 });t.wrapS=t.wrapT=1000;t.repeat.set(70,70);t.anisotropy=8
 lay(new T.PlaneGeometry(900,900),new T.MeshStandardMaterial({map:t,roughness:1}),0,0,0).receiveShadow=true
}
const noon=clouds=>dome([[0,'#1f86c9'],[.4,'#58b3e0'],[.74,'#aadcea'],[.9,'#e3efdf'],[1,'#fff3d6']],(g,w,H)=>{g.fillStyle='#ffffffb8';for(const [x,y,a] of clouds)for(let i=0;i<5;i++){g.beginPath();g.ellipse(x+i*a*.42,y-(i%2)*a*.12,a*.42,a*(.13+.07*(i%2)),0,0,7);g.fill()}
 g.fillStyle='#ffffff40';for(let i=0;i<26;i++){g.beginPath();g.ellipse(i*83,H*.497,60,3+i%3,0,0,7);g.fill()}})
const HAZE={haze:'#eedcc6'},buttes=list=>list.forEach(([x,z,r,h,s,far,long=1])=>mesa(x,z,r,h,s,{...HAZE,far,long}))
// A surface that follows the corners of a shape, with a picture stretched over a box: [x1, z1, x2, z2]
function panel(pts,[x1,z1,x2,z2],map,y,mat){
 const g=shape(pts),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(-uv.getY(i)-z1)/(z2-z1),(uv.getX(i)-x1)/(x2-x1))
 const m=lay(g,mat||new T.MeshStandardMaterial({map,roughness:.45}),0,y,0);m.receiveShadow=true;return m
}
// A ramp up to the edge of a drop
function ramp(h,{x1,x2,z,half,high},color,mark){
 const L=x2-x1,a=Math.atan2(high,L),m=lay(new T.PlaneGeometry(Math.hypot(L,high),half*2),std('#fff',{roughness:.5,map:texture(512,512,(g,w)=>{g.fillStyle=color;g.fillRect(0,0,w,w);g.strokeStyle=mark;g.lineWidth=34;for(const k of [70,210,350]){g.beginPath();g.moveTo(k,96);g.lineTo(k+90,w/2);g.lineTo(k,w-96);g.stroke()}g.fillStyle='#ffc02e';g.fillRect(w-22,0,22,w)})}),(x1+x2)/2,h.y+high/2+.006,z)
 m.rotation.set(-Math.PI/2,-a,0,'XYZ');m.receiveShadow=true
 box(.1,high+.5,half*2,matte('#8b93a3'),x2-.05,h.y+high/2-.27,z)
}
// A roadside billboard on two posts. turn 0 faces the side camera.
function billboard(x,z,w,H,y,turn,draw){
 return group(x,0,z,turn,()=>{const steel=std('#7c8798',{metalness:.4,roughness:.5});for(const s of [-1,1])rod(.13,y+H*.6,steel,s*w*.3,(y+H*.6)/2,-.25);box(w+.3,H+.3,.24,std('#2a2f3c'),0,y+H/2,-.06);add(new T.PlaneGeometry(w,H),flat('#fff',{map:texture(1024,Math.round(1024*H/w),draw)}),0,y+H/2,.07,false);box(w+.2,.08,.7,steel,0,y-.22,.3);for(const s of [-.32,0,.32])box(.3,.1,.16,std('#39455f'),s*w,y-.12,.58,false)})
}

/* ---------- windy mesa ---------- */
const DUST={haze:'#e4b07c'}
const dusty=()=>{
 dome([[0,'#7fa9bf'],[.45,'#cfc7a8'],[.76,'#ecc08a'],[.93,'#eaa86c'],[1,'#e09a5e']],(g,w,H)=>{for(let i=0;i<12;i++){const x=120+i*175,y=432+(i%3)*24,s=g.createRadialGradient(x,y,5,x,y,190);s.addColorStop(0,'#f0c08ab0');s.addColorStop(1,'#f0c08a00');g.fillStyle=s;g.fillRect(x-200,y-200,400,400)}
  g.fillStyle='#fff3dc66';for(const [x,y,a] of [[300,250,210],[880,310,170],[1450,230,230],[1820,330,140]]){g.beginPath();g.ellipse(x,y,a,9,-.04,0,7);g.fill();g.beginPath();g.ellipse(x+60,y+22,a*.6,6,-.04,0,7);g.fill()}})
 floor('#dc9a62','#aa6236')
}
const tables=list=>list.forEach(([x,z,r,h,s,far,long=1])=>mesa(x,z,r,h,s,{...DUST,far,long}))
// A windsock that hangs down in the calm and stands out in a gust. It returns a function to set how hard it blows, 0 to 1.
function windsock(toy,x,y,z,H,k=1){
 rod(.07,H,std('#fff6ea'),x,y+H/2,z,.09);const parts=[],top=group(x,y+H-.25,z,0,()=>{let at=.2;for(let i=0;i<6;i++){parts.push(group(0,0,0,0,g=>{const m=rod((.34-i*.042)*k,.5*k,std(i%2?'#fff':'#ff6a2b',{side:T.DoubleSide}),0,0,0,(.38-i*.042)*k);m.rotation.x=-Math.PI/2;g.position.z=at;at+=.46*k}))}})
 let push=0;toy(x,y+H-.3,z+.8,1.1,fx=>{fx.whirr();fx.say(fx.pick(['That way! The wind goes that way.','Best sock in the desert. The only one, too.']),'happy');play(1400,q=>{push=Math.sin(q*Math.PI)})})
 return (g,t)=>{const s=Math.max(g,push);top.rotation.x=(1-s)*1.32+Math.sin(t*9)*.05*s;top.rotation.y=Math.sin(t*2.3)*.07*(1+s);parts.forEach((p,i)=>{p.position.y=-(1-s)*i*.02+Math.sin(t*11-i*.9)*.055*s*i*.6})}
}
// A long pennant on a pole. It droops, then flaps.
function pennant(x,y,z,H,color){
 rod(.045,H,std('#fff6ea'),x,y+H/2,z);const g=new T.PlaneGeometry(1.9,.56,16,1),a=g.attributes.position,rest=[...a.array];const m=add(g,std(color,{side:T.DoubleSide}),x,y+H-.35,z);m.rotation.y=-Math.PI/2
 return (s,t)=>{for(let i=0;i<a.count;i++){const u=(rest[i*3]+.95)/1.9,d=(1-s)*u;a.setXYZ(i,u*1.9*(1-(1-s)*.72),rest[i*3+1]*(1-u*.5)-d*1.25+Math.sin(u*9-t*12+x)*.09*s*u,Math.sin(u*7-t*10+x)*.2*u*(.25+s))}a.needsUpdate=true}
}
// Streaks of dust that blow across the green, toward the side camera
function streaks([x1,z1,x2,z2],y,n){
 const q=rand(29),list=[...Array(n)].map(()=>[q(x1,x2),q(.15,1.7),q(0,1),q(.8,1.4),q(.6,1.5)]),mat=flat('#fff4dc',{transparent:true,opacity:0,depthWrite:false}),g=new T.PlaneGeometry(.055,1);g.rotateX(-Math.PI/2)
 const m=new T.InstancedMesh(g,mat,n),M=new T.Matrix4(),L=z2-z1;m.raycast=()=>{};m.frustumCulled=false;group(0,0,0,0,p=>p.add(m))
 return (s,t)=>{mat.opacity=s*.62;m.visible=s>.01;if(m.visible){list.forEach(([x,h,o,v,l],i)=>m.setMatrixAt(i,M.makeScale(1,1,l).setPosition(x,y+h,z1+((o*L+t*v*13)%L))));m.instanceMatrix.needsUpdate=true}}
}
function tumbleweed(toy,x,z,r){
 const q=rand(41+Math.round(r*9)),list=[];for(let i=0;i<80;i++){const a=q(0,6.28),b=q(0,3.14);list.push([Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r,a,b])}
 const g=group(x,r,z,0,p=>{const m=new T.InstancedMesh(new T.CylinderGeometry(.022,.022,r*1.15,4),matte('#fff'),list.length),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),C=new T.Color(),one=new T.Vector3(1,1,1);list.forEach(([a,b,c,u,v],i)=>{m.setMatrixAt(i,M.compose(new T.Vector3(a*.8,b*.8,c*.8),Q.setFromEuler(E.set(v*2.1,u,v+u)),one));m.setColorAt(i,C.set(['#a9753f','#c99555','#875a33'][i%3]))});m.castShadow=true;p.add(m)});let away=0
 toy(x,r,z,r+.25,fx=>{if(away)return;away=1;fx.rustle();fx.say(fx.pick(['And there it goes!','Tumbleweed has left the building.','It’ll be back. They always come back.']),'happy')
  play(3600,k=>{const u=k<.62?k/.62:1,b=k<.62?0:(k-.62)/.38;g.position.z=k<.62?z+u*u*26:z-9+9*(1-(1-b)**2);g.position.y=r+Math.abs(Math.sin(k*22))*.5*(k<.62?1:1-b);g.rotation.x=(g.position.z-z)/r;if(k===1)away=0})})
 return g
}
const trafficCone=(p,y)=>group(p.x,y,p.z,0,()=>{rod(p.r,.12,std('#ff6a2b'),0,.06,0);rod(.07,.78,std('#ff6a2b'),0,.46,0,p.r*.72);rod(p.r*.36,.17,flat('#fff'),0,.44,0,p.r*.47,false)})

// Low walls of rock across the green. set(i, k) makes one stone brighter or darker.
function crags(list,Y){
 return list.map(([x,z1,,z2])=>{const q=rand(Math.round(x*7+z1*3+90)),L=z2-z1,n=Math.max(2,Math.round(L/.42)),base=matte('#c8683f'),low=box(.6,.5,L,base,x,Y+.22,(z1+z2)/2),m=placed(new T.SphereGeometry(.44,7,5),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[...Array(n)].map((_,i)=>[x+q(-.05,.05),Y+q(.3,.46),z1+.2+(L-.4)*i/(n-1),q(0,6)])),C=new T.Color,own=[...Array(n)].map(()=>SWIRL[Math.floor(q(0,7))])
  const set=(i,k)=>{m.setColorAt(i,C.set(own[i]).multiplyScalar(k));m.instanceColor.needsUpdate=true};for(let i=0;i<n;i++)set(i,1)
  return {x,n,set,low,base,at:i=>z1+.2+(L-.4)*i/(n-1)}})
}

/* ---------- ember canyon ---------- */
const WARM='#ffab45',COOL='#79bfff'
const embers=(stops,stars=0)=>dome(stops,(g,w,H)=>{const q=rand(17);for(let i=0;i<stars;i++){const y=q(0,H*.34);g.fillStyle=`rgba(255,240,230,${q(.2,.9)*(1-y/H*2.6)})`;g.beginPath();g.arc(q(0,w),y,q(.4,1.2),0,7);g.fill()}
 for(const [x,y,a,c] of [[200,300,260,'#ffd0a0'],[760,352,210,'#ff9d92'],[1290,280,280,'#ffc79a'],[1760,345,200,'#ff9d92']]){g.fillStyle=c+(stars?'40':'88');g.beginPath();g.ellipse(x,y,a,11,-.03,0,7);g.fill();g.beginPath();g.ellipse(x+70,y+24,a*.6,7,-.03,0,7);g.fill()}})
const ember=(list,haze)=>list.forEach(([x,z,r,h,s,far,long=1])=>mesa(x,z,r,h,s,{haze,far,long}))
// A studio light on a stand, aimed along a direction
function lamp(toy,x,z,H,turn,color,lines,n=0){
 const g=group(x,0,z,turn,()=>{const dark=std('#20273a');for(const a of [0,2.1,4.2]){const l=rod(.04,1.5,dark,Math.cos(a)*.42,.6,Math.sin(a)*.42);l.rotation.set(Math.sin(a)*.6,0,Math.cos(a)*.6)}rod(.05,H-.6,dark,0,H/2+.2,0);box(.8,.8,.8,dark,0,H,0);const f=add(new T.CircleGeometry(.36,28),flat(color),.42,H,0,false);f.rotation.y=Math.PI/2;for(const s of [-1,1]){const d=box(.5,.03,.74,dark,.62,H+s*.5,0,false);d.rotation.z=s*.5}const h=add(new T.PlaneGeometry(3,3),flat(color,{alphaMap:soft,transparent:true,opacity:.6,blending:2,depthWrite:false}),.5,H,0,false);h.rotation.y=Math.PI/2;h.raycast=()=>{}})
 toy(x,H,z,.9,fx=>{fx.note(n);fx.say(fx.pick(lines),'happy');shake(g,800,.07)})
}

/* ---------- the holes ---------- */
const DRAW={
 power(h,toy,out){
  const Y=h.y,{logo,bearArt}=art(),haze='#f9c7a4'
  dome([[0,'#5b7fc0'],[.42,'#9fb4da'],[.68,'#f6c3b0'],[.86,'#ffcf94'],[1,'#ffe9bd']],sunrise)
  creekbed(()=>(CREEK[0]+CREEK[1])/2,(CREEK[1]-CREEK[0])/2,8)
  // Far off: mesas in the morning haze. Close by: red rock around base camp.
  for(const [x,z,r,t,s,o] of [[74,-38,14,18,3,{far:.42,long:1.5}],[135,22,16,16,5,{far:.7,long:1.3}],[88,44,13,16,9,{far:.5}],[44,-21,6,11,4,{far:.14}],[48,22,6.5,9,6,{far:.18}],[-2,-19,5,6,11,{long:1.7}],[15,-16,3.6,5,8,{skirt:1.3}],[-34,-26,8,10,7,{far:.12}],[-70,30,14,14,2,{far:.45}],[-20,-60,16,15,12,{far:.5,long:1.6}],[30,-75,15,18,13,{far:.55,long:1.4}],[-64,-40,12,13,14,{far:.4}]])mesa(x,z,r,t,s,{haze,...o})
  arch(-9.4,-.5,6.7,4.9,.72,3)
  toy(-9.4,4.7,3.1,1.2,fx=>{fx.thump();fx.burst(-9.4,4.2,3.1,16,1.6,['#cf5f38','#f2a56c','#a2412b']);fx.say(fx.pick(['Careful, that arch is older than analog.','Sandstone. Terrible for hanging lights.']),'watch')})
  course(h,0,out.edges,{rail:'#f3dcc0'})
  // The drop into the creek, marked with stage hazard tape
  const tape=texture(1024,32,(g,w,H)=>{g.fillStyle='#ffc02e';g.fillRect(0,0,w,H);g.fillStyle='#1a1420';for(let i=-1;i<40;i++){g.beginPath();g.moveTo(i*28,H);g.lineTo(i*28+14,H);g.lineTo(i*28+34,0);g.lineTo(i*28+20,0);g.fill()}}),clay=std('#c4683f',{roughness:1,metalness:0})
  const lip=(x,z1,z2)=>{box(.08,Y+.1,z2-z1,clay,x,Y/2-.06,(z1+z2)/2)}
  lip(3.03,-4.7,5.5);for(const [z1,z2] of [[-4.7,-3.8],[-.6,3.2],[4.6,5.5]]){const m=lay(new T.PlaneGeometry(z2-z1,.16),flat('#fff',{map:tape.clone()}),2.93,Y+.012,(z1+z2)/2);m.rotation.z=Math.PI/2;m.material.map.repeat.x=(z2-z1)/10}
  // The bridge is a stage deck. The shortcut is a yellow cable ramp.
  const steel=std('#d5dbe4',{metalness:.5,roughness:.35})
  slab([[2.9,-3.8],[6.1,-3.8],[6.1,-.6],[2.9,-.6]],Y+.006,.2,std('#2b3345',{roughness:.8}),steel)
  for(const z of [-3.74,-.66])lay(new T.PlaneGeometry(3.1,.09),flat('#fff6e0'),4.5,Y+.014,z)
  for(const x of [3.5,5.5])for(const z of [-3.6,-.8])rod(.06,1.75,steel,x,-.6,z)
  slab([[2.9,3.143],[6.1,4.957],[6.1,6.357],[2.9,4.543]],Y+.006,.14,std('#1d1b22',{roughness:.7}),std('#1d1b22'))
  for(const o of [.13,.55,.97]){const w=.3;lay(shape([[2.95,3.17+o],[6.05,4.93+o],[6.05,4.93+o+w],[2.95,3.17+o+w]]),matte('#ffc02e'),0,Y+.012,0)}
  // Pads, and the power lines painted between them
  const Q=h.buttons,lines=[trace([[-12.6,3.1],[-4.6,3.1],[-4.6,-3],[-3.9,-3]],Y+.007),trace([[-3.9,-3],[4.5,-2.2]],Y+.007),trace([[4.5,-2.2],[7.35,-2.2]],Y+.016)]
  const pads=Q.map((q,i)=>{
   const y=Y+(i===2?.02:.012),rim=flat('#fff4d8'),disc=flat('#2f7a3a'),bolt=flat('#fff4d8'),halo=glow(4.6,4.6,'#ffc45e',q.x,y+.012,q.z,0)
   lay(new T.CircleGeometry(.9,44),disc,q.x,y,q.z);lay(new T.RingGeometry(.92,1.12,52),rim,q.x,y+.001,q.z)
   const b=lay(new T.ShapeGeometry(new T.Shape(BOLT.map(p=>new T.Vector2(...p)))),bolt,q.x,y+.004,q.z);b.scale.setScalar(2.7);b.rotation.z=-Math.PI/2
   return on=>{rim.color.set(on?'#ffc02e':'#fff4d8');disc.color.set(on?'#ffdf8a':'#2f7a3a');bolt.color.set(on?'#7a3b00':'#fff4d8');halo.material.opacity=on?.5:0}
  })
  // String lights in three groups, one for each pad
  const post=std('#6b3a26'),poles=[[[-18,.6],[-13.6,.6]],[[-18,5.6],[-13.4,5.6]],[[-6.8,-7],[-2.2,-6.6],[2.4,-7]],[[8.6,-7],[13,-6.6],[18.2,-6.2]],[[11.4,8.3],[15.4,8.3],[19.4,7.4]]]
  const spots=[];for(const run of poles)for(const [x,z] of run)spots.push([x,1.65,z]);many(new T.CylinderGeometry(.055,.065,3.3,10),post,spots)
  const S=[[0,1],[2],[3,4]].map(ids=>strings(ids.map(i=>poles[i].map(([x,z])=>[x,3.2,z]))))
  // The generator. Its long side is the bumper for the bank shot.
  const {x:gx,z:gz,w,d}=GENERATOR,puffs=[0,1,2,3].map(()=>{const m=ball(.16,matte('#7b7480',{transparent:true,opacity:0}),0,-5,0,false);m.visible=false;return m})
  const cough=(at,k)=>{puffs.forEach((m,i)=>{const t=Math.max(0,Math.min(1,k*1.6-i*.17));m.visible=t>0&&t<1;m.position.set(at[0]+Math.sin(i*2)*.15*t,at[1]+t*1.5,at[2]+t*.3);m.scale.setScalar(.6+t*1.9);m.material.opacity=(1-t)*.75})}
  const gen=group(gx,Y,gz,0,()=>{
   box(w,.22,d,std('#2a2f3c'),0,.11,0);box(w-.12,1.05,d-.1,std('#1f6fe6',{roughness:.4}),0,.74,0);box(w-.3,.12,d-.3,std('#1449a0'),0,1.32,0)
   for(let i=0;i<8;i++)box(.09,.6,.03,std('#0c3f94'),-1.05+i*.16,.8,-d/2+.03,false)
   const steel=box(w-.3,.42,.06,std('#dfe6f0',{metalness:.7,roughness:.25}),0,.42,d/2-.02);steel.castShadow=false
   for(let i=0;i<4;i++){const c=new T.Shape([[-.13,-.13],[0,-.13],[.13,0],[0,.13],[-.13,.13],[0,0]].map(p=>new T.Vector2(...p)));add(new T.ShapeGeometry(c),flat('#ffc02e'),-.75+i*.5,.42,d/2+.02,false)}
   box(.04,.55,.9,std('#0d1526'),-w/2+.03,.85,.1,false);rod(.08,.55,std('#2a2f3c'),.95,1.6,-.35)
  })
  const lamps=[0,1,2].map(i=>{const m=flat('#4a2a2a');ball(.075,m,gx-w/2-.01,Y+.98,gz-.18+i*.28,false);return m})
  toy(gx,Y+.8,gz,1.2,fx=>{const top=[gx+.95,Y+1.9,gz-.35];fx.purr();setTimeout(()=>{for(let i=0;i<5;i++)setTimeout(()=>fx.note([0,2,4,2,5][i]),i*210)},850);fx.say(fx.pick(['Cough… cough… hmm hmm hmmm. It hums when it’s happy.','It always clears its throat first.']),'happy');play(1700,k=>{cough(top,k);gen.position.y=Y+Math.abs(wobble(k,7))*.07;gen.rotation.z=wobble(k,9)*.018})})
  // The gate: three lamps on its post, and it sinks when all three pads are lit
  const G=h.doors[0],red=std('#e0452f',{roughness:.5})
  for(const [z,t] of [[G.z-G.half-.14,1.9],[G.z+G.half+.14,1.15]])box(.34,t,.3,std('#2a2f3c'),G.x,t/2,z)
  box(.3,.5,1.5,std('#2a2f3c'),G.x,2.05,G.z-G.half-.6)
  const eyes=[-.45,0,.45].map(z=>{const m=flat('#5a2320');for(const s of [-1,1]){const r=rod(.16,.04,m,G.x+s*.15,2.05,G.z-G.half-.6+z,.16,false);r.rotation.z=Math.PI/2}return m})
  const gate=group(G.x,Y,G.z,0,()=>{box(.14,.82,G.half*2,red,0,.41,0,false);for(let i=0;i<5;i++)box(.15,.82,.22,std('#fff6ea'),0,.41,-1.24+i*.62,false)})
  let sunk=0
  // A screen past the green that starts up once the power is on
  const screen=(draw)=>texture(1024,576,(g,W,H)=>draw(g,W,H)),dark=screen((g,W,H)=>{g.fillStyle='#0c111c';g.fillRect(0,0,W,H);g.fillStyle='#ff5a3c';g.beginPath();g.arc(W-60,H-54,10,0,7);g.fill()})
  const live=[screen((g,W,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#0b5ae8');k.addColorStop(1,'#1f74ee');g.fillStyle=k;g.fillRect(0,0,W,H);g.drawImage(logo,W/2-150,60,300,300);g.fillStyle='#fff';g.font='800 92px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('Good morning!',W/2,480)}),
   screen((g,W,H)=>{g.fillStyle='#ffd36b';g.fillRect(0,0,W,H);g.fillStyle='#fff3c4';g.beginPath();g.arc(W/2,H*.52,220,0,7);g.fill();g.drawImage(bearArt,W/2-210,90,420,420*bearArt.height/bearArt.width);g.fillStyle='#e0457b';g.fillRect(0,H-74,W,74);g.fillStyle='#fff';g.font='800 50px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('CAMERA 1: THE TALENT',W/2,H-21)}),
   screen((g,W,H)=>{['#f4f4f4','#ffd21f','#19c8d8','#3fc35f','#d94fc0','#e8443a','#2a50d8'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*W/7,0,W/7+1,H)})})]
  const wall=flat('#fff',{map:dark}),sx=21.6,sz=-1.2;let show=0
  tower(sx+.3,sz-3.7,5.9);tower(sx+.3,sz+3.7,5.9);truss(sx+.3,sx+.3,5.8,sz-3.7,sz+3.7);box(.34,3.75,6.5,std('#141a26'),sx,3.3,sz)
  const pictures=add(new T.PlaneGeometry(6.3,3.54),wall,sx-.18,3.3,sz,false);pictures.rotation.y=-Math.PI/2
  toy(sx,3.3,sz,2.2,fx=>{if(!show){fx.say('No picture yet. That screen needs power.','watch');return}show=show%3+1;wall.map=live[show-1];fx.blip();if(show===2)fx.say('Hey, that’s me!','happy')})
  speaker(toy,20.4,0,-6.7,-1.2,1.2,2.3,1.1);speaker(toy,20.4,0,4.4,-1.95,1.2,2.3,1.1)
  // Base camp
  truck(toy,-15.6,-3.1,.05)
  const kase=(x,y,z,turn,c)=>group(x,y,z,turn,()=>{box(1.33,.85,.9,std(c,{roughness:.6}),0,.55,0);for(const s of [-1,1]){box(.06,.9,.94,steel,s*.62,.55,0,false);box(1.32,.05,.94,steel,0,.55+s*.41,0,false)}for(const a of [-.5,.5])for(const b of [-.32,.32])ball(.09,std('#14171f'),a,.08,b,false)}).traverse(o=>o.receiveShadow=false)
  kase(-16.6,0,6.5,.12,'#1b2a4a');kase(-15,0,6.8,-.2,'#7a2f4a');kase(-15.7,.95,6.6,.3,'#1f6fe6')
  duck(toy,-15.7,1.98,6.6,2.6,{cool:true});lizard(toy,-11.9,6.6)
  const C=h.posts.map(p=>barrel(p,Y));out.bump=(p,fx)=>{const i=h.posts.indexOf(p);if(i>=0){shake(C[i],600,.16);fx.rustle()}return false}
  h.posts.forEach((p,i)=>toy(p.x,Y+.4,p.z,.6,fx=>{fx.rustle();shake(C[i],700,.2);fx.say(fx.pick(['Ow. Why did we touch it?','It’s smiling. I think.']),'oops')}))
  wiggler(toy,-9.6,-7,5.4,[[1,.42,.34],[-1,.56,.3]],.3,['It’s doing the wave.','Hi, tall friend!'])
  wiggler(toy,11.4,-7.6,5.6,[[1,.4,.34],[-1,.55,.32]],.2);wiggler(toy,.4,8,4.2,[[1,.5,.3]],-.3,['Tickled a cactus. Worth it.']);wiggler(toy,17,9.4,4.8,[[-1,.45,.34],[1,.6,.26]],.5)
  saguaro(25,7.5,5.5);saguaro(-24.5,-7,4.4,[[1,.5,.3]]);saguaro(27,-10,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(-3,-11.5,3.2,[[-1,.5,.3]])
  scrub(21,[[-20,8.5,7,4,1.6],[-9,8.6,9,4,1.5],[-1,-8.6,8,3.4,2],[13,9.8,12,6,1.8],[14,-9.2,9,5,2],[27,0,12,3.6,12],[-10,-6.6,7,3,1.6],[-23.5,-1,6,1.4,5],[32,-18,12,12,8],[12,18,10,18,4]])
  const flags=[cueFlag(-6.35,5.75,1),cueFlag(9.4,-5.5,2)]
  // Lights ease on. k holds how lit each group is.
  const k=[0,0,0],up=[0,0];let want=0
  out.press=i=>{want|=1<<i;pads[i](true);lines[i](true);lamps[i].color.set('#7fe3a8');eyes[i].color.set('#ffc02e');if(want===7){for(const m of eyes)m.color.set('#7fe3a8');show=1;wall.map=live[0]}}
  out.flagUp=i=>play(700,t=>{up[i]=t*t*(3-2*t);flags[i](up[i])})
  out.reset=()=>{want=0;show=0;wall.map=dark;sunk=0;gate.position.y=Y;gate.visible=true;for(let i=0;i<3;i++){k[i]=0;S[i](0);pads[i](false);lines[i](false);lamps[i].color.set('#4a2a2a');eyes[i].color.set('#5a2320')}flags.forEach(f=>f(0));out.busy=false}
  out.sunk=()=>{want=7;show=1;wall.map=live[0]}
  let last=0
  out.tick=(t,b)=>{
   const dt=Math.min(.05,Math.max(0,t-last)||.016);last=t;let busy=false
   for(let i=0;i<3;i++)if(want>>i&1&&k[i]<1){k[i]=calm.matches?1:Math.min(1,k[i]+dt*1.1);S[i](k[i]<.35?(Math.floor(k[i]*40)%3?.25:1):k[i]);busy=true} // a flicker, then steady
   if((b.open&G.need)===G.need&&sunk<1){sunk=calm.matches?1:Math.min(1,sunk+dt*1.8);gate.position.y=Y-sunk*.9;gate.visible=sunk<1;busy=true}
   out.busy=busy
  }
  out.reset()
 },
 walk(h,toy,out){
  const Y=h.y,haze='#f6cfa9',YELLOW='#ffd23c',BLUE='#2f8bff',PINK='#ff4f93'
  dome([[0,'#4f86c9'],[.4,'#8fb8de'],[.68,'#e6d3c0'],[.88,'#ffd9a6'],[1,'#ffe9c4']],(g,w,H)=>{const s=g.createRadialGradient(w*.5-120,H*.36,6,w*.5-120,H*.36,230);s.addColorStop(0,'#fffdf0');s.addColorStop(.1,'#fff6d2');s.addColorStop(.18,'#ffeebb77');s.addColorStop(1,'#ffe0a000');g.fillStyle=s;g.fillRect(0,0,w,H);g.fillStyle='#ffffff66';for(const [x,y,a] of [[640,300,210],[1420,270,240],[1120,340,140],[250,320,190],[1820,300,170]]){g.beginPath();g.ellipse(x,y,a,8,0,0,7);g.fill()}})
  floor('#dfa06a','#b56d3e')
  // Tall thin spires stand out on this hole
  for(const [x,z,r,t,s,o] of [[62,-30,12,16,5,{far:.42,long:1.4}],[80,26,14,17,3,{far:.55}],[120,-4,18,14,9,{far:.72,long:1.6}],[34,-20,2.6,13,4,{far:.12,skirt:2.2}],[39,-15,1.9,9.5,8,{far:.14,skirt:2.2}],[42,17,2.8,14,6,{far:.18,skirt:2.3}],[-4,-17,4.6,5.5,11,{long:1.9}],[14,-19,2,8,2,{skirt:2.2}],[-32,-24,8,9,7,{far:.12}],[-58,34,13,14,2,{far:.45}],[24,-62,16,16,13,{far:.55,long:1.5}],[-30,-66,14,13,12,{far:.5}]])mesa(x,z,r,t,s,{haze,...o})
  course(h,0,out.edges,{rail:'#f3dcc0'})
  outcrop(LEDGES[0],Y,.95,3);outcrop(LEDGES[1],Y,.8,5)
  PEARS.forEach((p,i)=>prickly(toy,p,Y,41+i*17))
  // Three routes: dashes on the turf, and matching flags
  dashes([[-8,-1.4],[-7.6,-3.6],[-6.6,-5.4],[-4.2,-5.6]],YELLOW,Y+.01);dashes([[1,-5.6],[4,-5],[5.8,-3]],YELLOW,Y+.01);dashes([[-6.9,.9],[-3.6,3.2],[-.4,4.9]],BLUE,Y+.01);dashes([[2,5.2],[4.2,3.6],[5.8,1.8]],BLUE,Y+.01);dashes([[-6.4,0],[4.6,0]],PINK,Y+.01)
  pins([[-9.6,-8,YELLOW],[-5.6,-8,YELLOW],[-1.4,-8,YELLOW],[2.8,-8,YELLOW],[-10.4,7.9,BLUE],[-4.6,8.3,BLUE],[.6,8.3,BLUE],[4.8,8.4,BLUE],[-3.4,-2.2,PINK,Y+.9],[1,-2.2,PINK,Y+.9],[-1.8,2.1,PINK,Y+.75],[1.6,2.1,PINK,Y+.75]])
  // The site plan, with the same three routes on it
  board(-13.2,2.05,-4.1,3.4,2.1,texture(1024,632,(g,W,H)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,W,H);g.fillStyle='#0b5ae8';g.fillRect(0,0,W,104);g.fillStyle='#fff';g.font='800 68px Inter,Arial,sans-serif';g.fillText('SITE PLAN',40,76)
   g.strokeStyle='#c9d6e6';g.lineWidth=2;for(let i=1;i<12;i++){g.beginPath();g.moveTo(i*86,104);g.lineTo(i*86,H);g.stroke()}for(let i=2;i<8;i++){g.beginPath();g.moveTo(0,i*86);g.lineTo(W,i*86);g.stroke()}
   g.fillStyle='#e6a06a';g.fillRect(300,250,330,66);g.fillRect(350,420,270,60);g.lineWidth=16;g.lineCap='round';g.lineJoin='round';for(const [c,p] of [['#f2b705',[[70,360],[230,340],[270,180],[660,180],[760,340],[900,360]]],[BLUE,[[230,380],[460,560],[660,520],[760,400]]],[PINK,[[250,366],[760,366]]]]){g.strokeStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()}
   g.fillStyle='#1a1420';g.beginPath();g.arc(930,362,22,0,7);g.fill()}),.12)
  toy(-13.2,2.05,-4.1,1.5,fx=>{fx.rustle();fx.say('Yellow, blue or pink. The plan makes it look so easy.','happy')})
  scope(toy,-14.2,3.4);tortoise(toy,-7.4,10,.35)
  for(const [x,z] of [[-16.4,-3],[-15,2.6],[9.4,3.8],[12,3.8],[14.6,3.8]])cone(x,z)
  // Chalk outline where the stage will go, past the cup
  const chalk=flat('#fff8ea',{transparent:true,opacity:.92});for(const [x,z,w,d] of [[24.4,-7,8.4,.16],[24.4,2.6,8.4,.16],[20.2,-2.2,.16,9.6],[28.6,-2.2,.16,9.6]])lay(new T.PlaneGeometry(w,d),chalk,x,.03,z)
  const word=lay(new T.PlaneGeometry(6.4,2),flat('#fff',{map:texture(640,200,(g,W,H)=>{g.fillStyle='#fff8ea';g.font='800 168px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('STAGE',W/2,H*.78)}),transparent:true,depthWrite:false}),24.2,.035,-2.2);word.rotation.z=-Math.PI/2
  for(const x of [20.2,28.6])for(const z of [-7,2.6]){rod(.05,1,std('#ff6a2b'),x,.5,z)}
  duck(toy,-1,Y+1.02,-2.9,2.8)
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  wiggler(toy,-6.4,-10.4,5.4,[[1,.42,.34],[-1,.56,.3]],.3,['It’s waving you through.','Hi, tall friend!']);wiggler(toy,5.6,-10.6,6.2,[[1,.4,.34],[-1,.55,.32]],.1);wiggler(toy,8.6,8.6,4.6,[[-1,.45,.34],[1,.6,.26]],.5,['That one’s on the plan. We checked.']);wiggler(toy,17.6,-8.6,5.4,[[1,.5,.3]],-.3)
  saguaro(-22.6,5.4,4.8,[[1,.5,.3]]);saguaro(31,6,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(33,-13,5,[[-1,.5,.3]]);saguaro(-24,-9,4)
  scrub(33,[[-18,6.2,4,3.4,1.6],[.6,11.6,8.6,7,1.8],[13,7.4,9,5,1.8],[-10,-11,10,5,1.8],[1,-10.4,9,5,1.4],[14,-8.2,6,3.4,1.4],[33,-2,10,2.4,12],[-24.6,0,6,1.4,6],[24,10,10,8,3]])
  const flag=cueFlag(7.4,-5.5,1);out.flagUp=()=>play(700,t=>flag(t*t*(3-2*t)));out.reset=()=>flag(0);out.reset()
 },
 run(h,toy,out){
  const Y=h.y,{logo,bearArt}=art(),haze='#f3d3ae',SDI='#1f74ee',steel=std('#d5dbe4',{metalness:.5,roughness:.35}),dark=std('#14171f')
  dome([[0,'#3f86d6'],[.4,'#86b9e6'],[.7,'#dcdccf'],[.9,'#fbdcae'],[1,'#ffe7c0']],(g,w,H)=>{g.fillStyle='#ffffff8c';for(const [x,y,a,b] of [[560,300,130,16],[620,286,80,16],[1330,250,170,18],[1420,236,90,18],[980,330,150,10],[200,280,140,14],[1760,300,150,14]]){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}})
  const s=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)},mid=(LIP+LANDING)/2,middle=z=>mid+((TRAY[0][0]+TRAY[1][0])/2-mid)*s(.3,4.4,z)
  creekbed(middle,(LANDING-LIP)/2,9)
  for(const [x,z,r,t,k,o] of [[78,-26,15,17,7,{far:.45,long:1.5}],[70,34,14,14,3,{far:.5}],[140,6,20,16,5,{far:.74,long:1.5}],[40,-20,6.5,10,9,{far:.14,long:1.3}],[46,19,5.5,8.5,4,{far:.18}],[8,-19,4.4,5,8,{skirt:1.4,long:1.6}],[-22,-21,6,8,6,{far:.08}],[-52,-20,12,14,2,{far:.4}],[-50,38,13,12,12,{far:.42}],[10,-70,18,16,13,{far:.55,long:1.5}]])mesa(x,z,r,t,k,{haze,...o})
  course(h,0,out.edges,{rail:'#f3dcc0'})
  // The jump: a yellow and black ramp at the end of the HDMI lane
  const [x1,x2,high]=RAMP,z1=-2.4,z2=-.1,q=[[x1,0,z1],[x1,0,z2],[x2,high,z2],[x2,high,z1]],G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(q.flat(),3));G.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,1,1,0],2));G.setIndex([0,1,2,0,2,3]);G.computeVertexNormals()
  add(G,std('#fff',{roughness:.7,side:T.DoubleSide,map:texture(256,384,(g,w,H)=>{g.fillStyle='#ffc02e';g.fillRect(0,0,w,H);g.fillStyle='#1a1420';for(let i=0;i<3;i++){const x=18+i*80;g.beginPath();g.moveTo(x,0);g.lineTo(x+34,0);g.lineTo(x+74,H/2);g.lineTo(x+34,H);g.lineTo(x,H);g.lineTo(x+40,H/2);g.fill()}})}),0,Y+.008,0).castShadow=false
  box(.08,Y+high,z2-z1,std('#1a1420'),x2+.02,(Y+high)/2,(z1+z2)/2)
  // Hazard tape along the far bank and the drop beside the bridge
  const clay=std('#c4683f',{roughness:1,metalness:0}),tape=texture(512,32,(g,w,H)=>{g.fillStyle='#ffc02e';g.fillRect(0,0,w,H);g.fillStyle='#1a1420';for(let i=-1;i<20;i++){g.beginPath();g.moveTo(i*28,H);g.lineTo(i*28+14,H);g.lineTo(i*28+34,0);g.lineTo(i*28+20,0);g.fill()}})
  box(.08,Y+.06,5,clay,LANDING+.03,Y/2-.04,-.7);{const m=lay(new T.PlaneGeometry(5,.16),flat('#fff',{map:tape}),LANDING+.1,Y+.012,-.7);m.rotation.z=Math.PI/2}
  // The cable bridge: a ladder tray with no rails, and the cables it carries
  slab(TRAY.map(([x,z])=>[x<-5?x-.1:x+.1,z]),Y+.006,.2,std('#3b465c',{roughness:.8}),steel)
  for(const z of [TRAY[0][1]+.07,TRAY[2][1]-.07])lay(new T.PlaneGeometry(4,.12),flat('#fff6e0'),-5.1,Y+.014,z)
  many(new T.BoxGeometry(.07,.004,3.5),flat('#5a6884'),[...Array(8)].map((_,i)=>[-6.8+i*.485,Y+.012,6.4]))
  for(const x of [-6.2,-4])for(const z of [4.8,8])rod(.06,1.75,steel,x,-.6,z)
  // Two cables start at the camera. The blue one goes all the way. The black one gives up at the ramp.
  const path=[[-20.6,.2,4.9],[-14,.14,4.9],[-13.2,.12,5.6],[-11.5,.12,7.9],[-7.4,.14,8.9],[-6.9,.24,8.62],[-3.3,.24,8.62],[-2.8,.12,8.8],[1.4,.12,8.7],[5.9,.12,5.8],[6.2,.12,2.6],[8.4,.12,2.6],[11.6,.12,2.6],[13.6,.12,5.5],[21.6,.12,5.5],[24.2,.12,3.4],[25,.5,2]];cable(path,SDI)
  cable([[-21.9,.2,-2.9],[-14,.12,-2.8],[-5.2,.14,-2.8],[-4,.34,-2.75],[-3.4,.2,-2.6],[-3.25,-.3,-2.5]],'#14171f');group(-3.24,-.5,-2.5,0,()=>{box(.2,.34,.34,dark,0,0,0);box(.1,.16,.24,std('#c9ccd2',{metalness:.7,roughness:.3}),0,-.24,0)})
  paint('HDMI',-15.2,-1.25,1.9,'#fff6e0',Y+.012);paint('SDI',-15.2,2.4,2,'#fff6e0',Y+.012)
  dashes([[-14.2,2.5],[-12.4,3],[-10.4,5.2]],'#8fd0ff',Y+.01);dashes([[-13.6,-1.25],[-6,-1.25]],'#fff6e0',Y+.01)
  // The camera at the start
  let cam;group(-20.6,0,6,0,()=>{for(let i=0;i<3;i++){const a=i*2.094+.4,l=rod(.045,1.9,dark,Math.cos(a)*.4,.85,Math.sin(a)*.4);l.rotation.set(Math.sin(a)*-.42,0,Math.cos(a)*.42)}cam=group(0,1.85,0,-.25,()=>{box(1.1,.6,.5,std('#262d3a'),0,.2,0);const l=rod(.2,.55,dark,.78,.22,0,.24);l.rotation.z=-Math.PI/2;const f=rod(.17,.02,std('#6cb4e8',{roughness:.1}),1.06,.22,0,.17,false);f.rotation.z=-Math.PI/2;box(.3,.24,.26,dark,-.2,.62,0);ball(.05,flat('#ff4d42'),.3,.56,.1,false)})})
  toy(-20.6,2,6,.9,fx=>{fx.whirr();fx.say(fx.pick(['Camera one is rolling.','Smile! You’re the talent.']),'happy');play(1300,k=>{cam.rotation.y=-.25+wobble(k,1.5)*.7})})
  // The monitor at the finish has no picture until the ball drops
  const show=[texture(1024,576,(g,W,H)=>{g.fillStyle='#101624';g.fillRect(0,0,W,H);g.fillStyle='#1f74ee';g.fillRect(212,216,600,140);g.fillStyle='#fff';g.font='800 76px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('NO SIGNAL',W/2,312)}),texture(1024,576,(g,W,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#4aa3f0');k.addColorStop(1,'#ffd9a0');g.fillStyle=k;g.fillRect(0,0,W,H);g.fillStyle='#d9794a';g.beginPath();g.moveTo(0,H);g.lineTo(0,400);g.lineTo(150,330);g.lineTo(330,330);g.lineTo(400,430);g.lineTo(700,440);g.lineTo(760,300);g.lineTo(950,300);g.lineTo(W,380);g.lineTo(W,H);g.fill();g.drawImage(bearArt,W/2-190,H-370,380,380);g.fillStyle='#e0457b';g.beginPath();g.arc(74,68,20,0,7);g.fill();g.fillStyle='#fff';g.font='800 54px Inter,Arial,sans-serif';g.fillText('LIVE',112,87);g.drawImage(logo,W-150,26,110,110)})]
  const wall=flat('#fff',{map:show[0]});let live=false
  tower(25.6,-3.6,5.6);tower(25.6,3.8,5.6);truss(25.6,25.6,5.5,-3.6,3.8);box(.34,3.75,6.5,std('#141a26'),25.3,3.1,.1);{const m=add(new T.PlaneGeometry(6.3,3.54),wall,25.12,3.1,.1,false);m.rotation.y=-Math.PI/2}
  toy(25.2,3.1,.1,2.2,fx=>{fx.blip();fx.say(live?'Lovely picture. Who’s that handsome bear?':'No signal yet. It’s waiting for your ball.',live?'happy':'watch')})
  drum(toy,-16.8,-5.2,.25,1.25,SDI);drum(toy,-14.2,-5.9,-.3,.9,'#262d3a');drum(toy,-11.6,10.9,.5,1.1,'#e0457b');drum(toy,11.6,-7,-.4,1.2,SDI);drum(toy,10.2,6.4,.7,.95,'#ffc02e')
  duck(toy,11.6,2.36,-7,2.5)
  const bird=roadrunner(toy,[-5,-3.8],[1.4,-4.1]);out.jump=bird.dash
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  wiggler(toy,-10.8,-7.8,5.4,[[1,.42,.34],[-1,.56,.3]],.3,['It’s cheering for the bird.','Hi, tall friend!']);wiggler(toy,5.4,-8.6,6,[[1,.4,.34],[-1,.55,.32]],.2);wiggler(toy,1.6,12,4.6,[[1,.5,.3]],-.3);wiggler(toy,17.4,8.8,5,[[-1,.45,.34],[1,.6,.26]],.5,['Tickled a cactus. Worth it.'])
  saguaro(-26,-7.6,4.8,[[1,.5,.3]]);saguaro(32,8,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(34,-9,5.4);saguaro(-24.6,10,4,[[-1,.5,.3]])
  scrub(57,[[-20,9.4,7,4,1.5],[-17,12,7,3,1.6],[-11,1.2,5,2.6,.8],[5.4,11,8,4,1.6],[15,8,9,5,1.4],[14,-7.6,6,3,1.4],[23,-8,8,4,2],[34,0,10,3,12],[-26.5,1,6,1.2,6],[-12,-9.6,8,6,1.6],[6,-6.4,5,3,1]])
  const flags=[cueFlag(.6,9.2,1),cueFlag(3,-4.1,2)];out.flagUp=i=>play(700,t=>flags[i](t*t*(3-2*t)))
  out.sunk=()=>{live=true;wall.map=show[1]};out.reset=()=>{live=false;wall.map=show[0];flags.forEach(f=>f(0));bird.home()};out.reset()
 },
 array(h,toy,out){
  const Y=h.y,TAU=Math.PI*2
  bluesky([[300,260,170],[900,330,130],[1500,240,190]])
  floor('#e2a67d','#b7724f')
  rocks([[34,-10,13,13,3,{far:.12}],[36,16,12,10,5,{far:.14}],[62,2,20,20,9,{far:.42,long:1.2}],[14,-26,12,9,2,{far:.1,long:1.5}],[-10,-24,8,6,6,{long:1.6}],[-38,-20,14,13,4,{far:.22}],[-44,18,16,14,8,{far:.28}],[-74,-4,24,24,1,{far:.52}],[6,26,8,5,7,{long:1.7}],[-20,30,9,6,3,{far:.1}],[40,-52,20,18,11,{far:.45}],[-34,-58,22,17,12,{far:.48}],[18,60,24,16,10,{far:.45}]])
  foot(h);course(h,0,out.edges,{rail:'#f6e2cd'})
  // The banked green
  sheet(h,across(-11.4,BEND.x,-5.2,-1),46,12)
  sheet(h,(u,v)=>{const a=-Math.PI/2+Math.PI*u,q=BEND.r1+(BEND.r2-BEND.r1)*v;return [BEND.x+Math.cos(a)*q,BEND.z+Math.sin(a)*q]},56,14)
  sheet(h,across(-3,BEND.x,3,SPLIT.z-.001),40,8);sheet(h,across(-3,BEND.x,SPLIT.z,7.2),40,8)
  // The divider between the high lane and the low lane
  {const m=std('#f6e2cd',{roughness:.6}),n=14;for(let i=0;i<n;i++){const L=(SPLIT.x2-SPLIT.x1)/n,x=SPLIT.x1+L*(i+.5),top=h.rise(x,SPLIT.z+.05)+.24;box(L+.004,top+.8,.2,m,x,Y+(top-.8)/2,SPLIT.z)}rod(.1,1.2,m,SPLIT.x2,Y+h.rise(SPLIT.x2,5.2)-.36,SPLIT.z);rod(.1,1,m,SPLIT.x1,Y-.26,SPLIT.z)}
  // Dashes along the high line in gold and the low line in blue
  const line=(at,n,color)=>{
   const pos=[],idx=[];for(let i=0;i<n;i++)for(let u=0;u<4;u++){
    const s=(i+.2+u*.55/3)/n,[x,z]=at(s),[x2,z2]=at(s+.002),L=Math.hypot(x2-x,z2-z)/.085,k=pos.length/3
    for(const e of [-1,1]){const px=x-(z2-z)/L*e,pz=z+(x2-x)/L*e;pos.push(px,Y+h.rise(px,pz)+.02,pz)}
    if(u<3)idx.push(k,k+1,k+2,k+1,k+3,k+2)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);add(g,flat(color,{transparent:true,opacity:.9,side:T.DoubleSide}),0,0,0,false)}
  const ride=(q,s)=>{const a=-Math.PI/2+Math.PI*s;return [BEND.x+Math.cos(a)*q,BEND.z+Math.sin(a)*q]}
  line(s=>ride(5.3,s),15,'#ffd23c');line(s=>ride(3.1,s),9,'#8fd0ff');line(s=>[6.8-s*7.6,6.2],7,'#ffd23c');line(s=>[6.8-s*7.6,4.05],7,'#8fd0ff')
  // The speaker: a line array laid on its side, wrapped around the bend
  const n=15,spots=[...Array(n)].map((_,i)=>{const a=(-84+i*12)*Math.PI/180;return a}),size=i=>i<6?1.26:Math.max(.98,1.26-(i-5)*.07),at=(q,y)=>spots.map((a,i)=>[BEND.x+Math.cos(a)*q,y,BEND.z+Math.sin(a)*q,-a,size(i)])
  const cabs=placed(new T.BoxGeometry(1.05,2.75,1.36),std('#1d2433',{roughness:.6}),at(6.95,1.375))
  const front=new T.PlaneGeometry(1.26,1.5);front.rotateY(-Math.PI/2);placed(front,new T.MeshStandardMaterial({roughness:.7,map:grille(192,228,(g,w,H)=>{for(const s of [.21,.79])for(const y of [.27,.76])for(const [q,c] of [[36,'#4a5877'],[31,'#161c2a'],[12,'#5f7095']]){g.fillStyle=c;g.beginPath();g.arc(w*s,H*y,q,0,7);g.fill()}g.fillStyle='#8fa2c8';g.fillRect(w*.43,8,w*.14,H-16);g.fillStyle='#0a0d15';g.fillRect(w*.47,14,w*.06,H-28)})}),at(6.415,2),false)
  placed(new T.BoxGeometry(1.1,.07,1.37),flat('#4b9bff'),at(6.95,2.78),false);placed(new T.BoxGeometry(.3,.5,.12),std('#c9ced8',{metalness:.6,roughness:.35}),at(7.55,2.2).slice(1).map((p,i)=>{const a=(spots[i]+spots[i+1])/2;return [BEND.x+Math.cos(a)*7.5,2.2,BEND.z+Math.sin(a)*7.5,-a]}))
  // A subwoofer on its back in the middle, with pebbles on the cone
  const [cx,cz]=[BEND.x,BEND.z];rod(1.72,Y+.32,std('#1d2433'),cx,(Y+.32)/2,cz);rod(1.5,.05,std('#4b566a'),cx,Y+.33,cz,1.5,false);rod(1.36,.05,std('#0d111b'),cx,Y+.345,cz,1.36,false);const dust=ball(.5,std('#39455f'),cx,Y+.3,cz,false);dust.scale.y=.45
  const q=rand(8),stones=[...Array(26)].map((_,i)=>{const a=q(0,TAU),d=q(.62,1.24),k=q(.05,.11);return [cx+Math.cos(a)*d,Y+.4,cz+Math.sin(a)*d,k,k*.8,SWIRL[i%7],q(.5,1)]}),pebbles=plant(new T.SphereGeometry(1,7,5),matte('#fff'),stones)
  const bounce=()=>play(1100,k=>{stones.forEach((s,i)=>setSpot(pebbles,i,s,0,Math.abs(Math.sin(k*Math.PI*(3+s[6]*2)))*(1-k)*s[6]*.8));pebbles.instanceMatrix.needsUpdate=true;dust.position.y=Y+.3+Math.sin(k*40)*.05*(1-k)})
  toy(cx,Y+.6,cz,1.3,fx=>{fx.thump();bounce();fx.say(fx.pick(['Boing! That’s the subwoofer. Lowest notes only.','You can feel that one in your boots.']),'happy')})
  for(const i of [2,5,7,9,12])toy(BEND.x+Math.cos(spots[i])*6.6,2,BEND.z+Math.sin(spots[i])*6.6,1.05,fx=>{fx.thump();bounce();fx.say(fx.pick(['Thump! Look at those pebbles go.','One box in the array. They all work together.','Bass check. Pebbles approve.']),'happy');play(600,k=>{const v=1+wobble(k,3)*.07;cabs.set(i,v,2-v)})})
  duck(toy,cx+Math.cos(spots[4])*6.95,2.82*size(4),cz+Math.sin(spots[4])*6.95,-2.6)
  stage(-24,3,0,'DRY RUN')
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  wiggler(toy,-15.6,-8.4,5.2,[[1,.42,.34],[-1,.56,.3]],.3,['It’s doing the wave.','Hi, tall friend!']);wiggler(toy,2,-9.4,5.8,[[1,.4,.34],[-1,.55,.32]],.2);wiggler(toy,-17,10.4,4.8,[[1,.5,.3]],-.3,['Front row, every show.']);saguaro(17,-8.6,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(17.4,9.6,5,[[1,.5,.3]])
  scrub(61,[[-7,-8,11,6,1.2],[-4,.3,7,5.4,.5],[-9,11.4,9,6,1.5],[4,10.4,8,5,1.2],[17,1,9,2,8],[-18.6,-2,6,1.6,4],[11,-8.6,6,3,1]])
  const flag=cueFlag(15.6,2.6,1);out.flagUp=()=>{play(700,t=>flag(t*t*(3-2*t)));bounce()};out.reset=()=>flag(0);out.reset()
 },
 towers(h,toy,out){
  const Y=h.y,S=h.pulses
  bluesky([[420,250,190],[1080,300,140],[1640,260,170]])
  floor('#e2a67d','#b7724f')
  rocks([[-13,-23,10,10,3,{long:1.8}],[9,-19,8,11,5,{long:1.4}],[34,-14,10,13,7,{far:.08}],[40,8,11,15,2,{far:.12}],[34,27,11,9,9,{far:.12}],[66,-2,20,22,4,{far:.42,long:1.2}],[20,-46,20,19,11,{far:.36,long:1.4}],[-40,-22,15,16,6,{far:.2}],[-50,22,17,13,1,{far:.3}],[-14,34,14,7,8,{far:.14,long:1.6}],[70,48,20,15,10,{far:.48}]])
  foot(h);course(h,0,out.edges,{rail:'#f6e2cd'})
  drop([5.5,5.6],[12.1,5.6],Y)
  arrows([[-15.4,-3.7,0],[-12.6,-3.7,0],[-5.2,-2,.483],[1.6,1.5,.483],[7,3.1,0],[13.6,3,0]],Y+.012,'#ffffff',.62)
  // Three towers. Each has a lamp that flashes when it fires, and a ring that travels out over the green.
  const steel=std('#d5dbe4',{metalness:.5,roughness:.35}),TONE=['#ffd23c','#ff8a3c','#ff4f93'],T3=S.towers.map((w,i)=>{
   const turn=-Math.atan2(w.dir[1],w.dir[0]),H=6;tower(w.x,w.z,H);box(1.5,.12,1.5,std('#3b465c'),w.x,H,w.z)
   const horn=group(w.x,H-.35,w.z,turn,()=>{for(let k=0;k<4;k++){const b=box(.62,.44,1.3,std('#1d2433'),.62-Math.sin(k*.1)*k*.1,-k*.47,0);b.rotation.z=-k*.08;const f=add(new T.PlaneGeometry(1.2,.36),flat('#4a5672'),.94-Math.sin(k*.1)*k*.1,-k*.47,0,false);f.rotation.set(0,Math.PI/2,0);f.rotation.x=k*.08}})
   const lamp=flat(TONE[i]);ball(.2,lamp,w.x,H+.3,w.z,false)
   const sign=add(new T.PlaneGeometry(1.1,1.1),flat('#fff',{map:texture(192,192,(g,W)=>{g.fillStyle=TONE[i];g.beginPath();g.arc(96,96,92,0,7);g.fill();g.fillStyle='#1a1420';g.font='800 128px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(i+1,96,141)}),transparent:true}),w.x-.32,2.7,w.z+.3,false);sign.rotation.y=-Math.PI/2+.35
   const ring=[1,.86,.74].map((k,j)=>{const m=flat(j?'#ffffff':TONE[i],{transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),q=lay(new T.RingGeometry(k-(j?.022:.05),k,72,1,-.95-Math.PI/2+Math.PI/2+turn,1.9),m,w.x,Y+.3+j*.004,w.z);return {m,q}})
   toy(w.x,H-1.1,w.z,1.3,fx=>{if(i)fx.note(i*2+3);else fx.echo(392);fx.say(i?fx.pick(['That one waits for the first tower. On purpose!','Timed to match. Nice and clear out here.']):'Hear it travel? About 3 milliseconds for every meter.','happy');play(700,k=>{const v=1+wobble(k,3)*.1;horn.scale.set(v,2-v,v)})})
   return {w,lamp,ring,base:new T.Color(TONE[i])}
  }),white=new T.Color('#ffffff'),dim=new T.Color('#5a4a4a')
  out.tick=t=>T3.forEach(({w,lamp,ring,base})=>{const p=((t-w.delay)%S.every+S.every)%S.every,front=p*S.speed,k=Math.min(1,front/S.reach);lamp.color.copy(dim).lerp(base,Math.max(.25,1-p*1.4));if(p<.12)lamp.color.lerp(white,.6);ring.forEach(({m,q},j)=>{q.scale.setScalar(Math.max(.01,front));m.opacity=k<1?(1-k**3)*[.95,.55,.3][j]:0})})
  // Fans in camp chairs, a long way from the stage
  ;[[15,10,2.2,'#1f6fe6'],[16.8,10.4,1.9,'#ffc02e'],[18.8,10.2,1.7,'#e0457b'],[26,3.4,3.3,'#20a37a'],[26.2,1.4,3.1,'#ff8a3c'],[-3,6.4,2.3,'#e0457b'],[-1.2,7.4,2,'#1f6fe6']].forEach(a=>chair(...a))
  duck(toy,16.8,.55,10.4,2.4);toy(26,.7,2.4,1.1,fx=>{fx.rustle();fx.say('Best seats in the canyon. They can hear every word.','happy')})
  stage(-32,-3.6,0,'MAIN STAGE')
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  wiggler(toy,-13.4,-9.6,5.4,[[1,.42,.34],[-1,.56,.3]],.3,['It can hear you from here.','Hi, tall friend!']);wiggler(toy,11.4,-4.4,5.6,[[1,.4,.34],[-1,.55,.32]],.2);wiggler(toy,25.8,-9,5,[[-1,.45,.34],[1,.6,.26]],.5,['Great acoustics. Zero complaints.']);saguaro(-17.6,4.2,4.6,[[1,.5,.3]]);saguaro(28,12,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(5,12.6,4.4,[[-1,.5,.3]])
  scrub(71,[[-14,1.4,11,6,1.1],[-6,4.6,7,3,1],[0,-7,9,5,1.6],[13.6,-4,5,1.6,2.6],[8.4,9.6,10,4,1.7],[22,10.4,7,3,1.6],[27,-3,8,2,5],[-25,2,6,2,4],[-3,-10,6,4,1]])
  // Loose rock below the drop
  {const q=rand(19);plant(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[...Array(26)].map(()=>[q(5.4,12.4),.1,q(6.1,8.2),q(.12,.4),q(.1,.26),SWIRL[Math.floor(q(0,7))]]))}
  const flags=[cueFlag(-9.4,.2,1),cueFlag(4.4,7.3,2)];out.flagUp=i=>play(700,t=>flags[i](t*t*(3-2*t)));out.reset=()=>flags.forEach(f=>f(0));out.reset()
 },
 dibox(h,toy,out){
  const Y=h.y,{tile}=art(),RED='#ff5a3c',steel=std('#d5dbe4',{metalness:.5,roughness:.35}),dark=std('#14171f')
  bluesky([[240,300,150],[980,250,190],[1700,310,150]])
  floor('#e2a67d','#b7724f')
  rocks([[-26,-23,9,10,3,{long:1.5}],[-4,-24,9,13,5,{long:1.7}],[20,-20,9,10,2,{long:1.4}],[38,-15,9,14,7,{far:.06}],[40,6,11,13,4,{far:.12}],[33,25,11,8,9,{far:.12}],[68,-4,20,22,1,{far:.42,long:1.2}],[14,-46,20,20,11,{far:.36,long:1.4}],[-46,-14,14,16,6,{far:.2}],[-48,24,17,12,8,{far:.3}],[-8,34,14,6,10,{far:.14,long:1.6}],[74,46,20,16,3,{far:.48}]])
  foot(h);course(h,0,out.edges,{rail:'#f6e2cd'})
  sheet(h,across(-22,-6,-5.6,1.4),110,54,undefined,0,2.6)
  drop([7.02,-5.6],[14.7,-1.3],Y)
  // The ledge along the back, painted so it reads as its own lane
  sheet(h,across(-18.8,-6.8,-4.62,-4.5),60,1,flat('#ffd23c',{transparent:true,opacity:.95}),.018)
  // Noise on the way in, a clean wave on the way out
  const wavy=(at,wide,color,n)=>sheet(h,(u,v)=>{const [x,z]=at(u);return [x,z+(v-.5)*wide]},n,1,flat(color,{transparent:true,opacity:.9}),.02)
  {const q=rand(5),z=[...Array(49)].map(()=>q(-.62,.62));wavy(u=>{const k=u*48,i=Math.min(47,Math.floor(k)),f=k-i;return [-17+u*9.4,-1.4+z[i]*(1-f)+z[i+1]*f]},.12,RED,192)}
  wavy(u=>{const x=2.4+u*13.4,c=x<7?-3.5:x<14?-3.5+(x-7)*.614:.8;return [x,c+Math.sin(u*Math.PI*8)*.5]},.13,'#dff1ff',160)
  // The DI box: two halves, with the green running through the middle
  const face=(w,H,draw)=>texture(w,H,(g)=>{g.fillStyle='#0b5ae8';g.fillRect(0,0,w,H);g.strokeStyle='#ffffff';g.lineWidth=10;g.strokeRect(22,22,w-44,H-44);g.fillStyle='#fff';draw(g,w,H)}),blue=std('#1558b8',{metalness:.35,roughness:.4})
  const half=(z,d,top)=>{box(7.7,top,d,blue,-2,top/2,z);for(const x of [-5.95,1.95])box(.26,top+.16,d+.16,steel,x,(top+.16)/2,z);const a=[];for(const x of [-6.1,2.1])for(const y of [.3,top-.2])for(const s of [-1,1])a.push([x,y,z+s*(d/2-.2)]);many(new T.SphereGeometry(.09,8,6),std('#8b93a3',{metalness:.7,roughness:.3}),a)}
  half(-7.4,2.7,3.6);half(.15,2.3,1.75)
  {const m=add(new T.PlaneGeometry(7.2,2.1),flat('#fff',{map:face(1152,336,(g,w,H)=>{g.font='800 190px Inter,Arial,sans-serif';g.fillText('DI BOX',70,236);g.drawImage(tile,w-270,58,220,220)})}),-2,2.42,-6.03,false)}
  {const m=lay(new T.PlaneGeometry(7.2,1.9),flat('#fff',{map:face(1152,304,(g,w,H)=>{g.font='800 92px Inter,Arial,sans-serif';g.fillText('INPUT',60,186);g.textAlign='right';g.fillText('OUTPUT',w-60,186);g.textAlign='center';g.font='800 40px Inter,Arial,sans-serif';g.fillText('GROUND LIFT',w/2-20,110)})}),-2,1.762,.15)}
  // Jacks: a round input at the front, a three-pin output at the back
  for(const [x,t] of [[-6.1,-1],[2.1,1]]){const g=rod(.62,.14,steel,x+t*.05,2,-7.4,.62);g.rotation.z=Math.PI/2;const c=rod(t<0?.3:.48,.16,dark,x+t*.06,2,-7.4);c.rotation.z=Math.PI/2;if(t>0)for(const [a,b] of [[-.2,.12],[.2,.12],[0,-.2]]){const p=rod(.06,.2,std('#ffd98a',{metalness:.7,roughness:.3}),x+.1,2+b,-7.4+a);p.rotation.z=Math.PI/2}}
  // The ground lift switch
  const lever=group(-2,1.8,.55,0,()=>{rod(.22,.12,steel,0,.05,0);const s=rod(.06,.5,steel,0,.32,0,.08);s.rotation.z=.4;ball(.1,flat('#ffd23c'),-.2,.56,0,false)});let lifted=false
  toy(-2,2.1,.5,.9,fx=>{lifted=!lifted;fx.blip();if(!lifted)fx.purr();fx.say(lifted?'Ground lift on. Hear that? The hum is gone.':'Ground lift off. And the hum is back.',lifted?'happy':'oops');play(260,k=>{lever.rotation.y=lifted?k*Math.PI:Math.PI*(1-k)})})
  toy(-2,2.4,-6.4,1.7,fx=>{fx.thump();fx.say(fx.pick(['Noise goes in. A clean signal comes out.','World’s largest DI box. Batteries not included.']),'happy')})
  // A giant bass at the start, plugged into the input
  group(-17.4,.9,-9,.18,()=>{const body=std('#e0457b',{roughness:.3}),wood=std('#8a5230',{roughness:.6});for(const [x,z,q,w] of [[-1.3,-.15,1.15,1.1],[.1,.1,.95,1],[1,-.75,.5,.8],[1,.85,.42,.8]]){const b=ball(q,body,x,0,z);b.scale.set(w,.26,1)}box(6.4,.16,.36,wood,4,.24,0);box(1,.14,.62,wood,7.5,.24,.06);const frets=[];for(let i=0;i<12;i++)frets.push([1.6+i*.42,.33,0]);many(new T.BoxGeometry(.03,.02,.34),steel,frets);for(let i=0;i<4;i++)box(8.2,.018,.018,flat('#f4f7ff'),3,.4,-.12+i*.08,false);for(let i=0;i<4;i++){const p=rod(.07,.3,steel,7.2+i*.2,.3,i%2?.46:-.36);p.rotation.x=Math.PI/2}box(.3,.12,.62,dark,-.2,.3,0);box(.3,.12,.62,dark,.6,.3,0)})
  toy(-17.4,1,-9,1.7,fx=>{[0,2,3,0].forEach((n,i)=>setTimeout(()=>fx.note(n),i*150));fx.say('Bom, bom, bom. That’s the source.','happy')})
  cable([[-19.2,.8,-9],[-20.6,.15,-8.2],[-17,.12,-7],[-11,.12,-7.2],[-8.4,.6,-7.6],[-6.2,2,-7.4]],'#14171f');cable([[2.2,2,-7.4],[4.4,.6,-7.6],[9,.12,-7.4],[15.6,.12,-4.6],[22,.12,-4.2],[25.6,.3,-2],[26.4,1.1,-.6]],'#1f74ee')
  // The mixer at the far end
  group(27,0,1,0,()=>{box(2.4,1,5.6,std('#262d3a'),0,.5,0);const d=box(2.2,.22,5.6,std('#39455f'),-.1,1.18,0);d.rotation.z=.3;const f=[],k=[];for(let i=0;i<10;i++){f.push([-.62+(i*7%5)*.09,1.2+(i*7%5)*.026,-2.3+i*.5,['#8fd0ff','#ffd23c','#ff7ab0'][i%3]]);for(let j=0;j<2;j++)k.push([.25+j*.4,1.47+j*.12,-2.3+i*.5])}many(new T.BoxGeometry(.2,.12,.26),flat('#fff'),f);many(new T.SphereGeometry(.09,8,6),flat('#ffffff'),k)})
  toy(27,1.3,1,1.7,fx=>{fx.arpeggio();fx.say(fx.pick(['Channel one, loud and clear.','The mixer end. Long cable, clean sound.']),'happy')})
  // The bass player
  const rock=add(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({color:'#d67a57',roughness:1,flatShading:true}),8.6,.35,2);rock.scale.set(1.1,.7,.8)
  const skin=std('#58b06a',{roughness:.6}),player=group(8.6,1.02,2,-1.9,()=>{const b=ball(.2,skin,0,.3,0);b.scale.set(.85,1.35,.8);const e=ball(.17,skin,.06,.68,0);e.scale.set(1.25,.85,.95);for(const s of [-1,1]){ball(.038,flat('#12161d'),.18,.75,s*.1,false);const l=rod(.045,.34,skin,.16,.06,s*.13);l.rotation.z=1.3}for(let i=0;i<6;i++)ball(.08-i*.011,skin,-.18-i*.12,.08-i*.008,Math.sin(i)*.08);box(.06,.05,.34,dark,.24,.74,0,false);const g=ball(.17,std('#ffc02e',{roughness:.3}),.22,.3,.06);g.scale.set(.4,.8,1.1);const n=box(.05,.07,.72,std('#8a5230'),.25,.42,-.42);n.rotation.x=.3})
  toy(8.6,1.5,2,.8,fx=>{[0,0,3,2].forEach((n,i)=>setTimeout(()=>fx.note(n),i*170));fx.say(fx.pick(['Slap that bass, little buddy!','Only knows one song. It’s a good one.']),'giggle');play(1500,k=>{player.rotation.z=Math.sin(k*Math.PI*8)*.16*(1-k*.4);player.position.y=1.02+Math.abs(Math.sin(k*Math.PI*6))*.1})})
  duck(toy,-4.4,3.72,-7.3,-.6)
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  wiggler(toy,-24.6,-8.4,5,[[1,.42,.34],[-1,.56,.3]],.3,['It’s nodding along.','Hi, tall friend!']);wiggler(toy,19.6,-6.6,5.6,[[1,.4,.34],[-1,.55,.32]],.2,['Tall, dry and a great listener.']);saguaro(-24.4,6,4.6,[[1,.5,.3]]);saguaro(28,-9,6,[[1,.45,.34],[-1,.55,.3]],.7);saguaro(3.6,7,4.4,[[-1,.5,.3]]);saguaro(27,9.4,5,[[1,.5,.3]])
  scrub(83,[[-14,4.6,13,8,1.6],[-1,4,8,4,1.2],[13,6.4,9,4,1.4],[21,7.6,8,4,1.4],[-25,-1,6,1.6,5],[10,-8,6,2,1],[30,3,8,2,6]])
  {const q=rand(23);plant(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[...Array(24)].map(()=>{const u=q(.05,.95);return [7.6+u*7.6,.1,-6.6+u*4.4-q(0,1.6),q(.12,.4),q(.1,.26),SWIRL[Math.floor(q(0,7))]]}))}
  const flags=[cueFlag(2.9,-.4,1),cueFlag(16.8,5.6,2)];out.flagUp=i=>play(700,t=>flags[i](t*t*(3-2*t)));out.reset=()=>flags.forEach(f=>f(0));out.reset()
 },
 mirage(h,toy,out){
  const Y=h.y,{tile}=art()
  noon([[260,250,210],[930,330,150],[1480,230,230]]);flats()
  buttes([[44,-16,13,12,3,.2],[40,24,9,8,5,.16],[78,6,20,17,8,.42,1.3],[6,-46,18,13,2,.34,1.5],[-46,-24,14,12,6,.26],[-60,26,16,11,4,.36],[24,54,20,12,9,.4,1.4],[-14,50,13,8,7,.34]])
  course(h,0,out.edges,{rail:'#fff3df'})
  // The pool that isn't there
  const water=flat('#fff',{transparent:true,depthWrite:false,map:texture(512,320,(g,w,H)=>{const k=g.createRadialGradient(w/2,H/2,20,w/2,H/2,250);k.addColorStop(0,'#1d8fd0');k.addColorStop(.7,'#4cc3e8');k.addColorStop(1,'#a9ecf5');g.fillStyle=k;g.fillRect(0,0,w,H);g.strokeStyle='#ffffffb0';g.lineWidth=4;const q=rand(4);for(let i=0;i<26;i++){const x=q(40,470),y=q(20,300),a=q(14,40);g.beginPath();g.moveTo(x-a,y);g.quadraticCurveTo(x,y-9,x+a,y);g.stroke()}})})
  const pool=lay(new T.CircleGeometry(1,56),water,POOL.x,Y+.018,POOL.z);pool.scale.set(POOL.rx,POOL.rz,1)
  const shore=flat('#ffffff',{transparent:true,depthWrite:false}),rim=lay(new T.RingGeometry(.965,1.01,56),shore,POOL.x,Y+.02,POOL.z);rim.scale.set(POOL.rx,POOL.rz,1)
  const bird=duck(toy,POOL.x-1.2,Y+.03,POOL.z+1.75,.5,{cool:true}),glitch={k:0};(out.toys.at(-1).fn=fx=>{fx.quack();fx.say(fx.pick(['Quack. What pool?','The duck is floating on a picture of a pool.','Splash? No splash. It’s dry!']),'giggle');play(1100,k=>{glitch.k=Math.sin(k*Math.PI)*(Math.sin(k*70)>0?1:.35);bird.position.y=Y+.03+Math.abs(Math.sin(k*Math.PI*3))*.3*(1-k)})});
  // The cups that are only pictures. They look real until the sun hits them.
  const ghosts=[0,1].map(()=>{const parts=[],mk=(c,o)=>{const m=flat(c,{transparent:true,depthWrite:false,...o});parts.push(m);return m}
   const g=group(0,Y,0,0,()=>{lay(new T.CircleGeometry(.43,40),mk('#e8f4ff'),0,.012,0);lay(new T.CircleGeometry(.36,40),mk('#02060e'),0,.02,0);add(new T.CylinderGeometry(.035,.035,2.7,12),mk('#dfe8f4'),0,1.35,0,false)
    const f=new T.PlaneGeometry(1.25,.83,16,1),a=f.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin((a.getX(i)+.6)*4)*.07);add(f,mk('#fff',{map:texture(512,340,(c,w,H)=>{c.fillStyle='#0b5ae8';c.fillRect(0,0,w,H);c.drawImage(tile,86,0,340,340)}),side:T.DoubleSide}),.63,2.25,0,false)})
   return {g,parts}})
  // Real things cast shadows, so the real flag has one on the grass
  const shade=group(0,Y+.009,0,0,()=>{const m=flat('#0b3a16',{transparent:true,opacity:.36,depthWrite:false});lay(shape([[-.03,0],[.03,0],[.36,-.98],[.96,-.9],[1.06,-1.22],[.42,-1.36],[.4,-1.24]]),m,0,0,0)})
  // The projector, high on a tower
  tower(20.4,-10.4,6.6);const pj=group(20.4,6.9,-10.4,2.5,()=>{box(1.9,.72,1.5,std('#e9edf4',{roughness:.4}),0,0,0);const l=rod(.27,.3,std('#14171f'),1.05,0,.2);l.rotation.z=Math.PI/2;const e=rod(.2,.32,flat('#bfe6ff'),1.07,0,.2,.2,false);e.rotation.z=Math.PI/2;for(let i=0;i<5;i++)box(.05,.4,.02,std('#8b93a3'),-.6+i*.14,0,.77,false)});pj.rotation.z=-.24
  toy(20.4,6.9,-10.4,1.4,fx=>{fx.whirr();fx.say(fx.pick(['It’s doing its best. The sun is just brighter.','Projectors love the dark. This is not the dark.']),'happy');play(900,k=>{pj.position.y=6.9+wobble(k,3)*.2})})
  // An LED wall that stays bright in the sun, and shows when the sun comes out next
  const show=(sun)=>texture(1024,512,(g,w,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,sun?'#ff9f1c':'#1d4f8f');k.addColorStop(1,sun?'#ffd23c':'#4a86c5');g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle=sun?'#fffbe6':'#e9f2ff';
   if(sun){g.beginPath();g.arc(230,215,92,0,7);g.fill();g.strokeStyle='#fffbe6';g.lineWidth=20;g.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(230+Math.cos(a)*122,215+Math.sin(a)*122);g.lineTo(230+Math.cos(a)*158,215+Math.sin(a)*158);g.stroke()}}
   else for(const [x,y,a] of [[165,240,66],[235,190,88],[315,240,70],[240,262,72]]){g.beginPath();g.arc(x,y,a,0,7);g.fill()}
   g.font='800 118px Inter,Arial,sans-serif';g.fillText(sun?'SUN':'CLOUD',440,190);g.font='700 62px Inter,Arial,sans-serif';g.fillText(sun?'Only one is real':'Sun out soon',442,280)}),skies=[show(false),show(true)],face=flat('#fff',{map:skies[0]})
  group(25.4,0,0,-Math.PI/2,()=>{box(9.4,4.9,.4,std('#14171f'),0,3.5,-.24);add(new T.PlaneGeometry(9,4.5),face,0,3.5,0,false);for(const s of [-1,1])rod(.14,1.2,std('#8b93a3'),s*3.4,.6,-.24)})
  let bar;group(25.4,0,0,-Math.PI/2,()=>{box(8,.3,.02,flat('#0b1e3a'),0,1.75,.03,false);bar=box(1,.3,.02,flat('#ffffff'),0,1.75,.05,false)})
  toy(25,3.6,0,2.2,fx=>{fx.arpeggio();fx.say(fx.pick(['An LED wall. Still bright, even at noon.','Sunscreen not needed. For the screen, I mean.']),'happy')})
  out.tick=t=>{const s=sunny(t),p=((t%SUN)+SUN)%SUN,flick=.93+Math.sin(t*23)*.035+Math.sin(t*7.7)*.03,o=(1-s)*flick;ghosts.forEach(({parts})=>parts.forEach((m,i)=>{m.opacity=Math.max(.04,o*(i===2?.85:1))}));water.opacity=Math.max(.06,o*.88)*(1-glitch.k*.9);shore.opacity=water.opacity*.8
   shade.children[0].material.opacity=.2+.2*s;const on=p>5.6&&p<8.8;face.map=skies[on?1:0];const k=on?1-(p-5.6)/3.2:p<=5.6?(p+.2)/5.8:.02;bar.scale.x=Math.max(.02,k*7.8);bar.position.x=-3.9+k*3.9}
  out.light=t=>.7+.38*sunny(t)
  out.reset=()=>{const fake=h.cups.filter(c=>c[0]!==h.cup[0]);ghosts.forEach(({g},i)=>g.position.set(fake[i][0],Y,fake[i][1]));shade.position.set(h.cup[0],Y+.009,h.cup[1]);out.flagUp0?.(0)}
  // Beach gear around a beach that isn't there
  const parasol=(x,z,a,b)=>{const g=group(x,0,z,.2,()=>{rod(.05,2.9,std('#f4f7ff'),0,1.45,0);for(let i=0;i<8;i++){const s=new T.CylinderGeometry(.04,1.55,.62,3,1,false,i*Math.PI/4,Math.PI/4);add(s,std(i%2?a:b,{side:T.DoubleSide}),0,2.75,0)}});g.rotation.z=.12;return g}
  const p1=parasol(-6.4,8.2,'#ff5a7a','#fff6ea');toy(-6.4,2.6,8.2,1.4,fx=>{fx.rustle();fx.say('A beach with no water. Very relaxing.','happy');play(900,k=>{p1.rotation.y=.2+k*Math.PI})});parasol(-1,8.8,'#1f74ee','#fff6ea');chair(-4.8,8.4,2,'#ffc02e');chair(-2.6,8.6,1.7,'#20a37a');const bb=ball(.42,std('#fff',{roughness:.4,map:texture(256,64,(g,w,H)=>{['#ff5a7a','#fff','#1f74ee','#fff','#ffc02e','#fff'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/6,0,w/6+1,H)})})}),-8.6,.42,8);toy(-8.6,.5,8,.7,fx=>{fx.blip();play(1200,k=>{bb.position.y=.42+Math.abs(Math.sin(k*Math.PI*3))*1.5*(1-k);bb.rotation.z=k*6})})
  const C=h.posts.map(p=>p.kind==='cactus'?barrel(p,Y):(()=>{const m=add(new T.SphereGeometry(1,9,7),new T.MeshStandardMaterial({color:'#d9895f',roughness:1,flatShading:true}),p.x,Y+.28,p.z);m.scale.set(p.r+.04,.72,p.r+.04);return m})());out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,p.kind==='rock'?.05:.16);return false}
  wiggler(toy,-14.4,-5,5,[[1,.42,.34],[-1,.56,.3]],.3,['Definitely a real cactus.','Hi, tall friend!']);wiggler(toy,22.6,9,5.6,[[1,.4,.34],[-1,.55,.32]],.2,['It’s real. I checked.']);saguaro(4.6,-10.4,5.2,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(-23,9,4.6,[[1,.5,.3]])
  scrub(91,[[-15,8.4,6,4,1.2],[7,11,8,6,1.4],[-8,-9.4,7,6,1.4],[15,-11,6,3,1.2],[23.4,-7,5,1.4,2],[-22,0,5,1.4,5],[23,5,4,1,2]])
  const flag=cueFlag(6.2,4.6,1);out.flagUp=()=>play(700,t=>flag(t*t*(3-2*t)));out.flagUp0=()=>flag(0);out.reset();out.tick(0)
 },
 lastrow(h,toy,out){
  const Y=h.y,{tile}=art(),steel=std('#d5dbe4',{metalness:.5,roughness:.35})
  noon([[380,260,200],[1120,310,150],[1700,240,210]]);flats()
  buttes([[46,-20,13,13,4,.2],[44,20,10,9,2,.18],[84,0,20,18,8,.44,1.3],[0,-50,18,14,6,.36,1.5],[-46,-22,14,12,3,.26],[-60,24,16,12,5,.36],[20,56,20,12,9,.4,1.4]])
  // The dry riverbed the screens lie across
  {const q=rand(6),edge=s=>{const p=[];for(let z=-70;z<=70;z+=3.5)p.push([(s<0?-8.4:5.6)+Math.sin(z*.13+s)*(Math.abs(z)<9?.2:2.4)+(Math.abs(z)>9?Math.sin(z*.05)*5:0),z]);return p};const L=edge(-1),R=edge(1)
   panel([...L,...[...R].reverse()],[-20,-70,20,70],null,.012,matte('#cf9f72'));panel([...L.map(p=>[p[0]+1.1,p[1]]),...[...R].reverse().map(p=>[p[0]-1.1,p[1]])],[-20,-70,20,70],null,.02,matte('#bd8759'))
   plant(new T.SphereGeometry(1,7,5),matte('#fff'),[...Array(150)].map(()=>{const z=q(-40,40),x=q(-6.4,4)+(Math.abs(z)>9?Math.sin(z*.05)*5:0),k=q(.08,.34);return [x,.04,z,k,k*.55,['#e8c9a2','#c99a72','#a97a58','#f4e2c6'][Math.floor(q(0,4))]]}))}
  foot({...h,course:[h.course[0]]});course(h,0,out.edges,{rail:'#fff3df'})
  // Two giant screens, flat on their backs
  const dots=(g,w,H,s)=>{g.fillStyle='#00000030';for(let x=0;x<w;x+=s)g.fillRect(x,0,2,H);for(let y=0;y<H;y+=s)g.fillRect(0,y,w,2)}
  const one=on=>texture(660,960,(g,w,H)=>{['#d9dee8','#e8cf3a','#3ec6d8','#46c266','#cf56c8','#e0503e','#3a67d8'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,H)});g.fillStyle='#0b1e3a';g.beginPath();g.arc(w/2,H/2,225,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=12;for(const k of [225,180]){g.beginPath();g.arc(w/2,H/2,k,0,7);g.stroke()}g.fillStyle=on?'#ffd23c':'#fff';g.font='800 260px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('1',w/2,H/2+94);dots(g,w,H,20)})
  const two=on=>texture(1160,2048,(g,w,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,on?'#1f74ee':'#0f3f86');k.addColorStop(1,'#0b2a5e');g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle='#fff';g.textAlign='center';for(const [s,y,z] of [['CAN YOU',850,150],['READ THIS',985,116],['FROM THE',1085,86],['LAST ROW?',1165,62]]){g.font=`800 ${z}px Inter,Arial,sans-serif`;g.fillText(s,w/2+20,y)}g.globalAlpha=.9;g.drawImage(tile,w/2-70,1330,180,180);g.globalAlpha=1;dots(g,w,H,20)})
  const show=[[one(false),one(true)],[two(false),two(true)]],lit=[SCREENS.one,SCREENS.two].map((pts,i)=>panel(pts,i?[-2.8,-5.4,19.4,6.2]:[-6.1,-.4,3.4,6.1],show[i][0],Y,new T.MeshStandardMaterial({map:show[i][0],roughness:.5,emissive:'#ffffff',emissiveMap:show[i][0],emissiveIntensity:.28})))
  const set1=(i,on)=>{const m=lit[i].material;m.map=m.emissiveMap=show[i][on?1:0];m.emissiveIntensity=on?.5:.28}
  // Frames under them, and tape on every open edge
  for(const [x,z,w,d] of [[-1.35,2.85,9.2,6.2],[12,.4,14.2,11.2],[1,-3.5,7.4,3.5]]){box(w,.3,d,std('#1b2130'),x,Y-.2,z);const legs=[];for(const a of [-1,1])for(const b of [-1,0,1])legs.push([x+a*(w/2-.5),Y/2-.2,z+b*(d/2-.4)]);many(new T.CylinderGeometry(.09,.09,Y-.3,8),steel,legs)}
  drop([-6.1,6.1],[-6.1,-.4],Y,'#39455f');drop([4.8,6.2],[4.8,-1.6],Y,'#39455f');drop([-2.8,-5.4],[-2.8,-1.6],Y,'#39455f')
  ramp(h,RAMPS[0],'#1f74ee','#ffffff');ramp(h,RAMPS[1],'#c9d2de','#ff5a3c');ramp(h,RAMPS[2],'#1f74ee','#ffffff')
  {const g=new T.PlaneGeometry(4.2,1.9),m=lay(g,std('#fff',{metalness:.35,roughness:.35,map:texture(512,256,(g,w,H)=>{g.fillStyle='#c9d2de';g.fillRect(0,0,w,H);g.fillStyle='#aab5c4';for(let y=0;y<9;y++)for(let x=0;x<18;x++){g.save();g.translate(x*30+(y%2)*15,y*30+10);g.rotate(x%2?.8:-.8);g.fillRect(-8,-2,16,4);g.restore()}})}),-12.9,Y+.012,-3.5);m.receiveShadow=true}
  arrows([[-14.2,-3.5,0],[-12.9,-3.5,0],[-11.6,-3.5,0]],Y+.02,'#ff5a3c',.5);arrows([[-11.6,1.9,0],[-10.4,1.9,0]],Y+.012,'#ffffff',.55)
  // Seats: the one on the green is a wall, the rest are for the show
  const seats=[[12.8,4.75],[12.8,5.6]].map(([x,z])=>group(x,Y,z,0,()=>chair(0,0,Math.PI,'#ff5a7a')));out.bump=(p,fx)=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  toy(12.8,Y+.6,5.2,.8,fx=>{fx.blip();fx.say(fx.pick(['Row A. Great view of your putt.','Reserved for people who clap.']),'happy');seats.forEach((s,i)=>play(700,k=>{s.position.y=Y+Math.abs(Math.sin(k*Math.PI*2+i))*(1-k)*.4}))})
  {const cols=['#1f74ee','#ffc02e','#20a37a','#ff8a3c'];for(let i=0;i<9;i++)chair(7+i*1.45,9.2+(i%2)*.1,1.5,cols[i%4]);for(let i=0;i<8;i++)chair(7.8+i*1.45,10.9,1.5,cols[(i+2)%4])}
  // The last row: one chair, a long way off, with a very small fan
  chair(33,-9,2.8,'#e0457b');let blades;group(33.1,.55,-8.7,2.8,()=>{rod(.05,.3,steel,0,.15,0,.12);const cage=add(new T.RingGeometry(.2,.23,24),flat('#ffffff',{side:T.DoubleSide}),.06,.42,0,false);cage.rotation.y=Math.PI/2;blades=group(.05,.42,0,0,()=>{for(let i=0;i<3;i++){const b=box(.02,.17,.08,std('#1f74ee'),0,0,0,false);b.rotation.x=i*2.09;b.geometry.translate(0,.09,0)}})})
  toy(33,1,-9,1.6,fx=>{fx.whirr();fx.say('The last row. It has one seat, and one very small fan.','giggle');play(2200,k=>{blades.rotation.x=k*(1-k*.4)*60})})
  const C=h.posts.map(p=>barrel(p,Y));duck(toy,18.6,Y+.02,5,2.4,{cool:true})
  wiggler(toy,-20.4,-6.4,5,[[1,.42,.34],[-1,.56,.3]],.3,['It wants to jump too.','Hi, tall friend!']);wiggler(toy,22.4,-7.6,5.6,[[1,.4,.34],[-1,.55,.32]],.2,['Standing room only.']);saguaro(-10,-10.6,5.2,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(24.4,8.4,4.6,[[1,.5,.3]])
  scrub(97,[[-14,8.4,8,4,1.4],[-22,2,6,1.6,4],[11,-9.4,8,6,1.4],[25,0,7,2,4],[-13,-8.4,6,4,1.1]])
  const flags=[cueFlag(-5.6,7.2,1),cueFlag(5.2,7.4,2)];out.flagUp=i=>{set1(i,true);play(700,t=>flags[i](t*t*(3-2*t)))};out.reset=()=>{flags.forEach(f=>f(0));set1(0,false);set1(1,false)};out.reset()
 },
 billboard(h,toy,out){
  const Y=h.y,{tile}=art()
  noon([[300,240,220],[1000,320,150],[1560,250,200]]);flats()
  buttes([[50,-18,13,13,2,.2],[48,20,10,10,5,.18],[88,2,20,18,8,.44,1.3],[4,-54,18,14,6,.36,1.5],[-52,-20,14,12,3,.26],[-64,22,16,12,4,.36],[22,58,20,12,9,.4,1.4]])
  course(h,0,out.edges,{rail:'#fff3df'})
  // The letters. Each one is a group, so it can hop when tapped.
  const COL=[['#ff5a7a','#ffd0d9'],['#ffb01f','#fff0c4'],['#1f74ee','#d6e8ff']],tall=.4,swap=['#20a37a','#e0457b','#ff8a3c','#7a5af0','#1f74ee']
  SIGNS.forEach((s,i)=>[...s.word].forEach((c,k)=>{
   const cx=s.x+1.65,cz=s.at[k],side=std(COL[i][0],{roughness:.45}),top=flat(COL[i][1]),spots=[]
   const g=group(cx,Y,cz,0,()=>{const joints=new Map
    for(const st of STROKES.filter(q=>q.sign===i&&q.letter===k)){st.pts.forEach(([x,z],n)=>{joints.set(x.toFixed(2)+z.toFixed(2),[x-cx,tall/2,z-cz]);if(!n)return;const [a,b]=st.pts[n-1],L=Math.hypot(x-a,z-b),t=-Math.atan2(z-b,x-a);box(L,tall,.32,side,(x+a)/2-cx,tall/2,(z+b)/2-cz).rotation.y=t;box(L,.03,.2,top,(x+a)/2-cx,tall+.012,(z+b)/2-cz,false).rotation.y=t
     for(let d=.18;d<L;d+=.42)spots.push([a+(x-a)*d/L-cx,tall+.05,b+(z-b)*d/L-cz])})}
    many(new T.CylinderGeometry(.16,.16,tall,16),side,[...joints.values()]);many(new T.CylinderGeometry(.1,.1,.03,12),top,[...joints.values()].map(p=>[p[0],tall+.012,p[2]])).castShadow=false;many(new T.SphereGeometry(.055,8,6),flat('#ffffff'),spots).castShadow=false})
   let n=0;toy(cx,Y+.35,cz,1.1,fx=>{fx.note(i*2+k*2);side.color.set(swap[(n++ +i+k)%5]);if(n===1||n%3===0)fx.say(fx.pick([`That’s a big ${c}.`,'Big letters. Short words. Easy to read!','New color, same letter.']),'happy');play(700,q=>{g.position.y=Y+Math.sin(q*Math.PI)*.7;g.rotation.y=Math.sin(q*Math.PI)*.12})})
  }))
  // A short dashed line through each letter O, for players who want the shortcut
  for(const [x1,x2,z] of [[-20,-10.4,1.15],[5.6,13.6,0]]){const p=[];for(let x=x1;x<x2;x+=.8)p.push([x,z]);const g=new T.PlaneGeometry(.42,.09);g.rotateX(-Math.PI/2);placed(g,flat('#ffd23c'),p.map(([x,z])=>[x,Y+.014,z,0]),false)}
  // The road, and three billboards along it
  const road=texture(256,512,(g,w,H)=>{g.fillStyle='#4a4d57';g.fillRect(0,0,w,H);g.fillStyle='#ffffff12';const q=rand(3);for(let i=0;i<900;i++)g.fillRect(q(0,w),q(0,H),2,2);g.fillStyle='#fff3df';g.fillRect(10,0,7,H);g.fillRect(w-17,0,7,H);g.fillStyle='#ffc02e';g.fillRect(w/2-5,60,10,250)});road.wrapS=road.wrapT=1000;road.repeat.set(1,34)
  const rd=lay(new T.PlaneGeometry(4.6,240),new T.MeshStandardMaterial({map:road,roughness:1}),0,.012,-11.2);rd.rotation.z=Math.PI/2;rd.receiveShadow=true
  const word=(bg,ink,lines)=>(g,w,H)=>{g.fillStyle=bg;g.fillRect(0,0,w,H);g.fillStyle=ink;g.textAlign='center';for(const [s,y,z] of lines){g.font=`800 ${z}px Inter,Arial,sans-serif`;g.fillText(s,w/2,H*y)}}
  const B=[billboard(-14,-15.4,8.6,4.3,2.2,.12,word('#ff5a7a','#fff',[['SAY IT',.46,190],['BIG',.86,210]])),billboard(-1.6,-15.8,8.6,4.3,2.2,0,word('#fff6e6','#1a1420',[['FEW',.47,220],['WORDS',.87,200]])),billboard(11.4,-15.4,8.6,4.3,2.2,-.12,(g,w,H)=>{g.fillStyle='#e6eaf0';g.fillRect(0,0,w,H);g.fillStyle='#5b6473';g.font='500 21px Inter,Arial,sans-serif';const s='This sign has far too many words on it, so nobody driving past can read any of them in time, and the back row gave up a while ago. ';for(let y=0;y<17;y++)g.fillText((s+s+s).slice(y*37,y*37+96),36,52+y*28);g.strokeStyle='#ff3b30';g.lineWidth=34;g.lineCap='round';g.beginPath();g.moveTo(190,60);g.lineTo(w-190,H-60);g.moveTo(w-190,60);g.lineTo(190,H-60);g.stroke()})]
  B.forEach((b,i)=>toy([-14,-1.6,11.4][i],4.4,-15.4,2.4,fx=>{fx.whirr();fx.say(['Say it big. Then stop.','Two words. You read them both!','Did you read all of that? Nobody did.'][i],i===2?'giggle':'happy');play(900,k=>{b.rotation.z=wobble(k,3)*.05})}))
  truck(toy,-25,-10.2,0)
  billboard(25.8,0,6.6,3.3,1.7,-Math.PI/2,(g,w,H)=>{g.fillStyle='#0b5ae8';g.fillRect(0,0,w,H);g.drawImage(tile,40,H/2-165,330,330);g.fillStyle='#fff';g.font='800 170px Inter,Arial,sans-serif';g.fillText('NICE',400,H*.46);g.fillText('PUTT',400,H*.82)})
  // Power lines along the road
  {const P0=[-34,-20,-6.5,5,20,34].map(x=>[x,-20.5]),w=matte('#7a5236');for(const [x,z] of P0){rod(.13,7.6,w,x,3.8,z,.17);box(.14,.14,2.2,w,x,7,z)}strings([-1,1].map(s=>P0.map(([x,z])=>[x,7.1,z+s*.95])),.5)}
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  duck(toy,3,Y+.02,-5.8,-1.2);tortoise(toy,-13.5,7.4,.4)
  wiggler(toy,-25.6,6,5,[[1,.42,.34],[-1,.56,.3]],.3,['It can read every sign from here.','Hi, tall friend!']);wiggler(toy,24.6,8.6,5.6,[[1,.4,.34],[-1,.55,.32]],.2,['One word: spiky.']);saguaro(-2,10.4,4.4,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(12,11,5,[[1,.5,.3]])
  scrub(103,[[-17,6.6,7,5,1.2],[-4,8,8,5,1.2],[14,8.8,8,6,1.3],[-26,-3,5,1.4,3],[26,-6,6,1.6,2],[-15,-7.4,6,5,.9],[-2,-7,6,4,.9]])
  const flags=[cueFlag(-9.6,6.6,1),cueFlag(4.4,7.2,2)];out.flagUp=i=>play(700,t=>flags[i](t*t*(3-2*t)));out.reset=()=>flags.forEach(f=>f(0));out.reset()
 },
 windsock(h,toy,out){
  const Y=h.y
  dusty();tables([[38,-22,11,13,3,.2],[52,8,12,14,5,.32,1.3],[12,-32,9,9,4,.16,1.7],[-22,-24,8,8,8,.12,1.6],[-52,-14,14,13,2,.4],[26,34,10,11,6,.2,1.4],[-16,36,11,9,9,.26,1.5],[86,-30,20,19,7,.6],[70,46,18,15,1,.56]])
  foot(h);course(h,0,out.edges,{rail:'#f7e4cb'})
  drop([-12.4,-1.2],[3.2,-1.2],Y);{const q=rand(31);plant(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[...Array(34)].map(()=>[q(-12,3),.1,q(-.6,1.8),q(.12,.46),q(.1,.28),SWIRL[Math.floor(q(0,7))]]))}
  arrows([[-1.4,-4.2,0],[1.8,-4,.1],[5,-3.1,.55],[7.4,-.8,1.05]],Y+.012,'#ffd23c',.5)
  // The LED wall. It's tied down, and it leans a little in the gusts.
  const wall=group(8.4,0,15.6,Math.PI,()=>{for(const s of [-1,1])tower(s*4.2,-.4,7.4);truss(-4.2,4.2,7.3,-.4,-.4);box(7,4,.35,std('#141a26'),0,4.5,-.2);add(new T.PlaneGeometry(6.8,3.83),flat('#fff',{map:pic()}),0,4.5,.02,false);for(const s of [-1,1]){box(1.3,1,1.3,std('#d3d6dc',{roughness:.9}),s*4.2,.5,-2.4);cable([[s*4.2,7,-.4],[s*4.2,3.9,-1.4],[s*4.2,1,-2.4]],'#4a3b36');cable([[s*4.2,7,-.4],[s*5.6,3.4,.5],[s*6.6,.1,1.2]],'#4a3b36')}})
  toy(8.4,4.5,15,2.4,fx=>{fx.arpeggio();fx.say(fx.pick(['A big screen is a big sail. Good thing it’s tied down.','Tied down on every side. That’s how you do it.']),'happy')})
  const socks=[windsock(toy,-13.6,0,-9.4,6.2,1.25),windsock(toy,13.6,0,-8.8,6,1.2),windsock(toy,2.2,0,9.6,4.8),windsock(toy,-2.6,0,-8.7,4.5,.85)],flags=[['#e0457b',-8.6,-9],['#ffc02e',-6,-9],['#1f6fe6',1.8,-9],['#20a37a',7,-9],['#e0457b',14.4,2]].map(([c,x,z])=>pennant(x,0,z,4.4,c)),blow=streaks([-12,-9,12.6,10],Y,34)
  const weeds=[tumbleweed(toy,-15.6,2.4,.62),tumbleweed(toy,-1.6,4.6,.75),tumbleweed(toy,15.8,-2,.55)]
  out.tick=t=>{const g=gust(t);socks.forEach((s,i)=>s(gust(t+.3),t+i));flags.forEach(f=>f(g,t));blow(g,t);wall.rotation.x=-g*.012;weeds.forEach((w,i)=>{w.rotation.z=Math.sin(t*8+i)*.07*g})}
  const C=h.posts.map(p=>trafficCone(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.2);return false}
  duck(toy,12,Y+.02,-6.4,2.6)
  wiggler(toy,-20.4,-9.8,5.2,[[1,.42,.34],[-1,.56,.3]],.3,['It sways a bit up here.','Hi, tall friend!']);wiggler(toy,17.4,8,5.8,[[1,.4,.34],[-1,.55,.32]],.2,['Hold on to your flowers!']);saguaro(-9,8,5,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(19,-8,5.4,[[1,.5,.3]])
  scrub(111,[[-17,1.4,6,4,1.1],[-6,5.6,9,6,1.6],[-3,-11,9,8,1.2],[16,5,6,1.6,4],[-24,-3,5,1.6,3],[3,12.4,6,3,1.4]])
  const cues=[cueFlag(-4.2,-8.5,1),cueFlag(13.6,-4.6,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>cues.forEach(f=>f(0));out.reset();out.tick(0)
 },
 devil(h,toy,out){
  const Y=h.y,D=h.devil
  dusty();tables([[42,-18,12,13,2,.24],[48,20,12,12,5,.3,1.3],[4,-32,10,10,3,.18,1.7],[-42,-22,13,12,6,.32],[-48,20,13,11,1,.36],[14,38,11,9,8,.24,1.5],[88,2,20,19,4,.6]])
  course(h,0,out.edges,{rail:'#f7e4cb'})
  // Two fins of rock across the green
  crags(FINS,Y)
  // The path it always takes: gold on the way out, blue on the way back
  const ring=[...Array(44)].map((_,i)=>devilAt(h,(i+.5)/44*D.every)),dash=new T.PlaneGeometry(.42,.13);dash.rotateX(-Math.PI/2)
  const far=ring.filter(p=>p.k<.5&&Math.abs(p.x-FINS[0][0])>.7),near=ring.filter(p=>p.k>=.5&&Math.abs(p.x-FINS[0][0])>.7);placed(dash,flat('#ffd23c'),far.map(p=>[p.x,Y+.014,p.z,-p.dir]),false);placed(dash,flat('#8fd0ff'),near.map(p=>[p.x,Y+.014,p.z,-p.dir]),false)
  {const at=k=>{const p=devilAt(h,k*D.every);return [p.x,p.z,p.dir]};arrows([at(.12),at(.36)],Y+.016,'#ffd23c',.5);arrows([at(.64),at(.87)],Y+.016,'#8fd0ff',.5)}
  // The whirlwind, with the things it picked up along the way
  const swirl=texture(512,128,(g,w,H)=>{g.clearRect(0,0,w,H);const q=rand(8);for(let i=0;i<120;i++){const x=q(0,w),y=q(4,H-4),L=q(50,210);for(const o of [0,-w]){g.strokeStyle=i%2?'#fff0d6':'#a8602f';g.globalAlpha=q(.35,.9);g.lineWidth=q(2,7);g.lineCap='round';g.beginPath();g.moveTo(x+o,y);g.lineTo(x+o+L,y-L*.07);g.stroke()}}});swirl.wrapS=1000
  const bands=[],toss=[],body=group(0,Y,0,0,()=>{
   for(let i=0;i<8;i++){const y=.1+i*.42,r1=.24+i*.115+i*i*.012,r2=.24+(i+1)*.115+(i+1)**2*.012,m=add(new T.CylinderGeometry(r2,r1,.5,22,1,true),flat('#fff',{map:swirl,transparent:true,opacity:.92-i*.045,side:T.DoubleSide,depthWrite:false}),0,y+.2,0,false);m.raycast=()=>{};bands.push(m)}
   const orbit=(r,y,v,build)=>{const g=group(0,0,0,0,build);g.traverse(m=>{m.raycast=()=>{};m.castShadow=false});toss.push({g,r,y,v})}
   orbit(1.15,1.5,2.6,()=>{const c=std('#fff'),s=std('#ff5a7a');rod(.09,.2,c,0,.2,0);rod(.09,.1,s,0,.05,0);rod(.09,.2,c,0,-.1,0);const f=ball(.1,s,.08,-.22,0);f.scale.set(1.6,.9,.9)})
   orbit(1.4,2.4,-2.1,()=>{rod(.42,.04,std('#e3b862'),0,0,0);rod(.2,.22,std('#e3b862'),0,.12,0,.24);rod(.245,.06,std('#e0457b'),0,.05,0)})
   orbit(1.25,3,3.1,()=>{box(.16,.46,.07,std('#1b2130'),0,0,0);ball(.035,flat('#ff3b30'),0,.16,.04);many(new T.SphereGeometry(.022,6,5),flat('#e9f0ff'),[...Array(9)].map((_,i)=>[(i%3-1)*.045,.07-Math.floor(i/3)*.07,.04]))})
  })
  const puff=lay(new T.CircleGeometry(1.5,32),flat('#e9b57e',{alphaMap:soft,transparent:true,opacity:.75,depthWrite:false}),0,Y+.02,0);puff.raycast=()=>{}
  toy(0,Y+1.8,0,1.5,fx=>{fx.whirr();fx.say(fx.pick(['It has one sock, one hat and somebody’s remote.','That’s my spare hat!','So that’s where the remote went.']),'giggle');play(1000,k=>{const v=1+Math.sin(k*Math.PI)*.3;body.scale.set(v,1+Math.sin(k*Math.PI)*.15,v)})});const spot=out.toys.at(-1).at
  out.tick=t=>{const p=devilAt(h,t);body.position.set(p.x,Y,p.z);puff.position.set(p.x,Y+.02,p.z);spot.set(p.x,Y+1.8,p.z);bands.forEach((m,i)=>{m.rotation.y=-t*(11-i*.7);m.position.x=Math.sin(t*5+i*.7)*.05*i;m.position.z=Math.cos(t*4.3+i*.7)*.05*i});toss.forEach(({g,r,y,v},i)=>{g.position.set(Math.cos(t*v+i*2)*r,y+Math.sin(t*2.2+i)*.22,Math.sin(t*v+i*2)*r);g.rotation.set(t*2+i,t*3,i)})}
  // Weather board: agree on the plan before the weather turns up
  {const b=group(23.6,0,0,-Math.PI/2,()=>{for(const s of [-1,1])rod(.12,2.4,std('#8a5230'),s*2.6,1.2,-.1);box(7,3.6,.2,std('#8a5230'),0,3.4,-.12);add(new T.PlaneGeometry(6.7,3.3),flat('#fff',{map:texture(1024,504,(g,w,H)=>{g.fillStyle='#fff6e6';g.fillRect(0,0,w,H);g.fillStyle='#0b5ae8';g.fillRect(0,0,w,118);g.fillStyle='#fff';g.font='800 74px Inter,Arial,sans-serif';g.fillText('WEATHER PLAN',44,84);g.fillStyle='#1a1420';g.font='700 56px Inter,Arial,sans-serif';['Wind: lower the screen','Lightning: everyone inside','Whirlwind: hold your hat'].forEach((s,i)=>{g.fillStyle='#20a37a';g.fillText('✓',44,216+i*108);g.fillStyle='#1a1420';g.fillText(s,116,216+i*108)})})}),0,3.4,0,false)});toy(23.4,3.4,0,2.2,fx=>{fx.blip();fx.say(fx.pick(['Step one: make the plan before the weather does.','I wrote the third one.']),'happy');play(700,k=>{b.rotation.z=wobble(k,3)*.04})})}
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  truck(toy,-3,-11.4,0);duck(toy,18.2,Y+.02,-6.2,2.6);tumbleweed(toy,-15.6,6.2,.7);tumbleweed(toy,21.4,8.4,.55)
  wiggler(toy,-22.4,-6,5.2,[[1,.42,.34],[-1,.56,.3]],.3,['It has seen this whirlwind before.','Hi, tall friend!']);wiggler(toy,14,-10.4,5.8,[[1,.4,.34],[-1,.55,.32]],.2,['Rooted. Good plan.']);saguaro(-9,11,5,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(22.6,-8,4.6,[[1,.5,.3]])
  scrub(117,[[-18,4.4,6,3,1.2],[2,9.6,10,8,1.2],[-14,-9.6,7,5,1.1],[16,10,7,4,1.4],[22,4,4,1,2.4],[-23,0,5,1.4,3]])
  const cues=[cueFlag(1.4,8.6,1),cueFlag(10.4,-8.6,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>cues.forEach(f=>f(0));out.reset();out.tick(0)
 },
 channel(h,toy,out){
  const Y=h.y,S=h.static,steel=std('#d5dbe4',{metalness:.5,roughness:.35})
  dusty();tables([[46,-16,12,14,4,.24],[50,20,12,12,2,.3,1.3],[0,-34,11,11,6,.2,1.7],[-44,-20,13,12,3,.32],[-50,22,13,11,7,.36],[10,40,12,9,5,.26,1.5],[92,4,20,19,8,.6]])
  foot(h);course(h,0,out.edges,{rail:'#f7e4cb'})
  drop([-10.4,3.2],[2.4,3.2],Y);drop([9.4,3.2],[13.4,3.2],Y)
  {const q=rand(37);plant(new T.SphereGeometry(1,6,4),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[...Array(44)].map((_,i)=>[i<34?q(-10,2.4):q(9.4,13.4),.1,q(3.8,6),q(.12,.44),q(.1,.28),SWIRL[Math.floor(q(0,7))]]))}
  // Static, like a TV with no channel. Loud patches flicker, quiet ones are only a faint ring.
  const noise=texture(256,256,(g,w)=>{const q=rand(77);for(let y=0;y<w;y+=8)for(let x=0;x<w;x+=8){const v=Math.floor(q(20,255));g.fillStyle=`rgb(${v},${v},${Math.min(255,v+14)})`;g.fillRect(x,y,8,8)}});noise.wrapS=noise.wrapT=1000
  const spots=S.patches.map(p=>{const map=noise.clone();map.needsUpdate=true;const m=flat('#fff',{map,transparent:true,opacity:0,depthWrite:false}),rim=flat('#ff5a3c',{transparent:true,opacity:.5,depthWrite:false});lay(new T.CircleGeometry(p.r,44),m,p.x,Y+.014,p.z);lay(new T.RingGeometry(p.r-.07,p.r+.05,52),rim,p.x,Y+.018,p.z)
   const bits=new T.InstancedMesh(new T.BoxGeometry(.1,.1,.1),flat('#fff'),12);bits.raycast=()=>{};bits.frustumCulled=false;const C=new T.Color;for(let i=0;i<12;i++)bits.setColorAt(i,C.set(['#ffffff','#8b93a3','#2a2f3c','#ff5a3c'][i%4]));group(0,0,0,0,g=>g.add(bits));return {p,m,map,rim,bits,hit:0}})
  // The signal tower: one bar for each patch, and a green light when the ridge is quiet
  const bars=[],lights=[],board=(x,z,turn,k)=>group(x,0,z,turn,()=>{tower(-3.1*k,-.4,7.2);tower(3.1*k,-.4,7.2);box(6.6*k,4.2*k,.3,std('#141a26'),0,4.2,-.16);const lamp=flat('#2b3a33');box(5.6*k,.6*k,.06,lamp,0,2.75,.03,false);lights.push(lamp)
   add(new T.PlaneGeometry(5.4*k,.7*k),flat('#fff',{transparent:true,map:texture(640,84,(g,w,H)=>{g.fillStyle='#cfe0ff';g.font='800 60px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('INTERFERENCE',w/2,60)})}),0,5.7,.02,false)
   S.patches.forEach((_,i)=>{const m=flat('#ff5a3c'),b=add(new T.BoxGeometry(.8*k,1,.06),m,(i-(S.patches.length-1)/2)*1.5*k,3.3,.04,false);b.geometry.translate(0,.5,0);bars.push({b,m,i,k})})})
  board(4.6,-9.4,-.95,.92);board(26.4,0,-Math.PI/2,1);const M=new T.Matrix4()
  out.zap=i=>{spots[i].hit=1}
  out.tick=t=>{const all=S.patches.some(p=>loud(h,p,t));lights.forEach(l=>l.color.set(all?'#5a2a26':'#3ddc84'))
   spots.forEach((s,i)=>{const on=loud(h,s.p,t),soon=!on&&loud(h,s.p,t+.45),f=Math.floor(t*22);s.map.offset.set((f*37%17)/17,(f*53%13)/13);s.map.repeat.set(.9,.9);s.hit*=.9;s.m.opacity=on?.88:soon&&f%4<2?.4:.07;s.rim.opacity=on?1:soon?.8:.4;s.rim.color.set(on||soon?'#ff5a3c':'#8b93a3');s.bits.visible=on;if(on){for(let k=0;k<12;k++){const a=k*2.4+f*1.7,d=(k*37%10)/10*s.p.r;s.bits.setMatrixAt(k,M.makeTranslation(s.p.x+Math.cos(a)*d,Y+.08+((k*13+f*7)%10)/10*(.5+s.hit),s.p.z+Math.sin(a)*d))}s.bits.instanceMatrix.needsUpdate=true}})
   bars.forEach(({b,m,i,k})=>{const on=loud(h,S.patches[i],t);b.scale.y=on?(1.5+Math.sin(t*31+i*2)*.42)*k:.12;m.color.set(on?'#ff5a3c':'#3ddc84')})}
  // Wireless mics as tall as cactuses, each with its own color of ring
  const mic=(x,z,H,c,n)=>{const g=group(x,0,z,0,()=>{rod(.34,H*.7,std('#1b2130',{roughness:.4}),0,H*.35,0,.26);rod(.36,.22,flat(c),0,H*.7,0,.36,false);const b=ball(.52,std('#aab4c4',{metalness:.55,roughness:.4}),0,H*.7+.5,0);b.scale.y=1.08;rod(.535,.1,std('#6b7688',{metalness:.6}),0,H*.7+.46,0)});toy(x,H*.6,z,1.1,fx=>{fx.note(n);fx.say(fx.pick(['One mic, one clear frequency.','Check one, two. All clear!','This one has a channel all to itself.']),'happy');shake(g,900,.08)})}
  mic(-14.4,-7.4,4.2,'#ff5a7a',0);mic(-11.6,-8,4.8,'#ffc02e',2);mic(-8.6,-7.6,4.4,'#3ddc84',4);mic(14.6,-8.2,4.6,'#4b9bff',6)
  // The old antenna
  {const g=group(-3.6,0,-8.4,.5,()=>{rod(.07,5.6,steel,0,2.8,0,.1);const b=box(3.4,.08,.08,steel,0,5.5,0);for(let i=0;i<7;i++)box(.05,.05,1.9-i*.2,steel,-1.5+i*.5,5.5,0);b.castShadow=true;for(const a of [0,2.1,4.2]){const l=rod(.04,2.4,steel,Math.cos(a)*.6,1,Math.sin(a)*.6);l.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*-.5)}})
   toy(-3.6,5,-8.4,1.6,fx=>{fx.shush();[0,2,4,3,2,0,2,1,0].forEach((n,i)=>setTimeout(()=>fx.note(n),260+i*230));fx.say('…and now, a very old cowboy song.','happy');play(2400,k=>{g.rotation.y=.5+Math.sin(k*Math.PI*2)*.5})})}
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  duck(toy,7.6,Y+.02,5.9,-1.6);tumbleweed(toy,-15,7,.7);lizard(toy,-20.6,-7.4)
  wiggler(toy,-22.6,5.4,5.2,[[1,.42,.34],[-1,.56,.3]],.3,['Its arms make good antennas.','Hi, tall friend!']);wiggler(toy,23.6,8.6,5.8,[[1,.4,.34],[-1,.55,.32]],.2,['Full bars out here.']);saguaro(10,-9.8,5,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(-6,11,4.6,[[1,.5,.3]])
  scrub(123,[[-17,-6.6,5,2,.6],[-3,8.6,9,8,1.4],[12,8.4,7,4,1.4],[20,-7.6,6,4,1.1],[-23,-1,5,1.4,3],[24.4,3.8,4,1,1.4]])
  const cues=[cueFlag(3.2,6,1),cueFlag(14.6,6.2,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>{cues.forEach(f=>f(0));spots.forEach(s=>s.hit=0)};out.reset();out.tick(0)
 },
 golden(h,toy,out){
  const Y=h.y,HUE=[WARM,COOL]
  embers([[0,'#6d62ad'],[.36,'#c67fa8'],[.62,'#ff8a72'],[.84,'#ff9c58'],[1,'#ffb45c']]);floor('#d9834f','#a4553a')
  ember([[52,-24,12,13,3,.22],[60,27,13,12,5,.26,1.3],[8,-34,10,11,6,.16,1.7],[-42,-22,13,12,2,.3],[-46,24,13,11,7,.32],[14,38,11,9,8,.2,1.5],[104,-46,20,17,4,.5],[108,50,18,15,1,.5]],'#f2a474')
  // The sun, right down the middle. It owns a pair of shades.
  {const sun=group(120,15.5,3,-Math.PI/2,()=>{const g=add(new T.PlaneGeometry(64,64),flat('#ffd98a',{alphaMap:soft,transparent:true,opacity:.75,depthWrite:false}),0,0,-.3,false);g.raycast=()=>{};add(new T.CircleGeometry(10,60),flat('#fff6d2'),0,0,0,false)});let shades;inside(sun,()=>{shades=group(0,12,.4,0,()=>{const k=flat('#1b1526');for(const s of [-1,1]){const m=add(new T.CircleGeometry(3.3,36,Math.PI,Math.PI),k,s*3.9,2.6,0,false);m.scale.y=1.15;add(new T.PlaneGeometry(1.7,.34),flat('#ffffff',{transparent:true,opacity:.5}),s*3.9-.9,1.5,.05,false).rotation.z=.6}add(new T.PlaneGeometry(14.8,.95),k,0,2.7,0,false)});shades.visible=false})
   toy(120,15.5,3,10,fx=>{fx.arpeggio();fx.say(fx.pick(['Now that’s golden hour.','Even the sun needs shades out here.','Too bright? Say no more.']),'happy');const on=!shades.visible;shades.visible=true;play(800,k=>{const e=1-(1-k)**3;shades.position.y=on?13-13*e:13*e;if(k===1&&!on)shades.visible=false})})
   out.clean=()=>{shades.visible=false}}
  course(h,0,out.edges,{rail:'#f7d9ba'});crags(PILLARS,Y)
  // The gates: bars of light between slim posts. Warm says 3200 K and cool says 5600 K.
  const dark=std('#20273a'),gates=h.tones.gates.map(g=>{const L=g.z2-g.z1,z=(g.z1+g.z2)/2,bar=flat(HUE[g.tone||0]),veil=flat(HUE[g.tone||0],{transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false}),wash=glow(3.4,L+1.2,HUE[g.tone||0],g.x,Y+.016,z,.5)
   for(const e of [g.z1+.08,g.z2-.08]){rod(.09,1.25,dark,g.x,Y+.62,e);ball(.13,bar,g.x,Y+1.3,e,false)}
   for(let i=0;i<4;i++){const m=box(.045,.045,L-.2,bar,g.x,Y+.16+i*.28,z,false);m.raycast=()=>{}}
   const v=add(new T.PlaneGeometry(L-.2,1.02),veil,g.x,Y+.58,z,false);v.rotation.y=Math.PI/2;v.raycast=wash.raycast=()=>{}
   return {g,bar,veil,wash,z,L}})
  for(const [t,k,x,z,c] of [['WARM','3200 K',-9,2.7,'#ffe3b8'],['COOL','5600 K',-9,-2.7,'#d9edff'],['COOL','5600 K',2.6,-3.1,'#d9edff']]){paint(t,x,z,2.6,c,Y+.013);paint(k,x+.85,z,2,c,Y+.013)}
  // The gate with a timer. A bar on the turf runs out, then the color swaps.
  const T0=gates[3],clock=flat(WARM),back=lay(new T.PlaneGeometry(.34,3.1),flat('#2c5a2f',{transparent:true,opacity:.7}),3.9,Y+.012,T0.z),run=lay(new T.PlaneGeometry(.24,3),clock,3.9,Y+.02,T0.z)
  out.tick=t=>{const e=T0.g.every,k=(t/e)%1,now=toneAt(T0.g,t),blink=k>.8&&Math.floor(t*9)%2,c=HUE[blink?1-now:now];T0.bar.color.set(c);T0.veil.color.set(c);T0.wash.material.color.set(c);clock.color.set(HUE[now]);run.scale.y=Math.max(.01,1-k)}
  // The cool light on the way: roll through it and the ball turns blue
  {const p=h.tones.pools[0];lay(new T.CircleGeometry(p.r,48),flat('#8fcbff',{transparent:true,opacity:.75}),p.x,Y+.011,p.z);lay(new T.RingGeometry(p.r-.06,p.r+.08,56),flat('#e8f5ff'),p.x,Y+.015,p.z);glow(5.4,5.4,COOL,p.x,Y+.018,p.z,.5)
   const L=6.6,b=add(new T.CylinderGeometry(.16,p.r,L,28,1,true),flat(COOL,{transparent:true,opacity:.15,blending:2,depthWrite:false}),p.x,Y+3,p.z-2.05,false);b.rotation.x=-.67;b.raycast=()=>{};rod(.07,6,dark,p.x,3,p.z-4.5);box(.6,.6,.8,dark,p.x,5.9,p.z-4.2)}
  arrows([[-3.6,1.4,-1.05],[-2.6,-.4,-1.05]],Y+.012,'#cfe8ff',.45)
  lamp(toy,20.6,-4.4,3.4,Math.PI-.2,WARM,['3200 K. Toasty.','Warm light. Like a campfire, but it’s plugged in.'],0);lamp(toy,20.6,4.8,3.4,Math.PI+.2,COOL,['5600 K. Crisp, like daylight.','Cool light. It just sounds relaxed.'],5)
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  truck(toy,-11,-9.4,.08);chair(-14.6,8.2,.5,'#e0457b');duck(toy,-17.6,Y+.02,-6.2,.9,{cool:true});tortoise(toy,9,-7.4,2.6);roadrunner(toy,[-6,8.4],[15,8.4])
  wiggler(toy,-21.4,-5.6,5.2,[[1,.42,.34],[-1,.56,.3]],.3,['It’s ready for its close-up.','Hi, tall friend!']);wiggler(toy,14.6,-9.4,5.8,[[1,.4,.34],[-1,.55,.32]],.2,['It looks good in warm light.']);saguaro(-8,11.4,5,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(25,9,5.4,[[1,.5,.3]])
  scrub(131,[[-18,7.6,5,2,1.3],[2,8.8,9,6,1],[4,-8,5,4,1],[18,9.4,6,4,1.4],[25,-9,6,4,2],[-23,2,5,1.4,3]])
  const cues=[cueFlag(-8.6,6.2,1),cueFlag(6.6,-6.1,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>{cues.forEach(f=>f(0));out.clean()};out.reset();out.tick(0)
 },
 lights(h,toy,out){
  const Y=h.y,HUES=['#ff4f9a','#ffb03a','#5cc2ff'],G=h.doors[0]
  embers([[0,'#33296f'],[.4,'#7a4a94'],[.66,'#d9668c'],[.86,'#ff9472'],[1,'#ffbf7d']],420);floor('#9c7480','#684a60')
  ember([[46,-22,12,14,3,.24],[54,22,12,12,5,.28,1.3],[-44,-22,13,12,2,.3],[-48,22,13,11,7,.32],[12,40,11,9,8,.24,1.5],[96,4,20,18,4,.55]],'#b9628a')
  course(h,0,out.edges,{rail:'#e8c4c0'})
  SPINES.forEach((p,i)=>prickly(toy,p,Y,5+i))
  // The canyon wall behind the green. Each cactus lights its own stretch of it.
  rocks([[-13,-15.6,5.6,6.2,3],[-4.6,-16.6,5.4,7.4,5],[4,-15.8,5.4,6.6,7],[12.4,-16.4,5.6,7.2,2]],{haze:'#b9628a',far:.06})
  const wash=[-12.4,-4.4,3.8].map((x,i)=>{const m=add(new T.PlaneGeometry(8.6,10.5),flat(HUES[i],{alphaMap:soft,transparent:true,opacity:0,blending:2,depthWrite:false}),x,2.6,-9.7,false),p=glow(8,4.6,HUES[i],x,.04,-9,0);m.raycast=p.raycast=()=>{};for(const s of [-1,1]){rod(.2,.3,std('#191c2a'),x+s*1.5,.15,-8.9,.24)}return k=>{m.material.opacity=k*.85;p.material.opacity=k*.7}})
  // Three cactuses in planters, each with small lights around its foot
  const lit=LAMPS.map((p,i)=>{const skin=std('#fff',{map:RIBS(),emissive:HUES[i],emissiveIntensity:0}),pot=std('#8c4a3f',{roughness:.9}),lens=flat('#4a3a4a'),halo=glow(6.4,6.4,HUES[i],p.x,Y+.018,p.z,0),rim=flat('#fff4e8')
   lay(new T.RingGeometry(1.04,1.2,52),rim,p.x,Y+.014,p.z);rod(.92,.26,pot,p.x,Y+.13,p.z);rod(.8,.03,matte('#5d3240'),p.x,Y+.27,p.z,.8,false)
   const c=group(p.x,Y+.1,p.z,0,()=>saguaro(0,0,2.3,i===1?[[1,.5,.3]]:[[1,.45,.36],[-1,.58,.28]],i*.9,skin))
   many(new T.CylinderGeometry(.1,.13,.16,14),std('#191c2a'),[0,1,2,3].map(k=>[p.x+Math.cos(k*1.571+.78)*.66,Y+.34,p.z+Math.sin(k*1.571+.78)*.66]));many(new T.CylinderGeometry(.075,.075,.02,14),lens,[0,1,2,3].map(k=>[p.x+Math.cos(k*1.571+.78)*.66,Y+.43,p.z+Math.sin(k*1.571+.78)*.66])).castShadow=false
   toy(p.x,Y+1.5,p.z,.9,fx=>{if(i===1){[0,2,4,2,4,5].forEach((n,k)=>setTimeout(()=>fx.note(n),k*70));fx.say(fx.pick(['Hee hee! That one’s ticklish.','Stop it! It’s trying to stand still.']),'giggle');play(1300,k=>{c.rotation.z=Math.sin(k*46)*.09*(1-k);c.scale.y=1+Math.sin(k*30)*.05*(1-k)})}else{fx.rustle();fx.say(fx.pick(['Use the ball! It likes a proper bump.','Ow. Still prickly.']),'watch');shake(c,800,.1)}})
   return {c,set:k=>{skin.emissiveIntensity=k*.62;halo.material.opacity=k*.95;lens.color.set(k>.4?'#ffffff':'#4a3a4a');rim.color.set(k>.4?HUES[i]:'#fff4e8');wash[i](k)}}})
  // The gate, with a lamp for each cactus. It sinks once all three are lit.
  const red=std('#8a3550',{roughness:.6});for(const z of [G.z-G.half-.16,G.z+G.half+.16])box(.36,1.3,.32,std('#20273a'),G.x,Y+.5,z)
  const eyes=HUES.map((_,i)=>{const m=flat('#4a2a3a');for(const s of [-1,1]){const r=rod(.17,.04,m,G.x+s*.17,Y+.86,G.z-G.half-.16+(i-1)*0,.17,false);r.rotation.z=Math.PI/2;r.position.y=Y+.42+i*.36}return m});box(.3,1.4,.44,std('#20273a'),G.x,Y+.75,G.z-G.half-.16)
  const gate=group(G.x,Y,G.z,0,()=>{box(.14,.8,G.half*2,red,0,.4,0,false);for(let i=0;i<9;i++)box(.17,.8,.1,std('#ffcf9e'),0,.4,-2.4+i*.6,false)})
  const post=std('#4a2a3a'),poles=[[-18.4,8.2],[-10,8.6],[-1.6,8.4],[6.4,8.8],[14,7.4]],S=strings([poles.map(([x,z])=>[x,3.2,z])]);many(new T.CylinderGeometry(.055,.065,3.3,10),post,poles.map(([x,z])=>[x,1.65,z]))
  // Beyond the gate: a small stage that wakes up last
  const board=flat('#fff'),off=texture(1024,512,(g,W,H)=>{g.fillStyle='#161022';g.fillRect(0,0,W,H);g.fillStyle='#ff5a3c';g.beginPath();g.arc(W-50,H-46,10,0,7);g.fill()}),on=texture(1024,512,(g,W,H)=>{HUES.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*W/3,0,W/3+1,H)});g.fillStyle='#ffffff';g.font='800 118px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('ALL LIT UP',W/2,H/2+42)})
  board.map=off;group(23,0,0,-Math.PI/2,()=>{for(const s of [-1,1])tower(s*3.5,-.3,5.4);truss(-3.5,3.5,5.3,-.3,-.3);box(6.2,3.2,.3,std('#141020'),0,3.3,-.18);add(new T.PlaneGeometry(6,3),board,0,3.3,0,false)});toy(22.8,3.3,0,2,fx=>{fx.blip();fx.say(board.map===on?'Three lights, one wall. Lovely.':'It’s waiting for all three cactuses.','watch')})
  const C=barrel(h.posts[3],Y);out.bump=p=>{const i=h.posts.indexOf(p);shake(i<3?lit[i].c:C,700,.12);return false}
  const k=[0,0,0];let want=0,sunk=0,last=0
  out.press=i=>{want|=1<<i;eyes[i].color.set(HUES[i]);if(want===7)board.map=on}
  out.tick=(t,b)=>{let busy=false;const dt=1/60;for(let i=0;i<3;i++)if(want>>i&1&&k[i]<1){k[i]=calm.matches?1:Math.min(1,k[i]+dt*1.3);lit[i].set(k[i]<.3?(Math.floor(k[i]*46)%3?.15:.9):k[i]);busy=true}
   if((b.open&G.need)===G.need&&sunk<1){sunk=calm.matches?1:Math.min(1,sunk+dt*1.6);gate.position.y=Y-sunk*.95;gate.visible=sunk<1;S(sunk);busy=true}out.busy=busy}
  duck(toy,13.6,Y+.02,6.2,-2.2);tumbleweed(toy,-20.6,5.6,.6);lizard(toy,-20.4,-6)
  wiggler(toy,-22,-1.4,4.6,[[1,.42,.34],[-1,.56,.3]],.3,['It wants a light too.','Hi, tall friend!']);saguaro(17.4,-9.2,5.2,[[1,.4,.34],[-1,.55,.32]],.2);saguaro(-6,12.4,4.8,[[-1,.45,.34],[1,.6,.26]],.5);saguaro(24,9,5.4,[[1,.5,.3]])
  scrub(137,[[-16,9.8,6,2,1.4],[3,10.2,8,4,1],[17,-7,4,3,.8],[19,8.6,5,4,1.4],[-23,3,4,1.4,3]])
  const cues=[cueFlag(-3.4,8,1),cueFlag(9.6,6.8,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)))
  out.reset=()=>{want=sunk=0;S(.25);board.map=off;gate.position.y=Y;gate.visible=true;for(let i=0;i<3;i++){k[i]=0;lit[i].set(0);eyes[i].color.set('#4a2a3a')}cues.forEach(f=>f(0));out.busy=false}
  out.sunk=()=>{board.map=on};out.reset()
 },
 canyon(h,toy,out){
  const Y=h.y
  embers([[0,'#120d33'],[.4,'#2c1d58'],[.7,'#6b3168'],[.9,'#b04a63'],[1,'#d9685c']],800);floor('#5a3348','#3c2138')
  ember([[70,-28,13,16,3,.3],[74,24,14,13,5,.34,1.3],[-52,30,13,11,7,.3],[30,46,12,10,8,.3,1.5]],'#7a3a60')
  // Tall walls behind, low rocks in front, so the green sits at the bottom of a slot
  rocks([[-19,-13.4,5.4,9.5,3],[-10,-14.6,5.6,11,5],[-.6,-13.8,5.4,10,7],[8.8,-14.8,5.6,11.6,2],[18.4,-13.6,5.4,9.6,6],[29.6,-9,6,10,4],[31,3,5.4,8,9],[29,13.6,6,9,5],[-31,-7,6,9,8],[-31,8,6,7,1]],{haze:'#4a2c5c',far:.12})
  rocks([[-16,12.6,3.6,1.7,4],[-7,13.4,4,1.5,8],[3,12.9,3.8,1.8,6],[13,13.3,4,1.5,3]],{haze:'#4a2c5c',far:.12})
  course(h,0,out.edges,{rail:'#a78aa8'})
  const walls=crags(SLOTS,Y)
  // Darkness: a cover over the green with a round window in it. The window follows the spotlight.
  const W=22,mask=texture(512,512,(g,w)=>{g.fillStyle='#ececec';g.fillRect(0,0,w,w);const r=BEAM.r/W*w,k=g.createRadialGradient(w/2,w/2,r*.72,w/2,w/2,r*1.12);k.addColorStop(0,'#000');k.addColorStop(1,'#ececec');g.fillStyle=k;g.beginPath();g.arc(w/2,w/2,r*1.13,0,7);g.fill()});mask.wrapS=mask.wrapT=1001;mask.repeat.set(1/W,1/W)
  {const g=new T.ShapeGeometry(new T.Shape(h.course[0].pts.map(p=>new T.Vector2(p[0],-p[1])))),m=lay(g,flat('#160c26',{alphaMap:mask,transparent:true,depthWrite:false}),0,Y+.013,0);m.renderOrder=-2;m.raycast=()=>{}}
  const edge=lay(new T.RingGeometry(BEAM.r-.07,BEAM.r+.03,72),flat('#ffe9b0',{transparent:true,opacity:.5,depthWrite:false}),0,Y+.015,0),pool=glow(BEAM.r*2.5,BEAM.r*2.5,'#ffd98a',0,Y+.017,0,.42),mine=glow(7.4,7.4,'#5f9a5a',0,Y+.018,0,.85);for(const m of [edge,pool,mine])m.raycast=()=>{}
  glow(5,5,'#7fb0ff',h.cup[0],Y+.019,h.cup[1],.55).raycast=()=>{}
  // The follow spot, up on the canyon wall
  const from=[4,13.4,-13],head=group(...from,0,()=>{const m=rod(.42,1.5,std('#20273a'),0,0,0,.52);m.rotation.x=Math.PI/2;const l=add(new T.CircleGeometry(.44,28),flat('#fff6d8'),0,0,.77,false);const halo=add(new T.PlaneGeometry(4,4),flat('#ffe2a0',{alphaMap:soft,transparent:true,opacity:.8,blending:2,depthWrite:false}),0,0,.85,false);halo.raycast=()=>{}})
  tower(4,-13.2,12.6)
  const ray=new T.CylinderGeometry(.3,BEAM.r,1,40,1,true);ray.translate(0,-.5,0);ray.rotateX(-Math.PI/2);const shaft=add(ray,flat('#ffe2a0',{transparent:true,opacity:.1,blending:2,depthWrite:false}),...from,false);shaft.raycast=()=>{};shaft.frustumCulled=false
  toy(...from,1.6,fx=>{fx.whirr();fx.say(fx.pick(['The follow spot. It does the same loop every time.','That operator has done this loop a thousand times.']),'happy');play(900,k=>{shaft.material.opacity=.1+Math.sin(k*Math.PI)*.16})})
  const near=(d,r)=>Math.max(0,Math.min(1,(r-d)/(r*.3))),dim=new T.Color('#c8683f')
  out.tick=(t,b)=>{const [x,z]=beam(t);mask.offset.set(.5-x/W,.5+z/W);edge.position.x=pool.position.x=x;edge.position.z=pool.position.z=z;if(b){mine.position.x=b.x;mine.position.z=b.z}
   shaft.lookAt(x,Y,z);shaft.scale.set(1,1,Math.hypot(x-from[0],Y-from[1],z-from[2]));head.lookAt(x,Y,z)
   for(const w of walls){let top=0;for(let i=0;i<w.n;i++){const wz=w.at(i),k=Math.max(near(Math.hypot(w.x-x,wz-z),BEAM.r*1.08)*1.9,b?near(Math.hypot(w.x-b.x,wz-b.z),3.4)*1.25:0);top=Math.max(top,k);w.set(i,.045+k)}w.base.color.copy(dim).multiplyScalar(.045+top*.5)}}
  // Eyes in the dark. Most of them belong to an owl.
  const eyes=(x,y,z,s,turn,fn)=>{const lids=[],g=group(x,y,z,turn,()=>{for(const a of [-1,1]){lids.push(add(new T.CircleGeometry(s,24),flat('#ffd23c'),a*s*1.25,0,0,false));lids.push(add(new T.CircleGeometry(s*.5,20),flat('#160c26'),a*s*1.25,0,.02,false))}});toy(x,y,z,.9,fx=>{fn(fx,g);play(700,k=>{const v=Math.abs(Math.cos(k*Math.PI*2));lids.forEach(l=>l.scale.y=Math.max(.06,v))})})}
  const owl=(fx,g)=>{fx.note(0);setTimeout(()=>fx.note(0),260);setTimeout(()=>fx.note(1),420);fx.say(fx.pick(['Hoo’s there? An owl. Obviously.','Hoo! Hoo turned off the lights?','The owl can see all the walls. Not fair.']),'happy');play(900,k=>{g.rotation.z=Math.sin(k*Math.PI*2)*.35})}
  eyes(-13.8,4,-8.2,.3,.1,owl);eyes(.8,3.2,-7.8,.26,0,owl);eyes(15,4.4,-8.4,.32,-.15,owl)
  eyes(-7,.62,8,.1,.2,fx=>{fx.honk();fx.say('That’s not an owl. That’s the duck.','giggle')});duck(toy,-7,.02,7.9,1.3)
  lamp(toy,-22.4,-5,3.2,.35,'#ffe2a0',['Front light. Now I can see your face.','Light from the front shows the face.'],2);lamp(toy,-18.4,8.4,3.2,1.9,'#8fb8ff',['Side light. Very dramatic.','Light from the side adds shape.'],5)
  scrub(143,[[-13,8.4,7,2,1],[6,8.2,8,2,1],[20,8.6,4,2,1.4],[23.6,-3,2,2,3]]);saguaro(23.6,7.6,4.6,[[1,.45,.34],[-1,.55,.3]],.3);saguaro(-24.6,2.4,4.4,[[1,.5,.3]])
  const cues=[cueFlag(-7.8,6.8,1),cueFlag(1.4,-6.8,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>cues.forEach(f=>f(0));out.reset();out.tick(0,{x:h.tee[0],z:h.tee[1]})
 },
 standby(h,toy,out){
  const Y=h.y,dark=std('#141828'),RED='#ff4a5e',AMBER='#ffb52e',GREEN='#42e08a'
  starlight([[70,-32,13,15,3,.5,1.4],[74,30,13,13,5,.5],[150,0,26,17,9,.55,1.2],[14,-18,6,9,4,.14,1.5],[-20,-20,5,6,7,.14],[-56,30,12,10,2,.5]])
  foot(h);course(h,0,out.edges,{rail:'#cdb6c9'})
  const words=[['WAIT','#3a1526','#ff8a98'],['STAND BY','#4a3208','#ffd071'],['GO','#0c4a2a','#b9ffd6']].map(([s,a,b])=>texture(1024,256,(g,w,H)=>{g.fillStyle=a;g.fillRect(0,0,w,H);g.fillStyle=b;g.font='800 176px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(s,w/2,H*.74,w*.94)}))
  // Three padded gates that drop into the floor on their cue
  const gates=HATCH.map((g,i)=>{const lampMat=flat(RED),trim=flat(RED);let wall,face
   wall=group(g.x,Y,0,0,()=>{box(.3,.98,4.02,std('#2b3350',{roughness:.9}),0,.49,0);for(let k=0;k<4;k++)box(.36,.8,.9,std(k%2?'#39436a':'#323b60',{roughness:1}),0,.47,-1.5+k,false);box(.34,.07,4.04,trim,0,1,0,false);face=add(new T.PlaneGeometry(2.7,.675),flat('#fff',{map:words[0]}),-.2,.5,0,false);face.rotation.y=-Math.PI/2});wall.traverse(m=>m.castShadow=false)
   for(const s of [-1,1]){rod(.09,1.7,dark,g.x,.85,s*2.5);box(.34,.5,.34,dark,g.x,1.85,s*2.5);ball(.15,lampMat,g.x-.12,1.86,s*2.5,false)}
   const pool=glow(3.4,5,RED,g.x-1,Y+.02,0,.4);pool.raycast=()=>{}
   return (u,behind,p)=>{wall.visible=!behind;wall.position.y=Y-1.12*(1-u);const soon=p>g.from-1.6&&p<g.from,c=u<=.35?GREEN:soon?AMBER:RED;face.material.map=words[soon?1:0];lampMat.color.set(c);trim.color.set(c);pool.material.color.set(c)}})
  // The cue light over the last gate counts down to go. It steps aside once the ball is through.
  let sign,bar,halo;out.words=words;const over=group(1.4,0,0,0,()=>{for(const z of [-3.9,3.9])tower(0,z,5.9);truss(0,0,5.85,-3.9,3.9)
   box(.24,2,6.9,dark,-.1,4.5,0);sign=add(new T.PlaneGeometry(6.5,1.62),flat('#fff',{map:words[0]}),-.24,4.58,0,false);sign.rotation.y=-Math.PI/2
   bar=box(.05,.13,6.5,flat('#fff'),-.25,3.64,0,false)
   halo=air(add(new T.PlaneGeometry(13,6.4),flat(RED,{alphaMap:soft,transparent:true,opacity:.35,blending:2,depthWrite:false}),.1,4.5,0,false));halo.rotation.y=-Math.PI/2})
  let was=-1
  out.tick=(t,b)=>{over.visible=!b||b.x<1.2||b.x>12;const p=cuePhase(t),n=p<CUE.go-1.6?0:p<CUE.go?1:p<HATCH[2].to?2:0;gates.forEach((f,i)=>f(hatch(HATCH[i],t),!!b&&b.x>HATCH[i].x+1&&b.x<HATCH[i].x+5.5,p));const k=n===2?1-(p-CUE.go)/(HATCH[2].to-CUE.go):n===1||p<CUE.go?p/CUE.go:.02;bar.scale.z=Math.max(.02,k)
   if(n!==was){was=n;sign.material.map=words[n];const c=[RED,AMBER,GREEN][n];halo.material.color.set(c);bar.material.color.set(c)}}
  toy(1.2,4.5,0,2,fx=>{fx.blip();fx.say(fx.pick(['That’s the cue light. Amber means get ready. Green means go.','Nobody moves until it’s green. Not even the duck.']),'happy')})
  // The stage at the far end
  group(24,0,0,0,()=>{box(6,1,12,std('#161a2b'),1,.5,0);box(.05,.08,12,flat('#8fd0ff'),-2.03,.98,0,false);for(const z of [-6.2,6.2]){tower(-1,z,7.4);tower(3.4,z,7.4)}truss(-1,-1,7.3,-6.2,6.2);truss(3.4,3.4,7.3,-6.2,6.2);box(.3,4.1,7,std('#0b0e18'),3.2,3.7,0);const m=add(new T.PlaneGeometry(6.8,3.83),flat('#fff',{map:pic()}),3.02,3.7,0,false);m.rotation.y=-Math.PI/2;hung(-1,6.8,-7.2,7,.12);hung(-1,6.8,7.2,7,-.12)
   ;['#ff4f9a','#ffb03a','#6cc4ff','#b78bff','#7fe3a8'].forEach((c,i)=>beamTo([-1,7,-4+i*2],[-4.5,.2,-7+i*3.5],1.1,c,.2))})
  glow(24,30,'#b13d8f',23,.03,0,.5).raycast=()=>{}
  // The caller's desk
  const desk=group(-13.4,0,-7,0,()=>{box(1.1,.08,2.5,dark,0,.95,0);for(const z of [-1.1,1.1])box(.9,.92,.08,dark,0,.46,z);for(const [z,c] of [[-.55,'#6cc4ff'],[.4,'#ffb52e']]){const m=box(.06,.46,.74,dark,.2,1.25,z);const f=add(new T.PlaneGeometry(.66,.38),flat(c),-.0+.235,1.25,z,false);f.rotation.y=Math.PI/2;m.rotation.y=0}for(let i=0;i<5;i++)rod(.05,.05,flat([RED,AMBER,GREEN,AMBER,RED][i]),-.25,1.02,-.6+i*.3)})
  owl(toy,-14.2,.85,-7,.5,['Headset: “Stand by lights.” “Lights standing by.” “Lights… go!”','Headset: “Who has the snacks?” “Snacks standing by.”','Headset: “Has anyone seen the duck?” Silence. “It’s on stage, isn’t it.”','The owl calls every cue. Everyone waits for that one word.']);rod(.3,.85,dark,-14.2,.42,-7)
  // Case and cactus on the green, and a few friends
  const spiky=barrel(h.posts[0],Y),kit=group(h.posts[1].x,Y,h.posts[1].z,.3,()=>{box(.8,.62,.7,std('#1f74ee',{roughness:.5}),0,.42,0);for(const y of [.13,.71])box(.84,.05,.74,std('#d5dbe4',{metalness:.5,roughness:.35}),0,y,0,false);for(const a of [-.3,.3])for(const b of [-.25,.25])ball(.07,dark,a,.07,b,false)})
  out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake([spiky,kit][i],600,.14);return false}
  toy(h.posts[1].x,Y+.5,h.posts[1].z,.7,fx=>{fx.thump();fx.say('This case is full of spare batteries. And one sandwich.','giggle');shake(kit,700,.1)})
  duck(toy,-1.4,.02,-3.6,-1.2);tortoise(toy,4.4,6.4,2.4)
  uplit(toy,-8.6,-6.6,4.4,'#ff4f9a',.2,['It’s standing by. It’s always standing by.']);uplit(toy,8.4,-7.4,5.2,'#6cc4ff',.4,['Very good at not moving until the cue.']);uplit(toy,-18,6.8,4,'#ffb03a',.1,['Psst. Wait for the green light.']);uplit(toy,12.6,8,4.2,'#7fe3a8',.2)
  bulbs([[-20,3,-6.2],[-12,3.2,-6.6],[-5,3.4,-5.4],[1.3,5.6,-4.1]]);bulbs([[-20,3,6],[-12,3.2,6.2],[-5,3.4,5.4],[1.3,5.6,4.1]]);for(const [x,z] of [[-20,-6.2],[-12,-6.6],[-20,6],[-12,6.2],[-5,-5.4],[-5,5.4]])rod(.05,3.1,std('#3a2430'),x,1.55,z)
  for(const [x,z,c] of [[-15,0,'#b78bff'],[8,2.6,'#ff4f9a'],[14.6,2.4,'#ffb03a'],[13,-3,'#6cc4ff']])glow(7,6,c,x,Y+.018,z,.4).raycast=()=>{}
  scrub(161,[[-3,6,9,3,1.6],[10,-9.6,8,6,1],[-22,-1,5,1,4]])
  const cues=[cueFlag(-5.4,3.4,1),cueFlag(4,-5.2,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>cues.forEach(f=>f(0));out.reset();out.tick(0)
 },
 imag(h,toy,out){
  const Y=h.y,dark=std('#141828'),steel=std('#d5dbe4',{metalness:.5,roughness:.35})
  starlight([[74,-30,13,15,3,.5,1.4],[80,34,13,13,5,.5],[150,0,26,17,9,.55,1.2],[-60,-24,12,11,2,.5],[4,-24,7,8,8,.2,2],[-16,-22,5,6,4,.2]])
  foot(h);course(h,0,out.edges,{rail:'#cdb6c9'})
  // The mesa the hole runs behind: a banded block of rock with the screen on its front
  {const [x1,z1,x2,z2]=BUTTE,q=rand(21),ring=[],N=[14,7,14,7],C=[[x1,z1],[x2,z1],[x2,z2],[x1,z2]];C.forEach((c,i)=>{const d=C[(i+1)%4];for(let k=0;k<N[i];k++)ring.push([c[0]+(d[0]-c[0])*k/N[i],c[1]+(d[1]-c[1])*k/N[i],q(.0,1)])});ring.push(ring[0])
   const cx=(x1+x2)/2,cz=(z1+z2)/2,rows=[[0,0],[1.2,.12],[1.3,.3],[2.9,.34],[3,.16],[4.6,.3],[4.75,.5],[6.6,.5],[6.75,.34],[8.1,.6],[8.4,1],[8.45,9]].map(([y,k])=>ring.map(([x,z,b])=>{const f=k>5?0:1,s=k+b*.32;return [f?x+Math.sign(cx-x)*Math.min(s,Math.abs(cx-x)):cx,y,f?z+Math.sign(cz-z)*Math.min(s,Math.abs(cz-z)):cz]}))
   add(shell(rows,(y,j,i)=>new T.Color(j>8?'#d98a58':STRATA[(j*3+2)%7]).lerp(new T.Color('#7a5a9c'),.42).multiplyScalar(.9+(i*7%5)*.04)),stone(),0,0,0,false)}
  // The giant screen and the camera that feeds it
  const S=SCREEN,shape0=S.w/S.h,pw=864,ph=Math.round(pw/shape0),lag=130,made=()=>{const c=document.createElement('canvas');c.width=pw;c.height=ph;return c},shown=made(),pen=shown.getContext('2d'),tape=Array.from({length:8},()=>({c:made(),t:-1}))
  const map=new T.CanvasTexture(shown);map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=1006
  pen.fillStyle='#10162c';pen.fillRect(0,0,pw,ph)
  box(S.w+.5,S.h+.5,.5,dark,S.x,S.y,S.z-.27);add(new T.PlaneGeometry(S.w,S.h),flat('#fff',{map}),S.x,S.y,S.z,false)
  for(const s of [-1,1]){tower(S.x+s*(S.w/2+.6),S.z-.1,S.y+S.h/2+.5)}truss(S.x-S.w/2-.6,S.x+S.w/2+.6,S.y+S.h/2+.55,S.z-.1,S.z-.1)
  {const m=air(add(new T.PlaneGeometry(S.w*1.9,S.h*1.9),flat('#5a7fff',{alphaMap:soft,transparent:true,opacity:.28,blending:2,depthWrite:false}),S.x,S.y,S.z-.4,false));m.renderOrder=-1}
  const cam=new T.PerspectiveCamera(50,shape0,.5,60),HIGH=8.5;cam.up.set(0,0,-1);let cx=-4,cz=-5.15,zoom=1,tight=0,at=0,n=0,last=0
  const aimCam=()=>{cam.position.set(cx,HIGH*zoom+Y,cz);cam.lookAt(cx,0,cz);cam.updateMatrixWorld()};aimCam()
  const v=new T.Vector3()
  out.feed={camera:cam,
   spot(p){v.copy(p).project(cam);p.set(S.x+v.x*S.w/2,S.y+v.y*S.h/2,S.z)}, // where something on the green shows up on the screen
   draw(r,scene,W,H,on,now,b){
    const dt=Math.min(.1,(now-last)/1000);last=now;if(!on&&++n%12)return
    // Follow the ball when it is behind the mesa. Otherwise pan slowly along the green.
    const tx=on||tight?Math.min(9,Math.max(-5,b.x+(tight?0:3.6))):1.5+Math.sin(now/3400)*6.5,tz=tight?b.z:-5.15,k=on&&!tight?1-Math.exp(-dt*5):on||tight?.4:.3
    cx+=(tx-cx)*k;cz+=(tz-cz)*k;zoom=(W<H?.86:1)*(1-.6*tight);aimCam()
    const ratio=r.getPixelRatio(),fw=Math.floor(Math.min(W,H*shape0,pw/ratio)),fh=Math.floor(fw/shape0),src=r.domElement
    r.setViewport(0,0,fw,fh);r.setScissor(0,0,fw,fh);r.setScissorTest(true);r.render(scene,cam);r.setScissorTest(false);r.setViewport(0,0,W,H)
    // Keep the last few pictures, and show the one from a moment ago
    const f=tape[at=(at+1)%tape.length];f.c.getContext('2d').drawImage(src,0,src.height-fh*ratio,fw*ratio,fh*ratio,0,0,pw,ph);f.t=now
    let best=f;if(on)for(const g of tape)if(g.t>0&&now-g.t>=lag&&(best===f||g.t>best.t)&&now-g.t<600)best=g
    pen.drawImage(best.c,0,0);pen.fillStyle='#e0304a';pen.beginPath();pen.roundRect(22,20,132,46,10);pen.fill();pen.fillStyle='#fff';pen.beginPath();pen.arc(46,43,8,0,7);pen.fill();pen.font='800 28px Inter,Arial,sans-serif';pen.fillText('LIVE',64,53);map.needsUpdate=true
   }}
  // The camera runs along a wire over the green
  for(const x of [-21,19]){tower(x,-5,11.2)}rod(.02,40,steel,-1,11,-5).rotation.z=Math.PI/2
  const dolly=group(0,10.7,-5,0,()=>{box(.9,.16,.5,dark,0,.12,0);box(.5,.4,.46,std('#20273a'),0,-.2,0);const l=rod(.17,.3,dark,0,-.5,0);ball(.05,flat('#ff4a5e'),.28,-.05,.24,false);l.castShadow=false})
  // Camera track: a smooth lane right along the back
  panel([[-16,-7.2],[TRACK[1],-7.2],[TRACK[1],TRACK[3]],[TRACK[0],TRACK[3]],[TRACK[0],-5.8]],[TRACK[0],-7.2,TRACK[1],TRACK[3]],texture(128,1024,(g,w,H)=>{g.fillStyle='#8fa2c4';g.fillRect(0,0,w,H);g.fillStyle='#e6eefc';for(const x of [26,94])g.fillRect(x,0,8,H);g.fillStyle='#5f7196';for(let y=0;y<H;y+=36)g.fillRect(14,y,100,9)}),Y+.012)
  {const [x1,z1,x2,z2]=BUMPER,L=Math.hypot(x2-x1,z2-z1),b=box(L,.46,.3,std('#ff8a3c',{roughness:.5,emissive:'#ff6a1c',emissiveIntensity:.35}),(x1+x2)/2,Y+.25,(z1+z2)/2);b.rotation.y=-Math.atan2(z2-z1,x2-x1)
   toy(-17.2,Y+.4,-6,.8,fx=>{fx.blip();fx.say('Boing! That bumper is extra springy.','happy');play(500,k=>{b.scale.y=1+Math.abs(wobble(k,2))*.4})})}
  // Flight cases as walls, with pale lids so they read well on camera
  for(const [x1,z1,x2,z2] of BEHIND){const L=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1);box(L,.85,.7,std('#2b3a66',{roughness:.6}),(x1+x2)/2,Y+.42,(z1+z2)/2).rotation.y=a;box(L+.04,.07,.74,std('#ffd9a0',{roughness:.6}),(x1+x2)/2,Y+.87,(z1+z2)/2).rotation.y=a}
  // Work lights behind the mesa, so the camera has something to see
  for(const [x,c] of [[-5,'#ffd9a0'],[1.4,'#ffd9a0'],[7.6,'#ffd9a0']])glow(9,7,c,x,Y+.02,-5,.55).raycast=()=>{}
  for(const x of [-4,2.6,8.4]){rod(.05,2.4,dark,x,1.2,-7.9);const l=box(.7,.36,.2,dark,x,2.4,-7.8);l.rotation.x=.6;const f=add(new T.PlaneGeometry(.6,.28),flat('#fff2cf'),x,2.36,-7.67,false);f.rotation.x=.6}
  // The operator, at the desk in front of the screen
  const op=owl(toy,4.6,.5,7.9,2.5,['Camera one, going in for the close-up!','Zooming in on you. Smile!','And… got it. Lovely putting face.']);rod(.34,.5,dark,4.6,.25,7.9)
  {const t=toy;t(4.6,1.1,7.9,.9,fx=>{fx.whirr();fx.note(1);fx.say(fx.pick(['Zooming in on you. Smile!','Camera one, going in for the close-up!','Got it. Lovely putting face.']),'happy');play(2600,k=>{tight=k<.2?k/.2:k>.8?(1-k)/.2:1;if(k>=1)tight=0;op.rotation.z=wobble(k,3)*.1})})}
  group(3.7,0,7.3,2.5,()=>{for(const a of [0,2.1,4.2]){const l=rod(.03,1.1,steel,Math.cos(a)*.24,.52,Math.sin(a)*.24);l.rotation.set(Math.sin(a)*.42,0,-Math.cos(a)*-.42)}box(.62,.34,.3,dark,0,1.15,0);const l=rod(.11,.3,dark,.44,1.15,0);l.rotation.z=Math.PI/2})
  toy(S.x,S.y,S.z,2.2,fx=>{fx.blip();fx.say(fx.pick(['The picture is a tiny bit late. Watch the ball, then the screen.','That’s you up there! Well, that’s your ball.']),'happy')})
  const C=h.posts.map(p=>barrel(p,Y));out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(C[i],600,.16);return false}
  duck(toy,-.6,8.5,3,1.4,{cool:true});lizard(toy,-9.6,6.6)
  uplit(toy,-14,-10,4.8,'#ff4f9a',.2,['It wants to be on the big screen too.']);uplit(toy,-13.6,6.8,4,'#6cc4ff',.2,['Which way is the camera?']);uplit(toy,18.8,-.4,4.4,'#ffb03a',.4,['It photobombs every single shot.']);uplit(toy,12.6,7.8,3.8,'#7fe3a8',.1)
  for(const [x,z,c] of [[-14.6,1,'#b78bff'],[13,3,'#ffb03a'],[13,-4.6,'#6cc4ff']])glow(7,6,c,x,Y+.018,z,.45).raycast=()=>{}
  scrub(171,[[-19.6,7,5,3,1.4],[16,8,6,3,1.4],[21.6,3,5,1.4,4]])
  const cues=[cueFlag(-8.6,-8.2,1),cueFlag(15.9,-8.1,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>{cues.forEach(f=>f(0));tight=0};out.reset()
  out.tick=()=>{dolly.position.x=cx;dolly.position.z=-5}
 },
 headliner(h,toy,out){
  const Y=h.y,top=Y+DECK,dark=std('#141828')
  starlight([[70,-34,13,15,3,.5,1.4],[76,36,13,13,5,.5],[150,0,26,14,9,.55,1.2],[-58,-26,12,11,2,.5],[-54,30,12,9,7,.5],[-2,-22,6,6.5,8,.16,2]])
  foot({...h,course:[h.course[0]]});course(h,0,out.edges,{rail:'#cdb6c9'})
  // The stage: its floor is one big stage plot, seen from the audience
  box(13.2,top-.01,10,std('#161a2b'),12.2,(top-.01)/2,-.2,true)
  panel(h.course[2].pts,[5.6,-5.2,18.8,4.8],texture(1000,1320,(g,w,H)=>{const p=(x,z)=>[(z+5.2)*100,(18.8-x)*100],k=g.createLinearGradient(0,H,0,0);k.addColorStop(0,'#27408f');k.addColorStop(1,'#1b2a63');g.fillStyle=k;g.fillRect(0,0,w,H);g.strokeStyle='#ffffff10';g.lineWidth=3;for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,i*100);g.lineTo(w,i*100);g.stroke()}
   g.textAlign='center';g.lineWidth=6;const word=(s,x,z,n=40,c='#c9dcff',r=0)=>{g.save();g.translate(...p(x,z));g.rotate(r);g.fillStyle=c;g.font=`800 ${n}px Inter,Arial,sans-serif`;g.fillText(s,0,n*.36);g.restore()}
   word('UPSTAGE',18.1,-.2,44,'#8fb0f0');word('DOWNSTAGE',6.3,-1.8,44,'#8fb0f0');word('STAGE RIGHT',11.6,-4.75,40,'#8fb0f0',-Math.PI/2);word('STAGE LEFT',11.6,4.3,40,'#8fb0f0',Math.PI/2)
   g.strokeStyle='#c9dcff';const ring=(x,z,r,s)=>{g.setLineDash([16,12]);g.beginPath();g.arc(...p(x,z),r*100,0,7);g.stroke();g.setLineDash([]);if(s)word(s,x,z,34)};ring(16.6,2.6,1.1,'DRUMS');ring(16.7,-3.6,.9,'KEYS');word('MON 1',10.1,.9,30);word('MON 2',12,-3.4,30)
   g.strokeStyle='#ffd45c';g.lineWidth=12;const [cx,cy]=p(14.8,-1.2);for(const s of [-1,1]){g.beginPath();g.moveTo(cx-105,cy-s*105);g.lineTo(cx+105,cy+s*105);g.stroke()}word('VOX',13.4,-1.2,40,'#ffd45c')}),top).material.roughness=.9
  box(.1,.07,6.8,flat('#8fd0ff'),5.56,top-.05,-1.8,false)
  // Ramps, the red carpet and the photo pit
  ramp(h,{x1:.6,x2:5.6,z:3.2,half:1.6,high:DECK},'#1f74ee','#ffffff');ramp(h,KICKER,'#ffc02e','#0b1e3a')
  {const [x1,x2,z1,z2]=CARPET,m=lay(new T.PlaneGeometry(KICKER.x1-x1,z2-z1),std('#d6284a',{roughness:.45}),(x1+KICKER.x1)/2,Y+.012,(z1+z2)/2);m.receiveShadow=true;for(const z of [z1+.08,z2-.08])lay(new T.PlaneGeometry(KICKER.x1-x1,.08),flat('#ffd45c'),(x1+KICKER.x1)/2,Y+.016,z)}
  lay(new T.PlaneGeometry(2.4,6.8),std('#0b0e1c',{roughness:.8}),4.4,.03,-1.8).receiveShadow=true
  const flash=(x,z)=>{const g=group(x,.03,z,2.7,()=>{const b=add(new T.CapsuleGeometry(.24,.3,5,12),matte('#5f9a56'),0,.4,0);box(.14,.26,.36,dark,.26,.5,0);b.castShadow=false}),f=air(add(new T.PlaneGeometry(2.6,2.6),flat('#ffffff',{alphaMap:soft,transparent:true,opacity:0,blending:2,depthWrite:false}),x,.7,z,false));f.rotation.y=-Math.PI/2;toy(x,.55,z,.55,fx=>{fx.blip();fx.say(fx.pick(['Flash! Chin up. Lovely.','The photo pit. Please don’t putt in the photo pit.']),'giggle');play(420,k=>{f.material.opacity=Math.abs(Math.sin(k*Math.PI*2))*(1-k)})});return g};flash(4.3,-4.4);flash(4.2,.7)
  // Towers, roof and screen
  for(const z of [-6.6,6.2]){tower(7,z,8.6);tower(20.4,z,8.6);truss(7,20.4,8.5,z,z)}truss(7,7,8.5,-6.6,6.2);truss(20.4,20.4,8.5,-6.6,6.2);hung(6.8,8,-7.7,8,.12);hung(6.8,8,7.3,8,-.12)
  const show=[false,true].map(on=>texture(1280,720,(g,w,H)=>{const {tile}=art(),k=g.createLinearGradient(0,0,w,H);k.addColorStop(0,'#0b5ae8');k.addColorStop(1,on?'#e0457b':'#0b5ae8');g.fillStyle=k;g.fillRect(0,0,w,H);if(on){g.globalAlpha=.2;g.fillStyle='#fff';for(let i=0;i<14;i++){g.beginPath();g.moveTo(w/2,H/2);g.arc(w/2,H/2,900,i*.4488,i*.4488+.2244);g.fill()}g.globalAlpha=1}g.drawImage(tile,w/2-140,on?60:120,280,280);g.fillStyle='#fff';g.font='800 128px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(on?'DRY RUN':'TONIGHT',w/2,on?500:560);if(on){g.font='700 58px Inter,Arial,sans-serif';g.fillText('Thank you, good night!',w/2,600)}}));out.show=show
  box(.3,5,8.6,std('#0b0e18'),20.6,5,-.2);const wall=add(new T.PlaneGeometry(8.4,4.72),flat('#fff',{map:show[0]}),20.42,5,-.2,false);wall.rotation.y=-Math.PI/2
  toy(20.4,5,-.2,2.4,fx=>{fx.arpeggio?.();fx.say(fx.pick(['Our name in lights!','Big screen, small ball. Perfect.']),'happy')})
  // Lights that build with every putt
  const hues=['#ff4f9a','#6cc4ff','#ffb03a','#b78bff','#7fe3a8','#ff4f9a','#6cc4ff','#ffb03a'],rigs=hues.map((c,i)=>{const z=-5.6+i*1.55,far=i%2?20.2:7,b=beamTo([far,8.1,z],[far+(i%2?-5:3.4)+Math.sin(i*2)*1.5,top,z+Math.sin(i*1.7)*2.4],1.05,c,0);box(.42,.46,.42,dark,far,8.05,z);const lens=ball(.15,flat('#3a3560'),far-.12,7.84,z,false),pool=glow(4.4,4,c,far+(i%2?-5:3.4)+Math.sin(i*2)*1.5,top+.02,z+Math.sin(i*1.7)*2.4,0);pool.raycast=()=>{};return {b,lens,pool,c,k:0,to:0}})
  const spotBeam=beamTo([7,8.2,-.2],[h.cup[0],top,h.cup[1]],1.7,'#fff0c4',.09),spotPool=glow(5,5,'#ffe9b0',h.cup[0],top+.022,h.cup[1],.6);spotPool.raycast=()=>{}
  const wash=glow(30,34,'#b13d8f',12,.03,0,.25);wash.raycast=()=>{}
  // The crowd on the green, and everyone else who came
  const fans=FANS.map((f,i)=>group(f[0],Y,f[1],0,()=>{const c=hues[i];add(new T.CapsuleGeometry(.34,.62,6,16),std('#fff',{map:RIBS(),roughness:.85,emissive:'#6fd08a',emissiveIntensity:.22}),0,.65,0);box(.1,.14,.52,dark,-.32,.88,0,false);for(const s of [-1,1]){const a=add(new T.CapsuleGeometry(.09,.26,4,10),std('#5f9a56',{emissive:'#6fd08a',emissiveIntensity:.2}),0,.86,s*.42);a.rotation.x=s*-.5}const g=add(new T.CapsuleGeometry(.05,.46,3,8),flat(c),0,1.32,.56,false);g.rotation.x=.25;glow(2.2,2.2,c,0,.02,0,.7).raycast=()=>{};air(lay(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({color:'#04101a',alphaMap:soft,transparent:true,opacity:.8,depthWrite:false}),.1,.03,.05))}));fans.forEach(f=>f.traverse(m=>m.castShadow=false))
  const seats=[],q=rand(181);for(let i=0;i<46;i++){const back=i%2,x=-19+Math.floor(i/2)*.98+q(-.2,.2);if(x<4)seats.push([x,back?-6.6-q(0,2.6):6.3+q(0,2.6),q(.8,1.15),q(-.3,.3)])}
  const wave=crowd(seats)
  out.tick=(t)=>{fans.forEach((g,i)=>{const [x,z]=h.movers[i].at(t);g.position.x=x;g.position.z=z;g.position.y=Y+Math.abs(Math.sin(t*3.4+i))*.1;g.rotation.x=Math.sin(t*3.4+i)*.07});if(!calm.matches)wave(t)
   for(const r of rigs){r.k+=(r.to-r.k)*.06;r.b.material.opacity=.17*r.k;r.pool.material.opacity=.5*r.k;r.lens.material.color.set('#3a3560').lerp(new T.Color(r.c),r.k)}wash.material.opacity+=(.25+.35*rigs.filter(r=>r.to).length/8-wash.material.opacity)*.06}
  out.build=n=>rigs.forEach((r,i)=>r.to=[3,4,1,6,0,7,2,5].indexOf(i)<n*1.4?1:0)
  out.light=(t,n=0)=>.92+Math.min(8,n)*.035
  out.sunk=()=>{out.build(9);wall.material.map=show[1]}
  // Two wedges, the monitors on the plot
  const wedges=h.posts.map((p,i)=>group(p.x,top,p.z,i?-.5:.5,()=>{const b=box(.7,.42,.62,std('#2a3048'),0,.23,0);b.rotation.z=.25;const f=add(new T.PlaneGeometry(.5,.3),flat(i?'#6cc4ff':'#ff4f9a'),-.37,.3,0,false);f.rotation.y=-Math.PI/2}))
  out.bump=p=>{const i=h.posts.indexOf(p);if(i>=0)shake(wedges[i],600,.16);return false}
  h.posts.forEach((p,i)=>toy(p.x,top+.3,p.z,.65,fx=>{fx.thump();fx.say(['That’s a wedge. It helps the singer hear the singer.','Monitor two wants “more me”. They always do.'][i],'happy');shake(wedges[i],600,.12)}))
  // Old friends
  duck(toy,18,top+.02,-4.2,2.6,{cool:true});tortoise(toy,-20.6,5.8,-.5);lizard(toy,1.6,6.4);owl(toy,7,8.75,6.2,3.6,['Hoo! Best seat in the house.','The owl is running the follow spot. Of course it is.'])
  uplit(toy,-15.2,-8.6,5,'#ff4f9a',.2,['It came for the encore.']);uplit(toy,-4,-10,5.4,'#6cc4ff',.3,['It’s been here since load in.']);uplit(toy,-9.4,9.6,4.4,'#ffb03a',.2,['Front row. Well, third row.']);uplit(toy,22.8,9.6,5,'#7fe3a8',.2)
  bulbs([[-22,4,-10.4],[-14,4.2,-10.6],[-7,4.2,-10.6],[0,4.4,-10.4],[6.8,6,-6.8]]);for(const x of [-22,-14,-7,0])rod(.05,4.3,std('#3a2430'),x,2.15,-10.5)
  toy(368,107,0,34,fx=>{fx.arpeggio?.();fx.say(fx.pick(['Look up! The stars drew our logo.','Two Us and a dot. The stars know good design.']),'happy')})
  for(const [x,z,c] of [[-16,.4,'#b78bff'],[-6,.4,'#ff4f9a'],[-.6,3.2,'#6cc4ff'],[-2,-2.6,'#ffb03a']])glow(6,5,c,x,Y+.02,z,.4).raycast=()=>{}
  scrub(191,[[-20,-9,5,3,1.4],[24,-8,5,2,3]])
  const cues=[cueFlag(-6.4,5.7,1),cueFlag(6,5.9,2)];out.flagUp=i=>play(700,t=>cues[i](t*t*(3-2*t)));out.reset=()=>{cues.forEach(f=>f(0));out.build(0);wall.material.map=show[0]};out.reset();out.tick(0)
 }
}
const buildHole=(h,scene)=>build(h,scene,DRAW[h.key])
return {loadArt,buildHole,LIGHTS}}

/* ==================== DRY-RUN/LINES: what the bear says on each hole ==================== */
FILES['dry-run/lines']=parts=>{'use strict'
// What the caddie says on each hole, and the fact shown after it. g is the game: g.ball, g.pick and g.onGreen.
const lit=b=>[0,1,2].filter(i=>b.open>>i&1).length
const talk=g=>({
 power:{
  hello:()=>g.pick(['Welcome to base camp! Light all three pads to open the last gate.','Sunrise, sun hat, let’s go. Three pads need waking up.']),
  hints(){
   const b=g.ball
   if(b.x>8)return ['Follow the dots to the cup.','The cable ramp and the gate both lead here. Now finish it.']
   if(b.x<-6)return b.open&1?['One good putt gets you through the arch.','Stop in the wide part, then turn.']:['Roll right over the first pad. Speed is fine.','Full pulls go a long way out here.']
   if(b.x>6)return b.z>0?null:['The gate needs all three pads.']
   if(b.open===7)return ['All three are lit. The gate’s wide open!']
   return [b.open&2?'The last pad is on the bridge.':'The next pad is around the generator.','Feeling brave? Bank off the generator and over the cable ramp.','Red dots mean the creek. That costs a stroke.']
  },
  press:()=>['First pad’s live! Good morning, lights.','Two down. I can smell the coffee maker.','That’s all the power on! The gate’s open.'][lit(g.ball)-1],
  hit:{
   generator:()=>g.pick(['Clang! Good thing it’s sturdy.','Off the generator!','Bonk. It’s still running.']),
   cactus:()=>g.pick(['Ouch. Prickly.','That cactus was here first.','Boing? Off a cactus?']),
   screen:()=>g.ball.open===6?'Gate’s shut. The first pad still needs you.':'Gate’s shut. It needs all three pads.'
  },
  flag:i=>['Cue flag one! You’ll never go back past here.','Cue flag two! The rest is just putting.'][i],
  lost:['Into the creek! That’s one extra stroke.','Dry creek, still a hazard. One extra stroke.','Poof! I’ll dust that off. One extra stroke.'],
  wet:'That line ends in the creek.',
  win:['Power’s on!','It’s in!','Good morning, desert!'],
  fact:'Too much gear on one circuit trips the breaker, so plan your power before the show.',link:['event-power','event power']
 },
 walk:{
  hello:()=>g.pick(['Hard hats on! Three routes cross this field. Survey flags mark the way.','Welcome to the site walk. Yellow is safe, blue is quick, pink is a squeeze.']),
  hints(){
   const b=g.ball
   if(b.x>6.4)return ['Follow the dots to the cup.','Mind the cactus on the way in.']
   if(b.x<-11)return ['One good putt gets you into the field.','Stop just inside, then pick your route.']
   if(b.x<-6.6&&Math.abs(b.z)<2.4)return ['Tap the button up top to look down each route.','Pink is tight. Blue passes the prickly pear. Yellow just takes longer.']
   return ['The gap in the far wall leads to the cup.','Red dots mean the prickly pear. That costs a stroke.','Ledges soak up some speed when you bump them.']
  },
  hit:{
   cactus:()=>g.pick(['Ouch. Prickly.','That one’s marked on the plan, too.','Boop. Sorry, cactus.']),
   ledge:()=>g.pick(['Off the ledge!','Solid rock. Very solid.','That ledge isn’t on the drawing.'])
  },
  flag:()=>'You’re through! The cup is just ahead.',
  lost:['Into the prickly pear! That’s one extra stroke.','Ooh, spiky. One extra stroke, and one very careful bear.','I’m not reaching in there twice. One extra stroke.'],
  wet:'That line ends in the prickly pear.',
  win:['Site approved!','It’s in!','Signed off!'],
  fact:'Walk the venue before show day, with your schedule in hand.',link:['venue-walkthrough','venue walkthrough']
 },
 run:{
  hello:()=>g.pick(['A long run today! The SDI lane goes all the way. The HDMI lane… doesn’t.','Get the signal from the camera to the monitor. It’s a long way!']),
  hints(){
   const b=g.ball
   if(b.x>11)return ['Follow the dots to the cup.','The monitor is waiting for its signal.']
   if(b.x>-1&&b.z<1.8)return ['Go around the cactus, then turn for the cup.','Two good putts from here.']
   if(b.x<-14)return ['The SDI lane is on the right. It’s longer, but safe.','Feeling brave? HDMI is straight ahead, with a jump at the end.']
   if(b.z<.1)return b.x<-8.2?['Roll up close to the ramp first.','You need a run-up, but not too long.']:['Full pull! The dots show where you’ll land.','Red dots mean you’ll fall short. Pull harder.']
   return ['Straight over the cable bridge. It has no rails!','Red dots mean the creek. That costs a stroke.']
  },
  jump:['Wheee!','Up, up, up…','Hold on to your hat!'],
  hit:{cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.','That’ll leave a mark.'])},
  flag:i=>['Over the creek! Cue flag one is yours.','Cue flag two! Now bring that signal home.'][i],
  lost:['Signal lost! That’s one extra stroke.','Into the creek! One extra stroke.','Came up short. One extra stroke.'],
  wet:'That line ends in the creek.',
  win:['We have a picture!','It’s in!','Signal received!'],
  fact:'For long cable runs, crews usually pick SDI over HDMI.',link:['hdmi-vs-sdi','HDMI and SDI']
 },
 array:{
  hello:()=>g.pick(['Welcome to the canyon! That curved wall is one giant speaker.','See the big bend? Speed keeps you high, and high is good.']),
  hints(){
   const b=g.ball
   if(b.x<-1.6&&b.z>1.2)return ['Follow the dots to the cup.','Nice and easy from here.']
   if(b.x<=7&&b.z>1)return b.z>5.1?['High lane! It runs right down to the cup.']:['You’re in the bowl. Give it enough to climb out.']
   if(b.x>7)return ['Keep going around the bend.','Balls roll down the bank, so aim a little high.']
   return b.x<1.6?['Roll up close to the bend first.','The closer you are, the better the ride.']:['Nearly a full pull rides the gold line.','A softer putt drops to the blue line.']
  },
  hit:{split:()=>g.pick(['Off the divider!','Right on the split.']),cactus:()=>g.pick(['Ouch. Prickly.','Boop. Sorry, cactus.'])},
  flag:()=>'What a ride! Halfway around.',
  win:['Loud and clear!','It’s in!','Full coverage!'],
  fact:'Main speakers cover most of the audience. Subwoofers play only the lowest notes.',link:['pa-system','PA system']
 },
 towers:{
  hello:()=>g.pick(['Three towers, one after another. Catch a sound wave and it pushes your ball!','Watch the rings. One, two, three. Time your putt with them.']),
  hints(){
   const b=g.ball
   if(b.x>16.9)return ['Around the corner to the cup.','Follow the dots to the cup.']
   if(b.x>4)return ['No rail on the right. Stay left of the tape.','Red dots mean the drop. That costs a stroke.']
   return ['The dots move as the waves do. Let go when you like the line.','No hurry. The waves come around every few seconds.','Catch all three waves in one putt and you’ll fly.']
  },
  push:n=>n===3?'All three! Perfect timing!':n===2?'Two waves!':g.pick(['Whoosh! Caught one.','Riding the sound!']),
  hit:{cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Cue flag one! Tower two is next.','Cue flag two! Watch the edge on the right.'][i],
  lost:['Over the edge! That’s one extra stroke.','That one went off the map. One extra stroke.','Long way down. One extra stroke.'],
  wet:'That line goes over the edge.',
  win:['Right on time!','It’s in!','Perfectly timed!'],
  fact:'Sound takes about 3 milliseconds to travel each meter, so far speakers are delayed to match.',link:['pa-system','PA system']
 },
 dibox:{
  hello:()=>g.pick(['Bumpy and noisy going in. Smooth and fast coming out.','That’s a giant DI box. Your ball is the signal!']),
  hints(){
   const b=g.ball
   if(b.x>14.4)return ['Follow the dots to the cup.','The mixer is listening. Sink it!']
   if(b.x>-6)return ['It’s slick after the box. A small pull goes a long way.','No rail on the left of the bend. Red dots mean the drop.']
   return b.x<-18.6?['See the yellow line? There’s a ledge along the back wall.','Bumps push the ball around, so a firm putt helps.']:['Aim for the gap in the blue box.','A firm putt rolls over the bumps.']
  },
  hit:{cactus:()=>g.pick(['Ouch. Prickly.','That one had some bite.'])},
  flag:i=>['Through the box! So much smoother.','Cue flag two! The mixer’s right there.'][i],
  lost:['Signal lost! That’s one extra stroke.','Too fast for the bend. One extra stroke.','Over the edge! One extra stroke.'],
  wet:'That line goes over the edge.',
  win:['Clean signal!','It’s in!','Not a hum to be heard!'],
  fact:'A DI box lets an instrument’s signal travel a long way to the mixer.',link:['di-box','DI box']
 },
 mirage:{
  hello:()=>g.pick(['Three cups, but only one is real. The sun knows which!','It’s hot out here. I’m seeing three cups. Are you?']),
  hints(){
   const b=g.ball
   if(b.x>13.5)return ['Nearly there.','Nice and easy from here.']
   if(b.x>5)return ['Wait for the sun. The fake cups fade.','Look closely. Real things cast shadows.','The big screen shows when the sun comes out.']
   return b.x<-8.6?['Go around the pool. Or… is it even wet?','The dots don’t turn red over that pool. Hmm.']:['Through the gap, and onto the last green.','Is that pool real? Watch it when the sun comes out.']
  },
  ghost:['That cup was a projection!','Right through it! That one wasn’t real.','Poof. Just light on the grass.'],
  hit:{cactus:()=>g.pick(['Ouch. Prickly. And real.','That cactus was no mirage.']),rock:()=>'Clonk! Very real rock.'},
  flag:()=>'Last green! Now, which cup is real?',
  win:['That’s the real one!','No tricks. It’s in!','You saw right through it!'],
  fact:'Daylight washes out a projector. A bright LED wall holds up much better.',link:['led-vs-projection','LED walls and projection']
 },
 lastrow:{
  hello:()=>g.pick(['Two screens, one dry riverbed. Give the ramp a good hard putt!','Jump day! Red dots mean you’ll come up short.']),
  hints(){
   const b=g.ball
   if(b.x>4.8)return ['Follow the dots to the cup.','Around the seats and home.']
   if(b.x<-7.6)return b.z<-2.2?['Line up straight on the arrows, then pull all the way back.','This is the big one. Nearly a full pull!']:['A strong putt clears the gap. The dots show where you’ll land.','See the steep metal ramp? That’s the big jump.']
   return b.z<3.4&&b.z>-.6?['The next ramp is on the right. Line up with it first.']:['Red dots mean you’ll fall short. Pull harder.','Good hard putt, straight up the ramp.']
  },
  jump:['Wheee!','Up, up, up…','Row A, coming through!'],
  hit:{seats:()=>g.pick(['Sorry! Is this seat taken?','Excuse me, coming through.']),cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Screen one! Next ramp’s on the right.','Screen two! Now for the cup.'][i],
  lost:['Into the riverbed! One extra stroke.','Came up short. One extra stroke.','Dry landing. One extra stroke.'],
  wet:'That line ends in the riverbed.',
  win:['Best seat in the house!','It’s in!','Even the last row saw that!'],
  fact:'Size the screen for the people in the last row.',link:['projection-screen-size','projection screen size']
 },
 billboard:{
  hello:()=>g.pick(['GO, BIG, WOW. Find your way between the letters!','Big letters ahead! Go around them, or right through the O.']),
  hints(){
   const b=g.ball
   if(b.x>12.6)return ['Follow the dots to the cup.','Home stretch. Nice and easy.']
   if(b.x>4.2)return ['Go around the O, or line up and putt right through it.','The gaps beside the O are wider.']
   if(b.x>-9.4)return ['Between the letters is the way through.','Try the gap between B and I.']
   return ['Between G and O is the easy way.','The O has a gap at both ends. Straight through is quicker!']
  },
  hit:{letter:()=>g.pick(['Bonk! Right off the letter.','Off the type!','That’s what I call a hard letter.']),cactus:()=>g.pick(['Ouch. Prickly.','That one had some bite.'])},
  flag:i=>['Past GO! Next up is BIG.','Last sign! WOW is right.'][i],
  win:['Short and clear!','It’s in!','Read it and cheer!'],
  fact:'Use few words in big type. If the back row can’t read it, cut it.',link:['slide-size','slide size']
 },
 windsock:{
  hello:()=>g.pick(['Hold on to your hat! Watch the windsock before you putt.','It’s breezy up here, and there’s no rail on the right.']),
  hints(){
   const b=g.ball
   if(b.x>3.8)return ['The wind blows toward the cup now. Ease off a little.','Follow the dots to the cup.']
   if(b.x>-8)return ['Sock down means calm. Sock up means wind.','In the wind, the dots bend around the corner.']
   return ['The dots sway with the wind. Let go when you like the line.','Wait for the sock to drop, or aim a little left.']
  },
  hit:{cone:()=>g.pick(['Bonk! Safety first.','Off the cone!'])},
  flag:i=>['Cue flag one! The corner is next.','Around the corner! Cup’s down there.'][i],
  lost:['Over the edge! One extra stroke.','Blown off the mesa! One extra stroke.','Long way down. One extra stroke.'],
  wet:'That line goes over the edge.',
  win:['What a breeze!','It’s in!','Blown away!'],
  fact:'An LED wall catches wind like a sail. Outdoor stages have wind limits, set by an engineer.'
 },
 devil:{
  hello:()=>g.pick(['Meet the whirlwind. It takes the same path every time.','Is that my spare hat in there?']),
  hints(){
   const b=g.ball
   if(b.x>8.6)return ['Follow the dots to the cup.','No whirlwinds from here. Just putt.']
   if(b.x>-.2)return ['Through the gap at the back, then on to the cup.','The whirlwind only picks up a rolling ball.']
   return ['Gold dashes go forward. Blue dashes come back.','The safe way is around the rock, on the right.','Roll into the whirlwind on the gold side for a free ride.']
  },
  lift:['Up you go! Next stop, the other side!','Free ride! Hold on!','Wheee! Over the rock!'],
  liftBack:['Oh no, wrong way!','It’s heading back! Hold tight.'],
  hit:{fin:()=>g.pick(['Clonk! Solid rock.','Off the rock!']),cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Past the first rock!','Past them both! Cup’s ahead.'][i],
  win:['Took it by storm!','It’s in!','Calm under pressure!'],
  fact:'Agree on the bad weather plan early, and write it into the run of show.',link:['run-of-show','run of show']
 },
 channel:{
  hello:()=>g.pick(['Hear that crackle? Dodge the static, or wait for quiet.','Watch the tower. When the light goes green, the ridge is clear.']),
  hints(){
   const b=g.ball
   if(b.x>13.6)return ['Follow the dots to the cup.','Loud and clear from here.']
   if(b.x>2.4)return ['One more patch. Wait for it, or go around.','No rail on the right again. Careful!']
   return ['Patches take turns. Then they all go quiet.','Green light means go. Straight down the middle!','Static only jolts a rolling ball. Take your time.']
  },
  zap:['Bzzt! Interference!','Kssshh! That was static.','Crackle! Didn’t catch that.'],
  hit:{cactus:()=>g.pick(['Ouch. Prickly.','That one had some bite.'])},
  flag:i=>['Clear of the big ones! One more patch.','Clear signal! Now the cup.'][i],
  lost:['Signal dropped! One extra stroke.','Off the ridge! One extra stroke.','Lost the signal. One extra stroke.'],
  wet:'That line goes off the ridge.',
  win:['Loud and clear!','It’s in!','Crystal clear!'],
  fact:'Every wireless mic needs its own clear frequency.',link:['microphone-choice','microphone choice']
 },
 golden:{
  hello:()=>g.pick(['Golden hour! Your ball glows warm, so aim for the warm gate.','Match your ball to the light. Warm goes through warm, cool goes through cool.']),
  hints(){
   const b=g.ball
   if(b.x>5.2)return ['Follow the dots to the cup.','All that light behind us. Just putt.']
   if(b.x<-6.4)return ['Your ball is warm. Warm gate, on the right.','Orange ball, orange gate.']
   return b.tone?['You’re cool now. Go through the cool gate.','Blue ball, blue gate. It’s on the left.']:['Roll through the blue light to turn cool.','The far gate swaps colors. Catch it on warm and go straight through!','Watch the bar on the grass. When it runs out, the gate swaps.']
  },
  tint:[['Warm again!','Back to orange.'],['Cool! Now you match the blue gate.','Ooh, blue suits you.']],
  hit:{light0:()=>g.pick(['Boing! Your ball is warm, and that gate is cool.','That one’s for cool balls only.']),light1:()=>g.pick(['Boing! Your ball is cool, and that gate is warm.','That one’s for warm balls only.']),fin:()=>g.pick(['Clonk! Solid rock.','Off the rock!']),cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Through the first gate! Now, blue or brave?','Past the lights! Cup’s ahead.'][i],
  win:['Pure gold!','It’s in!','Picture perfect!'],
  fact:'Light at 3200 K looks warmer than light at 5600 K.',link:['color-temperature','color temperature']
 },
 lights:{
  hello:()=>g.pick(['Three cactuses, three lights. Bump each one to switch it on.','It’s getting dark. Let’s light up some cactuses!']),
  hints(){
   const b=g.ball,n=lit(b)
   if(b.x>8.5)return ['Follow the dots to the cup.','Lights are on. Finish it off!']
   if(n===3)return ['All three are glowing. The gate’s open!']
   return [n?`${3-n} more to go. Bump the dark ${n===2?'one':'ones'}.`:'Hit the first cactus with a good firm putt.','Putt a bit past the cactus, so you’re sure to reach it.','A good bank can light two at once.','Stay out of the prickly pear. That costs a stroke.']
  },
  press:()=>['One’s lit! Look at that wall glow.','Two! It’s starting to look like a show.','All three! The gate’s open.'][lit(g.ball)-1],
  hit:{lamp:()=>g.pick(['That one’s already on.','Boing! Still glowing.']),cactus:()=>g.pick(['Ouch. Prickly.','No light in that one.']),screen:()=>'The gate needs all three lights.'},
  flag:i=>['Cue flag one! Halfway there.','Through the gate! Now the cup.'][i],
  lost:['Prickly pear! One extra stroke.','Ouch, ouch, ouch. One extra stroke.'],
  wet:'That line ends in the prickly pear.',
  win:['Glowing!','It’s in!','What a light show!'],
  fact:'Uplights shine up from the floor. Test the color on the real wall first.',link:['uplighting','uplighting']
 },
 canyon:{
  hello:()=>g.pick(['It’s dark in here. Watch the spotlight and remember where the walls are.','Shh. The spotlight shows the walls. Watch it go by once.']),
  hints(){
   const b=g.ball
   if(b.x>9)return ['No more walls. The flag’s right there.','Follow the dots to the cup.']
   return ['The dots only show where there’s light.','The spotlight makes the same loop every time. Take a good look.','Every wall has a wide way around one end.','There’s a small gap in the middle of each wall.','No drops in here. Only walls.']
  },
  hit:{fin:()=>g.pick(['Found a wall!','Bonk. There it is.','Off the rock! Now you know.'])},
  flag:i=>['Past the first wall!','Two walls down, one to go.'][i],
  win:['A shot in the dark!','It’s in!','You could do that with your eyes shut!'],
  fact:'Front light shows the face. Side light adds shape.',link:['stage-lighting','stage lighting']
 },
 standby:{
  hello:()=>g.pick(['Three gates, one cue. Stand by at the first one and wait for green.','Showtime! Watch the sign. Amber means stand by. Green means go.']),
  hints(){
   const b=g.ball
   if(b.x>2.2)return ['Follow the dots to the cup.','All gates behind you. Bring it home.']
   if(b.x<-11.6)return ['Roll up close to the first gate, then stop.','No rush. The gates open every eight seconds.']
   if(b.x<-7.6)return ['Stand by… and putt when it says go.','A full pull right on green can catch all three gates.','Too early just bumps the pads. They’re soft.']
   return ['Wait for this gate’s light to turn green.','The next one opens just after the last.']
  },
  nudge:['The gate gave your ball a little push.'],
  hit:{hatch:()=>g.pick(['Too soon! Wait for “go”.','Bumped the pads. Stand by.','That gate wasn’t cued yet.']),cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Through the first gate!','All three! The rest is open green.'][i],
  win:['And… cue applause!','It’s in!','Right on cue!'],
  fact:'“Go” always comes last, right when the action should happen.',link:['show-calling','show calling']
 },
 imag:{
  hello:()=>g.pick(['The green goes behind that mesa. When you can’t see your ball, watch the giant screen.','You’re going to be on TV! Putt over to the back lane.']),
  hints(){
   const b=g.ball
   if(b.x>9.4)return ['You’re back in view. Around the case and home.','Follow the dots to the cup.']
   if(b.x<-8.4)return b.z>-2?['Head for the back corner, then turn along the mesa.','The silver camera track is very smooth. A ball goes a long way on it.']:['One good putt takes you behind the mesa.']
   return ['Watch the giant screen and putt as usual.','Pull back the other way from where you want to go, same as ever.','The picture is a tiny bit late. Your ball isn’t.']
  },
  hit:{fin:()=>g.pick(['Bonk. That’s a flight case.','Off the case!']),bumper:()=>g.pick(['Boing!','Springy!']),cactus:()=>g.pick(['Ouch. Prickly.','Cactus: 1, ball: 0.'])},
  flag:i=>['Cut to the big screen!','And you’re back in person!'][i],
  win:['Instant replay, please!','It’s in!','Did the camera get that?'],
  fact:'A camera picture reaches the screen a moment late, so test the delay.',link:['imag','IMAG']
 },
 headliner:{
  hello:()=>g.pick(['This is it. Through the crowd, up the ramp and into the spotlight.','The last hole! Everyone came. The lights build with every putt.']),
  hints(){
   const b=g.ball
   if(b.x>5.6)return ['You’re on stage! Follow the dots to the spotlight.','Mind the monitors. Then take a bow.']
   if(b.z>1.8&&b.x>-3)return ['Straight up the blue ramp, nice and firm.','A good hard putt gets you on stage.']
   if(b.x>-9)return ['The blue ramp on the right is the safe way up.','The yellow ramp jumps the photo pit. Full pull, dead straight.','Fall in the pit and it’s one extra stroke.']
   return ['The crowd dances back and forth. Pick your moment.','There’s a clear lane down the middle.']
  },
  nudge:['A fan danced into your ball!','Oops! The crowd gave you a nudge.'],
  jump:['Wheee! Rock star!','Stage dive! Wrong way round!','Up, up, up…'],
  hit:{fan:()=>g.pick(['Sorry! Coming through!','They were dancing.','Excuse me. Performer coming through.']),wedge:()=>g.pick(['Bonk. That’s a stage monitor.','Off the wedge!'])},
  flag:i=>['Halfway through the crowd!','You’re on stage!'][i],
  lost:['Into the photo pit! One extra stroke.','Came up short. One extra stroke.','The photographers got a great shot of that. One extra stroke.'],
  wet:'That line ends in the photo pit.',
  win:['The crowd goes wild!','Good night, desert!','Encore! Encore!'],
  fact:'A stage plot shows where every person, mic and monitor goes.',link:['stage-plot','stage plots']
 }
})
return {talk}}
