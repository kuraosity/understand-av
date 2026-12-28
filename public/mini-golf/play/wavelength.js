/* wavelength: part of AV Mini Golf. index.html loads this file when the course is played. */
var FILES=FILES||{}
/* ==================== WAVELENGTH/HOLES: the layout of each hole, as plain data ==================== */
FILES['wavelength/holes']=parts=>{'use strict'
// Wavelength: the layout of each hole. The water moves here, and it is there to help.
// Seen from above: x runs from the tee to the cup, z runs from the back toward the side camera.
const {solid,catching,within,onRaft,raftZ,lit,standing}=parts.physics

// live: the water keeps moving while the ball rests.
const ground=h=>({live:true,...h})

// Wavelength: grass, then a lagoon, then the green. A rope runs between the lagoon and the boardwalk beside it.
const POOL={x1:-8,x2:2.6,z1:-3.2,z2:2.9},ROPE=[[POOL.x1,POOL.z2],[POOL.x2,POOL.z2]]
const LOG=[[5.6,-3.5],[5.6,1.1]] // driftwood across the first landing
const CASTLE={x:11.6,z:-1,r:.95},ROCK={x:14.6,z:-4.6,r:.7},RACK={x:16.4,z:.3,r:.6}

// Dock Time: two rows of crates on the quay, then the crane, then two more rows up on the pier.
// Each stack is [x, z, how far it reaches from the rail].
const PIER={x:1.6,top:1.5},BAY={edge:-4.4,x:-3.2,z:1.7,z1:.3,z2:3.1}
const CRATES=[[-11.4,1,4.4],[-7.6,-4.4,-2.1],[6.6,-.7,4],[12.4,-4.4,-.5]]
const block=(x,z1,z2,w=.5,kind='crate')=>[x,z1,x,z2,w,{kind,bounce:.7}]
// Loose Ends: three bands of loose rope, each with a cleat that ties it down. Loose rope covers the deck except a thin strip along one rail.
const ROPED=[{x1:-9.4,x2:-6.4,z1:-2.05,z2:2.9},{x1:-.6,x2:2.6,z1:-2.9,z2:2.05},{x1:8.2,x2:11.2,z1:-5.1,z2:2.9}],CLEATS=[[-12.9,-1.75],[-3.8,1.7],[5.2,-3.6]],LOOSE=2.6
const CRAB={x:18.3,z:1.7,r:.55,kind:'crab'}
const BARRELS=[{x:-14.6,z:.9,r:.42},{x:-4.6,z:-1.2,r:.42},{x:4.4,z:1.6,r:.5},{x:13.4,z:-3.3,r:.5}]

// High Pass: each gate stands just past the lip of its ramps. A firm putt flies over, and a soft one rolls back down.
// Each ramp is {x1, x2 at the lip, z, half its width, how high the lip is, how much speed turns upward}.
const GATES=[-3.8,6.6],CHANNEL=[6.8,8.1]
const RAMPS=[{x1:-7.2,x2:-4.4,z:1.6,half:1.45,high:.6},{x1:-6.8,x2:-4.4,z:-2.9,half:.95,high:.8,kick:2.2},{x1:3.4,x2:6,z:-.8,half:1.45,high:.6}]
const HIGH=[{pts:[[-18.4,-4.2],[CHANNEL[0],-4.2],[CHANNEL[0],4.2],[-18.4,4.2]],open:[1]},{pts:[[CHANNEL[1],-4.2],[19.6,-4.2],[19.6,4.2],[CHANNEL[1],4.2]],open:[3]}]
const cheeks=RAMPS.flatMap(r=>[-1,1].map(s=>[r.x1+.5,r.z+s*(r.half+.1),r.x2+.1,r.z+s*(r.half+.1),.08,{kind:'ramp',bounce:.6}]))
// Split Feed: a reef divides the channel. A buoy floats at the end of each side, and the gate to the green opens when both are lit.
const REEF=[[-7.6,0],[-6,-1.5],[-.4,-1.5],[1,0],[-.4,1.5],[-6,1.5]],BUOYS=[{x:4.6,z:-3.4,r:.75},{x:4.6,z:3.4,r:.75}],SLUICE={x:8.4,half:1.6}
const FORK=[{pts:[[-18.4,-2.4],[-11.8,-2.4],[-9.4,-4.8],[7,-4.8],[8.4,-3.4],[17.6,-3.4],[19.4,-1.6],[19.4,3.4],[8.4,3.4],[7,4.8],[1.6,4.8],[-7,4.8],[-9.4,4.8],[-11.8,2.4],[-18.4,2.4]],open:[10]}]
// Compressor: a clam sits in each narrow gap. Past the first there is open water ahead, so the clam is a help.
const CLAMS=[{x:-5.4,z:2.6},{x:6.6,z:-2.4}],GRIP=5.1
const SHELL=[{pts:[[-18.4,-3.4],[-7.4,-3.4],[-6.4,1.5],[-4.4,1.5],[-4.4,-4.6],[4.6,-4.6],[5.6,-3.5],[7.6,-3.5],[7.6,-4.6],[18.6,-4.6],[18.6,2.6],[7.6,2.6],[7.6,-1.3],[5.6,-1.3],[4.6,.6],[4.6,4.6],[-4.4,4.6],[-4.4,3.7],[-6.4,3.7],[-7.4,4.6],[-18.4,4.6]],open:[14,9]}]
// Tally Light: two rows of gates, three gates in each. One gate in each row is live, and the red light moves on after every putt.
const LANES=[-2.8,0,2.8],ROWS=[{x:-5,step:1},{x:5.4,step:1}],HALF=1.14
const liveLane=(b,row)=>(b.turn+ROWS[row].step)%3
const PORTAL=[{pts:[[-18.4,-4.2],[8.6,-4.2],[19.4,-4.2],[19.4,4.2],[8.6,4.2],[-18.4,4.2]],open:[3]}]
// Lower Third: a sail stands over the hole. Along its foot runs a windy lane with open water on the far side.
const WIND={x1:-6.4,x2:6.4,z1:-5,z2:-2.5,pace:5},BOOM={x1:-3.4,x2:6.6,z:-2.35}
const BANNER=[{pts:[[-16.4,-5],[WIND.x2,-5],[16.6,-4.2],[16.6,1.6],[11.4,4.2],[-14.6,4.2],[-16.4,2.4]],open:[0]}]
// Holding Slide: a dock, a raft that moves, the raft with the logo, another raft that moves, and the green.
const HOLD={x1:-2.9,x2:2.9,half:2.3},FLOATS=[{x1:-8,x2:-2.9,half:1.75,z:[-1.6,1.6]},{x1:2.9,x2:8,half:1.75,z:[1.6,-1.6]}]
const SHORES=[{pts:[[-18,-3.8],[-8,-3.8],[-8,3.8],[-18,3.8]],open:[1]},{pts:[[HOLD.x1,-HOLD.half],[HOLD.x2,-HOLD.half],[HOLD.x2,HOLD.half],[HOLD.x1,HOLD.half]],open:[1,3]},{pts:[[8,-3.8],[18.8,-3.8],[18.8,3.8],[8,3.8]],open:[3]}]
// Upstream: a shallow current runs down the middle, toward the tee. It slows a ball going up it, and never carries one back.
const CURRENT={x1:-10.4,x2:11,half:1.2,force:3.4},HULKS=[[-5.4,-1],[.2,1],[6,-1]] // pieces of the wreck: [x, side]
const CREEK=[{pts:[[-18.2,-4.4],[4.4,-4.4],[12.4,-4.4],[18.4,-4.4],[18.4,4.4],[-18.2,4.4]],open:[1]}]
// Hardwired: two islands, a rope bridge between them, and a ferry in a berth beside it.
const SPAN={x1:-5,x2:6,z:2.6,half:.85},BERTH={x:-5,z1:-4.2,z2:-1.7},GULLS=2 // it sails the long way for the first putts, before the gulls crowd on
const PAIR=[{pts:[[-18.4,-4.4],[SPAN.x1,-4.4],[SPAN.x1,SPAN.z-SPAN.half],[SPAN.x1,SPAN.z+SPAN.half],[SPAN.x1,4.4],[-18.4,4.4]],open:[1,2]},{pts:[[SPAN.x1,SPAN.z-SPAN.half],[SPAN.x2,SPAN.z-SPAN.half],[SPAN.x2,SPAN.z+SPAN.half],[SPAN.x1,SPAN.z+SPAN.half]],open:[1,3],own:true},{pts:[[SPAN.x2,-4.4],[18.6,-4.4],[18.6,4.4],[SPAN.x2,4.4],[SPAN.x2,SPAN.z+SPAN.half],[SPAN.x2,SPAN.z-SPAN.half]],open:[4]}]
// Safe Copy: a whirlpool on the short way, and a treasure chest on the long way around the wreck.
const SWIRL={x:.6,z:-1.8,r:2.9,eye:1.3,spin:9,pull:11},WRECK={x1:-4.6,x2:5.8,z1:1.3,z2:3.1},CHEST={x:.6,z:7,r:.6}
const COVE=[{pts:[[-18.2,-4.4],[18.4,-4.4],[18.4,4.4],[9.6,4.4],[6.4,8.2],[-5.2,8.2],[-8.4,4.4],[-18.2,4.4]]}]
// Battery Backup: a switch on the first island feeds both light bridges for that putt and the next two. There is a spare switch on the middle island.
const LAMPS=[{x1:-6,x2:-.6,z:.5,half:1.5},{x1:5.2,x2:10.4,z:-.9,half:1.5}],PADS=[{x:-10.6,z:1.75,r:1.45},{x:2.2,z:1.7,r:1.2}]
const rect=(x1,x2,z1,z2,open=[])=>({pts:[[x1,z1],[x2,z1],[x2,z2],[x1,z2]],open})
const ISLES=[rect(-18.2,LAMPS[0].x1,-4,4,[1]),rect(LAMPS[0].x2,LAMPS[1].x1,-4,4,[1,3]),rect(LAMPS[1].x2,18.6,-4,4,[3])]
const onLamp=b=>LAMPS.some(l=>b.x>l.x1-.01&&b.x<l.x2+.01&&Math.abs(b.z-l.z)<l.half)
// Stage Left: two forks over lava. A sign names a side, read the way the performer sees it: they face you, so their left is on your right.
// Both stones look alike, but the wrong one sinks.
const FORKS=[{x1:-9.6,x2:-4.2},{x1:2.4,x2:7.8}],STONE={z:2.3,half:1.4},CUES=[[1,-1],[-1,1],[1,1]] // 1 is stage left
const DECKS=[rect(-18.2,FORKS[0].x1,-4.2,4.2,[1]),rect(FORKS[0].x2,FORKS[1].x1,-4.2,4.2,[1,3]),rect(FORKS[1].x2,18.6,-4.2,4.2,[3])]
const cue=(b,i)=>CUES[(b.mix||0)%3][i]
function sinks(b){
 const i=FORKS.findIndex(f=>b.x>f.x1&&b.x<f.x2);if(i<0)return true
 const s=Math.sign(b.z);if(Math.abs(b.z-s*STONE.z)>STONE.half)return true
 if(s===cue(b,i))return false
 if(b.tried>>i&1)return true
 if(b.peek||b.x<FORKS[i].x1+.5)return false // the aiming dots don't give the answer away
 b.tried|=1<<i;return true
}
// Strike: ten coconuts on the left, four across the right-hand lane, and three in front of the green. Clear all ten and a log bridge comes up.
const TEN=[];for(let i=0;i<4;i++)for(let k=0;k<=i;k++)TEN.push([-9.6+i*.76,-2+(k-i/2)*.84])
const NUTS=[...TEN,...[.95,1.85,2.75,3.65].map(z=>[-4.4,z]),...[-.7,.2,1.1].map(z=>[12.7,z])].map(([x,z])=>({x,z,r:.32}))
const SETS=[[0,1,2,3,4,5,6,7,8,9],[10,11,12,13],[14,15,16]],CAUSEWAY={x1:2,x2:8.4,z:3,half:.95},LOGS={x1:2,x2:8.4,z:-2,half:1.15}
const YARD=[{pts:[[-19,-4.4],[2,-4.4],[2,CAUSEWAY.z-CAUSEWAY.half],[2,CAUSEWAY.z+CAUSEWAY.half],[2,4.4],[-19,4.4]],open:[1,2]},{...rect(CAUSEWAY.x1,CAUSEWAY.x2,CAUSEWAY.z-CAUSEWAY.half,CAUSEWAY.z+CAUSEWAY.half,[1,3])},{pts:[[8.4,-4.4],[19.2,-4.4],[19.2,4.4],[8.4,4.4],[8.4,CAUSEWAY.z+CAUSEWAY.half],[8.4,CAUSEWAY.z-CAUSEWAY.half]],open:[4,5]}]
const cleared=b=>(b.down&1023)===1023
const LAVA=['#ffb347','#ff6a2a','#ffe08a']
// Walk-In: two rows of beach chairs. Each has a gap at the middle aisle, where a hermit crab steps in and out on the beat, and a wider gap at one end with nobody in it.
const ROWSEATS=[{x:-6.4,end:1},{x:3.8,end:-1}],AISLE=1.2,END=2.3,WIDE=4.6,BEAT=3
const shuffle=(t,i)=>{const k=(((t/BEAT+i*.5)%1)+1)%1;const e=(a,b)=>{const u=Math.max(0,Math.min(1,(k-a)/(b-a)));return u*u*(3-2*u)};return e(0,.13)-e(.6,.73)}
// Sting: three jellyfish to bump on the near side, and a bridge of light once all three have played.
const JELLY=[{x:-9.4,z:-2.2,r:.72},{x:-6.4,z:2.2,r:.72},{x:-2.6,z:-2.2,r:.72}],GLOW={x1:.6,x2:6.4,z:.6,half:1.5}
const played=b=>(b.open&7)===7
const SHOAL=[{pts:[[-17,-4.6],[-1,-4.6],[.6,-.9],[.6,2.1],[-2.4,4.6],[-17,4.6]],open:[2]},{pts:[[6.4,-4.6],[18.4,-4.6],[18.4,4.6],[6.4,4.6]],open:[3]}]
// Showtime: the beach, the water with the reef in it, and the floating stage.
const BAYOU={x1:-5.6,x2:5,z1:-3.6,z2:3.6},DUNES=[[-13.6,-4.4,-13.6,.4],[-8.8,.5,-8.8,4.4]],WEDGES=[8.4,-1.5,8.4,3.9],RISER={x1:11.4,x2:13.4,z1:-1.3,z2:1.9}

const dry=(shapes,b)=>shapes.some(p=>within(p.pts,b.x,b.z))

// A driftwood log lies across part of each green, from one rail: {x, z1 to z2, z in the middle of the gap}. A putt onto the green has to leave a line past its end.
const log=(x,z1,z2,gap)=>({x,z1:Math.min(z1,z2),z2:Math.max(z1,z2),gap})
function home(h,b){
 const g=h.guard,[cx,cz]=h.cup;if(b.x>g.x+.05)return h.cup
 const hits=(p,m)=>{const z=b.z+(p[1]-b.z)*(g.x-b.x)/(p[0]-b.x);return z>g.z1-m&&z<g.z2+m||Math.abs(z)>4},block=p=>h.posts.some(o=>{const dx=p[0]-b.x,dz=p[1]-b.z,L=Math.hypot(dx,dz),t=((o.x-b.x)*dx+(o.z-b.z)*dz)/L;return t>0&&t<L&&Math.abs((o.x-b.x)*dz-(o.z-b.z)*dx)/L<o.r+.32})
 const ok=p=>!hits(p,.42)&&!block(p);if(ok(h.cup))return h.cup
 const past=[g.x+1.3,g.gap];if(b.x<g.x-.7&&ok(past))return past
 return [Math.min(Math.max(b.x,g.x-4),g.x-1.5),g.gap]
}

const DEFS=[
 {
  key:'wavelength',no:1,name:'Wavelength',par:4,y:.4,
  tee:[-15.4,2.8],cup:[18.8,-2.6],
  span:{x:2,z:0,w:40,r:24},
  path:[[-15.4,2.8],[3.5,-1.8],[13,-2.9],[18.8,-2.6]],
  course:[{pts:[[-17.4,-3.2],[5,-3.2],[7,-5.4],[19.8,-5.4],[21.4,-3.8],[21.4,1.6],[17.6,5.4],[-17.4,5.4]]}],
  extra:[[...ROPE[0],...ROPE[1],.1,{kind:'rope',bounce:.6}],[...LOG[0],...LOG[1],.2,{kind:'log',bounce:.5}]],
flats:[[[-17.4,-3.2],[POOL.x1,-3.2],[POOL.x1,5.4],[-17.4,5.4]],[[POOL.x2,-3.2],[5,-3.2],[7,-5.4],[19.8,-5.4],[21.4,-3.8],[21.4,1.6],[17.6,5.4],[POOL.x2,5.4]]],
  posts:[{x:CASTLE.x,z:CASTLE.z,r:CASTLE.r,kind:'castle'},{x:ROCK.x,z:ROCK.z,r:ROCK.r,kind:'coral'},{x:9,z:4.7,r:.35,kind:'palm'},{x:RACK.x,z:RACK.z,r:RACK.r,kind:'rack'}],slow:[],
  surf:{every:4,run:3.2,from:-16,line:POOL.x2,water:POOL,near:3.9,far:7.4,pull:9.6},
  goal(b){
   if(b.x<POOL.x1)return [-6,b.z+(-1.9-b.z)*(-6-b.x)/(3.9-b.x)] // into the water, heading for the left of the far bank
   if(b.z>2.9&&b.x<6)return b.x<-5?[-.6,4.15]:[8.7,3.3] // on the boardwalk
   if(b.x<5.9&&b.z<1.7)return [6.6,2.5] // round the end of the log
   if(b.x<10.8)return b.z>1.9&&b.x>6||b.z<-2.1?this.cup:b.z>.4?[13.4,1.9]:[13.6,-3]
   if(b.x<14.4&&b.z>.2)return [15.4,-1.6]
   return this.cup
  },
  ready(b){const [x,z]=this.goal(b);return b.x>POOL.x1||!!catching(b,Math.atan2(z-b.z,x-b.x),Math.hypot(x-b.x,z-b.z),this)},
  bold:{here:b=>b.x<POOL.x1,aim:b=>Math.atan2(4.15-b.z,-2.6-b.x),show:'See the boardwalk',back:'See the water',say:'The boardwalk goes around the water. It takes a careful aim, and there are no waves on it.',safe:'Here’s the water. Roll in, and a wave carries you across.'}
 },
 {
  key:'dock',no:2,name:'Dock Time',par:5,y:.4,
  tee:[-16.4,2.7],cup:[17.8,-2.5],
  span:{x:1,z:-2.4,w:39,r:24},
  path:[[-16.4,2.7],[-10.6,-1.9],[-7.4,.4],[-4,1.7],[3.6,1.8],[7,-2.4],[12.6,1.6],[17.8,-2.5]],
  course:[{pts:[[-18.4,-4.4],[BAY.edge,-4.4],[BAY.edge,BAY.z1],[BAY.x+1.4,BAY.z1],[BAY.x+1.4,BAY.z2],[BAY.edge,BAY.z2],[BAY.edge,4.4],[-18.4,4.4]]},{pts:[[PIER.x,-4.4],[20.2,-4.4],[20.2,4],[PIER.x,4]]}],
  decks:[[-18.4,-4.4,BAY.edge,4.4],[BAY.edge,BAY.z1,BAY.x+1.4,BAY.z2],[PIER.x,-4.4,20.2,4]],
  rise:x=>x>0?PIER.top:0,
  crane:{edge:BAY.edge,x:BAY.x,z:BAY.z,mark:.4,near:[3.6,1.8],far:[10.2,.9],high:3.4,top:PIER.top,time:2.6},
  extra:CRATES.map(([x,a,b])=>block(x,a,b)),posts:[],slow:[],
  goal(b){
   const past=(x,z)=>b.z+(this.cup[1]-b.z)*(x-b.x)/(this.cup[0]-b.x)>z // is there a straight line to the cup over the end of the last crates?
   if(b.x<-10.6)return [-9.7,-1.5]
   if(b.x<-7.1&&b.z<-1.9)return [-9,-.9]
   if(b.x<0)return [BAY.x,BAY.z]
   if(b.x<7.1&&b.z>-1.5)return [7.7,-2.2]
   if(b.x<12.7&&!past(12.4,.35))return [13.5,1]
   return this.cup
  },
  bold:{here:b=>b.x<-10.9,aim:b=>Math.atan2(-4.4-b.z,-11.5-b.x),show:'See the bank shot',back:'See the safe way',say:'Full power, off the back rail. It gets you past the crates in one putt.',safe:'Here’s the safe way. One gap at a time.'}
 },
 {
  key:'loose',no:3,name:'Loose Ends',par:5,y:.4,
  tee:[-17,.6],cup:[17.4,-3.4],
  span:{x:1,z:-1,w:40,r:24},
  path:[[-17,.6],[-12.9,-1.75],[-3.8,1.7],[5.2,-3.6],[12.6,-2.6],[17.4,-3.4]],
  course:[{pts:[[-18.8,-2.9],[3,-2.9],[3,-5.9],[19.6,-5.9],[19.6,2.9],[-18.8,2.9]]}],
  buttons:CLEATS.map(([x,z],i)=>({x,z,r:.75,opens:[i]})),
  heavy:true,slick:b=>ROPED.some((p,i)=>!(b.open>>i&1)&&b.x>p.x1&&b.x<p.x2&&b.z>p.z1&&b.z<p.z2)?LOOSE:1,
  posts:[...BARRELS.map(p=>({...p,kind:'barrel'})),CRAB],slow:[],
  goal(b){
   const i=ROPED.findIndex(p=>b.x<p.x2);if(i<0)return this.cup
   if(!(b.open>>i&1)&&b.x<CLEATS[i][0]+1.4)return CLEATS[i]
   if(b.open>>i&1)return i<2?CLEATS[i+1]:this.cup
   return [ROPED[i].x2+1,b.z]
  }
 },
 {
  key:'highpass',no:4,name:'High Pass',par:5,y:.4,
  tee:[-15.2,.4],cup:[17,-2.2],
  span:{x:1,z:-1,w:40,r:24},
  path:[[-15.2,.4],[-10.6,1.5],[-.8,1.6],[.8,-.8],[10.4,-.8],[17,-2.2]],
  course:HIGH,extra:[...GATES.map(x=>[x,-4.2,x,4.2,.12,{kind:'gate',bounce:.5}]),...cheeks],
  guard:log(14,4.2,-.5,-2.3),
  posts:[{x:-11.4,z:-1,r:.5,kind:'coral'},{x:12,z:2.7,r:.6,kind:'coral'}],slow:[],
  rise:(x,z)=>{for(const r of RAMPS)if(x>r.x1&&x<r.x2+.12&&Math.abs(z-r.z)<r.half+.05)return Math.min(1,(x-r.x1)/(r.x2-r.x1))*r.high;return 0},
  jumps:RAMPS.map(r=>({x:r.x2,z:r.z,half:r.half+.05,high:r.high,kick:r.kick,tracks:r.kick&&.05})),
  lost:b=>!dry(HIGH,b),
  flags:[{at:[-1.2,1.4],reached:b=>!b.air&&b.x>GATES[0]+.3},{at:[10.2,-.8],reached:b=>!b.air&&b.x>CHANNEL[1]+.3}],
  goal(b){
   const up=(r,far)=>Math.abs(b.z-r.z)<r.half-.35&&b.x>r.x1-6.4&&b.x<r.x1+.4?[r.x2+far,r.z]:[Math.max(r.x1-4,Math.min(r.x1-1.2,b.x)),r.z]
   if(b.x<GATES[0])return b.x>RAMPS[0].x1-1&&Math.abs(b.z-1.6)>1.1?[-9.4,b.z]:up(RAMPS[0],5.5)
   if(b.x<GATES[1]){const r=RAMPS[2];return b.x>r.x1-.6&&Math.abs(b.z-r.z)>r.half-.35?[r.x1-1.8,b.z]:Math.abs(b.z-r.z)<.9&&b.x<r.x1?[r.x2+9,r.z]:[Math.min(2.3,Math.max(-.6,b.x)),r.z]}
   return home(this,b)
  },
  // A putt too soft for a ramp rolls back down to its foot, with room for another go.
  push(b){const r=RAMPS.find(r=>b.x>r.x1-1.6&&b.x<r.x2&&Math.abs(b.z-r.z)<r.half+.05);return r&&!b.air&&b.vx<.6&&b.vx>-2.6&&(b.x>r.x1||b.vx<-.3)?[-3.4,0,true]:null},
  // The gap between a ramp and its gate is too tight to putt out of, so the ball goes back to the foot of the ramp.
  settle(b){const i=RAMPS.findIndex((r,i)=>b.x>r.x2-.1&&b.x<GATES[i>>1]+.05&&Math.abs(b.z-r.z)<r.half+.35),r=RAMPS[i];if(r){b.x=r.x1-(i===1?2:2.6);b.z=r.z}return !!r},
  look:b=>b.x>RAMPS[2].x1-.6&&b.x<GATES[1]&&Math.abs(b.z-RAMPS[2].z)>RAMPS[2].half-.35?[b.x+4,b.z*.4]:null, // beside the ramp, keep looking ahead
  bold:{here:b=>b.x<-7.6,aim:b=>b.x<-12?Math.atan2(-2.9-b.z,-10.5-b.x):Math.atan2(-2.9-b.z,-6-b.x),show:'See the big jump',back:'See the safe way',say:'The steep ramp clears both gates. Line up straight, then pull all the way back.',safe:'Here’s the wide ramp. It takes one gate at a time.'}
 },
 {
  key:'split',no:5,name:'Split Feed',par:5,y:.4,
  tee:[-15.6,.8],cup:[16,1.5],
  span:{x:1,z:-.6,w:40,r:24},
  path:[[-15.6,.8],[-7.6,-2.9],[4,-2.2],[5.8,0],[10,-.6],[12.8,-2],[16,1.5]],
  course:FORK,extra:REEF.map((p,i)=>{const q=REEF[(i+1)%6];return [...p,...q,.12,{kind:'reef',bounce:.6}]}).concat([[SLUICE.x,-3.4,SLUICE.x,-SLUICE.half,.14,{kind:'reef'}],[SLUICE.x,SLUICE.half,SLUICE.x,3.4,.14,{kind:'reef'}]]),
  guard:log(12.8,3.4,1.6,-.6),
  posts:[...BUOYS.map((p,i)=>({...p,kind:'buoy',lamp:i,bounce:.8})),{x:-2.6,z:-4.4,r:.4,kind:'coral'},{x:17.6,z:-1.5,r:.5,kind:'coral'}],slow:[],
  doors:[{x:SLUICE.x,z:0,half:SLUICE.half,need:3}],
  lost:b=>!dry(FORK,b),
  flags:[{at:[3.4,-1.6],reached:b=>b.x>2.8},{at:[10,0],reached:b=>b.x>9}],
  goal(b){
   const lit=i=>b.open>>i&1,past=(p)=>[p.x+(p.x-b.x)*.12,p.z+(p.z-b.z)*.12]
   if(b.x>SLUICE.x)return home(this,b)
   if(b.open===3){
    if(b.x<1.4)return [3.4,Math.sign(b.z)*2.2]
    const z=b.z+(this.cup[1]-b.z)*(SLUICE.x-b.x)/(this.cup[0]-b.x);if(Math.abs(z)<.95)return home(this,b) // straight through the gate to the cup
    return Math.abs(b.z)<1.3||b.x<6?[SLUICE.x+3,-b.z*.5]:[5.4,0]
   }
   if(b.x<-8.4)return [-6.8,-3]
   if(b.x<1.2){const k=b.z<0?0:1;return lit(k)?[3.2,k?2:-2]:past(BUOYS[k])}
   return past(BUOYS[lit(0)?1:0])
  },
  bold:{here:b=>b.x<-9.6,aim:b=>Math.atan2(2.2-b.z,-7-b.x),show:'See the open side',back:'See the safe side',say:'No coral on this side, so you can hit it harder. No rail, either!',safe:'Here’s the side with a rail. Mind the coral.'}
 },
 {
  key:'compressor',no:6,name:'Compressor',par:5,y:.4,
  tee:[-15.6,.6],cup:[16,.8],
  span:{x:1,z:-.6,w:40,r:24},
  path:[[-15.6,.6],[-9.6,2.2],[-.6,2.6],[.6,-2.4],[9.6,-2.2],[12.4,1.1],[16,.8]],
  course:SHELL,extra:[],
  guard:log(12.4,-4.6,-.3,1.2),
  posts:[{x:-10.6,z:-1.9,r:.5,kind:'coral'},{x:3.2,z:1.4,r:.6,kind:'coral'},{x:14.6,z:-1.5,r:.55,kind:'coral'}],slow:[],
  clams:CLAMS.map(c=>({x1:c.x-1,x2:c.x+1,z1:c.z-1.15,z2:c.z+1.15,max:GRIP,grip:16})),
  lost:b=>!dry(SHELL,b),
  flags:[{at:[-1.6,2.6],reached:b=>b.x>-4.2},{at:[9.6,-2.4],reached:b=>b.x>7.8}],
  goal(b){
   const lane=c=>{const z=b.z+(c.z-b.z)*(c.x-1-b.x)/(c.x+1-b.x);return Math.abs(z-c.z)<.65&&b.x<c.x} // is there a straight line through the gap?
   if(b.x<-4.2)return b.x>-6.4||lane(CLAMS[0])?[2,CLAMS[0].z+(CLAMS[0].z-b.z)*.3*(b.x<-7)]:[-9.6,2.4]
   if(b.x<7.8)return b.x>5.4||lane(CLAMS[1])&&b.x<4?[14,CLAMS[1].z]:[.6,-2.2]
   return home(this,b)
  }
 },
 {
  key:'tally',no:7,name:'Tally Light',par:5,y:.4,
  tee:[-15.8,.6],cup:[16.4,-2],
  span:{x:1,z:-1,w:40,r:24},
  path:[[-15.8,.6],[-8.4,0],[-2.4,0],[2.6,0],[8.4,.6],[12,2.4],[16.4,-2]],
  course:PORTAL,extra:ROWS.flatMap(({x})=>[[-4.2,LANES[0]-HALF],[LANES[0]+HALF,-HALF],[HALF,LANES[2]-HALF],[LANES[2]+HALF,4.2]].map(([a,b])=>[x,a,x,b,.14,{kind:'pier',bounce:.6}])),
  guard:log(12,-4.2,.7,2.45),
  posts:[{x:-10.8,z:-2.2,r:.5,kind:'coral'},{x:1,z:-3.4,r:.5,kind:'coral'},{x:.5,z:0,r:.5,kind:'coral'},{x:17.8,z:1.6,r:.5,kind:'coral'}],slow:[],
  doors:ROWS.flatMap(({x},row)=>LANES.map((z,i)=>({x,z,half:HALF,on:b=>liveLane(b,row)===i}))),
  lost:b=>!dry(PORTAL,b),
  flags:[{at:[-3.2,0],reached:b=>b.x>-4.6},{at:[7.2,0],reached:b=>b.x>5.8}],
  goal(b){
   const through=(row,far)=>{const {x}=ROWS[row],z=LANES[liveLane(b,row)],k=(z-b.z)/(x-b.x);return Math.abs(k)<1.1?[x+far,Math.max(-3.1,Math.min(3.1,z+k*far*.7))]:null},blocked=(p)=>this.posts.some(o=>{const dx=p[0]-b.x,dz=p[1]-b.z,L=Math.hypot(dx,dz),t=((o.x-b.x)*dx+(o.z-b.z)*dz)/L;return t>0&&t<L&&Math.abs((o.x-b.x)*dz-(o.z-b.z)*dx)/L<o.r+.3})
   const row=b.x<ROWS[0].x?0:b.x<ROWS[1].x?1:2;if(row===2)return home(this,b)
   const p=through(row,row?4:2.6);if(p&&!blocked(p))return p
   const next=LANES[(liveLane(b,row)+1)%3] // stand where the next red light will be
   return [Math.min(ROWS[row].x-2.4,Math.max(b.x,ROWS[row].x-4.6)),next*.6]
  }
 },
 {
  key:'lower',no:8,name:'Lower Third',par:4,y:.4,
  tee:[-14.2,1.6],cup:[12.4,-2.9],
  span:{x:0,z:-1,w:36,r:22},
  path:[[-14.2,1.6],[-5,1.8],[7.6,1.2],[12.4,-2.9]],
  course:BANNER,extra:[[BOOM.x1,BOOM.z,BOOM.x2,BOOM.z,.14,{kind:'boom',bounce:.5}]],
  guard:log(10.4,3.6,-.5,-2.1),
  posts:[{x:-5.4,z:1.4,r:.55,kind:'coral'},{x:1.6,z:2.7,r:.5,kind:'coral'},{x:3.4,z:-.7,r:.5,kind:'coral'}],slow:[],
  drift:b=>b.x>WIND.x1&&b.x<WIND.x2&&b.z>WIND.z1&&b.z<WIND.z2?WIND.pace:0,carry:2.4,
  lost:b=>!dry(BANNER,b),
  flags:[{at:[-1.4,.8],reached:b=>b.x>-2.2&&b.z>BOOM.z},{at:[8.6,-2.6],reached:b=>b.x>7.6}],
  goal(b){
   if(b.x<-6.2)return [-3.2,b.x<-11?-.5:Math.abs(b.z-1.4)<1.2?-.6:b.z]
   if(b.x<6.6&&b.z<BOOM.z)return [9.2,-3]
   if(b.x<6.2)return b.x<1&&b.z>-.1&&b.z<1.7?[7.4,.9]:b.x>3.6&&b.z<-.2?[7.6,.2]:b.x<1?[1.2,.9]:[7.8,1.4]
   return home(this,b)
  },
  bold:{here:b=>b.x<-10.4,aim:b=>Math.atan2(-3.3-b.z,-4.4-b.x),show:'See the windy side',back:'See the safe way',say:'Roll onto the arrows, not too hard, and the wind carries you to the green. There’s no rail on that side!',safe:'Here’s the safe way, around the rocks.'}
 },
 {
  key:'holding',no:9,name:'Holding Slide',par:5,y:.4,
  tee:[-15.6,1.4],cup:[15.6,1.8],
  span:{x:.4,z:-.8,w:39,r:24},
  path:[[-15.6,1.4],[-9.6,0],[0,0],[10,-1],[12.4,-2.3],[15.6,1.8]],
  course:SHORES,extra:[],rafts:FLOATS,
  guard:log(12.4,3.8,-.35,-2.08),
  posts:[{x:-12.2,z:-.4,r:.5,kind:'coral'},{x:17.4,z:-2,r:.5,kind:'coral'}],slow:[],
  lost(b){return !dry(SHORES,b)&&!FLOATS.some((r,i)=>onRaft(this,b,i))},
  flags:[{at:[0,0],reached:b=>b.x>-2.2},{at:[9.4,0],reached:b=>b.x>8.6}],
  goal(b){
   if(b.x>8)return home(this,b)
   const i=b.x<FLOATS[0].x2?0:1,r=FLOATS[i],mid=raftZ(this,b,i),at=(p,x)=>b.z+(p[1]-b.z)*(x-b.x)/(p[0]-b.x)
   if(b.x<-13)return [-10.2,1.5]
   if(b.x>r.x1)return i?[10,Math.max(-2,Math.min(2,b.z))]:[.2,Math.max(-1,Math.min(1,b.z*.5))]
   // The widest line over the raft: all the way across if it fits, or else onto the raft.
   const room=(p,to)=>r.half-Math.max(Math.abs(at(p,r.x1)-mid),Math.abs(at(p,to)-mid)),best=(x,zs,to)=>zs.map(z=>[x,z]).reduce((m,p)=>room(p,to)>room(m,to)?p:m)
   const over=best(i?10:.2,[-1.4,-1,-.6,-.2,.2,.6,1,1.4],r.x2);return room(over,r.x2)>.55?over:best((r.x1+r.x2)/2,[-.8,-.5,-.2,0,.2,.5,.8].map(z=>mid+z),(r.x1+r.x2)/2+1)
  }
 },
 {
  key:'upstream',no:10,name:'Upstream',par:5,y:.4,
  tee:[-15.8,.4],cup:[16.2,-2.4],
  span:{x:0,z:-1,w:39,r:24},
  path:[[-15.8,.4],[-8,1.9],[0,-1.9],[6,1.9],[10.4,1.8],[13,2.4],[16.2,-2.4]],
  course:CREEK,extra:HULKS.map(([x,s])=>[x,s*3.2,x,s*4.4,.22,{kind:'wreck',bounce:.5}]),
  guard:log(13,-4.4,1,2.7),
  posts:[{x:-12.6,z:-1.6,r:.5,kind:'coral'},{x:17,z:2.8,r:.5,kind:'coral'}],slow:[],
  push:b=>b.vx>.1&&b.x>CURRENT.x1&&b.x<CURRENT.x2&&Math.abs(b.z)<CURRENT.half?[-CURRENT.force,0]:null,
  lost:b=>!dry(CREEK,b),
  flags:[{at:[-3.8,2],reached:b=>b.x>-4.6},{at:[5.2,-2],reached:b=>b.x>4.8}],
  goal(b){
   if(b.x>10.6)return home(this,b)
   if(b.x<-10.6)return [-7.6,2.1]
   const s=b.z<0?-1:1,next=HULKS.find(([x,k])=>k===s&&x>b.x-.4),x=next?next[0]:14
   // Stay on a bank and slip through between the wreck and the current.
   if(!next||x-b.x>5.4&&Math.abs(b.z)>1.3&&Math.abs(b.z)<2.9)return [Math.min(12.4,b.x+9),s*2]
   return Math.abs(Math.abs(b.z)-2.1)<.7?[Math.min(12.4,x+4.4),s*2]:[Math.max(b.x+.4,x-2.4),s*2]
  },
  look:b=>b.x<10.6?[b.x+9,b.z*.6]:null,
  bold:{here:b=>b.x<7,aim:b=>Math.atan2(-b.z*.8,9),show:'See the middle',back:'See the calm side',say:'Straight up the current. Nothing in the way, but it needs a full pull.',safe:'Here’s the calm side, along the bank.'}
 },
 {
  key:'wired',no:11,name:'Hardwired',par:5,y:.4,
  tee:[-15.8,-1],cup:[15.6,2.6],
  span:{x:0,z:-1.4,w:39,r:24},
  path:[[-15.8,-1],[-8,2.6],[8,2.6],[11.4,1],[13.4,-1.6],[15.6,2.6]],
  course:PAIR,extra:[[-10.6,-4.4,-10.6,-.3,.16,{kind:'wreck',bounce:.5}],[9.8,-4.4,9.8,.8,.16,{kind:'wreck',bounce:.5}]],
  guard:log(13.4,4.4,.3,-2),
  posts:[{x:-7.4,z:.9,r:.5,kind:'coral'},{x:17.2,z:-1.4,r:.5,kind:'coral'}],slow:[],
  ferry:{x:BERTH.x,z1:BERTH.z1,z2:BERTH.z2,time:2.9,quick:b=>b.turn<GULLS,
   line:gold=>gold?[[-3.7,-2.95],[-1,-4.4],[3,-5.8],[11.8,-5.8]]:[[-3.7,-2.95],[4.7,-2.95]],off:gold=>gold?[11.8,-3.3]:[7.2,-2.95]},
  lost:b=>!dry(PAIR,b),
  flags:[{at:[-7.4,2.6],reached:b=>b.x>-9.4&&b.z>1.2},{at:[7.6,2],reached:b=>b.x>6.4}],
  goal(b){
   if(b.x>6){
    if(b.x<9.9&&b.z<1.2)return [8.4,2.4]
    return b.x<9.9?[11.2,1.3+(b.z-2.4)*.3]:home(this,b)
   }
   if(b.x>-5)return [8,2.6]
   if(b.x<-10.8)return [-8.6,2.6]
   return Math.abs(b.z-2.6)<.5?[8.2,2.6]:[Math.max(-9.6,Math.min(-6.8,b.x)),2.6]
  },
  look:b=>b.x>-10.4&&b.x<-5?[b.x+5,b.z*.5+.6]:null, // keep both ways across in view
  bold:{here:b=>b.x<-5,aim:b=>b.x<-10.4?Math.atan2(.9-b.z,-9.6-b.x):Math.atan2(-2.9-b.z,-4.6-b.x),show:'See the ferry',back:'See the bridge',say:'The ferry leaves the moment you roll on. Get there in two putts, before the gulls crowd it.',safe:'Here’s the bridge. Steady the whole way.'}
 },
 {
  key:'copy',no:12,name:'Safe Copy',par:5,y:.4,
  tee:[-15.6,1.6],cup:[16,-2.6],
  span:{x:0,z:1.4,w:39,r:27},
  path:[[-15.6,1.6],[-7.2,4.4],[.6,5.2],[8.2,4],[12.8,-1],[16,-2.6]],
  course:COVE,extra:[[WRECK.x1,WRECK.z1,WRECK.x2,WRECK.z1],[WRECK.x2,WRECK.z1,WRECK.x2,WRECK.z2],[WRECK.x2,WRECK.z2,WRECK.x1,WRECK.z2],[WRECK.x1,WRECK.z2,WRECK.x1,WRECK.z1]].map(w=>[...w,.14,{kind:'wreck',bounce:.5}]),
  guard:log(12.8,4.4,-.9,-2.65),
  posts:[{...CHEST,kind:'chest'},{x:-10.8,z:-.6,r:.5,kind:'coral'},{x:15.2,z:2.4,r:.5,kind:'coral'}],slow:[],
  // The whirlpool turns so that the far side runs forward. Anything that stays in is drawn to the middle.
  push(b){const dx=b.x-SWIRL.x,dz=b.z-SWIRL.z,d=Math.hypot(dx,dz);if(d>SWIRL.r)return null;const k=.35+.65*(1-d/SWIRL.r);return [(-dz*SWIRL.spin-dx*SWIRL.pull)/d*k,(dx*SWIRL.spin-dz*SWIRL.pull)/d*k,1]},
  lost:b=>Math.hypot(b.x-SWIRL.x,b.z-SWIRL.z)<SWIRL.eye,
  flags:[{at:[.6,4.9],reached:b=>b.z>3.3&&b.x>-1||b.x>7},{at:[8.6,2.4],reached:b=>b.x>7}],
  goal(b){
   if(b.x>6.6)return b.z>4.2?[9.6,2.4]:home(this,b)
   if(b.z>3.1)return b.x<-3.6?[1.6,4.8]:[8.4,3.6]
   return b.x<-9?[-7.2,4]:[-5.4,4.9]
  },
  look:b=>b.x>-9&&b.x<-2&&b.z<3.1?[b.x+5,b.z*.5+.6]:null,
  bold:{here:b=>b.x<-3&&b.z<4,aim:b=>Math.atan2(-3.9-b.z,-.4-b.x),show:'See the whirlpool',back:'See the long way',say:'Skim the far edge of the whirlpool and it flings you on. Too close, and it keeps you.',safe:'Here’s the long way, past the chest.'}
 },
 {
  key:'backup',no:13,name:'Battery Backup',par:5,y:.4,
  tee:[-15.8,2.7],cup:[16,1.8],
  span:{x:0,z:-1,w:39,r:24},
  path:[[-15.8,2.7],[-10,1.6],[2,0],[12,-1.2],[13.8,-2.2],[16,1.8]],
  guard:log(13.8,4,.3,-1.85),
  course:ISLES,extra:[],posts:[{x:-9.4,z:-1.4,r:.5,kind:'rock'},{x:.8,z:-2.9,r:.45,kind:'rock'},{x:17.4,z:-2.4,r:.45,kind:'rock'}],slow:[],spray:LAVA,lava:true,
  battery:{pads:PADS,putts:2,on:onLamp},
  lost:b=>!dry(ISLES,b)&&!(onLamp(b)&&lit(b)),
  flags:[{at:[1.2,-.4],reached:b=>b.x>LAMPS[0].x2+.4},{at:[11.6,-.9],reached:b=>b.x>LAMPS[1].x2+.4}],
  goal(b){
   if(b.x>LAMPS[1].x2-.4)return home(this,b)
   const i=b.x<LAMPS[0].x2?0:1,l=LAMPS[i],P=PADS[i],to=i?[12.2,-1.1]:[1.6,-.3],at=x=>b.z+(to[1]-b.z)*(x-b.x)/(to[0]-b.x)
   if(b.x>l.x1)return to
   if(!lit(b))return b.x>P.x?[P.x-.9,P.z]:[P.x+.9,P.z+(P.z-b.z)/(P.x-b.x+.01)*.9]
   return Math.abs(at(l.x1)-l.z)<1&&Math.abs(at(l.x2)-l.z)<1.1?to:[l.x1-2,l.z]
  },
  refuge(b){if(onLamp(b)&&!lit(b))b.charge=b.turn}, // the battery holds while the ball waits on a bridge
  look:b=>b.x<LAMPS[1].x1?[b.x+8,b.z*.3]:null
 },
 {
  key:'stage',no:14,name:'Stage Left',par:5,y:.4,
  tee:[-15.8,0],cup:[16,-1.8],
  span:{x:0,z:-1,w:39,r:24},
  path:[[-15.8,0],[-3,0],[2,0],[9.4,.6],[12.8,2],[16,-1.8]],
  course:DECKS,extra:[],
  guard:log(12.8,-4.2,.2,2.2),
  posts:[{x:-12.4,z:3.2,r:.5,kind:'rock'},{x:17.2,z:1.8,r:.5,kind:'rock'}],slow:[],spray:LAVA,lava:true,forks:true,
  lost:b=>!dry(DECKS,b)&&sinks(b),
  flags:[{at:[-2.6,0],reached:b=>b.x>FORKS[0].x2+.3},{at:[9.2,0],reached:b=>b.x>FORKS[1].x2+.3}],
  goal(b){
   if(b.x>FORKS[1].x2)return home(this,b)
   const i=b.x<FORKS[0].x2?0:1,f=FORKS[i],s=cue(b,i),z=s*STONE.z;if(b.x>f.x1)return [f.x2+1.8,Math.sign(b.z)*STONE.z]
   const to=[f.x2+(i?2.4:1.4),s*2.8],at=x=>b.z+(to[1]-b.z)*(x-b.x)/(to[0]-b.x)
   if(this.posts.some(p=>p.x>b.x&&p.x<f.x1&&Math.abs(at(p.x)-p.z)<.85))return [b.x+.6,s*2.6]
   return Math.abs(at(f.x1)-z)<.85&&Math.abs(at(f.x2)-z)<.95?to:[Math.max(b.x,f.x1-2.6),z]
  },
  refuge(b){if(this.lost(b)){const f=FORKS.find(f=>b.x<f.x2);b.x=f.x1-1;b.z=Math.sign(b.z)*STONE.z}},
  look:b=>b.x<FORKS[1].x1?[b.x+9,b.z*.3]:null
 },
 {
  key:'strike',no:15,name:'Strike',par:6,y:.4,
  tee:[-16.2,-.8],cup:[16.6,-1.8],
  span:{x:0,z:-1,w:41,r:25},
  path:[[-16.2,-.8],[-10.6,2.3],[0,3],[9.6,3],[13.4,.4],[16.6,-1.8]],
  course:YARD,extra:[[-10,.3,-2.6,.3,.16,{kind:'log',bounce:.5}],[12.7,-4.4,12.7,-1.35,.16,{kind:'log',bounce:.5}],[12.7,1.75,12.7,4.4,.16,{kind:'log',bounce:.5}]],
  posts:[{x:-13,z:1.1,r:.5,kind:'rock'},{x:15,z:.9,r:.5,kind:'rock'}],slow:[],spray:LAVA,lava:true,
  pins:NUTS,sets:SETS,
  lost:b=>!dry(YARD,b)&&!(cleared(b)&&b.x>LOGS.x1-.01&&b.x<LOGS.x2+.01&&Math.abs(b.z-LOGS.z)<LOGS.half),
  flags:[{at:[.4,1.6],reached:b=>b.x>-2},{at:[9.6,2.2],reached:b=>b.x>8.8}],
  goal(b){
   if(b.x>8.4){
    if(b.x>12.8)return this.cup
    const k=b.z+(this.cup[1]-b.z)*(12.7-b.x)/(this.cup[0]-b.x);return k>-1&&k<1.3?this.cup:Math.abs((b.z-.2)/(12.7-b.x))<1?[14.3,.2-(b.z-.2)/(12.7-b.x)*1.2]:[9.6,b.z*.3]
   }
   if(b.x>2)return [9.8,b.z>0?3:-2]
   if(cleared(b)&&b.x>-10&&b.z<.3)return Math.abs(b.z+2)<.8?[9.8,-2]:[Math.max(b.x,-1.4),-2]
   if(b.x>-2.4){const at=x=>b.z+(3-b.z)*(x-b.x)/(9.6-b.x);return Math.abs(at(2)-3)<.62?[9.6,3]:b.z>1.4&&b.x<-.4?[9.6,3]:[Math.min(b.x,b.z>0?1:-.2),3]}
   if(b.x<-10.2)return b.z>1.6&&b.z<3.8?[.6,2.9]:[-11.4,2.8]
   return b.z>.3?[.6,3]:[-.8,b.z<-1?-1.4:-.6]
  },
  look:b=>b.x<-2.4?[b.x+8,b.z*.4]:b.x>8.4&&b.x<12.7?[15,b.z*.3]:null,
  bold:{here:b=>b.x<-10.2,aim:b=>Math.atan2(-2-b.z,-9.6-b.x),show:'See the ten coconuts',back:'See the safe way',say:'Knock down all ten and a bridge comes up. Hit the front one hard!',safe:'Here’s the safe way, through the four on the right.'}
 },
 {
  key:'walkin',no:16,name:'Walk-In',par:4,y:.4,
  tee:[-15.8,.4],cup:[14.6,-2.4],
  span:{x:0,z:0,w:41,r:24},
  path:[[-15.8,.4],[-6.4,0],[3.8,0],[14.6,-2.4]],
  course:[{pts:[[-17.6,-WIDE],[15.4,-WIDE],[17,-3],[17,3],[15.4,WIDE],[-17.6,WIDE]]}],
  extra:ROWSEATS.flatMap(({x,end})=>[[x,end*AISLE,x,end*END,.26,{kind:'chair',bounce:.5}],[x,-end*AISLE,x,-end*(WIDE-.1),.26,{kind:'chair',bounce:.5}]]),
  posts:[{x:-12.6,z:-2.6,r:.5,kind:'coral'},{x:11.4,z:.7,r:.5,kind:'coral'}],slow:[],
  movers:ROWSEATS.map(({x,end},i)=>({kind:'crab',r:.45,at:t=>[x+.62,-end*(.1+1.95*shuffle(t,i))]})),
  goal(b){
   const n=ROWSEATS.find(r=>b.x<r.x+.5);if(!n){const [x,z]=this.cup;return b.x<10&&Math.abs(b.z+(z-b.z)*(11.4-b.x)/(x-b.x)-.7)<.95?[10.4,-1.6]:this.cup}
   const d=n.x-b.x,far=n.x>0?4.6:4.8;let k=-b.z/d
   const side=n.end*(END+WIDE)/2,q=(side-b.z)/d;if(d>.9&&b.z*n.end>1.5&&Math.abs(q)<.6)return [n.x+far*.6,side+q*far*.4] // the wide gap at the end is right there
   if(d<1.3||Math.abs(k)>.75)return [n.x-3.4,b.z*.1] // too close, or too far to one side: line up with the aisle first
   return [n.x+far,k*far]
  },
  ready(b){
   const [x,z]=this.goal(b),L=Math.hypot(x-b.x,z-b.z);for(let d=.4;d<L;d+=.35){const X=b.x+(x-b.x)*d/L,Z=b.z+(z-b.z)*d/L;for(const m of this.movers){const p=m.at(b.t+d/6.5);if(Math.hypot(p[0]-X,p[1]-Z)<.85)return false}}
   return true
  }
 },
 {
  key:'sting',no:17,name:'Sting',par:6,y:.4,
  tee:[-15.4,1.8],cup:[16.4,-1.8],
  span:{x:1,z:0,w:40,r:24},
  path:[[-15.4,1.8],[-9.4,-1.6],[-6,1.4],[-1,.6],[6.4,.6],[11.4,2.2],[16.4,-1.8]],
  course:[...SHOAL,{pts:[[.6,GLOW.z-GLOW.half],[6.4,GLOW.z-GLOW.half],[6.4,GLOW.z+GLOW.half],[.6,GLOW.z+GLOW.half]],open:[0,1,2,3],own:true}],extra:[],
  guard:log(12,-4.4,-1.8,.2),
  posts:[...JELLY.map((p,i)=>({...p,kind:'jelly',lamp:i,bounce:.75})),{x:14.6,z:3,r:.5,kind:'coral'}],slow:[],
  doors:[{x:.5,z:GLOW.z,half:GLOW.half,need:7}],
  lost:b=>b.x>.6&&b.x<6.4&&(!played(b)||Math.abs(b.z-GLOW.z)>GLOW.half),
  flags:[{at:[-3.4,.8],reached:b=>played(b)&&JELLY.every(p=>Math.hypot(p.x-b.x,p.z-b.z)>p.r+.7)},{at:[7.4,3.6],reached:b=>b.x>6.9}],
  goal(b){
   if(b.x>6)return home(this,b)
   if(played(b)){const d=3.6-b.x,k=(GLOW.z-b.z)/d;return Math.abs(k)<.26?[8.6,GLOW.z+k*(8.6-3.6)]:[Math.min(b.x-.4,-2.4),GLOW.z+.1]}
   const p=JELLY.filter((_,i)=>!(b.open>>i&1)).sort((p,q)=>Math.hypot(p.x-b.x,p.z-b.z)-Math.hypot(q.x-b.x,q.z-b.z))[0],L=Math.hypot(p.x-b.x,p.z-b.z);return [p.x+(p.x-b.x)/L*.5,p.z+(p.z-b.z)/L*.5]
  }
 },
 {
  key:'showtime',no:18,name:'Showtime',par:6,y:.4,
  tee:[-17,-2.4],cup:[16.4,.4],
  span:{x:0,z:0,w:42,r:25},
  path:[[-17,-2.4],[-13.6,2],[-11.4,2.4],[-8.8,-1.4],[-6.6,-2],[6.3,-1],[10.6,-2.8],[14.4,-2.6],[16.4,.4]],
  course:[{pts:[[-19,-4.6],[18.2,-4.6],[18.2,4.6],[-19,4.6]]}],
  flats:[[[-19,-4.6],[BAYOU.x1,-4.6],[BAYOU.x1,4.6],[-19,4.6]],[[BAYOU.x2,-4.6],[18.2,-4.6],[18.2,4.6],[BAYOU.x2,4.6]]],
  extra:[...DUNES.map(d=>[...d,.3,{kind:'castle',bounce:.5}]),[...WEDGES,.26,{kind:'wedge',bounce:.6}],[RISER.x1,RISER.z1,RISER.x2,RISER.z1,.12,{kind:'riser'}],[RISER.x2,RISER.z1,RISER.x2,RISER.z2,.12,{kind:'riser'}],[RISER.x2,RISER.z2,RISER.x1,RISER.z2,.12,{kind:'riser'}],[RISER.x1,RISER.z2,RISER.x1,RISER.z1,.12,{kind:'riser'}],[-5.6,-3.6,5,-3.6,.12,{kind:'rope',bounce:.6}],[-5.6,3.6,5,3.6,.12,{kind:'rope',bounce:.6}]],
  posts:[{x:-11,z:-3.4,r:.5,kind:'coral'},{x:17.2,z:2.4,r:.3,kind:'mic'}],slow:[],
  surf:{every:4,run:3.2,from:-13.6,line:BAYOU.x2,water:BAYOU,near:6.2,far:9.9,pull:9.6,big:1.5},
  goal(b){
   const W=BAYOU
   if(b.x<DUNES[0][0]+.4)return b.x>DUNES[0][0]-1&&b.z<1?[b.x-.6,2.4]:b.z>1.4?[-11.8,b.z+(2.4-b.z)*.5]:[-12.2,3]
   if(b.x<DUNES[1][0]+.4){const k=(-2.4-b.z)/(-7-b.x),at=b.z+k*(DUNES[1][0]-b.x);return at<-.4&&at>-4&&Math.abs((-3.4-b.z)-k*(-11-b.x))>.95?[-7,-2.4]:b.x>-10.4?[Math.min(b.x,-10),-1]:[-10.2,-.9]}
   if(b.x<W.x1)return [-3.6,b.z+(-2.7-b.z)*(-3.6-b.x)/(6.2-b.x)]
   if(b.x<WEDGES[0]+.35){const k=(-2.9-b.z)/(8.4-b.x);return b.z<-2.1?[10.4,-2.9]:b.x<7.4&&Math.abs(k)<1.1?[9.6,-2.9+k*1.2]:[6.4,-2.9]}
   const clear=(x,z)=>[[RISER.x1,RISER.z1],[RISER.x2,RISER.z1],[RISER.x1,RISER.z2],[RISER.x2,RISER.z2]].every(([X,Z],i,a)=>{const c=(X-b.x)*(z-b.z)-(Z-b.z)*(x-b.x);const c0=(a[0][0]-b.x)*(z-b.z)-(a[0][1]-b.z)*(x-b.x);return c*c0>0&&Math.abs(c)/Math.hypot(x-b.x,z-b.z)>.42})
   if(b.x>RISER.x2+.3)return this.cup
   if(b.z>RISER.z2+.3&&b.x>9)return b.x>12.6?this.cup:[14.4,3.2]
   if(b.z>.6&&b.x>WEDGES[0])return b.z>2.3?[14.4,3.2]:[Math.min(b.x,10.4),3.2]
   return b.z<-1.9?[14.7,-2.9]:[Math.min(b.x,10.2),-2.9]
  },
  ready(b){const [x,z]=this.goal(b);return b.x>BAYOU.x1||b.x<-8.4||!!catching(b,Math.atan2(z-b.z,x-b.x),Math.hypot(x-b.x,z-b.z),this)}
 }
]
const HOLES=DEFS.map(h=>solid(ground(h.guard?{...h,extra:[...h.extra,[h.guard.x,h.guard.z1,h.guard.x,h.guard.z2,.17,{kind:'log',bounce:.5}]]}:h)))
return {POOL,LOG,ROPE,CASTLE,ROCK,RACK,PIER,BAY,CRATES,ROPED,CLEATS,BARRELS,CRAB,GATES,CHANNEL,RAMPS,REEF,BUOYS,SLUICE,CLAMS,LANES,ROWS,HALF,liveLane,WIND,BOOM,HOLD,FLOATS,CURRENT,HULKS,SPAN,BERTH,GULLS,SWIRL,WRECK,CHEST,LAMPS,PADS,FORKS,STONE,cue,NUTS,SETS,CAUSEWAY,LOGS,cleared,ROWSEATS,AISLE,END,WIDE,JELLY,GLOW,played,BAYOU,DUNES,WEDGES,RISER,BEAT,CUES,GRIP,HOLES,LOOSE}}

/* ==================== WAVELENGTH/OCEAN: waves, sand, palms, huts and boats shared by the island holes ==================== */
FILES['wavelength/ocean']=parts=>{'use strict'
// Island scenery for Wavelength: the sea and its waves, sand, palms, green hills, huts, boats, and the boardwalk.
const {T,std,matte,flat,texture,add,box,rod,ball,lay,group,plant,setSpot,calm,play,wobble,soft}=parts.draw
const {rand,mix,shell}=parts.outdoors
const {within,crest}=parts.physics

const SEA=.28 // how high the water stands
const smooth=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)}
// Copies of one shape, each with its own place, turn and size: [x,y,z, turn x,y,z, size x,y,z, color]
const spin=new T.Quaternion(),tilt=new T.Euler(),spot=new T.Vector3(),size=new T.Vector3(),whole=new T.Matrix4()
function scatter(geo,mat,list){
 const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((s,i)=>{m.setMatrixAt(i,whole.compose(spot.set(s[0],s[1],s[2]),spin.setFromEuler(tilt.set(s[3],s[4],s[5],'YXZ')),size.set(s[6],s[7],s[8])));if(s[9])m.setColorAt(i,new T.Color(s[9]))})
 m.castShadow=m.receiveShadow=true;group(0,0,0,0,g=>g.add(m));return m
}

/* ---------- the sea ---------- */
// The net of light the sun draws on shallow water: bright where two cells meet. It repeats without a seam.
const web=()=>texture(384,384,(g,w)=>{
 const q=rand(23),n=7,P=Array.from({length:n*n},(_,i)=>[(i%n+q(.08,.92))*w/n,((i/n|0)+q(.08,.92))*w/n]),img=g.createImageData(w,w),c=w/n
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
  const X=x+Math.sin(y/w*12.566)*7,Z=y+Math.sin(x/w*12.566)*7,a=Math.floor(X/c),b=Math.floor(Z/c);let d1=1e9,d2=1e9
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const u=((a+i)%n+n)%n,v=((b+j)%n+n)%n,p=P[v*n+u],d=Math.hypot(p[0]+(a+i-u)*c-X,p[1]+(b+j-v)*c-Z);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
  const e=Math.max(0,1-(d2-d1)/(5+9*(.5+.5*Math.sin(x/w*6.283)*Math.cos(y/w*6.283)))),k=(y*w+x)*4;img.data[k]=img.data[k+1]=img.data[k+2]=255;img.data[k+3]=255*e*e*(3-2*e)}
 g.putImageData(img,0,0)})
let net
// near and deep are the colors close by and far out. far is what the horizon fades to, and glint is a path of light from the sun.
function sea({near='#4fd8cf',mid='#1fb0bf',deep='#2a86b4',far='#ffd9bd',glint}={}){
 const t=texture(1024,1024,(g,w)=>{const c=w/2,k=g.createRadialGradient(c,c,4,c,c,c);k.addColorStop(0,near);k.addColorStop(.05,near);k.addColorStop(.14,mid);k.addColorStop(.42,deep);k.addColorStop(1,far);g.fillStyle=k;g.fillRect(0,0,w,w)
  if(glint){const [a,color]=glint;g.save();g.translate(c,c);g.rotate(a);const q=rand(7);for(let i=0;i<240;i++){const x=q(60,c),y=q(-1,1)*x*.075;g.fillStyle=color;g.globalAlpha=q(.12,.5);g.fillRect(x,y,q(1,2.6),q(3,15))}g.restore()}})
 lay(new T.CircleGeometry(400,72),flat('#fff',{map:t}),0,SEA-.02,0).receiveShadow=false
 net||=web();net.wrapS=net.wrapT=1000
 const sheets=[[.05,.2,11,'#ffffff'],[.012,.14,19,'#dffcff']].map(([y,opacity,wide,color],i)=>{const map=net.clone?net.clone():net;map.needsUpdate=true;map.wrapS=map.wrapT=1000;map.repeat.set(120/wide,120/wide)
  const alpha=texture(256,256,(g,w)=>{const k=g.createRadialGradient(w/2,w/2,10,w/2,w/2,w/2);k.addColorStop(0,'#fff');k.addColorStop(.55,'#777');k.addColorStop(1,'#000');g.fillStyle=k;g.fillRect(0,0,w,w)})
  const m=lay(new T.PlaneGeometry(120,120),flat(color,{map,alphaMap:alpha,transparent:true,opacity,depthWrite:false}),4,SEA+y*.1,0);m.raycast=()=>{};return {map,i}})
 return s=>{const k=calm.matches?0:s;for(const {map,i} of sheets){map.offset.x=(i?-.012:.018)*k;map.offset.y=Math.sin(k*(i?.21:.33)+i)*.05}}
}
// The wave is the water's own surface, lifted. It fades out at the back, the front and both ends, so it has no edges.
const SHAPE=[[-4.4,0],[-3.6,.05],[-2.8,.17],[-2,.37],[-1.3,.6],[-.7,.82],[-.25,.96],[.05,1],[.3,.93],[.5,.7],[.66,.42],[.84,.17],[1.1,.04],[1.4,0]]
const back=d=>{const i=SHAPE.findIndex(p=>p[0]>d);if(i<=0)return 0;const [a,b]=[SHAPE[i-1],SHAPE[i]];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}
const TONES=['#2fb4c0','#2fb4c0','#27a9ba','#1c9ab2','#148ca9','#1c9bb2','#4cc4c8','#d8fff6','#ffffff','#a5efe4','#35b3c0','#4cc6c8','#d9fbf4','#d9fbf4'],THICK=[0,.25,.6,.88,.96,.97,.97,1,1,1,.95,.75,.4,0]
function roller(z1,z2,n,seed,{bow=0,taper=1.5,puffs=2.4,puff=.17,foamy=true}={}){
 const q=rand(seed),mid=(z1+z2)/2,half=(z2-z1)/2,at=i=>z1+(z2-z1)*i/n,bend=z=>-bow*((z-mid)/half)**2+Math.sin(z*2.1+seed)*.07,end=z=>smooth(0,taper,half-Math.abs(z-mid)),M=SHAPE.length
 const pos=[],col=[],idx=[],c=new T.Color();for(let i=0;i<=n;i++){const z=at(i),e=end(z);SHAPE.forEach(([d,y],k)=>{
  pos.push(d+bend(z),y*e*(1+Math.sin(z*1.3+seed)*.05),z);c.set(foamy?TONES[k]:k===7||k===8?'#a6f0e6':k<6?'#26b2bf':'#5fdcd3');col.push(c.r,c.g,c.b,THICK[k]*Math.min(1,e*1.6)*(foamy?1:Math.min(1,SHAPE[k][1]*1.2)*.8));if(i<n&&k<M-1){const a=i*M+k,b=a+M;idx.push(a,b,a+1,a+1,b,b+1)}})}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx)
 const body=add(g,flat('#ffffff',{vertexColors:true,transparent:true,side:T.DoubleSide}),0,0,0,false);body.renderOrder=3;body.frustumCulled=false;body.raycast=()=>{}
 const spots=Array.from({length:Math.round((z2-z1)*puffs)},()=>{const z=q(z1+.3,z2-.3),e=end(z);return {z,d:q(-.05,.5)+bend(z),y:e,r:puff*q(.5,1.15)*(.35+.65*e),s:q(0,6.3)}})
 const foam=plant(new T.SphereGeometry(1,12,8),flat('#fff'),spots.map(p=>[0,0,p.z,p.r,p.r]));foam.renderOrder=4;foam.castShadow=false;foam.frustumCulled=false;foam.raycast=()=>{}
 return (x,y,tall,wide,t)=>{body.visible=foam.visible=tall>.012;if(!body.visible)return
  body.position.set(x,y,0);body.scale.set(wide,tall,1)
  spots.forEach((p,i)=>{const w=calm.matches?0:Math.sin(t*9+p.s),r=p.r*(.45+Math.min(1,tall*1.8)*.65)*(1+w*.12);setSpot(foam,i,[x+p.d*wide,y+p.y*tall*(1-Math.max(0,p.d-.2)*1.1)-r*.12+w*.012,p.z,r*1.3,r*.62])});foam.instanceMatrix.needsUpdate=true}
}
// The lagoon, painted: sand at its banks, then bands of deeper and deeper blue, with coral, starfish and sea grass on the bottom.
// Over the painting go the net of light, sunrise colors on the surface, foam that breathes along the banks, and a few fish.
const wander=(a,s)=>Math.sin(a*2+s)*.5+Math.sin(a*3+s*2.3)*.32+Math.sin(a*5+s*1.7)*.18
function lagoon({x1,x2,z1,z2},W){
 const L=x2-x1,D=z2-z1,cx=(x1+x2)/2,cz=(z1+z2)/2,S=144,q=rand(12)
 const floor=texture(Math.round(L*S),Math.round(D*S),(g,w,H)=>{
  g.fillStyle='#f6dfae';g.fillRect(0,0,w,H)
  // Each band is a wobbly shape inside the last one, open to the sea side at the back
  const bands=[['#d5ecc6',.45],['#a5e8d3',.8],['#74dccf',1.2],['#48cbc9',1.65],['#2bb5c0',2.1],['#1b9fb4',2.55]]
  bands.forEach(([c,d],i)=>{const e=n=>d*S*(1+wander(n,i*1.3+2)*.28);g.save();g.shadowColor='#0b6f8655';g.shadowBlur=16;g.fillStyle=c;g.beginPath()
   const P=[];for(let k=0;k<=30;k++)P.push([w-e(k/30*5+4),H*k/30]);for(let k=30;k>=0;k--)P.push([e(k/30*5+1)*.95,H*k/30]);P.forEach((p,k)=>k?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.restore()})
  const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#0e86a566');k.addColorStop(.55,'#0e86a500');g.globalCompositeOperation='source-atop';g.fillStyle=k;g.fillRect(w*.24,0,w*.52,H);g.globalCompositeOperation='source-over'
  const branch=(x,y,a,l,t)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.lineWidth=t;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(t>4)for(const s of [-.5,.42])branch(X,Y,a+s*q(.7,1.3),l*q(.66,.86),t*.72)}
  const coral=(x,y,z,c)=>{for(const [o,color,al] of [[9,'#0b5f78',.3],[0,c,.88]]){const keep=[x*w+o,y*H+o];g.globalAlpha=al;g.strokeStyle=color;g.lineCap='round';for(let i=0;i<5;i++)branch(...keep,i*1.257+x*9,z,z*.42)}g.globalAlpha=1}
  for(const c of [[.3,.2,25,'#ff7d8e'],[.36,.29,19,'#ffb45e'],[.27,.32,15,'#c98be0'],[.7,.72,25,'#ff8f6b'],[.64,.8,18,'#f06fa8'],[.74,.85,15,'#ffc56b'],[.68,.16,20,'#c98be0'],[.75,.23,15,'#ff7d8e'],[.31,.8,20,'#f06fa8'],[.25,.7,14,'#ffb45e']])coral(...c)
  for(const [x,y,n] of [[.41,.13,8],[.6,.9,8],[.4,.9,7],[.78,.5,6],[.22,.52,6]])for(let i=0;i<n;i++){const X=x*w+q(-46,46),Y=y*H+q(-20,20);g.strokeStyle=i%2?'#2f9d7c':'#58bb86';g.globalAlpha=.8;g.lineWidth=7;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+q(-18,18),Y-26,X+q(-22,22),Y-q(46,72));g.stroke()}
  g.globalAlpha=.95;for(const [x,y,z,c] of [[.12,.34,21,'#ff8a5c'],[.885,.3,23,'#f2657f'],[.15,.82,17,'#ffc04d'],[.9,.74,18,'#ff8a5c'],[.51,.86,20,'#ffb45e']]){g.fillStyle=c;g.strokeStyle=c;g.lineJoin='round';g.lineWidth=z*.42;g.beginPath();for(let i=0;i<10;i++){const a=i*.6283+x*7,R=i%2?z*.42:z;g.lineTo(x*w+Math.cos(a)*R,y*H+Math.sin(a)*R)}g.closePath();g.fill();g.stroke()}
  for(let i=0;i<70;i++){const side=i%2,x=side?w-q(10,95):q(10,95);g.globalAlpha=q(.5,.9);g.fillStyle=['#ffffff','#f3b8a4','#d8b98a','#c9a57a'][i%4];g.beginPath();g.ellipse(x,q(0,H),q(3,7),q(2,5),q(0,3),0,7);g.fill()}
  g.globalAlpha=1})
 floor.anisotropy=8
 const put=(w,d,mat,x,y,z,order=0)=>{const m=lay(new T.PlaneGeometry(w,d),mat,x,y,z);m.renderOrder=order;m.raycast=()=>{};return m},clear=(map,o={})=>flat('#ffffff',{map,transparent:true,depthWrite:false,...o})
 put(L,D,flat('#ffffff',{map:floor}),cx,W,cz)
 const nets=[[3.6,.34],[6,.2]].map(([wide,opacity])=>{const map=net.clone();map.needsUpdate=true;map.wrapS=map.wrapT=1000;map.repeat.set(L/wide,D/wide);put(L,D,clear(map,{opacity}),cx,W+.006,cz,1);return map})
 // Sunrise on the surface: soft pink and gold strokes that drift
 const sky=texture(1024,512,(g,w,H)=>{const q=rand(41);for(let i=0;i<46;i++){const x=q(0,w),y=q(0,H),l=q(50,190),t=q(3,10),c=['#ffd9a0','#ffb3a6','#fff3d0'][i%3];g.globalAlpha=q(.25,.7);g.fillStyle=c;for(const X of [x-w,x,x+w]){g.beginPath();g.ellipse(X,y,l*.5,t*.5,q(-.05,.05),0,7);g.fill()}}});sky.wrapS=1000
 put(L-1.6,D,clear(sky,{opacity:.5}),cx,W+.01,cz,1)
 // Foam along both banks
 const lap=texture(128,512,(g,w,H)=>{const q=rand(8),at=y=>w*.42+Math.sin(y/H*12.566)*17+Math.sin(y/H*31.4)*7;const line=(o,t,a)=>{g.globalAlpha=a;g.strokeStyle='#fff';g.lineWidth=t;g.lineJoin='round';g.beginPath();for(let y=-8;y<=H+8;y+=8)g.lineTo(at(y)+o,y);g.stroke()};line(0,15,1);line(27,5,.75);line(44,3,.45);for(let i=0;i<60;i++){const y=q(0,H);g.globalAlpha=q(.4,.9);g.beginPath();g.arc(at(y)+q(4,42),y,q(1.5,4.5),0,7);g.fillStyle='#fff';g.fill()}})
 const shore=[[x1+.42,0],[x2-.42,Math.PI]].map(([x,a])=>{const m=put(1,D,clear(lap,{opacity:.95}),x,W+.014,cz,2);m.rotation.z=a;return m})
 // Fish. They keep to the bottom and never come near the ball
 const body=new T.Shape();body.moveTo(.2,0);body.quadraticCurveTo(.08,.1,-.1,.02);body.lineTo(-.22,.1);body.lineTo(-.18,0);body.lineTo(-.22,-.1);body.lineTo(-.1,-.02);body.quadraticCurveTo(.08,-.1,.2,0)
 const shape=new T.ShapeGeometry(body),fish=Array.from({length:9},(_,i)=>{const m=lay(shape,flat(i<3?'#ff9a4d':'#0c7f9a',{transparent:true,opacity:i<3?.95:.62,depthWrite:false}),0,W+.004,0);m.renderOrder=1;m.raycast=()=>{};m.scale.setScalar(i<3?.95:1.15);return {m,a:i<3?i*.34:2.6+(i-3)*.27,r:i<3?.86:1+(i%3)*.16}})
 return t=>{
  const s=calm.matches?0:t;nets.forEach((m,i)=>m.offset.set(s*(i?-.016:.022),Math.sin(s*(i?.23:.31))*.06));sky.offset.x=s*.008
  shore.forEach((m,i)=>m.position.x=(i?x2-.4:x1+.4)+Math.sin(s*1.1+i*2)*.07*(i?-1:1))
  for(const f of fish){const a=s*.32+f.a,x=Math.cos(a)*2.6*f.r,z=Math.sin(a)*1.45*f.r+Math.sin(a*3)*.14,b=a+.05;f.m.position.x=cx+x;f.m.position.z=cz+z;f.m.rotation.z=-Math.atan2(Math.sin(b)*1.45*f.r+Math.sin(b*3)*.14-z,Math.cos(b)*2.6*f.r-x)+Math.sin(s*9+f.a*8)*.13}
 }
}
// lane: [z from, z to] of the beach wave. out: the same for each stretch of open sea beside the hole.
function surf(h,Y,{lane,out}){
 const s=h.surf,start=s.water.x1+.1
 const wave=roller(...lane,30,9,{bow:.45,puffs:7,puff:.15}),swells=out.map(([a,b],i)=>roller(a,b,44,21+i*8,{bow:2.4,taper:5,puffs:.6,puff:.1,foamy:false}))
 // What it leaves on the sand: lace of foam that thins out toward the back, then drains away
 const lace=texture(512,512,(g,w)=>{const r=rand(4);const k=g.createLinearGradient(0,0,w,0);k.addColorStop(0,'#c9fff600');k.addColorStop(.35,'#ffffff77');k.addColorStop(.82,'#ffffffdd');k.addColorStop(1,'#ffffff00');g.fillStyle=k;g.fillRect(0,0,w,w);g.globalCompositeOperation='destination-out'
  for(let i=0;i<620;i++){const x=w*r(),y=r(0,w),R=(6+17*(1-x/w))*r(.6,1.25);g.beginPath();for(let a=0;a<7;a++){const f=a/7*6.283+x,z=R*(a%2?.86:1.08);g.lineTo(x+Math.cos(f)*z,y+Math.sin(f)*z*.85)}g.fill()}})
 const long=5.5,[z1,z2]=lane,film=lay(new T.PlaneGeometry(1,z2-z1),flat('#fff',{map:lace,transparent:true,depthWrite:false}),0,Y+.022,(z1+z2)/2);film.renderOrder=2;film.raycast=()=>{}
 const big=s.big||1,tall=x=>.6*big*smooth(start-.4,start+2.6,x)*(1-smooth(s.line-4,s.line,x)*.8),low=x=>.3*smooth(s.from,s.from+4,x)*(1-smooth(s.line-6,s.line+1,x)*.9) // it shrinks as it climbs the beach
 let lead=0,was=0
 return {
  // how high the sea stands at x, and how high a ball rides above the sand
  lift(x,t){const c=crest(h,t);return c===null?0:low(c)*back(x-c)},over(x,t){const c=crest(h,t);return c===null?0:tall(c)*back(x-c-lead)*.97},
  tick(t,b){
   const c=crest(h,t),k=((t%s.every)+s.every)%s.every,dt=Math.min(.1,Math.abs(t-was));was=t
   const want=c!==null&&b?.surf?Math.max(0,Math.min(1.2,b.x-c)):0;lead+=(want-lead)*(1-Math.exp(-dt*16)) // the lip stays under the ball it carries
   if(c!==null){const x=Math.min(s.line-1.1,c+lead);wave(x,Y,c>start?tall(c):0,Math.max(.1,Math.min(1,(x-start+.5)/3.6)),t);swells.forEach(f=>f(c,SEA,low(c),1.15,t));film.visible=x>start+1;const L=Math.min(long,Math.max(.1,x-start));film.scale.x=L;film.position.x=x-L/2+.3;film.material.opacity=.8}
   else{wave(0,0,0,1,t);swells.forEach(f=>f(0,0,0,1,t));const o=(k-s.run)/(s.every-s.run);film.visible=true;film.scale.x=long;film.position.x=s.line-long/2+.1-o*o*1.6;film.material.opacity=.8*(1-o)}
  }
 }
}

/* ---------- land ---------- */
let grain
const sandy=()=>{if(grain)return grain;grain=texture(512,512,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);const q=rand(31);for(let i=0;i<9;i++){g.strokeStyle='#d9b98a';g.globalAlpha=.2;g.lineWidth=q(3,9);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,i*w/9+Math.sin(x/w*6.283*2+i*2)*9);g.stroke()}g.globalAlpha=1;for(let i=0;i<9000;i++){g.fillStyle=['#c99a6433','#ffffff88','#a9784a22'][i%3];g.fillRect(q(0,w),q(0,w),q(1,2.4),q(1,2.4))}});grain.wrapS=grain.wrapT=1000;return grain}
// A beach as a grid of heights. high(x,z) gives the ground, and anything under the sea is just hidden by it.
function beach(x1,x2,z1,z2,high,{dry='#f8e2b4',wet='#d9b581',grass='#6fae58',green=()=>0}={}){
 const n=Math.round((x2-x1)/.9),m=Math.round((z2-z1)/1.1),g=new T.PlaneGeometry(x2-x1,z2-z1,n,m),a=g.attributes.position,col=[],c=new T.Color(),D=new T.Color(dry),W=new T.Color(wet),G=new T.Color(grass),u=g.attributes.uv
 for(let i=0;i<a.count;i++){const x=a.getX(i)+(x1+x2)/2,z=-a.getY(i)+(z1+z2)/2,y=high(x,z);a.setZ(i,y);c.copy(W).lerp(D,smooth(SEA+.01,SEA+.11,y)).lerp(G,Math.min(1,green(x,z,y)));col.push(c.r,c.g,c.b);u.setXY(i,x/6,z/6)}
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals()
 return Object.assign(lay(g,new T.MeshStandardMaterial({map:sandy(),vertexColors:true,roughness:1}),(x1+x2)/2,0,(z1+z2)/2),{receiveShadow:true})
}
// Planks laid across, on posts
function boardwalk(pts,Y,color='#c08a56'){
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x1=Math.min(...xs),x2=Math.max(...xs),z1=Math.min(...zs),z2=Math.max(...zs)
 const t=texture(1024,256,(g,w,H)=>{const q=rand(12);for(let i=0;i<16;i++){const x=i*64;g.fillStyle=color;g.fillRect(x,0,64,H);g.fillStyle=i%3?'#ffffff':'#5a3418';g.globalAlpha=q(.02,.2);g.fillRect(x,0,64,H);g.globalAlpha=.2;g.strokeStyle='#6b3f1f';g.lineWidth=2;for(let k=0;k<4;k++){const a=x+q(8,56);g.beginPath();g.moveTo(a,0);g.quadraticCurveTo(a+q(-7,7),H/2,a+q(-3,3),H);g.stroke()}g.globalAlpha=1;g.fillStyle='#5a3418';g.fillRect(x,0,4,H);g.fillStyle='#ffffff40';g.fillRect(x+4,0,3,H);for(const y of [22,H-22]){g.fillStyle='#4a2c16';g.beginPath();g.arc(x+34,y,4,0,7);g.fill()}}})
 t.wrapS=1000;t.repeat.set(1,1);const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])))),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)-x1)/7.2,(u.getY(i)+z2)/(z2-z1));lay(g,new T.MeshStandardMaterial({map:t,roughness:.85}),0,Y+.01,0).receiveShadow=true
}
// Posts with a rope hanging between them
function ropes([x1,z1],[x2,z2],Y,n=8){
 const L=[],post=[];for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n;post.push([x,Y+.24,z,.1,.48,i%2?'#ffffff':'#e0457b'])
  if(i<n)for(let k=0;k<6;k++){const f=(i+(k+.5)/6)/n,a=k/6,b=(k+1)/6,y=u=>.42-Math.sin(u*Math.PI)*.16,d=Math.atan2(y(b)-y(a),(x2-x1)/n/6);L.push([x1+(x2-x1)*f,Y+(y(a)+y(b))/2,z1+(z2-z1)*f,0,0,d+Math.PI/2,1,Math.hypot(x2-x1,z2-z1)/n/6*1.04,1])}}
 plant(new T.CylinderGeometry(1,1,1,12),std('#fff',{roughness:.6}),post);plant(new T.SphereGeometry(1,12,8),std('#fff',{roughness:.5}),post.map(p=>[p[0],Y+.5,p[2],.12,.12,p[5]]));scatter(new T.CylinderGeometry(.035,.035,1,7),matte('#f3ddb0'),L)
}

/* ---------- plants ---------- */
let leaf
function frond(){ // one drooping palm leaf, one unit long, with ragged edges
 if(leaf)return leaf;const n=9,pos=[],idx=[]
 for(let i=0;i<=n;i++){const t=i/n,x=t*.98,y=.34*Math.sin(t*1.9)-.62*t*t,w=(.03+.19*Math.sin(Math.PI*Math.min(1,t*.9+.08)))*(i%2?1:.62);pos.push(x,y,0,x+.05,y-w*.42,w,x+.05,y-w*.42,-w)
  if(i<n){const a=i*3;idx.push(a,a+1,a+3,a+1,a+4,a+3,a,a+3,a+2,a+2,a+3,a+5)}}
 leaf=new T.BufferGeometry();leaf.setAttribute('position',new T.Float32BufferAttribute(pos,3));leaf.setIndex(idx);leaf.computeVertexNormals();return leaf
}
const LEAVES=['#2f9a55','#3dab5c','#24834a','#4fb964']
// Palm trees: [x, z, height, lean direction, ground height]. Few draw calls, however many trees.
function palms(list,{leaves=LEAVES,wood='#a87748'}={}){
 const trunk=[],green=[],nuts=[]
 list.forEach(([x,z,h,way=0,y=.3],k)=>{const q=rand(k*37+Math.round(h*100)+3),bend=h*q(.12,.24),n=9,at=t=>[x+Math.cos(way)*bend*t*t,y+h*t,z+Math.sin(way)*bend*t*t]
  for(let i=0;i<n;i++){const a=at(i/n),b=at((i+1)/n),d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d),r=.028*h*(1-.45*i/n)+.03;trunk.push([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.asin(d[2]/L),0,-Math.asin(d[0]/L),r,L*1.08,r,i%2?wood:'#94683d'])}
  const [tx,ty,tz]=at(1),s=h*.47+.5,m=11;for(let i=0;i<m;i++)green.push([tx,ty,tz,0,i/m*6.283+q(-.2,.2),q(-.34,.42),s*q(.85,1.1),s*q(.85,1.1),s*1.15,leaves[(i+k)%leaves.length]]);for(let i=0;i<3;i++)nuts.push([tx+Math.cos(i*2.1)*.17,ty-.13,tz+Math.sin(i*2.1)*.17,.034*h+.03,.034*h+.03])})
 scatter(new T.CylinderGeometry(.86,1.1,1,9),matte('#fff'),trunk);plant(new T.SphereGeometry(1,10,8),std('#6b4024',{roughness:.7}),nuts)
 return scatter(frond(),new T.MeshStandardMaterial({color:'#fff',roughness:.8,side:T.DoubleSide,flatShading:true}),green)
}
function shakyPalm(toy,x,z,h,way,y,lines){
 const g=group(x,y,z,0,()=>palms([[0,0,h,way,0]]))
 toy(x+Math.cos(way)*h*.16,y+h*.92,z+Math.sin(way)*h*.16,h*.3,fx=>{fx.rustle();if(lines)fx.say(fx.pick(lines),'happy');fx.burst(x,y+h*.9,z,14,2,['#4fb964','#2f9a55','#8fd46a']);play(950,k=>{g.rotation.z=wobble(k,3)*.08})});return g
}
// Low bushes with flowers: [x, z, size, ground height]
function bushes(list,blooms=['#ff5f8f','#ffb03a','#ffffff','#ff7a4a']){
 const q=rand(19),g=[],f=[];for(const [x,z,s,y=.3] of list)for(let i=0;i<5;i++){const a=i*1.26+q(0,.6),d=i?s*.55:0,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d,w=s*q(.42,.62);g.push([X,y+w*.5,Z,w,w*q(.8,1.05),['#3f9a4e','#2f8748','#57ad55'][i%3]]);for(let k=0;k<4;k++){const b=q(0,6.283),e=q(.35,1.1);f.push([X+Math.cos(b)*Math.cos(e)*w,y+w*.5+Math.sin(e)*w*.95,Z+Math.sin(b)*Math.cos(e)*w,.075*s+.04,.05*s+.03,blooms[(i+k)%blooms.length]])}}
 plant(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({roughness:1,flatShading:true}),g);plant(new T.SphereGeometry(1,8,6),matte('#fff'),f).castShadow=false
}
// A round green hill out at sea or behind the beach. far mixes it into the sky.
function hill(x,z,r,h,seed,{far=0,haze='#ffd9c0',long=1,base='#f3d9a4'}={}){
 const q=rand(seed),N=40,M=12,a0=q(0,6),ridge=Array.from({length:N},(_,i)=>{const a=i/N*6.283;return .8+.13*Math.sin(a*2+a0)+.09*Math.sin(a*5+seed)+q(-.03,.03)})
 const rows=Array.from({length:M+1},(_,j)=>{const k=j/M,w=Math.cos(k*Math.PI/2)**.72;return Array.from({length:N+1},(_,i)=>{const a=i%N/N*6.283,b=ridge[i%N]*(1-k)+k,n=j&&j<M?q(-.02,.02):0;return [x+Math.cos(a)*w*b*r*long+n*r,k*h*(.94+.1*Math.sin(a*3+j+seed)*(j<M)),z+Math.sin(a)*w*b*r+n*r]})})
 const C=['#4c9f52','#3b8c4a','#64b25a','#357f47'].map(c=>new T.Color(c)),S=new T.Color(base)
 add(shell(rows,(y,j,i)=>mix(j?C[(i*3+j*5+(i>>2))%4]:S,haze,far)),new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}),0,0,0,far<.2)
}

/* ---------- the harbor ---------- */
// A small house on stilts, with its door on the +z side
function hut(x,z,turn,y,[wall,roof],k=1){
 return group(x,y,z,turn,g=>{g.scale.setScalar(k);const w=matte(wall),r=matte(roof),wood=matte('#8a5a34'),white=matte('#fff6e4')
  for(const a of [-1,1])for(const b of [-1,1])rod(.09,1.3,wood,a*1.15,.35,b*.95);box(3.4,.14,3.6,wood,0,1,.35);box(2.7,1.7,2.3,w,0,1.92,0)
  const s=new T.Shape([[-1.35,0],[1.35,0],[0,.95]].map(p=>new T.Vector2(...p)));for(const f of [-1,1])add(new T.ShapeGeometry(s),matte(wall,{side:T.DoubleSide}),0,2.77,f*1.14);for(const f of [-1,1])box(1.95,.12,3,r,f*.78,3.2,.1).rotation.z=-f*.62
  box(.62,1.15,.06,matte(roof),-.55,1.63,1.17);box(.8,.66,.05,white,.6,2,1.17);box(.62,.48,.05,flat('#ffd98a'),.6,2,1.2,false);for(const f of [-1,1])box(.05,.55,.05,white,f*1.6,1.35,2.05);box(3.3,.07,.07,white,0,1.62,2.05)})
}
// A little sailboat. It returns the group, so it can rock.
function sailboat(x,z,turn,k,color='#e0457b',sail='#ffffff'){
 return group(x,SEA,z,turn,g=>{g.scale.setScalar(k);const hull=add(new T.SphereGeometry(1,24,8,0,Math.PI*2,Math.PI/2,Math.PI/2),matte('#ffffff'),0,.52,0),rim=add(new T.CylinderGeometry(1,1,.13,28),matte(color),0,.56,0),deck=add(new T.CylinderGeometry(.9,.9,.03,28),matte('#c99560'),0,.63,0);hull.scale.set(1.65,.72,.66);for(const m of [rim,deck])m.scale.set(1.67,1,.68)
  rod(.045,3.6,matte('#8a5a34'),.1,2.3,0);for(const [p,c] of [[[[.2,.95],[.2,3.9],[1.75,1.05]],color],[[[0,.95],[0,3.5],[-1.35,.98]],sail]])add(new T.ShapeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q)))),matte(c,{side:T.DoubleSide}),0,0,0)})
}
// A pelican on a post
function pelican(x,y,z,turn){
 let beak,wings=[];const g=group(x,y,z,turn,()=>{const w=matte('#fffaf0'),gray=matte('#b9c3cf'),o=matte('#ff9a3a'),k=std('#1b2130');const b=ball(.36,w,0,.52,0);b.scale.set(1.25,1,.85);ball(.14,gray,-.46,.5,0).scale.set(1.5,.7,1);for(const s of [-1,1]){rod(.03,.24,o,.02,.12,s*.12);wings.push(group(-.04,.66,s*.27,0,()=>{const m=ball(.27,gray,-.08,-.1,s*.03);m.scale.set(1.35,.8,.3)}))}
  rod(.1,.5,w,.36,.92,0).rotation.z=-.25;ball(.19,w,.44,1.2,0);for(const s of [-1,1])ball(.028,k,.52,1.27,s*.15,false);const top=ball(.1,o,.86,1.12,0);top.scale.set(3.6,.42,.75);beak=group(.55,1.1,0,0,()=>{const m=ball(.16,matte('#ffc05a'),.3,-.09,0);m.scale.set(2.1,.8,.62)})})
 return {g,beak,wings}
}
// A crab. walk moves its legs, and claws snap.
function crab(x,y,z,k=1,color='#ff5a3c'){
 let claws=[];const g=group(x,y,z,-Math.PI/2,h=>{h.scale.setScalar(k);const m=std(color,{roughness:.45}),dark=std('#1b2130');const b=ball(.3,m,0,.24,0);b.scale.set(.85,.6,1.2);for(const s of [-1,1]){rod(.025,.16,m,.12,.46,s*.11);ball(.06,matte('#fff'),.12,.55,s*.11);ball(.032,dark,.165,.56,s*.11,false);for(let i=0;i<3;i++){const l=rod(.03,.3,m,-.1+i*.1,.13,s*.4);l.rotation.x=s*-.8}claws.push(group(.2,.3,s*.4,0,()=>{const c=ball(.14,m,.1,.05,0);c.scale.set(1.1,.8,.8);const t=ball(.07,m,.24,.13,0);t.scale.set(1.4,.6,.7);const u=ball(.07,m,.24,-.01,0);u.scale.set(1.4,.6,.7)}))}})
 return {g,claws}
}

/* ---------- the reef ---------- */
const REEFS=['#ff7d8e','#ffb45e','#c98be0','#ff8f6b','#f06fa8','#ffd166','#5fc9b8']
// Coral heads: [x, z, size, kind, height of the ground]. Kind 0 is a round brain, 1 is branches, 2 is a cluster of tubes. Few draw calls, however many.
function corals(list){
 const domes=[],twigs=[],tips=[],q=rand(77)
 list.forEach(([x,z,s,kind=0,y=SEA-.1],k)=>{const c=REEFS[Math.abs(Math.round(x*3.1+z*5.3)+kind)%7],pale=new T.Color(c).lerp(new T.Color('#fff'),.55)
  if(kind===0)for(let i=0;i<4;i++){const a=i*1.9+k,d=i?s*.62:0,r=s*(i?q(.4,.6):.86);domes.push([x+Math.cos(a)*d,y+r*.28,z+Math.sin(a)*d,r,r*q(.8,1),i%2?pale:c])}
  else if(kind===1){const up=(px,py,pz,a,lean,l,r,n)=>{const X=px+Math.cos(a)*Math.sin(lean)*l,Y=py+Math.cos(lean)*l,Z=pz+Math.sin(a)*Math.sin(lean)*l;twigs.push([(px+X)/2,(py+Y)/2,(pz+Z)/2,Math.asin(Math.sin(a)*Math.sin(lean)),0,-Math.asin(Math.cos(a)*Math.sin(lean)),r,l*1.08,r,c]);if(n)for(let i=0;i<2;i++)up(X,Y,Z,a+(i?1.2:-1.1)+q(-.3,.3),Math.min(1,lean*.6+q(.25,.5)),l*q(.62,.8),r*.76,n-1);else tips.push([X,Y,Z,r*1.2,r*1.3,pale])};for(let i=0;i<5;i++)up(x,y,z,i*1.257+k,q(.25,.6),s*q(.5,.7),s*.11,2)}
  else for(let i=0;i<7;i++){const a=i*2.4,d=s*.13*i**.5*1.5,h=s*q(.5,1.25)*(1-i*.05);twigs.push([x+Math.cos(a)*d,y+h/2,z+Math.sin(a)*d,Math.sin(a)*.12,0,-Math.cos(a)*.12,s*.17,h,s*.17,c]);tips.push([x+Math.cos(a)*(d+h*.06),y+h,z+Math.sin(a)*(d+h*.06),s*.2,s*.09,pale])}})
 if(domes.length)plant(new T.SphereGeometry(1,12,9),new T.MeshStandardMaterial({roughness:.9,flatShading:true}),domes)
 if(twigs.length)scatter(new T.CylinderGeometry(.82,1.05,1,8),matte('#fff'),twigs);if(tips.length)plant(new T.SphereGeometry(1,9,7),matte('#fff'),tips)
}
// Reef under shallow water: soft patches of color, seen through the surface
function shallows(list){
 const pic=texture(512,512,(g,w)=>{const q=rand(61),c=w/2,k=g.createRadialGradient(c,c,20,c,c,c);k.addColorStop(0,'#bff3df');k.addColorStop(.6,'#8fe6d6bb');k.addColorStop(1,'#8fe6d600');g.fillStyle=k;g.fillRect(0,0,w,w)
  const spot=(x,y,r,c,a)=>{const s=g.createRadialGradient(x,y,0,x,y,r);s.addColorStop(0,c);s.addColorStop(.72,c);s.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=s;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  for(let i=0;i<26;i++){const a=q(0,6.283),d=Math.sqrt(q(0,1))*c*.6,x=c+Math.cos(a)*d,y=c+Math.sin(a)*d,r=q(24,58);spot(x+5,y+9,r*1.15,'#0f7f93',.3);for(let n=0;n<9;n++)spot(x+q(-.7,.7)*r,y+q(-.7,.7)*r,r*q(.22,.45),['#2f9d8f','#ff9b8f','#f0a35e','#b98ad8','#4fb39a','#e87ba4'][(i+(n%3?0:1))%6],.62)}})
 const mat=flat('#ffffff',{map:pic,transparent:true,depthWrite:false,opacity:.72});for(const [x,z,r,turn=0,long=1] of list){const m=lay(new T.CircleGeometry(r,36),mat,x,SEA-.012,z);m.rotation.z=turn;m.scale.x=long;m.raycast=()=>{}}
}
// One half of a scallop shell, standing up. The hinge is at the origin, and it opens toward +z.
function scallop(r,color,inside='#fff1ea'){
 const n=18,m=8,rows=Array.from({length:m+1},(_,j)=>{const k=j/m;return Array.from({length:n+1},(_,i)=>{const a=(i/n-.5)*2.5,rib=1+.055*Math.cos(i*Math.PI)*k,R=r*k*rib*(.86+.14*Math.cos(a));return [Math.sin(a)*R,Math.cos(a)*R*1.02,-Math.sin(k*Math.PI*.92)*r*.3*(1-Math.abs(a)*.22)]})})
 const dark=new T.Color(color),pale=new T.Color(color).lerp(new T.Color('#fff'),.5),g=shell(rows,(y,j,i)=>(j===m-1?pale:i%4<2?dark:dark.clone().lerp(pale,.45)))
 return group(0,0,0,0,()=>{add(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.5,flatShading:true,side:T.DoubleSide}));const s=add(g,matte(inside,{side:T.DoubleSide}),0,0,.035,false);s.scale.set(.93,.93,.9)})
}
// A sea turtle, swimming at the surface. head and fins can move.
function turtle(x,z,turn,k=1){
 let head,fins=[];const g=group(x,SEA,z,turn,h=>{h.scale.setScalar(k);const skin=matte('#7fc48a'),dark=std('#1b2130'),b=add(new T.SphereGeometry(1,16,10,0,6.283,0,1.571),new T.MeshStandardMaterial({color:'#3f8f5f',roughness:.7,flatShading:true}),0,.02,0);b.scale.set(.95,.55,.78)
  plant(new T.CylinderGeometry(.8,1,1,6),matte('#8fce7a'),[[0,.56,0,.24,.07],...Array.from({length:6},(_,i)=>[Math.cos(i*1.047)*.5,.43,Math.sin(i*1.047)*.42,.17,.09])])
  head=group(.95,.18,0,0,()=>{ball(.25,skin,.14,.05,0).scale.set(1.25,.95,.95);for(const s of [-1,1])ball(.045,dark,.3,.14,s*.16,false)})
  for(const s of [-1,1]){fins.push(group(.45,.06,s*.6,0,()=>{const m=ball(.42,skin,-.12,0,s*.3);m.scale.set(.62,.16,1.15);m.rotation.y=s*.5}));ball(.24,skin,-.75,.04,s*.5).scale.set(1.2,.2,.8)}})
 return {g,head,fins}
}
return {SEA,scatter,sea,surf,beach,lagoon,boardwalk,ropes,palms,shakyPalm,bushes,hill,hut,sailboat,pelican,crab,corals,shallows,scallop,turtle}}

/* ==================== WAVELENGTH/SCENES: what each hole looks like, its lights, and its hidden taps ==================== */
FILES['wavelength/scenes']=parts=>{'use strict'
// What each Wavelength hole looks like, how it moves, and its hidden taps.
const {T,calm,std,matte,flat,texture,add,box,rod,ball,lay,group,glow,cable,plant,play,wobble,soft,inside,setSpot}=parts.draw
const {loadArt:loadShared,art,duck,course,buildHole:build}=parts.kit
const {dome,rand,shell,bulbs}=parts.outdoors
const {SEA,scatter,sea,surf,beach,lagoon,boardwalk,ropes,palms,shakyPalm,bushes,hill,hut,sailboat,pelican,crab,corals,shallows,scallop,turtle}=parts['wavelength/ocean']
const {inWater,lit,sail:ferryAt}=parts.physics
const {POOL,LOG,ROPE,CASTLE,ROCK,RACK,PIER,BAY,CRATES,ROPED,CLEATS,BARRELS,CRAB,GATES,CHANNEL,RAMPS,REEF,BUOYS,SLUICE,CLAMS,LANES,ROWS,HALF,liveLane,WIND,BOOM,HOLD,FLOATS,CURRENT,HULKS,SPAN,BERTH,GULLS,SWIRL,WRECK,CHEST,LAMPS,PADS,FORKS,STONE,cue,NUTS,SETS,CAUSEWAY,LOGS,cleared,ROWSEATS,AISLE,END,WIDE,JELLY,GLOW,played,BAYOU,DUNES,WEDGES,RISER}=parts['wavelength/holes']
const loadArt=loadShared
const NIGHT={sky:'#6a6fc0',key:['#dfe4ff',2.25,[-5,12,7]],rim:['#8fb0ff',1],fill:['#ffd9b0',.55],air:['#c4ceff','#4f589c',1.5]}
const LIGHTS={
 walkin:NIGHT,sting:NIGHT,showtime:NIGHT,
 highpass:{sky:'#d8f1f4',key:['#fff1d6',3.05,[-6,12,6.5]],rim:['#bfe6ff',.7],fill:['#ffffff',.55],air:['#e8f8ff','#8fdccb',1.6]},
 split:{sky:'#d8f1f4',key:['#fff1d6',3.05,[-5,12.5,6]],rim:['#bfe6ff',.7],fill:['#ffffff',.55],air:['#e8f8ff','#8fdccb',1.6]},
 compressor:{sky:'#d8f1f4',key:['#fff1d6',3.05,[-4,13,5.5]],rim:['#bfe6ff',.7],fill:['#ffffff',.55],air:['#e8f8ff','#8fdccb',1.6]},
 backup:{sky:'#ffb489',key:['#ffc48a',3.3,[-6,8.5,7.5]],rim:['#ff7a5a',1],fill:['#ffd9c0',.65],air:['#ffe3cf','#c98a86',1.75]},
 stage:{sky:'#ffb489',key:['#ffc48a',3.3,[-6,9,7]],rim:['#ff7a5a',1],fill:['#ffd9c0',.65],air:['#ffe3cf','#c98a86',1.75]},
 strike:{sky:'#ffb489',key:['#ffc48a',3.3,[-6,9,7.5]],rim:['#ff7a5a',1],fill:['#ffd9c0',.65],air:['#ffe3cf','#c98a86',1.75]},
 upstream:{sky:'#dfeae6',key:['#ffe9c4',3.1,[-6,11,6.5]],rim:['#a9cbe8',.75],fill:['#fff3e2',.55],air:['#f1f3ea','#8fc3bd',1.6]},
 wired:{sky:'#dfeae6',key:['#ffe9c4',3.1,[-5,11.5,6.5]],rim:['#a9cbe8',.75],fill:['#fff3e2',.55],air:['#f1f3ea','#8fc3bd',1.6]},
 copy:{sky:'#dfeae6',key:['#ffe9c4',3.1,[-5,11,7]],rim:['#a9cbe8',.75],fill:['#fff3e2',.55],air:['#f1f3ea','#8fc3bd',1.6]},
 tally:{sky:'#cfeefa',key:['#fffaf0',3.15,[-3,14,4.5]],rim:['#bfe6ff',.7],fill:['#ffffff',.6],air:['#eefaff','#8fd4e0',1.65]},
 lower:{sky:'#cfeefa',key:['#fffaf0',3.15,[-4,14,5]],rim:['#bfe6ff',.7],fill:['#ffffff',.6],air:['#eefaff','#8fd4e0',1.65]},
 holding:{sky:'#cfeefa',key:['#fffaf0',3.15,[-3,14,5]],rim:['#bfe6ff',.7],fill:['#ffffff',.6],air:['#eefaff','#8fd4e0',1.65]},
 dock:{sky:'#ffe0c2',key:['#ffe6c4',3.5,[-4,9.5,8.5]],rim:['#ffb08f',.85],fill:['#ffeedd',.75],air:['#fff3e4','#93d9d4',2]},
 loose:{sky:'#ffe6cb',key:['#ffecce',3.6,[-5,10.5,7.5]],rim:['#ffb99a',.8],fill:['#fff1e2',.8],air:['#fff6e9','#98dcd8',2.05]},
 wavelength:{sky:'#ffd9bd',key:['#ffe0b8',3.5,[-3,8.5,9]],rim:['#ffab8a',.9],fill:['#ffe9d6',.7],air:['#fff0e2','#8fd6d2',1.95]}
}
const smooth=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)}
const words=(w,h,bg,draw)=>texture(w,h,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';draw(g,W,H)})
// Sunrise: a low sun ahead and to the right, with long pink clouds
function sunrise(){
 dome([[0,'#4f7fd0'],[.38,'#86aee6'],[.62,'#d9c3dd'],[.8,'#ffc7a6'],[.95,'#ffdcb0'],[1,'#ffd9bd']],(g,w,H)=>{
  for(const [r,c] of [[330,'#ffe3a855'],[190,'#ffefc4aa'],[74,'#fffbe8']]){const s=g.createRadialGradient(1172,456,3,1172,456,r);s.addColorStop(0,c);s.addColorStop(.35,c);s.addColorStop(1,'#ffefc400');g.fillStyle=s;g.fillRect(1172-r,456-r,r*2,r*2)}
  const q=rand(14);for(let i=0;i<22;i++){const x=q(0,w),y=q(270,452),r=q(50,190);for(const [dy,c] of [[3,'#f58f8a66'],[0,'#fff3e499']]){g.save();g.translate(x,y+dy);g.scale(1,.075);const s=g.createRadialGradient(0,0,2,0,0,r);s.addColorStop(0,c);s.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=s;g.fillRect(-r,-r,r*2,r*2);g.restore()}}})
}
// A wooden crate or a road case, for stacking: [x, y, z, size x, y, z, turn]
const planks=()=>texture(256,256,(g,w)=>{g.fillStyle='#d9a566';g.fillRect(0,0,w,w);const q=rand(5);for(let i=0;i<5;i++){g.fillStyle=['#e2b277','#cf9857','#dca96a'][i%3];g.fillRect(0,i*52,w,49);g.fillStyle='#8f5f2f';g.fillRect(0,i*52+49,w,3)}g.fillStyle='#b98046';for(const x of [0,w-30])g.fillRect(x,0,30,w);g.fillRect(0,0,w,26);g.fillRect(0,w-26,w,26);g.fillStyle='#6d441f';for(const x of [15,w-15])for(const y of [13,w-13]){g.beginPath();g.arc(x,y,4.5,0,7);g.fill()}g.globalAlpha=.16;g.fillStyle='#5a3416';for(let i=0;i<60;i++)g.fillRect(q(30,w-60),q(26,w-30),q(12,44),1.6)})
function roadCase(x,y,z,w,h,d,turn=0,color='#2b3345'){return group(x,y,z,turn,()=>{const e=std('#cfd7e4',{metalness:.55,roughness:.35});box(w-.06,h-.06,d-.06,std(color,{roughness:.5}),0,h/2,0);for(const a of [-1,1]){for(const b of [-1,1]){box(.07,h,.07,e,a*(w/2-.035),h/2,b*(d/2-.035));box(w,.07,.07,e,0,h/2+a*(h/2-.035),b*(d/2-.035));box(.07,.07,d,e,a*(w/2-.035),h/2+b*(h/2-.035),0);ball(.06,e,a*(w/2-.03),h/2+b*(h/2-.03),d/2-.03);ball(.06,e,a*(w/2-.03),h/2+b*(h/2-.03),-d/2+.03)}box(.02,h*.3,d*.26,std('#141926'),a*(w/2-.02),h*.52,0)}})}
// Land, hills, houses and boats around the harbor. turn moves the view along the coast, so each hole sees it from a new spot.
function harborView({coast=24,mic=[20,-22],boats=[],huts=[],trees=[],seed=27}){
 const q=rand(seed),edge=z=>coast+Math.sin(z*.19+seed)*1.8+Math.max(0,Math.abs(z)-14)*.2,high=(x,z)=>smooth(-3,4,x-edge(z))*.42*(1-smooth(80,98,x))+smooth(coast+22,coast+38,x)*1.2*(1-smooth(80,98,x))-.02
 beach(coast-10,104,-64,64,high,{green:(x,z)=>smooth(coast+9,coast+18,x)*(1-smooth(72,90,x))*.9})
 hill(76,-34,30,17,3,{far:.22});hill(94,4,26,11,8,{far:.34});hill(78,42,26,12,5,{far:.26});hill(130,-88,46,20,11,{far:.62});hill(180,60,60,24,2,{far:.68});hill(30,-140,40,15,6,{far:.66});hill(-60,-150,46,13,9,{far:.72});hill(20,150,46,14,4,{far:.7})
 const wood=trees.map(([x,z,t,a])=>[x,z,t,a,high(x,z)]);for(let i=0;i<30;i++){const x=q(coast+7,coast+36),z=q(-34,34);if(!huts.some(([a,b])=>Math.hypot(x-a,z-b)<3.4))wood.push([x,z,q(4,7.4),q(0,6.283),high(x,z)])}palms(wood)
 for(const [x,z,t,c,k] of huts)hut(x,z,t,high(x,z)-.1,c,k)
 lighthouse(...mic);const fleet=boats.map(b=>sailboat(...b));return {fleet,high,rock:s=>fleet.forEach((f,i)=>{f.position.y=SEA+Math.sin(s*1.1+i*2)*.05;f.rotation.z=Math.sin(s*.9+i)*.035})}
}
// The microphone lighthouse from hole 1, seen in the distance
function lighthouse(x,z,k=1){
 const steel=std('#d3dbe6',{metalness:.5,roughness:.35}),q=rand(9),rocks=[];for(let i=0;i<12;i++){const a=i*.98,r=q(1.6,3)*k;rocks.push([x+Math.cos(a)*r,SEA+.1,z+Math.sin(a)*r,q(0,6),q(0,6),q(0,6),q(.8,1.5)*k,q(.6,1.2)*k,q(.8,1.5)*k,['#8d8794','#a59daa','#77717f'][i%3]])}scatter(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:1,flatShading:true}),rocks)
 return group(x,0,z,0,g=>{g.scale.setScalar(k);rod(.92,8.4,std('#2b3345',{roughness:.45}),0,4.6,0,1.3);rod(1.34,.4,std('#1f6fe6',{roughness:.35}),0,8.9,0,1.05);rod(1.5,.36,steel,0,9.28,0,1.36);ball(1.72,std('#fff',{map:texture(256,256,(g,w)=>{g.fillStyle='#8b98ad';g.fillRect(0,0,w,w);g.lineWidth=3;g.strokeStyle='#e9f0fa';for(let i=-w;i<w*2;i+=14){g.beginPath();g.moveTo(i,0);g.lineTo(i+w,w);g.moveTo(i+w,0);g.lineTo(i,w);g.stroke()}}),metalness:.45,roughness:.4}),0,10.8,0)})
}
const piles=(list,Y)=>{plant(new T.CylinderGeometry(1,1,1,10),matte('#8a5a34'),list.map(([x,z],i)=>[x,(Y+.5)/2,z,.2,Y+.5]));plant(new T.CylinderGeometry(1,1,1,10),matte('#fff6e4'),list.map(([x,z])=>[x,Y+.54,z,.22,.14]))}
// Coral Cove: a clear morning over shallow reefs
function morning(){
 dome([[0,'#2f86d8'],[.4,'#62b4ea'],[.72,'#a5dbf2'],[.94,'#d9f3f4'],[1,'#e6f7f2']],(g,w,H)=>{const q=rand(22);for(let i=0;i<17;i++){const x=q(0,w),y=q(300,462),s=q(.5,1.15)*(y<390?1.2:.75);for(const [dy,c] of [[5,'#bfdff0'],[0,'#ffffff']])for(let k=0;k<7;k++){g.globalAlpha=.9;g.fillStyle=c;g.beginPath();g.ellipse(x+(k-3)*17*s,y+dy*s-Math.sin(k*1.05)*8*s,q(13,24)*s,q(6,13)*s,0,0,7);g.fill()}}g.globalAlpha=1})
}
// Blue Lagoon: high noon, with a deep blue sky and tall white clouds
function noon(){
 dome([[0,'#0f62c4'],[.42,'#3293e4'],[.74,'#84cbf4'],[.94,'#c8ecfa'],[1,'#def5fa']],(g,w,H)=>{const q=rand(41);for(let i=0;i<13;i++){const x=(i+.5)*w/13+q(-40,40),s=q(.7,1.5),y=q(400,455);for(const [dy,c] of [[7,'#c3e2f6'],[0,'#ffffff']])for(let k=0;k<11;k++){const u=(k-5)/5;g.fillStyle=c;g.beginPath();g.ellipse(x+u*52*s,y+dy*s-(1-u*u)*q(8,34)*s,q(13,21)*s,q(11,19)*s,0,0,7);g.fill()}}})
}
const AZURE={near:'#56e0dc',mid:'#22add6',deep:'#1c78c6',far:'#c4eaf6'}
// Shipwreck Reef: a windy afternoon, with long streaks of cloud
function breezy(){
 dome([[0,'#3f74a8'],[.42,'#74a6c9'],[.74,'#b7d3dc'],[.92,'#ecdfc6'],[1,'#efe8d6']],(g,w,H)=>{const q=rand(63);for(let i=0;i<34;i++){const x=q(0,w),y=q(230,458),r=q(70,230);g.save();g.translate(x,y);g.rotate(q(-.05,.02));g.scale(1,q(.05,.1));const c=g.createRadialGradient(0,0,2,0,0,r);c.addColorStop(0,i%3?'#ffffffd0':'#f3dcc0c0');c.addColorStop(1,'#ffffff00');g.fillStyle=c;g.fillRect(-r,-r,r*2,r*2);g.restore()}})
}
const REEF_TINT={near:'#4fd0c4',mid:'#1f9fae',deep:'#1f6f97',far:'#cfe2de'}
const timber=()=>texture(256,128,(g,w,H)=>{for(let i=0;i<4;i++){g.fillStyle=['#8a6444','#7c5839','#94704e','#83603f'][i];g.fillRect(0,i*32,w,32);g.fillStyle='#56391f';g.fillRect(0,i*32+29,w,3);g.fillRect((i*83+40)%w,i*32,3,29)}})
// Planks from the wreck standing across the course, with broken ribs above them
function planks2(x1,z1,x2,z2,Y,tall=.62){
 const L=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1),t=timber();t.wrapS=1000;t.repeat.set(Math.max(1,L/2),1);box(L,tall,.3,std('#fff',{map:t,roughness:.9}),(x1+x2)/2,Y+tall/2,(z1+z2)/2).rotation.y=a
 const n=Math.max(2,Math.round(L/.7)),l=[];for(let i=0;i<=n;i++)l.push([x1+(x2-x1)*i/n,Y+tall/2+.1,z1+(z2-z1)*i/n,.09,tall+.2+[.34,.12,.5,.2][i%4]]);plant(new T.CylinderGeometry(.85,1,1,8),matte('#6d4a2c'),l)
}
// An old ship, run aground. k is its size.
function shipwreck(x,y,z,turn,k){
 return group(x,y,z,turn,g=>{g.scale.setScalar(k);const t=timber();t.wrapS=t.wrapT=1000;t.repeat.set(3,2);const hull=std('#fff',{map:t,roughness:.9,side:T.DoubleSide}),dark=matte('#5b3d25'),n=16,m=7
  const rows=Array.from({length:m+1},(_,j)=>Array.from({length:n+1},(_,i)=>{const u=i/n*2-1,w=Math.pow(1-Math.pow(Math.abs(u),2.6),.6),a=(j/m-.5)*Math.PI*.98;return [u*4.6+(u>.6?(u-.6)*1.2*Math.cos(a*.9)*0:0),-Math.cos(a)*1.25*Math.max(.25,w)+1.25+Math.abs(u)**3*.75,Math.sin(a)*1.35*w]})),pos=[],uv=[],idx=[]
  rows.forEach((R,j)=>R.forEach((p,i)=>{pos.push(...p);uv.push(i/n,j/m);if(j<m&&i<n&&!(j===0&&i>8&&i<12)&&!(j===m-1&&i>5&&i<9)){const a=j*(n+1)+i;idx.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}}))
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();add(geo,hull)
  const deck=lay(new T.PlaneGeometry(6.4,2.1),matte('#a57c55',{side:T.DoubleSide}),0,1.02,0);deck.castShadow=true
  for(const [px,h,l] of [[-1.5,3.6,.12],[1.6,2.5,-.1]]){const c=rod(.09,h,dark,px,1+h/2,0,.13);c.rotation.z=l}
  const arm=rod(.05,2.3,dark,-1.75,3.55,0);arm.rotation.x=Math.PI/2;const rag=new T.Shape([[-1.05,0],[1.05,0],[.9,-1.2],[.55,-.95],[.3,-1.55],[-.1,-1.1],[-.5,-1.7],[-.85,-1.15]].map(q=>new T.Vector2(...q)));add(new T.ShapeGeometry(rag),matte('#f1e6cf',{side:T.DoubleSide}),-1.72,3.5,0).rotation.y=Math.PI/2
  const bow=rod(.05,1.9,dark,5.1,2.35,0,.08);bow.rotation.z=-1.05;rod(.34,.42,dark,-1.66,4.35,0,.26)})
}
function gull(x,y,z,turn,k=1){return group(x,y,z,turn,g=>{g.scale.setScalar(k);const w=matte('#ffffff'),gr=matte('#9fb0c4'),o=matte('#ffa62b'),b=ball(.26,w,0,.36,0);b.scale.set(1.35,.9,.95);ball(.18,w,.26,.72,0);const c=rod(0,.2,o,.5,.7,0,.06);c.rotation.z=-Math.PI/2;for(const a of [-1,1]){ball(.028,flat('#12161d'),.36,.77,a*.12,false);const v=ball(.24,gr,-.06,.4,a*.2);v.scale.set(1.3,.6,.3);rod(.02,.2,o,.02,.1,a*.09)}})}
// Fire Island: the sun going down behind a sleepy volcano
function sundown(){
 dome([[0,'#4a3b8c'],[.36,'#8a4f9c'],[.62,'#e0708a'],[.8,'#ff9d6b'],[.94,'#ffc98a'],[1,'#ffb489']],(g,w,H)=>{
  for(const [r,c] of [[300,'#ffd98a66'],[150,'#ffe9b0aa'],[60,'#fff6d8']]){const k=g.createRadialGradient(880,452,3,880,452,r);k.addColorStop(0,c);k.addColorStop(.4,c);k.addColorStop(1,'#ffe9b000');g.fillStyle=k;g.fillRect(880-r,452-r,r*2,r*2)}
  const q=rand(71);for(let i=0;i<26;i++){const x=q(0,w),y=q(250,450),R=q(60,200);g.save();g.translate(x,y);g.scale(1,.07);const k=g.createRadialGradient(0,0,2,0,0,R);const c=['#ff8f7a','#ffd0a0','#b45a9c'][i%3];k.addColorStop(0,c+'cc');k.addColorStop(1,c+'00');g.fillStyle=k;g.fillRect(-R,-R,R*2,R*2);g.restore()}})
}
// Lava all around the course: a glowing floor with dark crust drifting on it, and the sea beyond
function lavaField(rx,rz,cx=1){
 // Crust: every point belongs to its nearest plate, and the glow shows in the seams between plates. The pattern repeats without an edge.
 const map=texture(512,512,(g,w)=>{const n=5,c=w/n,q=rand(8),P=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)P.push([(i+q(.12,.88))*c,(j+q(.12,.88))*c,q(0,1)])
  const im=g.createImageData(w,w),D=im.data,wrap=d=>{d=Math.abs(d);return d>w/2?w-d:d},A=[86,44,58],B=[112,58,66];for(let y=0;y<w;y++)for(let x=0;x<w;x++){let a=1e9,b=1e9,o=0;const X=x+Math.sin(y*6.283/w*4)*5,Z=y+Math.sin(x*6.283/w*3)*5;for(const p of P){const d=Math.hypot(wrap(X-p[0]),wrap(Z-p[1]));if(d<a){b=a;a=d;o=p[2]}else if(d<b)b=d}
   const e=(b-a)/c,hot=Math.max(0,1-e/.13),warm=Math.max(0,1-e/.42),k=(y*w+x)*4;for(let u=0;u<3;u++){const crust=A[u]+(B[u]-A[u])*o,g1=crust+([214,74,40][u]-crust)*warm*warm*.7;D[k+u]=g1+([255,178,70][u]-g1)*Math.min(1,hot*1.5)}D[k+3]=255}g.putImageData(im,0,0)});map.wrapS=map.wrapT=1000
 const g=new T.CircleGeometry(1,72),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++){p.setXY(i,p.getX(i)*rx*(1+.05*Math.sin(i*1.05)),p.getY(i)*rz*(1+.06*Math.sin(i*.7+1)));u.setXY(i,p.getX(i)/11,p.getY(i)/11)}
 lay(g,flat('#fff',{map}),cx,SEA+.015,0)
 const l=[],q=rand(31);for(let i=0;i<90;i++){const a=i/90*6.283;l.push([cx+Math.cos(a)*rx*(1+.05*Math.sin(i/90*72*1.05)),SEA+.05,Math.sin(a)*rz*1.0,q(0,6),q(0,6),q(0,6),q(.9,1.8),q(.5,1.2),q(.9,1.8),['#4a3a44','#57444e','#3c3039'][i%3]])}scatter(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:1,flatShading:true}),l)
 const pops=Array.from({length:7},(_,i)=>({x:cx+q(-rx*.8,rx*.8),z:(i%2?1:-1)*q(6.4,rz*.8),s:q(0,5)})),bubbles=pops.map(b=>{const m=ball(.32,flat('#ffc04a'),b.x,SEA,b.z,false);return m})
 return s=>{map.offset.x=s*.006;map.offset.y=Math.sin(s*.12)*.03;bubbles.forEach((m,i)=>{const k=((s+pops[i].s)%5)/5;m.scale.setScalar(k<.5?.001+Math.sin(k*2*Math.PI/2)*1.2:.001);m.position.y=SEA+Math.min(.12,k*.3)})}
}
function volcano(x,z,r,h){
 const n=26,m=9,q=rand(17),C=['#6a4656','#7a5262','#5c3c4c'].map(c=>new T.Color(c)),rows=Array.from({length:m+1},(_,j)=>{const k=j/m,w=1-Math.pow(k,.72)*.8;return Array.from({length:n+1},(_,i)=>{const a=i%n/n*6.283,b=1+.07*Math.sin(a*3+j*.4)+.05*Math.sin(a*7);return [x+Math.cos(a)*r*w*b,k*h,z+Math.sin(a)*r*w*b]})})
 add(shell(rows,(y,j,i)=>C[(i*3+j)%3].clone().lerp(new T.Color('#ff8f6a'),.12)),new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:T.DoubleSide}),0,0,0,false)
 const top=r*.2;add(new T.CylinderGeometry(top*1.02,top*1.12,h*.07,26),flat('#ff8a35'),x,h*.985,z,false);const halo=glow(r*1.5,r*1.5,'#ff8a3a',x-top,h*1.02,z,.55);halo.rotation.set(0,-Math.PI/2,0)
 for(const [a,l] of [[Math.PI+.12,.55],[Math.PI-.5,.36],[Math.PI+.7,.28]]){const pts=[];for(let i=0;i<=8;i++){const k=1-i/8*l,w=1-Math.pow(k,.72)*.8,t=a+Math.sin(i*1.3)*.05;pts.push([x+Math.cos(t)*(r*w*1.09+.25),k*h,z+Math.sin(t)*(r*w*1.09+.25)])}cable(pts,'#ff7a2a',.55)}
 const puffs=Array.from({length:5},(_,i)=>{const b=ball(1,flat('#e9b7b0',{transparent:true,opacity:.6}),x,h,z,false);b.raycast=()=>{};return b})
 return s=>puffs.forEach((b,i)=>{const k=((s*.07+i/5)%1);b.position.set(x+Math.sin(k*4+i)*1.2,h+k*13,z+k*9);b.scale.setScalar(1.6+k*4);b.material.opacity=.55*(1-k)*Math.min(1,k*6)})
}
function fireView({seed,huts=[],trees=[]}){
 sundown();const water=sea({near:'#c9808e',mid:'#a8638c',deep:'#74509a',far:'#ffc39a'}),field=lavaField(29,15.5)
 const q=rand(seed),coast=31,high=(x,z)=>smooth(-3,5,x-coast-Math.sin(z*.2+seed)*1.5)*(.44+smooth(coast+16,coast+32,x)*1.3)*(1-smooth(78,96,x))-.02
 beach(coast-6,100,-62,60,high,{dry:'#8a6a72',wet:'#5e4652',green:(x,z)=>smooth(coast+5,coast+13,x)*(1-smooth(70,88,x))*.9,grass:'#5c8f52'})
 const smoke=volcano(74,-10,27,27);hill(80,36,26,11,seed+4,{far:.3,haze:'#ffb99a'});hill(30,-96,34,13,seed+6,{far:.5,haze:'#ffb99a'});hill(130,-80,46,18,9,{far:.6,haze:'#ffc39a'});hill(24,130,44,14,4,{far:.6,haze:'#ffb99a'})
 const wood=[...trees];for(let i=0;i<70&&wood.length<26;i++){const x=q(coast+2,coast+30),z=q(-38,32);if(!huts.some(([a,b])=>Math.hypot(x-a,z-b)<3.4))wood.push([x,z,q(4,7),q(0,6.283),high(x,z)])}palms(wood)
 for(const [x,z,t,c,k] of huts)hut(x,z,t,high(x,z)-.1,c,k)
 return t=>{water(t);const s=calm.matches?2:t;field(s);smoke(s)}
}
// Moonlight Beach: a big moon over the water, and small glowing lights wherever a wave touches the sand
function nightView({seed,huts=[],boats=[],coast=26,open=false}){
 dome([[0,'#0a1038'],[.4,'#1b2766'],[.7,'#3a3f8f'],[.88,'#6a5aa8'],[1,'#8f74b8']],(g,w,H)=>{
  const q=rand(seed);for(let i=0;i<520;i++){g.globalAlpha=q(.35,1);g.fillStyle=['#ffffff','#cfe0ff','#ffe9c0'][i%3];g.beginPath();g.arc(q(0,w),q(0,430)**1,q(.5,1.7),0,7);g.fill()}g.globalAlpha=1
  for(const [R,c] of [[190,'#cfd8ff44'],[80,'#e6ecff66']]){const k=g.createRadialGradient(960,436,3,960,436,R);k.addColorStop(0,c);k.addColorStop(1,'#cfd8ff00');g.fillStyle=k;g.fillRect(960-R,436-R,R*2,R*2)}
  g.fillStyle='#fff8e0';g.beginPath();g.arc(960,436,27,0,7);g.fill();g.fillStyle='#e8dfc4';for(const [x,y,R] of [[952,428,6],[968,442,4.5],[957,448,3]]){g.beginPath();g.arc(x,y,R,0,7);g.fill()}})
 const water=sea({near:'#2b86ae',mid:'#235c9c',deep:'#20397c',far:'#7a69b4',glint:[-.12,'#e6ecff']}),q=rand(seed)
 const line=z=>coast+Math.sin(z*.21+seed)*1.6,high=(x,z)=>smooth(-3,4,x-line(z))*(1-smooth(76,94,x))*(.44+smooth(coast+18,coast+34,x)*1.3)-.02
 beach(coast-10,100,-62,60,high,{dry:'#c3b6d6',wet:'#7f7cb0',green:(x,z)=>smooth(coast+8,coast+16,x)*(1-smooth(70,88,x))*.95,grass:'#3f7f74'})
 const far='#5a5aa6';hill(72,-40,30,17,seed,{far:.5,haze:far});hill(92,4,28,12,seed+3,{far:.55,haze:far});hill(24,-98,34,12,seed+7,{far:.7,haze:far});hill(-44,-120,40,13,9,{far:.78,haze:far});hill(24,140,46,14,4,{far:.75,haze:far})
 const wood=[];for(let i=0;i<90&&wood.length<(open?16:30);i++){const x=q(coast+(open?6:1),coast+32),z=q(-46,34);if(!huts.some(([a,b])=>Math.hypot(x-a,z-b)<3.6))wood.push([x,z,q(4,7.4),q(0,6.283),high(x,z)])}palms(wood,{leaves:['#2a7a72','#35897a','#226a68','#46987f'],wood:'#7d6078'})
 for(const [x,z,t,c,k] of huts)hut(x,z,t,high(x,z)-.1,c,k)
 // The glow at the edge of the sand
 const sparks=plant(new T.SphereGeometry(1,6,4),flat('#ffffff'),Array.from({length:150},()=>{const z=q(-40,34),d=q(-3.6,-.6);return [line(z)+d,SEA+.01,z,q(.05,.13),.03,['#7ff6f0','#5fd8ff','#c0fff4'][Math.floor(q(0,3))]]}));sparks.castShadow=false
 const fleet=boats.map(b=>sailboat(...b))
 return {high,fleet,tick(t){water(t);const s=calm.matches?0:t;fleet.forEach((f,i)=>{f.position.y=SEA+Math.sin(s*1.1+i*2)*.05;f.rotation.z=Math.sin(s*.9+i)*.035})}}
}
// Water that lights up where it is tapped
const glowTap=(toy,x,z,out)=>{const g=glow(5,5,'#6ff6ff',x,SEA+.05,z,.32);g.raycast=()=>{};const ring=lay(new T.RingGeometry(.9,1,40),flat('#c8fffb',{transparent:true,opacity:0,depthWrite:false}),x,SEA+.06,z);ring.raycast=()=>{}
 toy(x,SEA+.2,z,1.4,fx=>{fx.note(4);fx.note(9);fx.ripple(x,SEA+.1,z);fx.say(fx.pick(['The water glows when you touch it. Tiny sea creatures do that.','Ooh. Do it again.']),'happy');play(1500,k=>{g.material.opacity=.32+Math.sin(k*Math.PI)*.68;ring.scale.setScalar(.4+k*2.2);ring.material.opacity=(1-k)*.9})})}
const boulder=(p,Y,toy,lines)=>{scatter(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[[p.x,Y+.18,p.z,.3,.6,.1,p.r*1.12,p.r*1.1,p.r*1.06,'#6b5561'],[p.x-p.r*.6,Y+.1,p.z+p.r*.55,1,.4,.2,p.r*.42,p.r*.4,p.r*.42,'#7d6470']]);toy(p.x,Y+.4,p.z,.7,fx=>{fx.blip();fx.say(fx.pick(lines),'happy');fx.burst(p.x,Y+.6,p.z,10,2,['#ffb347','#ff6a2a','#ffe08a'])})}
const blackSand='#c9a8a4',snooze=(toy)=>toy(56,17,-10,9,fx=>{fx.note(0);fx.say(fx.pick(['The volcano snores. It’s been asleep since load-in.','Zzz. Don’t wake the volcano.']),'happy')})
// The cove: land curls around the reef on both sides, with palms, a few huts and boats.
function coveView({seed,coast=24,reefs=[],coral=[],boats=[],huts=[],sky=morning,tint={near:'#62e6d2',mid:'#2fc3cb',deep:'#2b93c9',far:'#cfeef2'}}){
 sky();const water=sea(tint),q=rand(seed)
 const shore=(x,z)=>smooth(-3,4,x-coast-Math.sin(z*.21+seed)*1.6+Math.max(0,-z-9)*.55)*(1-smooth(76,94,x)),high=(x,z)=>shore(x,z)*(.44+smooth(coast+20,coast+36,x)*1.4)-.02
 beach(coast-34,100,-62,60,high,{dry:'#fdeecb',green:(x,z)=>smooth(coast+7,coast+15,x+Math.max(0,-z-9)*.55)*(1-smooth(70,88,x))*.95,grass:'#63b35a'})
 hill(66,-40,30,19,seed,{far:.12});hill(88,2,28,13,seed+3,{far:.25});hill(70,40,26,12,seed+5,{far:.16});hill(20,-86,30,12,seed+7,{far:.34,haze:'#cfeef2'});hill(-40,-120,40,13,9,{far:.6,haze:'#cfeef2'});hill(150,-90,50,22,11,{far:.55,haze:'#cfeef2'});hill(24,140,46,14,4,{far:.6,haze:'#cfeef2'})
 const wood=[];for(let i=0;i<80&&wood.length<38;i++){const x=q(coast-12,coast+34),z=q(-46,34);if(shore(x-2,z)>.8&&!huts.some(([a,b])=>Math.hypot(x-a,z-b)<3.4))wood.push([x,z,q(4,7.6),q(0,6.283),high(x,z)])}palms(wood)
 for(const [x,z,t,c,k] of huts)hut(x,z,t,high(x,z)-.1,c,k)
 shallows(reefs);corals(coral);const fleet=boats.map(b=>sailboat(...b))
 return t=>{water(t);const s=calm.matches?0:t;fleet.forEach((f,i)=>{f.position.y=SEA+Math.sin(s*1.1+i*2)*.05;f.rotation.z=Math.sin(s*.9+i)*.035})}
}
// Smooth shell paving, for the parts of a hole that are not grass
let paved
const paving=()=>paved||=texture(768,768,(g,w)=>{g.fillStyle='#f3d3a4';g.fillRect(0,0,w,w);const q=rand(19);for(let i=0;i<900;i++){const x=q(0,w),y=q(0,w),r=q(5,17);g.globalAlpha=q(.35,.85);g.fillStyle=['#f2ab94','#fff0d2','#e7ab84','#a9d8c8','#f8cf86','#e9938f'][i%6];g.beginPath();const a=q(0,6);for(let n=0;n<5;n++)g.lineTo(x+Math.cos(a+n*1.257)*r*q(.7,1),y+Math.sin(a+n*1.257)*r*q(.7,1));g.fill()}g.globalAlpha=1})
function pave(pts,Y,color='#ffffff'){const t=paving();t.wrapS=t.wrapT=1000;const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])))),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/6,u.getY(i)/6);lay(g,new T.MeshStandardMaterial({map:t,color,roughness:.95}),0,Y+.007,0).receiveShadow=true}
// An edge with no rail: a striped line along it, a bank below, and foam where it meets the water
const lip=()=>texture(128,16,g=>{g.fillStyle='#ffffff';g.fillRect(0,0,128,16);g.fillStyle='#ff6b4a';g.fillRect(0,0,64,16)})
function openEdge([x1,z1],[x2,z2],Y){const L=Math.hypot(x2-x1,z2-z1),a=-Math.atan2(z2-z1,x2-x1),t=lip();t.wrapS=1000;t.repeat.set(L/.9,1);const m=lay(new T.PlaneGeometry(L,.16),flat('#fff',{map:t}),(x1+x2)/2,Y+.012,(z1+z2)/2);m.rotation.z=a;box(L,Y,.1,matte('#ecd3a6'),(x1+x2)/2,Y/2-.01,(z1+z2)/2,false).rotation.y=a}
const teeMat=h=>{lay(new T.PlaneGeometry(2.2,1.5),matte('#2f9a55'),h.tee[0],h.y+.013,h.tee[1]).receiveShadow=true}
// A small pennant on a post. It turns green and waves when the ball passes: a splash after that brings you back here.
function pennant(x,z,Y){const cloth=std('#ffffff',{side:T.DoubleSide}),p=group(x,Y,z,0,()=>{rod(.04,1.25,matte('#fff6e4'),0,.62,0)}),f=group(0,1.02,0,0,()=>{const s=new T.Shape([[0,-.2],[.62,0],[0,.2]].map(q=>new T.Vector2(...q)));add(new T.ShapeGeometry(s),cloth,0,0,0)});p.add(f)
 return k=>{cloth.color.set(mix2('#ff8f6b','#5fd08a',k));f.rotation.y=-.5+Math.sin(k*9)*.5*(1-k)+k*.3;f.position.y=.72+.3*k}}
const mix2=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k)
const pennants=(list,Y,out)=>{const f=list.map(([x,z])=>pennant(x,z,Y));out.flagUp=i=>play(calm.matches?1:700,k=>f[i](k))
 return ()=>f.forEach(q=>q(0))}
// A coral head standing on the course
function reefPost(p,Y,toy,lines,kind=1){corals([[p.x,p.z,p.r*1.5,kind,Y-.02]]);rod(p.r,.12,matte('#f3d3a8'),p.x,Y+.06,p.z,p.r*1.1);toy(p.x,Y+.5,p.z,.7,fx=>{fx.blip();fx.say(fx.pick(lines),'happy');fx.burst(p.x,Y+.7,p.z,12,2,['#ffffff','#bff7ea','#ff9fb0'])})}
const sign=(x,y,z,turn,w,hh,bg,draw)=>{const m=add(new T.PlaneGeometry(w,hh),flat('#ffffff',{map:words(Math.round(w*220),Math.round(hh*220),bg,draw)}),x,y,z,false);m.rotation.y=turn;return m}
const DRAW={
 highpass(h,toy,out){
  const Y=h.y,white=matte('#fff8ec'),post=std('#1f6fe6',{roughness:.45})
  const view=coveView({seed:5,reefs:[[-13,7.4,3.4,.4,1.5],[-3,-8,3.8,1,1.4],[8,8,3.6,2,1.5],[-20,-8,4,.2,1.3],[15,-8.4,3.4,.6,1.4]],coral:[[-9.6,6.2,.8,1],[-11,6.8,.6,0],[6.4,6.4,.8,2],[8,7,.7,1],[-3,-6.4,.9,0],[-1,-6.8,.7,1],[13,-6.4,.8,2],[-16.6,-6.6,.8,1],[7.45,-3.2,.42,1,0],[7.45,2.6,.46,2,0]],boats:[[-12,-15,.4,1.3,'#ffb020'],[-24,-26,.8,1.6,'#e0457b'],[-20,14,2.8,1.3]],huts:[[34,-8,-1.3,['#5fc3d8','#1f6f9c'],1.4],[35.4,1,-1.57,['#ffb35c','#c9503c'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'})
  pave([[-10.2,-4.2],[CHANNEL[0],-4.2],[CHANNEL[0],4.2],[-10.2,4.2]],Y);pave([[CHANNEL[1],-4.2],[10.4,-4.2],[10.4,4.2],[CHANNEL[1],4.2]],Y);teeMat(h)
  openEdge([CHANNEL[0],-4.1],[CHANNEL[0],4.1],Y);openEdge([CHANNEL[1],-4.1],[CHANNEL[1],4.1],Y)
  // Ramps: a wedge with chevrons that point up it
  const arrows=c=>texture(256,256,(g,w)=>{g.fillStyle=c;g.fillRect(0,0,w,w);g.strokeStyle='#ffffff';g.globalAlpha=.85;g.lineWidth=17;g.lineJoin='round';for(let i=0;i<3;i++){const x=52+i*72;g.beginPath();g.moveTo(x-20,62);g.lineTo(x+24,128);g.lineTo(x-20,194);g.stroke()}})
  RAMPS.forEach((r,i)=>{const L=r.x2-r.x1,a=Math.atan2(r.high,L),len=Math.hypot(L,r.high),w=r.half*2,x=(r.x1+r.x2)/2,top=lay(new T.PlaneGeometry(len,w),new T.MeshStandardMaterial({map:arrows(i===1?'#f0506e':'#2f8fe0'),roughness:.8}),x,Y+r.high/2+.012,r.z);top.rotation.set(-Math.PI/2,-a,0,'XYZ');top.receiveShadow=true;top.castShadow=true
   box(.1,r.high,w+.3,white,r.x2+.05,Y+r.high/2-.02,r.z);for(const s of [-1,1]){const e=new T.Shape([[r.x1+.35,0],[r.x2+.1,0],[r.x2+.1,r.high+.2],[r.x1+.35,.16]].map(p=>new T.Vector2(...p)));for(const d of [-.08,.08])add(new T.ShapeGeometry(e),matte('#fff8ec',{side:T.DoubleSide}),0,Y,r.z+s*(r.half+.1)+d);const m=box(len-.3,.05,.2,white,x+.22,Y+r.high/2+.2,r.z+s*(r.half+.1));m.rotation.z=Math.atan2(r.high+.04,L-.25)}})
  // Each gate is a line of floats on a rope, just high enough to stop a rolling ball
  const floats=GATES.map((x,g)=>{const n=16,m=plant(new T.SphereGeometry(1,14,10),std('#fff',{roughness:.45}),Array.from({length:n},(_,i)=>[x,Y+.27,-3.94+i*7.88/(n-1),.255,.27,i%2?'#ffffff':g?'#ffb020':'#ff5a4a']));for(const s of [-1,1]){rod(.13,1.15,post,x,Y+.57,s*4.28);ball(.17,matte('#fff8ec'),x,Y+1.2,s*4.28)}return m})
  floats.forEach((m,g)=>toy(GATES[g],Y+.4,g?2.6:-.4,.8,fx=>{fx.thump();fx.say(fx.pick(['Low rollers stop here. High flyers go right over.','It stops the rumble. It’s nothing personal.']),'happy');play(700,k=>m.position.y=Math.abs(wobble(k,2))*.12)}))
  // The sign: a line that starts low, then rises and stays up
  const wave=(g,w,H)=>{g.fillStyle='#fff';g.font=`800 ${H*.23}px Inter,Arial,sans-serif`;g.fillText('HIGH PASS',w/2,H*.24);g.lineWidth=H*.055;g.lineCap=g.lineJoin='round';g.strokeStyle='#ffd34d';g.beginPath();g.moveTo(w*.13,H*.84);g.bezierCurveTo(w*.34,H*.82,w*.34,H*.5,w*.52,H*.5);g.lineTo(w*.87,H*.5);g.stroke()}
  for(const z of [-5.15,-6.85])rod(.07,2.5,post,-6.2,1.4,z);const board=sign(-6.42,2.25,-6,-Math.PI/2+.12,2.2,1.25,'#0d5fae',wave);box(.08,1.4,2.36,white,-6.3,2.25,-6).rotation.y=.12
  toy(-6.5,2.2,-6,1.1,fx=>{fx.note(7);fx.note(12);fx.say(fx.pick(['Footsteps on stage make a low rumble. This keeps it out.','Everything below the line stays behind.']),'happy');play(700,k=>board.scale.y=1+wobble(k,2)*.08)})
  for(const p of h.posts)reefPost(p,Y,toy,['Coral. Please don’t water it.','It’s soft on the inside. Not on the outside.'])
  const T1=turtle(-1.6,6.9,-2.5,1.05);toy(-1.6,.9,6.9,1.2,fx=>{for(const n of [0,4,7,4])fx.note(n);fx.say(fx.pick(['She likes this part.','Turtle’s nodding. That’s a good mix.']),'happy');play(2200,k=>{T1.head.rotation.z=Math.sin(k*38)*.38*(1-k);T1.g.position.y=SEA+Math.abs(Math.sin(k*19))*.08*(1-k)})})
  const clear=pennants([[-1.2,-4.62],[10.2,-4.62]],Y,out)
  out.reset=()=>clear();out.reset();out.tick=t=>{view(t);const s=calm.matches?0:t;T1.fins.forEach((f,i)=>f.rotation.y=Math.sin(s*1.6)*.35*(i?-1:1));T1.g.position.x=-1.6+Math.sin(s*.4)*.35}
 },
 split(h,toy,out){
  const Y=h.y,white=matte('#fff8ec')
  const view=coveView({seed:11,reefs:[[-14,6.6,3.4,.4,1.5],[-3,8.2,4,1,1.6],[8,7.4,3.4,2,1.3],[-19,-8,4,.2,1.3],[2,-8.6,3.8,.6,1.5],[16,-7.4,3.2]],coral:[[-8.4,6.6,.8,1],[-6.6,7.2,.7,0],[-1.6,6.9,.8,2],[.4,6.6,.7,1],[9.4,5.4,.8,0],[-15,-5,.8,1],[-13,-5.6,.7,2],[3,-6.8,.9,1],[12,-5.6,.8,0]],boats:[[-6,-15,.3,1.3,'#e0457b'],[-22,-20,.8,1.5,'#1f6fe6'],[-19,13,2.8,1.3,'#2fae9a']],huts:[[34,-10,-1.3,['#ffd86b','#d4573f'],1.4],[35,-1,-1.57,['#ff8f8a','#8c3f63'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});pave([[-11.8,-2.4],[-9.4,-4.8],[7,-4.8],[8.4,-3.4],[8.4,3.4],[7,4.8],[-9.4,4.8],[-11.8,2.4]],Y);teeMat(h);openEdge([1.6,4.8],[-7,4.8],Y)
  // The reef in the middle: a low island of rock with coral on top
  const inner=REEF.map(([x,z])=>[-3.3+(x+3.3)*.9,z*.8]),rock=[REEF,REEF.map(([x,z])=>[-3.3+(x+3.3)*.985,z*.96]),inner].map((ring,j)=>[...ring,ring[0]].map(([x,z])=>[x,Y+[-.02,.3,.42][j],z]).reverse()),q=rand(6);const S=new T.Color('#f0c99a')
  add(shell(rock,(y,j,i)=>S.clone().lerp(new T.Color(i%2?'#d9a779':'#ffe2bd'),.4)),new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,side:T.DoubleSide}));lay(new T.ShapeGeometry(new T.Shape(inner.map(p=>new T.Vector2(p[0],-p[1])))),matte('#f6d9ae'),0,Y+.42,0).receiveShadow=true
  corals([[-5.7,0,.62,1,Y+.4],[-4.5,.5,.5,0,Y+.4],[-3.2,-.35,.66,2,Y+.4],[-1.9,.35,.6,1,Y+.4],[-.6,-.2,.5,0,Y+.4]])
  toy(-3.2,Y+1,0,1.1,fx=>{fx.blip();fx.ripple();fx.say(fx.pick(['One channel in, two channels out.','Same water, both sides. That’s a split.']),'happy')})
  for(const z of [-1,1]){const a=SLUICE.half,b=3.4,m=box(.34,.62,b-a,matte('#e9bd8d'),SLUICE.x,Y+.29,z*(a+b)/2);corals([[SLUICE.x,z*(b-.6),.5,z<0?1:2,Y+.55]])}
  // The two buoys. Each has a lamp and a name.
  const names=['ROOM','RECORDING'],lamps=[],bobs=BUOYS.map((p,i)=>group(p.x,Y,p.z,0,()=>{
   const c=i?'#ffb020':'#1f6fe6';rod(p.r*.96,.3,std(c,{roughness:.45}),0,.16,0,p.r);rod(p.r*.98,.09,white,0,.34,0);rod(.2,1.05,std(c,{roughness:.45}),0,.9,0,p.r*.72);rod(.24,.08,white,0,1.44,0)
   const lamp=flat('#5b6474');ball(.24,lamp,0,1.66,0);lamps.push(lamp);const s=sign(-.56,.86,0,-Math.PI/2,1.5,.36,'#ffffff',(g,w,H)=>{g.fillStyle='#1b2130';g.font=`800 ${H*.62}px Inter,Arial,sans-serif`;g.fillText(names[i],w/2,H*.54)});s.rotation.z=0}))
  const halo=BUOYS.map(p=>{const m=glow(4,4,'#8fffc0',p.x,Y+.03,p.z,0);m.raycast=()=>{};return m})
  bobs.forEach((g,i)=>toy(BUOYS[i].x,Y+1.2,BUOYS[i].z,.8,fx=>{fx.note(i?7:0);fx.say(i?'This one’s the recording. Nobody hears it until tomorrow.':'This one’s the room. Sounds great in here!','happy');play(1000,k=>g.rotation.x=wobble(k,3)*.16)}))
  // The gate: a net that drops when both lamps are lit
  const net=texture(256,64,(g,w,H)=>{g.clearRect(0,0,w,H);g.strokeStyle='#ffffff';g.lineWidth=4;for(let i=-4;i<20;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16+H,H);g.moveTo(i*16+H,0);g.lineTo(i*16,H);g.stroke()}}),gate=group(SLUICE.x,Y,0,0,()=>{const m=add(new T.PlaneGeometry(SLUICE.half*2,.62),flat('#ffffff',{map:net,transparent:true,side:T.DoubleSide}),0,.32,0);m.rotation.y=Math.PI/2;plant(new T.SphereGeometry(1,12,9),std('#fff',{roughness:.45}),Array.from({length:7},(_,i)=>[0,.64,-1.44+i*.48,.17,.17,i%2?'#ffffff':'#ff5a4a']))})
  for(const s of [-1,1]){rod(.13,1.3,std('#1f6fe6'),SLUICE.x,Y+.65,s*(SLUICE.half+.12));ball(.18,white,SLUICE.x,Y+1.36,s*(SLUICE.half+.12))}
  for(const p of h.posts)if(p.kind==='coral')reefPost(p,Y,toy,['Mind the coral. It was here first.','That one’s a good listener.'],p.x>0?2:1)
  // Two fish in perfect sync
  const fish=[-1,1].map(s=>group(-13.6,SEA,5.4+s*.34,0,()=>{const m=std('#ff8a3c',{roughness:.4});ball(.27,m,0,0,0).scale.set(1.45,.8,.55);const t=ball(.18,m,-.42,.02,0);t.scale.set(.7,1.1,.3);ball(.04,std('#1b2130'),.27,.07,.11,false);ball(.04,std('#1b2130'),.27,.07,-.11,false)}))
  toy(-13.6,.7,5.4,1,fx=>{fx.note(4);fx.note(4);fx.ripple();fx.say(fx.pick(['Perfect sync! They rehearsed.','Two fish, one cue.']),'happy');play(1300,k=>fish.forEach(f=>{f.position.y=SEA+Math.sin(k*Math.PI)*1.5;f.rotation.z=(.5-k)*2.2}))})
  const clear=pennants([[3.4,-5.2],[10,-3.8]],Y,out)
  let drop=0;out.press=i=>{lamps[i].color.set('#7dffb0');play(calm.matches?1:900,k=>{bobs[i].rotation.x=wobble(k,3)*.2;halo[i].material.opacity=.4+Math.sin(k*Math.PI)*.35})}
  out.reset=()=>{lamps.forEach(m=>m.color.set('#5b6474'));halo.forEach(m=>m.material.opacity=0);drop=0;clear()};out.reset()
  out.tick=(t,b)=>{view(t);const s=calm.matches?0:t;drop+=((b?.open===3?1:0)-drop)*.09;if(b?.open!==3)drop=0;gate.position.y=Y-drop*.78;gate.visible=drop<.96;fish.forEach(f=>{f.position.x=-13.6+Math.sin(s*.7)*1.1})}
 },
 tally(h,toy,out){
  const Y=h.y,white=matte('#fff8ec'),navy=matte('#1d4f9c'),dark=matte('#26324c')
  const view=coveView({seed:8,sky:noon,tint:AZURE,reefs:[[-12,7.6,3.4,.5,1.4],[4,-8,3.8,1.2,1.5],[12,8,3.4,.2,1.4]],coral:[[-10,6.4,.8,2],[4,-6.4,.8,0],[9,6.4,.7,1]],boats:[[-13,-13,.5,1.4,'#1f6fe6'],[-22,-24,.8,1.6,'#ffb020'],[-19,14,2.8,1.3,'#ff7a4a']],huts:[[34,-7,-1.3,['#fff1c9','#1f6fe6'],1.4],[35.4,2,-1.57,['#ffc2b0','#c9503c'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h);openEdge([8.6,4.1],[19.4,4.1],Y)
  for(const {x} of ROWS)pave([[x-2.2,-4.2],[x+2.2,-4.2],[x+2.2,4.2],[x-2.2,4.2]],Y)
  // Stone piers between the gates, and a small lighthouse on each one
  for(const [x,z1,,z2] of h.extra)box(.42,.62,Math.abs(z2-z1)+.1,white,x,Y+.3,(z1+z2)/2)
  const bands=texture(16,256,(g,w,H)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,H);g.fillStyle='#1d4f9c';for(const y of [44,136])g.fillRect(0,y,w,46)}),tower=std('#fff',{map:bands,roughness:.6})
  const gates=ROWS.flatMap(({x},row)=>LANES.map((z,i)=>{
   const lz=z+HALF+.26,lamp=flat('#5d6b82'),glass=ball(.2,lamp,x,Y+1.62,lz,false);rod(.17,.92,tower,x,Y+1.0,lz,.25);rod(.29,.08,navy,x,Y+1.46,lz);rod(0,.24,navy,x,Y+1.86,lz,.27)
   const halo=glow(3.4,3.4,'#ff4a3a',x,Y+1.62,lz,0);halo.rotation.set(0,-Math.PI/2,0)
   const board=group(x,Y+.36,z,0,()=>{box(.1,.5,HALF*2-.06,dark,0,0,0);const f=add(new T.PlaneGeometry(HALF*2-.16,.4),flat('#fff',{map:words(420,80,'#26324c',(g,W,H)=>{g.fillStyle='#fff';g.font='800 56px Inter,Arial,sans-serif';g.fillText('CAM '+(i+1),W/2,H/2+4)})}),-.06,0,0,false);f.rotation.y=-Math.PI/2})
   const strip=lay(new T.PlaneGeometry(3.4,HALF*1.7),flat('#ff5a48',{transparent:true,opacity:0}),x,Y+.016,z)
   const live=lay(new T.PlaneGeometry(HALF*1.5,.62),flat('#fff',{transparent:true,opacity:0,map:texture(360,150,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 118px Inter,Arial,sans-serif';g.fillText('LIVE',W/2,H/2+6)})}),x-1,Y+.02,z);live.rotation.z=-Math.PI/2
   let on=0;const show=k=>{on=k;board.position.y=Y+.36-.72*k;lamp.color.copy(mix2('#5d6b82','#ff3a2c',k));halo.material.opacity=.75*k;strip.material.opacity=.85*k;live.material.opacity=k;glass.scale.setScalar(1+.25*k)};show(0)
   return {row,i,to(k,now){const from=on;if(from===k)return;if(now||calm.matches)show(k);else play(420,u=>show(from+(k-from)*smooth(0,1,u)))},glass,z:lz,x}}))
  for(const G of gates)toy(G.x,Y+1.55,G.z,.42,fx=>{fx.blip();fx.say(fx.pick(['Red means live. Look like you’re having fun.','Each camera has a little red light. This one’s just taller.']),'happy');play(900,k=>G.glass.scale.setScalar(1+Math.abs(wobble(k,3))*.6))})
  h.posts.forEach((p,n)=>reefPost(p,Y,toy,['Coral. Always camera ready.','Off to the side, please. You’re in the shot.'],n%3))
  // A gull on the rail that thinks it is on camera
  const gull=group(-9,Y+.26,-4.2,.4,()=>{const w=matte('#ffffff'),gr=matte('#9fb0c4'),o=matte('#ffa62b'),b=ball(.26,w,0,.36,0);b.scale.set(1.35,.9,.95);ball(.18,w,.26,.72,0);const k=rod(0,.2,o,.5,.7,0,.06);k.rotation.z=-Math.PI/2;for(const a of [-1,1]){ball(.028,flat('#12161d'),.36,.77,a*.12,false);const v=ball(.24,gr,-.06,.4,a*.2);v.scale.set(1.3,.6,.3);rod(.02,.2,o,.02,.1,a*.09)}})
  toy(-9,Y+.9,-4.2,.8,fx=>{fx.quack();fx.say(fx.pick(['The gull thinks it’s on camera. Nobody’s told it.','It asked which side is its good side. Both, apparently.']),'happy');play(1500,k=>{const u=Math.sin(k*Math.PI);gull.rotation.y=.4+wobble(k,2)*1.1;gull.position.y=Y+.26+Math.abs(Math.sin(k*12))*.18*u})})
  const move=pennants([[-3.2,-4.62],[7.2,-4.62]],Y,out);let turn=-1
  out.tick=(t,b)=>{view(t);if(b&&b.turn!==turn){const now=turn<0;turn=b.turn;for(const G of gates)G.to(liveLane(b,G.row)===G.i?1:0,now)}}
  out.reset=()=>{turn=-1;move()};out.reset()
 },
 lower(h,toy,out){
  const Y=h.y,{bearArt}=art(),white=matte('#fff8ec'),wood=matte('#a8703f')
  const view=coveView({seed:12,sky:noon,tint:AZURE,coast:30,reefs:[[-10,7.8,3.4,.5,1.4],[2,7.4,3,1.2,1.4]],coral:[[-9,6.4,.8,1],[3,6.2,.8,2]],boats:[[-6,-14,.5,1.4,'#ffb020'],[-20,-22,.8,1.6,'#e0457b'],[12,-15,.2,1.2,'#1f6fe6']]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h);openEdge([-16.4,-4.9],[WIND.x2,-4.9],Y)
  pave([[-6.4,-5],[6.4,-5],[7.4,-4.92],[7.4,4.2],[-6.4,4.2]],Y)
  // The big sail behind the green. It works as a screen, and the name goes low on the left, right above the cup.
  let fixed=0;const W=10,H=5.65
  const paint=name=>texture(1240,700,(g,w,hh)=>{const c=g.createLinearGradient(0,0,w,hh);c.addColorStop(0,'#1c6fe0');c.addColorStop(1,'#0b3f9a');g.fillStyle=c;g.fillRect(0,0,w,hh);g.fillStyle='#ffffff14';for(let i=0;i<6;i++)g.fillRect(i*230-40,0,90,hh);g.drawImage(bearArt,w*.46,hh*.1,hh*.86,hh*.86);g.fillStyle='#ffffff';g.beginPath();g.roundRect(50,410,560,186,18);g.fill();g.fillStyle='#ffb020';g.fillRect(50,428,16,150);g.fillStyle='#10244f';g.textBaseline='middle';g.font='900 104px Inter,Arial,sans-serif';g.fillText(name,96,476);g.font='600 50px Inter,Arial,sans-serif';g.fillStyle='#3d5688';g.fillText('Caddie',98,554)})
  const maps=[paint('Baer'),paint('Bear')],cloth=flat('#fff',{map:maps[0],side:T.DoubleSide}),geo=new T.PlaneGeometry(W,H,14,8),P0=geo.attributes.position,rest=Float32Array.from(P0.array)
  const sail=add(geo,cloth,20.4,Y+H/2+1.35,-.6,false);sail.rotation.y=-Math.PI/2
  const billow=t=>{for(let i=0;i<P0.count;i++){const x=rest[i*3]/W*2,y=rest[i*3+1]/H*2;P0.setZ(i,-(1-x*x)*(1-y*y*.6)*.9+Math.sin(t*1.5+x*3+y)*.07*(1-x*x))}P0.needsUpdate=true}
  for(const a of [-1,1])rod(.13,H+2.6,wood,20.5,(H+2.6)/2,-.6+a*(W/2+.15),.17);for(const y of [1.25,H+1.42]){const b=rod(.1,W+.7,wood,20.5,Y+y,-.6);b.rotation.x=Math.PI/2}
  for(const a of [-1,1])box(1.6,.5,3,white,20.7,SEA+.1,-.6+a*(W/2));for(const a of [-1,1])box(1.64,.12,3.04,matte('#1f6fe6'),20.7,SEA+.4,-.6+a*(W/2))
  toy(18.6,Y+2.6,-3.8,1.5,fx=>{fixed=1;cloth.map=maps[1];[0,4,7].forEach((n,k)=>setTimeout(()=>fx.note(n),k*110));fx.say(fx.pick(['They spelled my name wrong! There, fixed. Always check the spelling.','“Baer”? Close. Ask each speaker how to spell it.']),'happy');fx.burst(18.6,Y+2.6,-3.8,20,3,['#ffffff','#ffb020','#5cc2ff'])})
  // The windbreak: a low striped canvas on posts, with the windy lane on the far side
  const L=BOOM.x2-BOOM.x1,canvas=texture(512,32,(g,w,hh)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#ff8f5c':'#fff6e4';g.fillRect(i*32,0,32,hh)}});box(L,.46,.1,std('#fff',{map:canvas}),(BOOM.x1+BOOM.x2)/2,Y+.31,BOOM.z);const pegs=[];for(let i=0;i<=5;i++)pegs.push([BOOM.x1+L*i/5,Y+.34,BOOM.z,.08,.68]);plant(new T.CylinderGeometry(1,1,1,10),wood,pegs)
  const lane=lay(new T.PlaneGeometry(WIND.x2-WIND.x1,WIND.z2-WIND.z1),flat('#fff',{transparent:true,opacity:.9,map:texture(256,128,(g,w,hh)=>{g.fillStyle='#7fd3f2aa';g.fillRect(0,0,w,hh);g.strokeStyle='#ffffff';g.lineWidth=13;g.lineCap=g.lineJoin='round';for(const x of [40,168]){g.beginPath();g.moveTo(x,28);g.lineTo(x+38,64);g.lineTo(x,100);g.stroke()}})}),(WIND.x1+WIND.x2)/2,Y+.016,(WIND.z1+WIND.z2)/2),air=lane.material.map;air.wrapS=1000;air.repeat.set(4,1)
  // A windsock that points along the lane
  const sock=group(-6,Y+2.3,-5.5,0,()=>{for(let i=0;i<5;i++){const c=rod(.2-i*.025,.32,matte(i%2?'#ffffff':'#ff6b4a'),.2+i*.31,0,0,.22-i*.025);c.rotation.z=-Math.PI/2}});rod(.05,2.4,white,-6,Y+1.15,-5.5)
  toy(-5.4,Y+2.3,-5.5,.8,fx=>{fx.ripple();fx.say(fx.pick(['Wind’s from the west. The sail’s got no complaints.','That’s a windsock. The other one’s in the wash.']),'happy');play(1100,k=>sock.rotation.y=wobble(k,3)*.7)})
  h.posts.forEach((p,n)=>reefPost(p,Y,toy,['Coral. No title, just coral.','Mind the reef.'],(n+1)%3))
  const move=pennants([[-1.4,4.62],[8.6,-5.2]],Y,out)
  out.tick=t=>{view(t);const s=calm.matches?0:t;billow(s);air.offset.x=-s*1.1%1;sock.rotation.z=Math.sin(s*3)*.07}
  out.reset=()=>move();out.reset()
 },
 holding(h,toy,out){
  const Y=h.y,{tile}=art(),white=matte('#fff8ec')
  const view=coveView({seed:16,sky:noon,tint:AZURE,reefs:[[-5.4,0,3.6,.2,1.3],[5.4,0,3.6,1.1,1.3],[-14,8,3.2,.5,1.4],[13,-8,3.2,.2,1.4]],coral:[[-13,6.2,.8,0],[13,-6,.8,2],[1,6.4,.7,1]],boats:[[-13,-13,.5,1.4,'#ff7a4a'],[-22,-24,.8,1.6,'#1f6fe6'],[-19,14,2.8,1.3,'#ffb020']],huts:[[34,-7,-1.3,['#c9f0dc','#1f8f74'],1.4],[35.4,2,-1.57,['#fff1c9','#e0457b'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h);openEdge([-8,-3.7],[-8,3.7],Y);openEdge([8,-3.7],[8,3.7],Y)
  // The logo raft stays where it is, on four corner posts
  const w=HOLD.x2-HOLD.x1,d=HOLD.half*2;lay(new T.PlaneGeometry(w,d),flat('#1f6fe6'),0,Y+.008,0);const logo=lay(new T.PlaneGeometry(2.7,2.7),flat('#ffffff',{map:texture(256,256,(g,a)=>{g.fillStyle='#1f6fe6';g.fillRect(0,0,a,a);g.drawImage(tile,0,0,a,a)})}),0,Y+.012,0);logo.rotation.z=-Math.PI/2
  for(const a of [-1,1])openEdge([a*HOLD.x2,-HOLD.half+.1],[a*HOLD.x2,HOLD.half-.1],Y)
  piles([[-2.9,-2.65],[2.9,-2.65],[-2.9,2.65],[2.9,2.65]],Y)
  // The two free rafts: planks on barrels. A pale outline shows where each one goes next.
  const deck=texture(256,512,(g,a,b)=>{for(let i=0;i<8;i++){g.fillStyle=['#f0b768','#e8a955','#f5c27a'][i%3];g.fillRect(0,i*64,a,64);g.fillStyle='#a8703f';g.fillRect(0,i*64+59,a,5)}})
  const rafts=FLOATS.map((r,i)=>{const L=r.x2-r.x1-.16,x=(r.x1+r.x2)/2
   const line=flat('#ffffff',{transparent:true,opacity:.75}),ghost=group(x,SEA+.05,-r.z[0],0,()=>{for(const a of [-1,1]){box(L,.02,.08,line,0,0,a*r.half,false);box(.08,.02,r.half*2,line,a*L/2,0,0,false)}})
   const g=group(x,0,r.z[0],0,()=>{box(L,.16,r.half*2,std('#fff',{map:deck,roughness:.8}),0,Y-.08,0);const keg=std(i?'#ff7a4a':'#1f9f8f',{roughness:.45});for(const a of [-1,0,1])for(const b of [-1,1]){const k=rod(.26,1.2,keg,a*(L/2-.7),SEA-.02,b*(r.half-.32));k.rotation.z=Math.PI/2}for(const a of [-1,1])lay(new T.PlaneGeometry(L,.12),flat(i?'#ff7a4a':'#1f9f8f'),0,Y+.01,a*(r.half-.06))})
   return {r,g,ghost,at:0,to:0,x}})
  h.posts.forEach((p,n)=>reefPost(p,Y,toy,['Coral. It holds very still. Good slide material.','Mind the reef.'],(n+1)%3))
  toy(0,Y+.3,0,1.2,fx=>{[0,4,7].forEach((n,k)=>setTimeout(()=>fx.note(n),k*120));fx.say(fx.pick(['The logo slide. Always ready, never moves.','When in doubt, go to the logo.']),'happy');play(900,k=>logo.scale.setScalar(1+wobble(k,2)*.12))})
  // A duck sunbathing on a raft of its own
  const mat=group(1.4,SEA+.06,5.4,.3,()=>{for(let i=0;i<5;i++){const t=rod(.17,1.9,std(i%2?'#ffffff':'#ff5f8f',{roughness:.5}),0,0,-.6+i*.3);t.rotation.z=Math.PI/2}}),D=duck(toy,1.4,SEA+.2,5.4,2.4,{cool:true,floats:true})
  const move=pennants([[0,-2.75],[9.4,-4.2]],Y,out)
  let seen=null
  out.tick=(t,b)=>{view(t);const s=calm.matches?0:t;mat.position.y=SEA+.06+Math.sin(s*1.4)*.03;D.position.y=SEA+.2+Math.sin(s*1.4)*.03
   if(!b?.rafts||b.rafts===seen)return;const now=!seen;seen=b.rafts;rafts.forEach((f,i)=>{const z=f.r.z[seen[i]],from=f.g.position.z;f.ghost.position.z=-z;if(from===z)return;if(now||calm.matches)f.g.position.z=z;else play(520,u=>{f.g.position.z=from+(z-from)*smooth(0,1,u);out.recast=u===1})})}
  out.reset=()=>{seen=null;move()};out.reset()
 },
 upstream(h,toy,out){
  const Y=h.y,dark=matte('#26324c'),{tile}=art()
  const view=coveView({seed:21,sky:breezy,tint:REEF_TINT,reefs:[[-12,7.8,3.4,.5,1.4],[6,-8,3.6,1.2,1.4]],coral:[[-10,6.6,.8,2],[5,-6.6,.8,0]],boats:[[-24,-26,.8,1.6,'#e0457b']],huts:[[35.4,2,-1.57,['#ffd9a0','#a5502f'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h);openEdge([4.4,-4.3],[12.4,-4.3],Y);shipwreck(1,SEA-.7,-11,.35,1.5)
  pave([[-11,-4.4],[12,-4.4],[12,4.4],[-11,4.4]],Y)
  for(const [x1,z1,x2,z2] of h.extra.filter(w=>w[5].kind!=='log'))planks2(x1,z1,x2,z2,Y)
  // The current is a video stream: little screens ride down it, from the venue to the platform.
  const L=CURRENT.x2-CURRENT.x1,cx=(CURRENT.x1+CURRENT.x2)/2,wide=CURRENT.half*2,flowing=texture(512,128,(g,w,H)=>{g.fillStyle='#1fa3c8';g.fillRect(0,0,w,H);const q=rand(4);g.lineCap='round';for(let i=0;i<46;i++){const x=q(0,w),y=q(6,H-6),l=q(30,110);g.strokeStyle=i%3?'#7fdcee88':'#ffffffaa';g.lineWidth=q(1.5,4);for(const o of [0,-w]){g.beginPath();g.moveTo(x+o,y);g.quadraticCurveTo(x+l/2+o,y+q(-4,4),x+l+o,y);g.stroke()}}})
  flowing.wrapS=1000;flowing.repeat.set(L/7,1);lay(new T.PlaneGeometry(L,wide),flat('#fff',{map:flowing,transparent:true,opacity:.92}),cx,Y+.014,0);for(const a of [-1,1])lay(new T.PlaneGeometry(L,.1),flat('#ffffff',{transparent:true,opacity:.85}),cx,Y+.018,a*CURRENT.half)
  const PICS=['#ff7a4a','#ffd23c','#5fd08a','#c07aff','#ff5f8f'],pic=c=>texture(192,120,(g,w,H)=>{g.fillStyle='#10182a';g.beginPath();g.roundRect(0,0,w,H,16);g.fill();g.fillStyle=c;g.beginPath();g.roundRect(9,9,w-18,H-18,9);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(78,34);g.lineTo(126,60);g.lineTo(78,86);g.closePath();g.fill()}),maps=PICS.map(pic)
  const tiles=maps.map(m=>{const p=lay(new T.PlaneGeometry(1.1,.7),flat('#fff',{map:m,transparent:true}),0,Y+.021,0);p.rotation.z=-Math.PI/2;return p})
  // The venue at the top, and five viewers at the bottom. Every one gets the same picture.
  group(11.2,0,-5.9,0,()=>{box(2.2,1.5,1.4,matte('#fff1d6'),0,1,0);box(2.5,.16,1.7,matte('#a5502f'),0,1.82,0);const f=add(new T.PlaneGeometry(1.7,.52),flat('#fff',{map:words(420,128,'#d92d2a',(g,W,H)=>{g.fillStyle='#fff';g.font='900 74px Inter,Arial,sans-serif';g.fillText('ENCODER',W/2,H/2+5)})}),-1.12,1.2,0,false);f.rotation.y=-Math.PI/2;box(2.6,.3,1.9,matte('#8a5a34'),0,.3,0)})
  cable([[11.2,.7,-5.2],[11.4,Y+.34,-4.4],[11.3,Y+.06,-3],[11,Y+.05,-1.1]],'#d92d2a',.06)
  const seats=[-9.6,-8,-6.4,-4.8,-3.2],shown=seats.map((x,i)=>group(x,0,-5.5,0,()=>{box(.09,1.1,.09,dark,0,.8,0);const b=box(.12,.62,.96,dark,0,1.5,0);b.rotation.y=.6;const f=add(new T.PlaneGeometry(.84,.52),flat('#fff',{map:maps[0]}),-.06,1.5,.05,false);f.rotation.y=-Math.PI/2+.6;f.position.set(-.065,1.5,.045);return f})),faces=shown.map(g=>g.children[g.children.length-1])
  cable([[CURRENT.x1,Y+.05,-1.1],[-10.7,Y+.05,-2.6],[-10.6,Y+.34,-4.4],[-9.6,.95,-5.5],[-6.4,.75,-5.55],[-3.2,.95,-5.5]],'#1f6fe6',.06)
  shown.forEach((g,i)=>toy(seats[i],1.5,-5.5,.6,fx=>{fx.blip();fx.say(fx.pick(['Five viewers, one stream. The platform makes the copies.','Same picture on all of them. That’s the platform’s job.']),'happy');play(700,k=>g.position.y=Math.abs(Math.sin(k*9))*(1-k)*.25)}))
  toy(11.2,1.2,-5.9,1.1,fx=>{fx.note(4);fx.note(7);fx.say(fx.pick(['This box sends the stream out. Just once, however many people watch.','One stream leaves here. Everybody gets a copy.']),'happy')})
  // A salmon that jumps the other way
  const fish=group(-3,SEA-.6,6,0,()=>{const c=std('#ff8a70',{roughness:.45}),b=ball(.3,c,0,0,0);b.scale.set(1.9,.85,.5);const t=add(new T.CylinderGeometry(0,.26,.4,4),c,-.66,0,0);t.rotation.z=-Math.PI/2;t.scale.z=.3;for(const a of [-1,1])ball(.045,flat('#12161d'),.4,.06,a*.12,false)})
  toy(-3,SEA+.5,6,1.1,fx=>{fx.ripple(-3,SEA+.1,6);fx.say(fx.pick(['That salmon’s going the other way. Nobody tell her.','She does this every year. Never needs a map.']),'happy');play(1500,k=>{fish.position.set(-4.4+k*3.4,SEA-.6+Math.sin(k*Math.PI)*1.9,6);fish.rotation.z=Math.cos(k*Math.PI)*.95;if(k===1)fish.position.set(-3,SEA-.6,6)})})
  h.posts.forEach((p,n)=>reefPost(p,Y,toy,['Coral. Buffering since 1893.','Mind the reef.'],n%3))
  toy(1,2.2,-11,2.4,fx=>{fx.quack();fx.say(fx.pick(['Somebody parked badly.','She was a good ship. Terrible brakes.']),'happy')})
  const move=pennants([[-3.8,4.62],[5.2,4.62]],Y,out)
  let last=-1
  out.tick=t=>{view(t);const s=calm.matches?2:t;flowing.offset.x=s*.2%1;tiles.forEach((p,i)=>{const k=(s*.11+i/5)%1;p.position.x=CURRENT.x2-.7-k*(L-1.4);p.position.z=Math.sin(k*9+i)*.25;p.material.opacity=Math.min(1,k*8,(1-k)*8)*.95});const n=Math.floor(s*.11*5)%5;if(n!==last){last=n;faces.forEach(f=>f.material.map=maps[(4-n+5)%5])}
   if(fish.position.y<SEA-.3){fish.position.x=-3+Math.sin(s*.8)*.5;fish.position.y=SEA-.34+Math.sin(s*2)*.03}}
  out.reset=()=>move();out.reset()
 },
 wired(h,toy,out){
  const Y=h.y,white=matte('#fff8ec'),wood=matte('#a8703f'),dark=matte('#26324c'),blue=std('#1f6fe6',{roughness:.4})
  const view=coveView({seed:25,sky:breezy,tint:REEF_TINT,reefs:[[.4,-.4,3.4,.3,1.3],[-14,8,3.2,.5,1.4]],coral:[[-13,6.4,.8,1],[1.4,6.2,.8,2]],boats:[[-22,-24,.8,1.6,'#ffb020']],huts:[[34,-7,-1.3,['#d9ecff','#28588f'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h);shipwreck(-9,SEA-.7,-11.5,-.3,1.4)
  openEdge([SPAN.x1,-4.3],[SPAN.x1,SPAN.z-SPAN.half],Y);openEdge([SPAN.x1,SPAN.z+SPAN.half],[SPAN.x1,4.3],Y);pave([[-9.4,-4.4],[-5,-4.4],[-5,4.4],[-9.4,4.4]],Y);pave([[6,-4.4],[10.4,-4.4],[10.4,4.4],[6,4.4]],Y)
  for(const [x1,z1,x2,z2] of h.extra.filter(w=>w[5].kind!=='log'))planks2(x1,z1,x2,z2,Y)
  // The rope bridge, with a network cable running along it
  const L=SPAN.x2-SPAN.x1,mx=(SPAN.x1+SPAN.x2)/2,slats=texture(512,64,(g,w,H)=>{for(let i=0;i<16;i++){g.fillStyle=['#d8a263','#c99354','#e0ae70'][i%3];g.fillRect(i*32,0,32,H);g.fillStyle='#8a5a34';g.fillRect(i*32+29,0,3,H)}})
  box(L,.14,SPAN.half*2,std('#fff',{map:slats,roughness:.85}),mx,Y-.07,SPAN.z);for(const a of [-1,1])ropes([SPAN.x1,SPAN.z+a*(SPAN.half+.02)],[SPAN.x2,SPAN.z+a*(SPAN.half+.02)],Y,6)
  const wire=[];for(let i=0;i<=24;i++){const x=SPAN.x1-.9+(L+1.8)*i/24;wire.push([x,Y+.13+Math.sin(i*.8)*.02,SPAN.z+SPAN.half+.22])}cable(wire,'#1f6fe6',.07)
  for(const a of [-1,1])group(a<0?SPAN.x1-1.1:SPAN.x2+1.1,Y+.17,SPAN.z+SPAN.half+.22,a<0?Math.PI:0,()=>{box(.5,.26,.3,std('#eaf6ff',{roughness:.25}),0,0,0);for(let i=0;i<5;i++)box(.2,.02,.026,flat('#ffc53d'),.13,.135,-.1+i*.05,false)})
  // The ferry. More gulls climb on after every putt.
  const boat=group(0,0,0,0,()=>{box(2.3,.24,2.3,std('#ff7a4a',{roughness:.5}),0,Y-.13,0);lay(new T.PlaneGeometry(2.1,2.1),matte('#fff1d6'),0,Y+.004,0);for(const a of [-1,1])for(const b of [-1,1])rod(.05,.5,white,a*1.08,Y+.22,b*1.08);rod(.05,2.2,white,.95,Y+1.1,-.95)
   const s=add(new T.PlaneGeometry(1.1,.8),flat('#fff',{side:T.DoubleSide,map:texture(264,192,(g,w,H)=>{g.fillStyle='#26324c';g.fillRect(0,0,w,H);g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=13;g.lineCap='round';for(const q of [28,56,84]){g.beginPath();g.arc(w/2,132,q,-2.3,-.84);g.stroke()}g.beginPath();g.arc(w/2,134,11,0,7);g.fill()})}),.95,Y+1.85,-.4,false);s.rotation.y=-Math.PI/2})
  const SEATS=[[-.75,-.8],[.7,.75],[-.8,.8],[.15,-.95],[.95,.05],[0,.95]],flock=[];boat.updateMatrixWorld(true)
  const birds=SEATS.map(([x,z],i)=>{const g=gull(x,Y,z,[.5,2.6,-.6,1.4,3.1,-1.4][i],.62);boat.add(g);return g})
  const berthAt=h.ferry.line(false)[0];let count=-1
  const board=n=>{if(n===count)return;const was=count;count=n;birds.forEach((g,i)=>{const on=i<n;if(on&&(was<0||i>=was)&&!calm.matches&&was>=0){g.visible=true;play(620,k=>g.position.y=Y+(1-k)*(1-k)*2.6)}else{g.visible=on;g.position.y=Y}})}
  toy(berthAt[0],Y+.7,berthAt[1],1,fx=>{fx.quack();fx.say(fx.pick(['The gulls all want the password. It’s on a sign. They can’t read.','Everyone’s on the guest Wi-Fi. That’s why it’s slow.']),'happy');birds.forEach((g,i)=>play(900,k=>g.position.y=Y+Math.abs(Math.sin(k*9+i))*(1-k)*.5))})
  // Dots on the water show where the ferry goes: the long way while it is quiet, the short way once it is crowded
  const marks=[true,false].map(gold=>{const l=[];for(let i=1;i<15;i++){const [x,z]=ferryAt(h,{gold},i/15);l.push([x,SEA+.05,z])}const m=flat('#ffffff',{transparent:true,opacity:.9}),g=new T.CylinderGeometry(.1,.1,.02,10);return group(0,0,0,0,()=>l.forEach(p=>add(g,m,...p,false)))})
  toy(mx,Y+.4,SPAN.z,1.4,fx=>{fx.note(2);fx.note(5);fx.say(fx.pick(['One cable, all to yourself. Nobody can crowd it.','Plug it in, and it just works.']),'happy')})
  h.posts.forEach((p,n)=>reefPost(p,Y,toy,['Coral. Not on the network.','Mind the reef.'],n%3))
  toy(-9,2.2,-11.5,2.4,fx=>{fx.blip();fx.say(fx.pick(['No signal out there. None since 1893.','That ship’s still searching for networks.']),'happy')})
  const move=pennants([[-7.4,4.62],[7.6,4.62]],Y,out);let home=1
  out.tick=(t,b)=>{view(t);const s=calm.matches?0:t
   if(b?.ferry){const g=b.ferry,k=Math.min(1,(b.t-g.t)/h.ferry.time),[x,z]=ferryAt(h,g,Math.max(0,Math.min(1,(k-.08)/.8)));boat.position.set(x,0,z);home=0;out.at=[x,z]}
   else{if(!home&&out.at){home=1;const [x,z]=out.at;play(calm.matches?1:1100,k=>{const e=smooth(0,1,k);boat.position.set(x+(berthAt[0]-x)*e,0,z+(berthAt[1]-z)*e)})}
    if(b)board(Math.min(6,b.turn*2));const quick=!b||b.turn<GULLS;marks[0].visible=quick;marks[1].visible=!quick}
   boat.rotation.z=Math.sin(s*1.3)*.015}
  out.reset=()=>{home=1;out.at=null;count=-1;boat.position.set(berthAt[0],0,berthAt[1]);move()};out.reset()
 },
 copy(h,toy,out){
  const Y=h.y,dark=matte('#5b3d25'),gold=std('#ffc53d',{metalness:.5,roughness:.3})
  const view=coveView({seed:29,sky:breezy,tint:REEF_TINT,reefs:[[-12,8.6,3.2,.5,1.4],[11,8.4,3.2,1.2,1.4],[2,-8,3.6,.4,1.4]],coral:[[-11,7,.8,2],[11,6.8,.8,0],[3,-6.6,.8,1]],boats:[[-13,-14,.5,1.4,'#ffb020'],[-24,-26,.8,1.6,'#1f6fe6']],huts:[[35.4,3,-1.57,['#ffd9a0','#a5502f'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});teeMat(h)
  pave([[-8.4,-4.4],[9.6,-4.4],[9.6,4.4],[6.4,8.2],[-5.2,8.2],[-8.4,4.4]],Y)
  const W=WRECK,mx=(W.x1+W.x2)/2,mz=(W.z1+W.z2)/2;shipwreck(mx,Y-.28,mz,Math.PI,1);for(const w of h.extra.filter(w=>w[5].kind!=='log'))planks2(...w.slice(0,4),Y,.34)
  // The whirlpool: a spiral that turns, sinking to a dark middle
  const swirl=texture(512,512,(g,w)=>{const c=w/2,k=g.createRadialGradient(c,c,8,c,c,c);k.addColorStop(0,'#06283f');k.addColorStop(.42,'#0f5f86');k.addColorStop(.47,'#1a86ab');k.addColorStop(.92,'#46c6d2');k.addColorStop(1,'#7fe3df');g.fillStyle=k;g.beginPath();g.arc(c,c,c-2,0,7);g.fill();g.lineCap='round';for(let n=0;n<6;n++)for(let i=0;i<70;i++){const u=i/70,a=n*1.047+u*4.2,q=c*(.97-u*.86),b=a+.07,p=c*(.97-(u+.015)*.86);g.strokeStyle='#ffffff'+Math.round(210*(1-u*.7)).toString(16).padStart(2,'0');g.lineWidth=(1-u)*11+1.5;g.beginPath();g.moveTo(c+Math.cos(a)*q,c+Math.sin(a)*q);g.lineTo(c+Math.cos(b)*p,c+Math.sin(b)*p);g.stroke()}})
  const pool=lay(new T.CircleGeometry(SWIRL.r,56),flat('#fff',{map:swirl,transparent:true}),SWIRL.x,Y+.014,SWIRL.z),inner=lay(new T.CircleGeometry(SWIRL.eye*1.05,40),flat('#fff',{map:swirl,transparent:true}),SWIRL.x,Y+.018,SWIRL.z),eye=lay(new T.CircleGeometry(.42,30),flat('#03182a'),SWIRL.x,Y+.02,SWIRL.z)
  const foam=lay(new T.RingGeometry(SWIRL.r-.07,SWIRL.r+.07,56),flat('#ffffff',{transparent:true,opacity:.9}),SWIRL.x,Y+.016,SWIRL.z)
  toy(SWIRL.x,Y+.1,SWIRL.z,1.3,fx=>{fx.ripple(SWIRL.x,Y+.1,SWIRL.z);fx.say(fx.pick(['Please wait. Loading.','Round and round. I’ve had calls like that.']),'happy')})
  // The chest is full of hard drives. Passing it saves your place.
  const C=CHEST,wood=matte('#a5622f');let open=0
  const chest=group(C.x,Y,C.z,0,()=>{box(1.15,.5,.8,wood,0,.26,0);for(const a of [-.42,0,.42])box(.1,.53,.84,gold,a,.265,0);for(let i=0;i<5;i++){box(.15,.42,.5,std(i%2?'#26324c':'#c9d2e4',{metalness:.4,roughness:.4}),-.4+i*.2,.42,0);ball(.025,flat('#5dff9a'),-.4+i*.2,.64,.16,false)}}),lid=group(0,.52,.4,0,()=>{const l=add(new T.CylinderGeometry(.42,.42,1.15,18,1,false,0,Math.PI),wood,0,0,-.4);l.rotation.z=Math.PI/2;box(.14,.12,.08,gold,0,.05,-.84);for(const a of [-.42,0,.42]){const s=add(new T.CylinderGeometry(.435,.435,.1,18,1,true,0,Math.PI),gold,a,0,-.4);s.rotation.z=Math.PI/2}});chest.add(lid)
  const lift=k=>{open=k;lid.rotation.x=k*1.5},unlock=()=>{if(open)return;play(calm.matches?1:620,lift)}
  toy(C.x,Y+.6,C.z,.95,fx=>{unlock();fx.note(4);fx.note(9);fx.say(fx.pick(['Treasure! It’s full of hard drives.','The room recording. Worth more than gold on Monday.']),'happy');fx.burst(C.x,Y+.8,C.z,18,3,['#ffc53d','#ffffff','#5dff9a'])})
  h.posts.slice(1).forEach((p,n)=>reefPost(p,Y,toy,['Coral. Backed up nightly.','Mind the reef.'],n%3))
  toy(mx,Y+2.4,mz,1.5,fx=>{fx.quack();fx.say(fx.pick(['They only had one copy of the map.','The captain said “I’ll save it later.”']),'happy')})
  const move=pennants([[-8,5.2],[8.6,5.9]],Y,out),up=out.flagUp;let where=null
  out.flagUp=i=>{if(i)up(1);else if(where&&where.z>3.2){up(0);unlock()}}
  out.tick=(t,b)=>{view(t);where=b;const s=calm.matches?0:t;pool.rotation.z=-s*1.5;inner.rotation.z=-s*3}
  out.reset=()=>{lift(0);move()};out.reset()
 },
 backup(h,toy,out){
  const Y=h.y,dark=matte('#26324c'),view=fireView({seed:33,huts:[[38,5,-1.5,['#ffd9a0','#a5502f'],1.4]]});snooze(toy)
  course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h)
  for(const l of LAMPS)pave([[l.x1-2,-4],[l.x1,-4],[l.x1,4],[l.x1-2,4]],Y,blackSand);for(const l of LAMPS)pave([[l.x2,-4],[l.x2+1.6,-4],[l.x2+1.6,4],[l.x2,4]],Y,blackSand)
  for(const x of [LAMPS[0].x1,LAMPS[0].x2,LAMPS[1].x1,LAMPS[1].x2])openEdge([x,-3.9],[x,3.9],Y)
  // Light bridges: glowing panels between two rails. Off, only the frame is left.
  const spans=LAMPS.map(l=>{const L=l.x2-l.x1,x=(l.x1+l.x2)/2,map=texture(512,256,(g,w,H)=>{g.fillStyle='#5fe6ff';g.fillRect(0,0,w,H);for(let i=0;i<4;i++){const c=g.createLinearGradient(i*128,0,i*128+128,0);c.addColorStop(0,'#d8fbff');c.addColorStop(.5,'#8ceeff');c.addColorStop(1,'#d8fbff');g.fillStyle=c;g.fillRect(i*128+5,8,118,H-16)}})
   const m=flat('#fff',{map,transparent:true}),top=box(L,.1,l.half*2,m,x,Y-.05,l.z,false);for(const a of [-1,1])box(L+.3,.1,.1,dark,x,Y-.1,l.z+a*(l.half+.05));const halo=glow(L+2.4,l.half*2+2.4,'#6fe9ff',x,Y+.02,l.z,.5)
   for(const a of [l.x1,l.x2])for(const b of [-1,1])box(.22,.42,.22,dark,a,Y+.12,l.z+b*(l.half+.12));return {top,halo,m}})
  // Switches: a pad to roll over, wired to a battery with three bars
  const lamps=[],pads=PADS.map((p,i)=>{lay(new T.RingGeometry(p.r-.13,p.r,44),flat('#ffffff'),p.x,Y+.017,p.z);const disk=lay(new T.CircleGeometry(p.r-.13,44),flat('#ffc53d',{map:texture(256,256,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.fillStyle='#26324c';g.beginPath();[[146,30],[74,142],[122,142],[104,226],[184,108],[134,108]].forEach(q=>g.lineTo(...q));g.closePath();g.fill()})}),p.x,Y+.018,p.z);disk.rotation.z=-Math.PI/2
   const bx=p.x+.4,bz=4.9;group(bx,0,bz,0,()=>{box(1.5,.24,1.1,matte('#57444e'),0,.4,0);box(1.1,1.5,.8,std('#2b3345',{roughness:.5}),0,1.25,0);box(1.16,.1,.86,std('#c9d2e4',{metalness:.5,roughness:.35}),0,2.02,0);for(let k=0;k<3;k++){const b=add(new T.PlaneGeometry(.6,.3),flat('#3b465c'),-.56,.85+k*.4,0,false);b.rotation.y=-Math.PI/2;lamps.push([b,k])}})
   cable([[p.x,Y+.05,p.z+p.r],[p.x+.1,Y+.05,3.7],[bx,Y+.36,4],[bx,.8,4.6]],'#ffc53d',.055)
   toy(bx,1.4,bz,.9,fx=>{fx.note(3);fx.say(fx.pick(['A battery backup. Minutes, not hours, so don’t stop for lunch.','That’s the backup. It beeps when it’s lonely.']),'happy')});return disk})
  h.posts.forEach(p=>boulder(p,Y,toy,['Just a rock. Doesn’t need power.','Volcanic. Very mellow, though.']))
  const move=pennants([[1.2,-4.3],[11.6,-4.3]],Y,out);let level=0,shown=-1,on=0
  out.press=i=>{play(500,k=>pads[i].scale.setScalar(1+wobble(k,2)*.16))}
  out.tick=(t,b)=>{view(t);const left=b&&b.charge>=b.turn?b.charge-b.turn+1:0,want=left?1:0;on+=(want-on)*(calm.matches?1:.16);const flick=left===1&&!calm.matches?.86+.14*Math.sin(t*9):1;spans.forEach(s=>{s.m.opacity=on*flick;s.top.visible=on>.02;s.halo.material.opacity=.5*on*flick})
   if(left!==shown){shown=left;for(const [m,k] of lamps)m.material.color.set(k<left?left===1?'#ff6a4a':'#5dff9a':'#3b465c')}}
  out.reset=()=>{shown=-1;on=0;move()};out.reset()
 },
 stage(h,toy,out){
  const Y=h.y,dark=matte('#26324c'),{bearArt}=art(),view=fireView({seed:37});snooze(toy)
  course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h)
  for(const f of FORKS){pave([[f.x1-1.8,-4.2],[f.x1,-4.2],[f.x1,4.2],[f.x1-1.8,4.2]],Y,blackSand);pave([[f.x2,-4.2],[f.x2+1.6,-4.2],[f.x2+1.6,4.2],[f.x2,4.2]],Y,blackSand);openEdge([f.x1,-4.1],[f.x1,4.1],Y);openEdge([f.x2,-4.1],[f.x2,4.1],Y)}
  // Two stones at each fork. They look the same until one sinks.
  const grain=texture(256,256,(g,w)=>{g.fillStyle='#b59aa0';g.fillRect(0,0,w,w);const q=rand(12);for(let i=0;i<150;i++){g.fillStyle=['#a78a92','#c3a9ac','#9c808a'][i%3];g.beginPath();g.ellipse(q(0,w),q(0,w),q(3,15),q(2,8),q(0,3),0,7);g.fill()}})
  const stones=FORKS.map(f=>[-1,1].map(s=>group((f.x1+f.x2)/2,0,s*STONE.z,0,()=>{box(f.x2-f.x1-.12,.5,STONE.half*2-.04,std('#fff',{map:grain,roughness:1}),0,Y-.25,0)})))
  // A sign over each fork names the side to take
  const face=side=>words(1024,240,'#1b2442',(g,W,H)=>{g.fillStyle='#ffc53d';g.fillRect(0,0,W,12);g.fillRect(0,H-12,W,12);g.fillStyle='#fff';g.drawImage(bearArt,26,22,196,196);g.font=`900 ${side>0?118:106}px Inter,Arial,sans-serif`;g.fillText(side>0?'STAGE LEFT':'STAGE RIGHT',W/2+104,H/2+6)}),FACES={1:face(1),[-1]:face(-1)}
  const signs=FORKS.map((f,i)=>{let m;const g=group(f.x2+.5,Y,0,0,()=>{for(const a of [-1,1])rod(.08,3,dark,0,1.5,a*4.35);rod(.05,8.7,dark,0,2.95,0).rotation.x=Math.PI/2;box(.12,1.1,4.6,dark,0,2.4,0);m=add(new T.PlaneGeometry(4.45,1.04),flat('#fff',{map:FACES[1]}),-.08,2.4,0,false);m.rotation.y=-Math.PI/2});return {m,g,x:f.x2+.5}})
  // The stage. The performer faces us, so their left is our right.
  const sx=22.6;box(4,.9,8.6,std('#7a4a2c',{roughness:.8}),sx,.55,0);box(4.05,.1,8.7,matte('#ffc53d'),sx,1.0,0)
  const drape=texture(512,256,(g,w,H)=>{for(let i=0;i<16;i++){const c=g.createLinearGradient(i*32,0,i*32+32,0);c.addColorStop(0,'#8c1f3f');c.addColorStop(.5,'#d03a5c');c.addColorStop(1,'#8c1f3f');g.fillStyle=c;g.fillRect(i*32,0,32,H)}});const back=add(new T.PlaneGeometry(8.6,4.2),flat('#fff',{map:drape}),sx+1.8,3.1,0,false);back.rotation.y=-Math.PI/2;for(const a of [-1,1])rod(.1,4.6,dark,sx+1.8,3.2,a*4.4);box(.2,.2,9,dark,sx+1.8,5.3,0)
  const star=add(new T.PlaneGeometry(2.7,2.7),flat('#fff',{map:texture(512,512,(g,w)=>{g.drawImage(bearArt,0,0,w,w)}),transparent:true}),sx-.6,2.4,0,false);star.rotation.y=-Math.PI/2;rod(.03,1.5,dark,sx-1.3,1.75,-.8);ball(.12,std('#c9d2e4',{metalness:.5,roughness:.3}),sx-1.3,2.55,-.8)
  const spot=lay(new T.CircleGeometry(1.7,40),flat('#fff2b0',{transparent:true,opacity:.55}),sx-.5,1.07,0)
  toy(sx-.6,2.4,0,1.5,fx=>{[0,4,7,12].forEach((n,k)=>setTimeout(()=>fx.note(n),k*110));fx.say(fx.pick(['That’s me! I’m facing you, so my left is your right.','My left. No, MY left. Yes, there.']),'happy');play(1100,k=>star.position.y=2.4+Math.abs(Math.sin(k*9))*(1-k)*.5)})
  // A lizard that practices its entrance
  const liz=group(-14.6,Y+.26,-4.2,0,()=>{const g=std('#4fae6a',{roughness:.6}),b=ball(.17,g,0,.12,0);b.scale.set(2.1,.7,.9);const d=ball(.14,g,.42,.18,0);d.scale.set(1.3,.8,1);const t=rod(.02,.7,g,-.62,.1,0,.1);t.rotation.z=Math.PI/2;for(const a of [-1,1]){ball(.035,flat('#12161d'),.5,.26,a*.08,false);for(const x of [-.18,.2]){const l=rod(.03,.2,g,x,.06,a*.16);l.rotation.x=a*.7}}})
  toy(-14.6,Y+.6,-4.2,.8,fx=>{fx.blip();fx.say(fx.pick(['The lizard’s practicing its entrance. From stage right, again.','It’s been told it has one line. It’s “hiss”.']),'happy');play(1700,k=>{const u=Math.sin(k*Math.PI);liz.position.x=-14.6+u*2.2;liz.rotation.y=k>.5?Math.PI:0;if(k===1)liz.rotation.y=0})})
  h.posts.forEach(p=>boulder(p,Y,toy,['This rock knows its left from its right.','Volcanic. Very mellow, though.']))
  const move=pennants([[-2.6,-4.5],[9.2,-4.5]],Y,out);let was=0,mix=-1
  out.tick=(t,b)=>{view(t);const s=calm.matches?0:t;spot.material.opacity=.5+Math.sin(s*2)*.06
   if(b&&b.mix!==mix){mix=b.mix;signs.forEach((q,i)=>q.m.material.map=FACES[cue(b,i)])}
   if(b)for(const q of signs){const show=b.x<q.x-.4;if(q.g.visible!==show){q.g.visible=show;out.recast=true}} // out of the way once you have passed it
   if(b&&(b.tried||0)!==was){const now=b.tried||0;FORKS.forEach((f,i)=>{if(now>>i&1&&!(was>>i&1)){const g=stones[i][cue(b,i)>0?0:1];play(calm.matches?1:800,k=>g.position.y=-.62*smooth(0,1,k))}});was=now}}
  out.reset=()=>{was=0;mix=-1;stones.flat().forEach(g=>g.position.y=0);move()};out.reset()
 },
 strike(h,toy,out){
  const Y=h.y,dark=matte('#26324c'),bark=matte('#8a5a34'),view=fireView({seed:41,huts:[[38,6,-1.5,['#ffd9a0','#8c3a52'],1.4]]});snooze(toy)
  course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h)
  pave([[-12.6,-4.4],[2,-4.4],[2,4.4],[-12.6,4.4]],Y,blackSand);openEdge([2,-4.3],[2,CAUSEWAY.z-CAUSEWAY.half],Y);openEdge([8.4,-4.3],[8.4,CAUSEWAY.z-CAUSEWAY.half],Y);pave([[2,2.05],[8.4,2.05],[8.4,3.95],[2,3.95]],Y,blackSand)
  for(const [x1,z1,x2,z2] of h.extra){const L=Math.hypot(x2-x1,z2-z1),m=rod(.24,L,bark,(x1+x2)/2,Y+.24,(z1+z2)/2);if(x1===x2)m.rotation.x=Math.PI/2;else m.rotation.z=Math.PI/2;for(const [x,z] of [[x1,z1],[x2,z2]])ball(.235,matte('#d9a566'),x,Y+.24,z)}
  // A lane with arrows, the way a bowling alley has
  lay(new T.PlaneGeometry(6.2,3.6),flat('#fff',{transparent:true,opacity:.55,map:texture(620,360,(g,w,H)=>{g.fillStyle='#e8c08a';g.fillRect(0,0,w,H);g.strokeStyle='#b98852';g.lineWidth=3;for(let y=0;y<=H;y+=36){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.fillStyle='#7a3f2c';for(const [x,y] of [[60,60],[100,120],[140,180],[100,240],[60,300]]){g.beginPath();g.moveTo(x,y-14);g.lineTo(x+44,y);g.lineTo(x,y+14);g.fill()}})}),-9.4,Y+.013,-2)
  // Coconuts, each on its own leaf. One has a mustache.
  const husk=std('#7a4d2c',{roughness:.95}),eye=flat('#3b2314'),nuts=NUTS.map((p,i)=>group(p.x,Y,p.z,0,()=>{const b=ball(p.r,husk,0,p.r,0);b.scale.y=1.1;for(const [y,z] of [[.42,-.09],[.42,.09],[.3,0]])ball(.04,eye,-p.r*.93,y,z,false);const tuft=rod(.02,.14,matte('#c99354'),0,p.r*2.14,0,.07);tuft.rotation.z=.2
   if(i===15){const m=flat('#1d120a');for(const a of [-1,1]){const c=rod(.015,.2,m,-p.r*1.02,.2,a*.09,.05,false);c.rotation.x=a*1.25}}}))
  const fallen=NUTS.map(()=>null)
  out.fall=(list,vx,vz)=>list.forEach(([n,ux,uz],i)=>{const g=nuts[n],p=NUTS[n],L=Math.hypot(ux,uz)||1,dx=ux/L,dz=uz/L,far=1.1+(n*7%5)*.22;const go=k=>{const e=1-(1-k)*(1-k);g.position.set(p.x+dx*far*e,Y+Math.sin(Math.min(1,k*1.25)*Math.PI)*.75*(1-k*.4)-(k>.75?(k-.75)*4*.9:0),p.z+dz*far*e);g.rotation.set(dz*k*5,0,-dx*k*5);g.visible=k<1};fallen[n]=1;setTimeout(()=>{if(fallen[n])play(calm.matches?1:900,go)},calm.matches?0:i*45)})
  toy(NUTS[15].x,Y+.5,NUTS[15].z,.5,fx=>{fx.note(5);fx.say(fx.pick(['That one has a mustache. He’s the crew chief.','A coconut with a mustache. Very union.']),'happy')})
  // Log bridge: it floats up out of the lava once the ten are down
  const B=LOGS,logs=group(B.x1,Y,B.z,0,()=>{for(let i=0;i<13;i++){const m=rod(.245,B.half*2,i%2?bark:matte('#9c683e'),.25+i*.49,-.235,0);m.rotation.x=Math.PI/2}})
  let down=0;const drop=k=>{logs.position.y=Y-(1-k)*.62}
  // The truck-load out: road cases stacked beside the green
  for(const [x,z,w,d,y] of [[13.6,-6.6,1.5,1,SEA],[15.4,-6.5,1.3,1,SEA],[14.2,-6.6,1.3,.9,SEA+.92]])roadCase(x,y,z,w,.9,d,0,y>SEA?'#1f6fe6':'#2b3345')
  box(5.4,.4,2.6,matte('#57444e'),14.5,SEA-.1,-6.6);toy(14.4,1.4,-6.6,1.2,fx=>{fx.blip();fx.say(fx.pick(['Packed, labeled and ready to go. Lovely.','Strike goes faster when every case has a label.']),'happy')})
  h.posts.forEach(p=>boulder(p,Y,toy,['Just a rock. It stays after the show.','Volcanic. Very mellow, though.']))
  const move=pennants([[.4,4.7],[9.6,4.7]],Y,out)
  out.tick=(t,b)=>{view(t);if(b&&cleared(b)&&!down){down=1;play(calm.matches?1:900,k=>{drop(k<.6?smooth(0,1,k/.6)*1.08:1.08-smooth(.6,1,k)*.08);out.recast=k===1})}}
  out.reset=()=>{down=0;drop(0);nuts.forEach((g,i)=>{fallen[i]=null;g.visible=true;g.position.set(NUTS[i].x,Y,NUTS[i].z);g.rotation.set(0,0,0)});move()};out.reset()
 },
 walkin(h,toy,out){
  const Y=h.y,white=matte('#fff8ec'),view=nightView({seed:23,huts:[[33,-9,-1.3,['#ff9f7a','#7a3f7c'],1.35],[34,3,-1.57,['#6fb8e0','#2f4f94'],1.35]],boats:[[-6,-16,.3,1.3,'#e0457b'],[-20,-22,.9,1.5,'#ffb020'],[-17,14,2.8,1.2,'#1f6fe6']]})
  course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h);glowTap(toy,-9,7.6);glowTap(toy,8,-7.6)
  // A runner down the aisle, with a little light every step of the way
  lay(new T.PlaneGeometry(14.4,1.5),matte('#b8456f'),-1,Y+.011,0).receiveShadow=true;for(const z of [-.78,.78])lay(new T.PlaneGeometry(14.4,.06),matte('#ffd98a'),-1,Y+.013,z)
  plant(new T.SphereGeometry(1,8,6),flat('#ffe2a0'),Array.from({length:22},(_,i)=>[-8+Math.floor(i/2)*1.36,Y+.03,i%2?.95:-.95,.055,.04])).castShadow=false
  // Beach chairs. The backs face the tee, because the show is up ahead.
  const cloth=['#ff7d6b','#ffb54a','#3fb8c9','#f06fa8','#7a8bf0'],seats=ROWSEATS.flatMap(({x,end})=>[[end*AISLE,end*END],[-end*AISLE,-end*(WIDE-.1)]].flatMap(([a,b])=>{const lo=Math.min(a,b)-.2,hi=Math.max(a,b)+.2,n=Math.round((hi-lo)/.8);return Array.from({length:n},(_,i)=>[x,lo+(hi-lo)*(i+.5)/n,(hi-lo)/n])})),A=[],B=[]
  seats.forEach(([x,z,w],i)=>{const c=cloth[i*2%5],l='#f3dcb6';A.push([x+.06,Y+.27,z,0,0,0,.5,.06,w*.86,c],[x-.24,Y+.56,z,0,0,.24,.06,.62,w*.86,c]);for(const s of [-1,1]){B.push([x+.02,Y+.22,z+s*w*.43,0,0,0,.62,.05,.05,l]);for(const u of [-.2,.28])B.push([x+u,Y+.12,z+s*w*.43,0,0,0,.05,.24,.05,l])}});scatter(new T.BoxGeometry(1,1,1),matte('#fff'),[...A,...B])
  // Two of them are already full
  const early=[1,seats.length-2].map(i=>{const [x,z]=seats[i],c=crab(x+.05,Y+.28,z,.62,i%2?'#ff8f4a':'#ff6b5e');toy(x,Y+.7,z,.5,fx=>{fx.blip();fx.say(fx.pick(['Got here an hour early. Best seat in the house.','Shh. It’s about to start.']),'happy');play(900,k=>c.g.position.y=Y+.28+Math.abs(Math.sin(k*9.4))*.25*(1-k))});return c})
  // The two crabs still looking. One carries a shell, and the other a traffic cone.
  const late=h.movers.map((m,i)=>{const [x,z]=m.at(0),c=crab(x,Y,z,1.12,i?'#ff5a3c':'#ff7a3c');inside(c.g,()=>{if(i){rod(.05,.62,std('#ff7a1f',{roughness:.6}),-.12,.68,0,.3);rod(.145,.13,matte('#fff'),-.12,.66,0,.19);box(.62,.05,.62,std('#ff7a1f'),-.12,.38,0)}else for(const [r,y,a] of [[.33,.52,-.12],[.24,.76,-.2],[.15,.94,-.27],[.08,1.06,-.32]])ball(r,matte(r>.3||r<.1?'#fff0dc':'#e9b48f'),a,y,0)})
   lay(new T.PlaneGeometry(.95,2.9),flat('#ffd98a',{transparent:true,opacity:.2,depthWrite:false}),x,Y+.016,-ROWSEATS[i].end*1.05).raycast=()=>{};return {...c,m,i,hop:0}})
  late.forEach(c=>toy(c.m.at(0)[0],Y+.6,-ROWSEATS[c.i].end*.8,1,fx=>{fx.rustle();fx.say(c.i?fx.pick(['He’s wearing a traffic cone. Nobody has asked.','Safety first.']):fx.pick(['Row A, seat 12? This is row B.','Sorry, sorry, coming through.']),'happy');play(800,k=>c.hop=Math.abs(Math.sin(k*9.4))*.35*(1-k))}))
  // Lights over the seats
  for(const z of [-5.4,5.4])for(const x of [-14,-4.8,5,14.6])rod(.06,3.5,matte('#8a6a5a'),x,1.75,z);bulbs([[-14,3.45,-5.4],[-4.8,3.45,-5.4],[5,3.45,-5.4],[14.6,3.45,-5.4]]);for(const p of h.posts)reefPost(p,Y,toy,['Coral. It’s saving a seat for someone.','This coral has seen every show here.'],1)
  // Ushers' board
  rod(.05,1.4,white,-16.2,.9,-5.5);sign(-16.26,1.75,-5.5,-Math.PI/2+.25,1.8,.9,'#2a2f6a',(g,w,H)=>{g.fillStyle='#ffd98a';g.font=`800 ${H*.3}px Inter,Arial,sans-serif`;g.fillText('DOORS',w/2,H*.32);g.fillStyle='#fff';g.fillText('OPEN',w/2,H*.68)})
  out.tick=t=>{view.tick(t);late.forEach(c=>{const [x,z]=c.m.at(t),[,p]=c.m.at(t-.06),v=(z-p)/.06;c.g.position.set(x,Y+c.hop+Math.min(.07,Math.abs(v)*.03)*Math.abs(Math.sin(t*16)),z);c.g.rotation.z=Math.sin(t*16)*Math.min(.09,Math.abs(v)*.04)})}
 },
 sting(h,toy,out){
  const Y=h.y,view=nightView({seed:37,huts:[[34,-8,-1.3,['#8fd0c0','#3f5f9c'],1.35]],boats:[[-2,-17,.3,1.3,'#2fae9a'],[-22,-20,.8,1.5,'#e0457b'],[4,15,2.8,1.2,'#ffb020']]}),TINT=['#ff8fd0','#8fb4ff','#8ffbd0']
  course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h);glowTap(toy,3.4,-4.6);glowTap(toy,3.6,6.4);glowTap(toy,-10,7.8)
  openEdge([6.4,-4.5],[6.4,GLOW.z-GLOW.half],Y);openEdge([6.4,GLOW.z+GLOW.half],[6.4,4.5],Y)
  // Each jellyfish floats over its own round tide pool, set into the grass
  const dark=new T.Color('#5a5f9a'),jelly=JELLY.map((p,i)=>{lay(new T.CircleGeometry(p.r*1.5,40),matte('#f0dcc0'),p.x,Y+.011,p.z).receiveShadow=true;const pool=lay(new T.CircleGeometry(p.r*1.3,40),flat('#2f6fa8'),p.x,Y+.015,p.z),halo=glow(5.2,5.2,TINT[i],p.x,Y+.03,p.z,0);pool.raycast=halo.raycast=()=>{}
   const skin=flat(TINT[i],{transparent:true,opacity:.86}),g=group(p.x,Y,p.z,0,()=>{const b=add(new T.SphereGeometry(p.r*1.08,28,14,0,Math.PI*2,0,Math.PI/2),skin,0,.62,0);b.scale.y=.86;lay(new T.CircleGeometry(p.r*1.06,28),skin,0,.62,0).rotation.x=Math.PI/2
    plant(new T.SphereGeometry(1,8,6),flat('#ffffff',{transparent:true,opacity:.75}),Array.from({length:9},(_,k)=>{const a=k*2.4,d=p.r*(.25+(k%3)*.27);return [Math.cos(a)*d,.62+Math.sqrt(Math.max(0,1-(d/p.r/1.08)**2))*p.r*.93,Math.sin(a)*d,.07,.035]})).castShadow=false
    for(let k=0;k<8;k++){const a=k*.785;rod(.035,.5,skin,Math.cos(a)*p.r*.72,.36,Math.sin(a)*p.r*.72,.02,false).rotation.set(Math.sin(a)*.2,0,-Math.cos(a)*.2)}
    for(const s of [-1,1])ball(.062,flat('#1b2050'),-p.r*.98,.8,s*.2,false)});return {g,skin,halo,pool,hit:0}})
  jelly.forEach((j,i)=>toy(JELLY[i].x,Y+1,JELLY[i].z,.9,fx=>{fx.note(i*4);fx.say(fx.pick(['It hums a little.','Squishy! And in tune.','Not the stinging kind. Just the sting kind.']),'happy');play(900,k=>j.hit=wobble(k,3))}))
  const light=(i,on)=>{const j=jelly[i];j.skin.color.set(on?TINT[i]:mix2(TINT[i],'#5a5f9a',.4));j.halo.material.opacity=on?.6:.12;j.pool.material.color.set(on?mix2(TINT[i],'#2f6fa8',.45):'#2f5f94')}
  // The bridge: three beams, one for each note. They join into solid light once all three have played.
  const L=GLOW.x2-GLOW.x1,mid=(GLOW.x1+GLOW.x2)/2,beam=JELLY.map((_,i)=>{const m=box(L,.1,GLOW.half*2/3-.02,flat(TINT[i],{transparent:true,opacity:.95}),mid,Y-.055,GLOW.z+(i-1)*GLOW.half*2/3,false);m.raycast=()=>{};return m}),under=glow(L+4,6,'#8ff6ff',mid,SEA+.05,GLOW.z,0)
  const edge=[-1,1].map(s=>{const m=lay(new T.PlaneGeometry(L,.1),flat('#ffffff'),mid,Y+.004,GLOW.z+s*(GLOW.half-.05));return m})
  // Until then a rope of lights hangs across the way
  const rope=group(.5,Y,GLOW.z,0,()=>{for(const s of [-1,1])rod(.09,.95,matte('#fff1e2'),0,.47,s*GLOW.half);plant(new T.SphereGeometry(1,8,6),flat('#ffffff'),Array.from({length:13},(_,i)=>{const u=i/6-1;return [0,.36+u*u*.42,u*GLOW.half,.09,.09,i%2?'#ffd98a':'#ff8f9f']})).castShadow=false})
  for(const p of h.posts)if(p.kind==='coral')reefPost(p,Y,toy,['Coral. It’s mostly here for the music.','It sways a little, if you watch.'],2)
  // A shell by the green that works as a loudspeaker
  const horn=group(17.4,.1,-6.2,.5,g=>{box(1.3,.5,1.3,matte('#8a6a7a'),0,.2,0);const m=scallop(1.25,'#ff9fc4');m.rotation.x=1.2;m.position.y=.5;g.add(m)});toy(17.4,1.1,-6.2,1.2,fx=>{[0,4,7,12].forEach(n=>fx.note(n));fx.say(fx.pick(['Four notes and out. That’s a sting.','You can hear the ocean in it. And a trumpet.']),'happy');play(900,k=>horn.scale.setScalar(1+wobble(k,3)*.12))})
  const move=pennants([[-3.4,3.9],[7.3,3.9]],Y,out)
  let up=0,lit=0;const show=()=>{beam.forEach((m,i)=>{const on=up>=1||lit>>i&1;m.visible=on;m.material.opacity=up>=1?.95:.3;m.position.y=Y-.055-(1-up)*.12});edge.forEach(m=>m.visible=up>=1);under.material.opacity=up*.5;rope.scale.y=Math.max(.02,1-up);rope.visible=up<.98}
  out.press=i=>{lit|=1<<i;light(i,true);const j=jelly[i];play(calm.matches?1:900,k=>j.hit=wobble(k,3));show();if(lit===7)play(calm.matches?1:900,k=>{up=lit===7?smooth(0,1,k):0;show();out.recast=k===1})}
  out.reset=()=>{lit=0;up=0;JELLY.forEach((_,i)=>light(i,false));show();move()};out.reset()
  out.tick=t=>{view.tick(t);const s=calm.matches?0:t;jelly.forEach((j,i)=>{const u=Math.sin(s*1.7+i*2)*.05;j.g.scale.set(1+u*.5+j.hit*.16,1-u-j.hit*.2,1+u*.5+j.hit*.16);j.g.position.y=Y+Math.max(0,u)})}
 },
 showtime(h,toy,out){
  const Y=h.y,W=Y-.07,steel=std('#cdd5ea',{metalness:.5,roughness:.35}),black=std('#1b2140',{roughness:.5}),white=matte('#fff8ec')
  const view=nightView({seed:53,open:true,coast:40,boats:[[-3,-13.5,.35,1.25,'#e0457b'],[6.4,-15,-.3,1.35,'#ffb020'],[-13.5,-16,.8,1.4,'#1f6fe6'],[-2,12.6,2.9,1.1,'#2fae9a'],[-16,12.8,3.4,1.1,'#ffb020']]})
  const pool=lagoon(BAYOU,W),wave=surf(h,W,{lane:[-3.5,3.5],out:[[-40,-4.9],[4.9,40]]});course(h,.1,out.edges,{rail:'#fff1e2'});teeMat(h);ropes([BAYOU.x1,-3.6],[BAYOU.x2,-3.6],Y,6);ropes([BAYOU.x1,3.6],[BAYOU.x2,3.6],Y,6)
  // The strips beside the water, and the stage floor
  for(const s of [-1,1])lay(new T.PlaneGeometry(BAYOU.x2-BAYOU.x1,.9),matte('#c9925e'),(BAYOU.x1+BAYOU.x2)/2,Y+.012,s*4.12).receiveShadow=true
  const planks=texture(1024,768,(g,w,H)=>{const q=rand(5);for(let y=0;y<12;y++){for(let x=-1;x<5;x++){g.fillStyle=['#5b4a8c','#64529a','#544383'][Math.floor(q(0,3))];g.fillRect(x*w/4+(y%2)*w/8,y*H/12,w/4-3,H/12-3)}}});lay(new T.PlaneGeometry(13,9.1),new T.MeshStandardMaterial({map:planks,roughness:.8}),11.6,Y+.011,0).receiveShadow=true;box(.3,.22,9,flat('#ffd98a'),5.02,Y-.14,0,false)
  // Sandcastles across the beach
  const sand=matte('#e9cf9f'),tops=[];for(const [dx,z1,,z2] of DUNES){for(let i=0;i<7;i++){const z=z1+(z2-z1)*i/6,k=i%2?.78:1;tops.push(group(dx,Y,z,0,()=>{rod(.3*k,.7*k,sand,0,.35*k,0,.4*k);rod(.06,.34*k,matte('#fff1d6'),0,.86*k,0,.36*k);if(!(i%3)){rod(.018,.5,white,0,1.2*k,0);box(.02,.16,.26,matte(['#ff6b5e','#ffb020','#3fb8c9'][i/3]),0,1.36*k,.14)}}))}box(.3,.42,z2-z1,sand,dx,Y+.21,(z1+z2)/2)}
  toy(DUNES[0][0],Y+.8,-1.4,1,fx=>{fx.thump();fx.say(fx.pick(['Fourteen towers, one moat, no Wi-Fi.','The crew built that on their break.']),'happy');play(800,k=>tops.forEach((m,i)=>m.rotation.z=wobble(k,3)*.07*(i%2?1:-1)))})
  // The reef, under the water
  corals([[-2.6,-1.9,.62,1,W-.42],[-1.2,1.6,.66,0,W-.42],[.4,-.6,.6,2,W-.42],[1.6,2.2,.6,1,W-.42],[2.2,-2.3,.62,0,W-.42]])
  // Stage monitors
  const [wx,wz1,,wz2]=WEDGES,mons=[];for(let i=0;i<5;i++){const z=wz1+(wz2-wz1)*(i+.5)/5;mons.push(group(wx,Y,z,0,()=>{box(.46,.42,1.02,black,0,.21,0);const f=box(.05,.42,.9,std('#3a4270'),.2,.34,0,false);f.rotation.z=.7;for(const s of [-1,1])lay(new T.CircleGeometry(.13,20),flat('#0f1330'),0,.43,s*.24);lay(new T.PlaneGeometry(.05,.8),flat(['#ff8fd0','#8fb4ff','#8ffbd0'][i%3]),-.2,.425,0)}))}
  toy(wx,Y+.4,1.2,1,fx=>{for(const n of [0,4,7])fx.note(n);fx.say(fx.pick(['A stage monitor points sound back at the performers, so they can hear themselves.','More me in the monitor, please.']),'happy');play(700,k=>mons.forEach((m,i)=>m.scale.y=1+wobble(k,3)*.18*(i%2?1:-1)))})
  // Drum riser
  const {x1,x2,z1:r1,z2:r2}=RISER,rx=(x1+x2)/2,rz=(r1+r2)/2;box(x2-x1+.2,.36,r2-r1+.2,black,rx,Y+.18,rz);box(x2-x1+.22,.05,r2-r1+.22,flat('#ff6fae'),rx,Y+.3,rz,false)
  const kit=group(rx,Y+.36,rz,0,()=>{const red=std('#e0457b',{roughness:.35}),head=matte('#fff8ec'),gold=std('#ffc94a',{metalness:.6,roughness:.3});const k=rod(.52,.5,red,-.3,.54,0);k.rotation.z=Math.PI/2;const f=rod(.48,.02,head,-.56,.54,0);f.rotation.z=Math.PI/2;for(const [x,z,r,y] of [[.1,-.75,.27,.62],[.1,.78,.32,.5],[.05,-.3,.23,1.1],[.05,.3,.23,1.1]]){rod(r,.3,red,x,y,z);rod(r*.97,.02,head,x,y+.16,z)}for(const [x,z,y] of [[-.05,-1.2,1.35],[-.05,1.2,1.35]]){rod(.02,y,steel,x,y/2,z);rod(.36,.025,gold,x,y,z).rotation.z=.18}})
  const duckie=group(rx+.45,Y+.36,rz,0,()=>duck(()=>{},0,.3,0,Math.PI,{cool:true}))
  toy(rx,Y+1,rz,1.3,fx=>{fx.thump();fx.note(7);fx.say(fx.pick(['Ba-dum, tss! The duck’s been practicing.','Duck on drums. Of course.']),'happy');play(800,k=>{duckie.position.y=Y+.36+Math.abs(Math.sin(k*12))*.25*(1-k);kit.rotation.y=wobble(k,4)*.03})})
  for(const p of h.posts)if(p.kind==='mic'){rod(.27,.06,black,p.x,Y+.03,p.z);const m=group(p.x,Y,p.z,0,()=>{rod(.03,1.5,steel,0,.75,0);const b=rod(.075,.34,black,-.08,1.58,0,.05);b.rotation.z=1.1;ball(.12,steel,-.24,1.66,0)});toy(p.x,Y+1.4,p.z,.6,fx=>{fx.blip();fx.say(fx.pick(['Check, one, two. Heard in the room, and in the recording.','Tap tap. It’s on.']),'happy');play(700,k=>m.rotation.z=wobble(k,3)*.12)})}else reefPost(p,Y,toy,['Front row coral.','It’s here every night.'],0)
  // The roof: a truss with lights, and a screen behind the green
  for(const z of [-5.3,5.3])for(const x of [7,19.4]){box(.2,x>8?5.4:4.6,.2,steel,x,(x>8?5.4:4.6)/2,z)}box(.26,.26,10.8,steel,19.4,5.4,0);
  const art0=(live)=>texture(1024,448,(g,w,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,live?'#2b1f7a':'#141a4c');k.addColorStop(1,live?'#e0457b':'#2a3a86');g.fillStyle=k;g.fillRect(0,0,w,H);g.lineCap='round';for(let i=0;i<5;i++){g.strokeStyle=['#7ff6f0','#8fb4ff','#ff9fd0','#ffd98a','#ffffff'][i];g.globalAlpha=live?.95:.35;g.lineWidth=live?11:6;g.beginPath();for(let x=-10;x<=w+10;x+=8)g.lineTo(x,H*(.5+(live?.3:.12)*Math.sin(x/w*(5+i)*2+i)*Math.sin(x/w*3.14)));g.stroke()}g.globalAlpha=1;if(live){g.fillStyle='#fff';g.font=`800 ${H*.175}px Inter,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.shadowColor='#1b1450';g.shadowBlur=26;g.fillText('GOODNIGHT, ISLANDS!',w/2,H*.5)}})
  const shots=[art0(false),art0(true)],wall=add(new T.PlaneGeometry(9,3.9),flat('#ffffff',{map:shots[0]}),19.2,3.05,0,false);wall.rotation.y=-Math.PI/2;box(.2,4.2,9.3,black,19.42,3.05,0)
  const cans=[-4,-2,0,2,4].map((z,i)=>{const c=['#7ff6f0','#ff9fd0','#ffd98a','#8fb4ff','#8ffbd0'][i];box(.4,.4,.4,black,19.1,5.05,z);const g=glow(4.4,4.4,c,10.6+i%2*4,Y+.028,z*.8,.3);g.raycast=()=>{};return g})
  toy(19,3.2,0,2,fx=>{for(const n of [0,2,4,7])fx.note(n);fx.say(fx.pick(['That screen’s all set for the finale.','Sink it, and see what the screen does.']),'happy')})
  // Everybody you met, out on the boats, holding up lights
  const spots=[];view.fleet.forEach((f,i)=>{inside(f,()=>{const c=crab(.55,.66,.1,.8,['#ff5a3c','#ff8f4a','#ff6b8a'][i%3]);if(i%2){const p=pelican(-.7,.55,0,0);p?.g?.scale?.setScalar(.6)}});const [x,z]=[f.position.x,f.position.z];toy(x,1.7,z,1.7,fx=>{fx.blip();fx.note(i*2);fx.say(fx.pick(['Look, it’s the crab from the pier! He came!','They followed you all the way from the harbor.','Best seats on the water.']),'happy');play(1000,k=>f.position.x=x+wobble(k,3)*.15)});for(let k=0;k<4;k++)spots.push([x+(k-1.5)*.55,2.1+(k%2)*.3,z+.35,k])})
  const lamps=plant(new T.SphereGeometry(1,8,6),flat('#fff3c0'),spots.map(([x,y,z])=>[x,y,z,.1,.1]));lamps.castShadow=false
  bulbs([[7,4.55,-5.3],[13,4.9,-5.3],[19.4,5.35,-5.3]]);glowTap(toy,-9,7);glowTap(toy,9,-7.4)
  // Fireworks for the last putt of the course
  const F=[[9,9,-9],[17,11,-5],[14,8.6,7],[22,10.4,3]],q=rand(9),bits=F.flatMap((c,n)=>Array.from({length:34},()=>{const a=q(0,6.283),b=Math.acos(q(-1,1)),r=q(2,3);return {c,d:[Math.sin(b)*Math.cos(a)*r,Math.cos(b)*r,Math.sin(b)*Math.sin(a)*r],late:n*.19}})),sky=plant(new T.SphereGeometry(1,6,5),flat('#ffffff'),bits.map((s,i)=>[...s.c,.001,.001,['#ffd98a','#ff9fd0','#7ff6f0','#c0b0ff'][Math.floor(i/34)]]));sky.castShadow=false;sky.frustumCulled=false;sky.visible=false
  let cheer=0,won=false
  out.sunk=()=>{won=true;wall.material.map=shots[1];cheer=1;if(!calm.matches)play(5200,k=>{sky.visible=k<1;bits.forEach((s,i)=>{const e=(k*2.1-s.late)%1.02/.6,on=e>0&&e<1,r=1-(1-e)**3;setSpot(sky,i,on?[s.c[0]+s.d[0]*r,s.c[1]+s.d[1]*r-e*e*1.3,s.c[2]+s.d[2]*r,.11*(1-e*e),.11*(1-e*e)]:[0,-9,0,.001,.001])});sky.instanceMatrix.needsUpdate=true})}
  out.tick=(t,b)=>{view.tick(t);pool(t);wave.tick(t,b);const s=calm.matches?0:t;cans.forEach((m,i)=>{m.material.opacity=(won?.62:.26)+Math.sin(s*(won?4:1.1)+i*1.3)*.12;m.position.x=10.6+i%2*4+Math.sin(s*.6+i)*(won?1.6:.7)});lamps.position.x=Math.sin(s*1.6)*.12;lamps.position.y=Math.abs(Math.sin(s*(won?5:1.6)))*(won?.35:.08);kit.position.y=Y+.36+(won?Math.abs(Math.sin(s*9))*.05:0)}
  let deep=0;out.swell=b=>{const wet=inWater(b,h);deep+=((wet?1:0)-deep)*.25;const s=calm.matches?0:b.t;return deep*(wave.over(b.x,b.t)-.13+Math.sin(s*3)*.012)+(b.surf?.gold?.75*Math.exp(-(((b.x-WEDGES[0])/.9)**2)):0)}
  out.surfed=()=>{cheer=1}
  out.reset=()=>{won=false;wall.material.map=shots[0];sky.visible=false};out.reset()
 },
 compressor(h,toy,out){
  const Y=h.y,white=matte('#fff8ec')
  const view=coveView({seed:17,reefs:[[-14,7.6,3.6,.4,1.5],[1,7.6,3.8,1,1.5],[12,6.4,3.6,2,1.4],[-19,-7,4,.2,1.3],[0,-8.4,3.6,.6,1.5],[7,3.4,1.5]],coral:[[-10,6.6,.8,1],[-8.6,7.2,.7,2],[2,6.8,.8,0],[4,7.4,.8,1],[10,5,.8,2],[12.4,5.6,.7,1],[-14,-5.6,.8,0],[-11.6,-5.8,.8,1],[1,-6.6,.8,2],[20.6,-3,.7,1],[20.4,1.4,.6,0]],boats:[[-4,-16,.3,1.3,'#1f6fe6'],[-22,-22,.8,1.5,'#ffb020'],[-18,14,2.8,1.3]],huts:[[34,-8,-1.3,['#ffb35c','#c9503c'],1.4],[35,2,-1.57,['#5fc3d8','#1f6f9c'],1.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});pave([[-7.4,-3.4],[-6.4,1.5],[-4.4,1.5],[-4.4,-4.6],[4.6,-4.6],[5.6,-3.5],[7.6,-3.5],[7.6,-1.3],[5.6,-1.3],[4.6,.6],[4.6,4.6],[-4.4,4.6],[-4.4,3.7],[-6.4,3.7],[-7.4,4.6],[-10,4.6],[-10,-3.4]],Y);teeMat(h);openEdge([4.6,.7],[4.6,4.5],Y);openEdge([18.6,-4.5],[18.6,2.5],Y)
  // Each clam is two halves of a shell, one on each side of the gap. They squeeze in when a fast ball comes through.
  const pearl=[],clams=CLAMS.map((c,i)=>{lay(new T.PlaneGeometry(2,2.2),matte(i?'#ffd9e4':'#dcd6ff'),c.x,Y+.012,c.z).receiveShadow=true
   for(const [r,k] of [[.95,.9],[.62,.7],[.3,.5]]){const m=lay(new T.RingGeometry(r-.035,r,40),flat(i?'#f0709a':'#8d7be8',{transparent:true,opacity:k}),c.x,Y+.017,c.z);m.raycast=()=>{}}
   const halves=[-1,1].map(s=>group(c.x,Y+.05,c.z+s*1.42,s>0?0:Math.PI,g=>{const m=scallop(1.42,i?'#f0709a':'#8d7be8');m.rotation.x=.5;g.add(m);rod(.3,.32,matte('#f3d3a8'),0,.02,.1,.42)}))
   const p=ball(.2,std('#fff4fb',{roughness:.12,metalness:.25}),c.x,Y+.3,c.z+1.5);p.visible=false;pearl.push(p);return halves})
  const hinge=(i,k)=>clams[i].forEach(g=>{g.children[0].rotation.x=.5-k*.62})
  out.squeeze=i=>play(calm.matches?1:620,k=>hinge(i,Math.sin(Math.min(1,k*1.4)*Math.PI)))
  CLAMS.forEach((c,i)=>toy(c.x,Y+.9,c.z+1.7,.9,fx=>{fx.blip();fx.note(9);fx.say(fx.pick(i?['A pearl! Nice and even.','It holds the loud ones down. Quiet ones swim right by.']:['A pearl! Finders keepers. Just kidding, it’s the clam’s.','Too loud? Squeeze. Quiet? No squeeze.']),'happy');play(1500,k=>{const u=Math.sin(k*Math.PI);pearl[i].visible=k<1;pearl[i].position.y=Y+.3+u*1.7;pearl[i].rotation.y=k*8;hinge(i,Math.sin(Math.min(1,k*5)*Math.PI)*.6)})}))
  // A level meter beside each clam: tall bars before, even bars after
  const meter=(x,z,turn)=>{for(const s of [-.7,.7])rod(.06,2.1,matte('#8a5a34'),x,1.2,z+s);sign(x-.07,2.05,z,turn,1.9,1,'#1b2a44',(g,w,H)=>{const a=[.34,.86,.5,1,.42,.92];for(let i=0;i<12;i++){const v=i<6?a[i]:Math.min(a[i-6],.52),x=w*(.07+i*.073);g.fillStyle=i<6&&v>.52?'#ff6b5e':'#5fd6a0';g.fillRect(x,H*(.92-v*.78),w*.05,H*v*.78)}g.fillStyle='#fff';g.globalAlpha=.8;g.fillRect(w*.05,H*(.92-.52*.78)-2,w*.9,4)});box(.08,1.12,2.02,white,x,2.05,z)}
  meter(-7.6,5.7,-Math.PI/2);meter(5,-5.7,-Math.PI/2)
  toy(5,2,-5.7,1,fx=>{for(const n of [0,7,2,9])fx.note(n);fx.say(fx.pick(['Loud, quiet, loud. Then nice and even.','The red ones got a gentle talking-to.']),'happy')})
  for(const p of h.posts)reefPost(p,Y,toy,['Coral. It never clips.','Still growing. Give it a few hundred years.'],p.x>8?2:1)
  const clear=pennants([[-1.6,5.1],[9.6,-5.1]],Y,out);out.reset=()=>clear();out.reset();out.tick=view
 },
 dock(h,toy,out){
  const Y=h.y,U=Y+PIER.top,{tile}=art(),yellow=std('#ffb92e',{roughness:.45}),coral=std('#ff6b4a',{roughness:.45}),steel=std('#d3dbe6',{metalness:.5,roughness:.35}),dark=std('#1b2130')
  sunrise();const water=sea({glint:[-.36,'#fff0cf']}),view=harborView({mic:[16,-46],boats:[[-9,-15,.4,1.3,'#ffb020'],[2,-34,-.3,1.7],[-21,-21,.8,1.4,'#1f6fe6'],[46,-74,.2,3,'#e0457b']],huts:[[33,-9,-1.3,['#ffb35c','#c9503c'],1.4],[35,-1,-1.57,['#5fc3d8','#1f6f9c'],1.4],[33,7.4,-1.9,['#ff8f8a','#8c3f63'],1.35]],trees:[[25.6,-7.4,6.4,2.8],[26,5.8,6,3.4],[28,-14,6.8,1.8]]})
  course(h,.1,out.edges,{rail:'#fff8ec'})
  // The quay: pale stone slabs, with loading lines painted on them
  const stone=texture(1024,640,(g,w,H)=>{const q=rand(17);g.fillStyle='#e9dcc4';g.fillRect(0,0,w,H);for(let i=0;i<8;i++)for(let j=0;j<5;j++){g.fillStyle=['#efe3cd','#e4d5ba','#eadec7'][(i+j*2)%3];g.fillRect(i*128+2,j*128+2,124,124)}for(let i=0;i<2600;i++){g.fillStyle=i%2?'#ffffff44':'#a98d6433';g.fillRect(q(0,w),q(0,H),2,2)}
   g.strokeStyle='#ffb92e';g.lineWidth=9;g.setLineDash([34,22]);g.beginPath();g.moveTo(170,470);g.lineTo(520,250);g.lineTo(720,330);g.lineTo(w,442);g.stroke()})
  const floor=(x1,z1,x2,z2,y,mat)=>{lay(new T.PlaneGeometry(x2-x1,z2-z1),mat,(x1+x2)/2,y,(z1+z2)/2).receiveShadow=true}
  floor(-18.4,-4.4,BAY.edge,4.4,Y+.006,new T.MeshStandardMaterial({map:stone,roughness:.95}))
  // The loading bay: striped edges, and the hook's own mark in the middle
  floor(BAY.edge,BAY.z1,BAY.x+1.4,BAY.z2,Y+.007,flat('#ffffff',{map:texture(384,384,(g,w)=>{g.fillStyle='#3a4358';g.fillRect(0,0,w,w);g.save();g.beginPath();g.rect(0,0,w,w);g.rect(44,44,w-88,w-88);g.clip('evenodd');g.fillStyle='#ffc02e';for(let i=-w;i<w*2;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i+32,0);g.lineTo(i+32-w,w);g.lineTo(i-w,w);g.fill()}g.restore()})}))
  const target=lay(new T.RingGeometry(h.crane.mark-.07,h.crane.mark,40),flat('#ffd34d'),BAY.x,Y+.016,BAY.z);lay(new T.CircleGeometry(.12,24),flat('#ffd34d'),BAY.x,Y+.016,BAY.z)
  lay(new T.PlaneGeometry(2.4,1.5),matte('#2f9a55'),h.tee[0],Y+.013,h.tee[1]).receiveShadow=true
  // The pier up on the harbor wall: planks, then turf around the cup
  boardwalk([[PIER.x,-4.4],[14.2,-4.4],[14.2,4],[PIER.x,4]],U)
  for(const [p,c] of [[h.crane.near,'#ffffff'],[h.crane.far,'#ffd34d']]){lay(new T.RingGeometry(.5,.58,40),flat(c),p[0],U+.02,p[1])}
  for(let i=0;i<5;i++){const m=rod(.42,.26,matte('#2a2f3b'),PIER.x-.2,Y+.55,-3.4+i*1.7);m.rotation.z=Math.PI/2;const n=rod(.2,.28,matte('#4a5162'),PIER.x-.2,Y+.55,-3.4+i*1.7);n.rotation.z=Math.PI/2}
  piles([[-19,-5],[-19,5],[-12,5],[-5,-5],[20.8,-5],[20.8,4.6]],Y+.2)
  // Crates and road cases, end to end along each row
  const wood=matte('#fff',{map:planks()}),colors=['#1f6fe6','#2b3345','#e0457b','#2b3345'];let ducks
  CRATES.forEach(([x,a,b],k)=>{const y=h.rise(x)+Y,back=k%2?-1:1,L=b-a+.5+.35,n=Math.round(L/1.25),d=L/n,z0=k%2?a-.35:a-.5
   for(let i=0;i<n;i++){const z=z0+d*(i+.5);if((i+k)%2){box(1,.94,d-.05,wood,x,y+.47,z);if(k===0&&i===1)ducks=[x,y+.94,z]}else roadCase(x,y,z,1,.94,d-.05,0,colors[(i+k)%4]);if(i===(k%2?0:n-1)&&n>1&&k!==2)box(.8,.72,d*.7,wood,x+.04,y+1.31,z+back*.05).rotation.y=.18}})
  // One crate is full of rubber ducks
  if(ducks){const [x,y,z]=ducks,lid=box(1.04,.07,1.1,matte('#c08a4c'),x,y+.03,z),flock=[-.28,0,.28].map((o,i)=>{const g=group(x+(i%2?.16:-.12),y-.5,z+o,-.4+i*.5,()=>{ball(.17,std('#ffd23c',{roughness:.4}),0,0,0).scale.set(1.25,.85,1);ball(.115,std('#ffd23c',{roughness:.4}),.12,.2,0);ball(.05,matte('#ff8a3c'),.24,.18,0).scale.set(1.4,.5,1);for(const s of [-1,1])ball(.02,dark,.2,.24,s*.06,false)});g.visible=false;return g})
   toy(x,y,z,.8,fx=>{fx.quack();fx.say(fx.pick(['That one’s all rubber ducks. Two thousand of them.','The paperwork says “misc. yellow”.']),'happy');play(1900,k=>{const u=Math.sin(Math.min(1,k*1.02)*Math.PI);lid.position.y=y+.03+u*.75;lid.rotation.z=u*.5;flock.forEach((g,i)=>{g.visible=k<1;g.position.y=y-.5+u*(.72+.12*Math.sin(k*20+i*2))})})})}
  // The crane: a frame over the gap, with a trolley that runs along it
  const X1=-5.9,X2=13.6,top=10.5;for(const x of [X1,X2])for(const s of [-1,1]){const low=SEA,L=Math.hypot(top-low,.9),m=box(.34,L,.34,coral,x,(top+low)/2,s*5.35);m.rotation.x=-s*Math.atan(.9/(top-low));rod(.62,.7,matte('#e9dcc4'),x,low+.05,s*5.8,.5)}
  for(const x of [X1,X2]){box(.34,.4,10.2,coral,x,top,0)}
  for(const s of [-1,1])box(X2-X1+3,.42,.26,coral,(X1+X2)/2,top+.38,s*.75);for(let i=0;i<16;i++){const m=box(.1,.1,1.6,coral,X1-1+i*1.42,top+.38,0);m.rotation.y=i%2?.6:-.6}
  box(3.6,.72,.06,flat('#ffffff',{map:texture(720,144,(g,w,H)=>{g.fillStyle='#ff6b4a';g.fillRect(0,0,w,H);g.fillStyle='#fff';g.font='800 92px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('DOCK TIME',w/2,H/2+5)})}),1.6,top+.42,.92,false)
  const trolley=group(BAY.x,top,BAY.z,0,()=>{box(1.1,.3,1.9,yellow,0,.05,0);for(const a of [-1,1])for(const b of [-1,1]){const w=rod(.15,.1,dark,a*.38,.24,b*.75);w.rotation.x=Math.PI/2}})
  // The operator's cab, with a face
  const cab=group(-2.4,top-1.05,-1.5,0,()=>{box(1.2,1.15,1.1,yellow,0,0,0);box(1.3,.12,1.2,matte('#fff6e4'),0,.62,0);const f=add(new T.PlaneGeometry(1,.9),flat('#ffffff',{map:texture(256,230,(g,w,H)=>{g.fillStyle='#bfeaf2';g.fillRect(0,0,w,H);g.fillStyle='#1b2130';for(const x of [82,174]){g.beginPath();g.arc(x,104,19,0,7);g.fill()}g.fillStyle='#fff';for(const x of [88,180]){g.beginPath();g.arc(x,97,6,0,7);g.fill()}g.strokeStyle='#1b2130';g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(128,128,30,.35,2.8);g.stroke()})}),-.62,0,0,false);f.rotation.y=-Math.PI/2})
  toy(-2.4,top-1.05,-1.5,1,fx=>{fx.horn();fx.say(fx.pick(['The crane’s been up since four. It’s a morning crane.','It never sleeps. It does blink.']),'happy');play(900,k=>cab.rotation.x=wobble(k,3)*.14)})
  const ropeL=[-.16,.16].map(s=>{const m=rod(.025,1,dark,0,0,0);m.userData.s=s;return m}),grab=group(0,0,0,0,()=>{rod(.13,.26,yellow,0,.5,0,.2);rod(.36,.07,std('#e23b4a',{roughness:.4}),0,.3,0,.4);rod(.4,.06,steel,0,.24,0)})
  for(const m of [...ropeL,...grab.children])m.raycast=()=>{} // the hook never counts as hiding the ball
  const at=[BAY.x,BAY.z,2.3];let last=0
  const place=()=>{const [x,z,y]=at;trolley.position.x=x;trolley.position.z=0;grab.position.set(x,y,z);for(const m of ropeL){const len=top-.1-(y+.6);m.scale.y=Math.max(.1,len);m.position.set(x+m.userData.s,y+.6+len/2,z)}}
  toy(BAY.x,3,BAY.z,.9,fx=>{fx.thump();fx.say(fx.pick(['It’s a soft hook. Cranes have feelings about beach balls.','Book it early. Everybody wants the hook at seven.']),'happy');play(1100,k=>grab.rotation.z=wobble(k,2)*.3)})
  const post=[-14.4,-5.7],pel=pelican(post[0],1.42,post[1],-.6);piles([post],Y+.4)
  toy(post[0],2.4,post[1],.9,fx=>{fx.quack();fx.say(fx.pick(['The dock manager. He has you down for ten past.','He’d like to see your booking.']),'happy');play(1300,k=>{const u=Math.sin(k*Math.PI);pel.beak.rotation.z=-u*.7;pel.g.position.y=1.42+Math.abs(Math.sin(k*9))*u*.2})})
  out.tick=(t,b)=>{
   water(t);const s=calm.matches?0:t;view.rock(s);const dt=Math.min(.1,Math.abs(t-last));last=t
   if(b?.hook){at[0]=b.x;at[1]=b.z;at[2]=Y+b.high+1.7*Math.max(0,1-(b.t-b.hook.t)/.42)+.26}else{const k=1-Math.exp(-dt*2.4);at[0]+=(BAY.x-at[0])*k;at[1]+=(BAY.z-at[1])*k;at[2]+=(2.3+Math.sin(s*1.2)*.06-at[2])*k}
   place();target.scale.setScalar(1+Math.sin(s*3)*.06)
  }
  out.reset=()=>{at[0]=BAY.x;at[1]=BAY.z;at[2]=2.3;place()};out.reset()
 },
 loose(h,toy,out){
  const Y=h.y,steel=std('#c3ccd9',{metalness:.6,roughness:.35}),dark=std('#1b2130')
  sunrise();const water=sea({glint:[-.36,'#fff0cf']}),view=harborView({seed:33,mic:[4,-44],boats:[[-14,-7.6,.12,1.25,'#1f6fe6'],[-4,-8.4,-.1,1.4,'#ffb020'],[-9,7.6,3.0,1.2],[9.5,7.4,.1,1.35,'#2fae9a'],[-26,-26,.7,1.6,'#e0457b']],huts:[[32,-11,-1.2,['#5fc3d8','#1f6f9c'],1.4],[34,-3,-1.57,['#ffd86b','#d4573f'],1.4],[32.4,5.4,-1.9,['#ffb35c','#c9503c'],1.35]],trees:[[25.4,-9.4,6.4,2.8],[25.8,3.8,6,3.4]]})
  course(h,.1,out.edges,{rail:'#fff8ec'});boardwalk([[-18.8,-2.9],[3,-2.9],[3,-5.9],[14.6,-5.9],[14.6,2.9],[-18.8,2.9]],Y)
  lay(new T.PlaneGeometry(2.4,1.5),matte('#2f9a55'),h.tee[0],Y+.013,h.tee[1]).receiveShadow=true
  piles([[-19.4,-3.5],[-12.6,-3.5],[-6,-3.5],[-19.4,3.5],[-12.6,3.5],[-6,3.5],[.6,3.5],[7.2,3.5],[13.8,3.5],[2.4,-6.5],[8.6,-6.5],[14.8,-6.5],[20.2,-6.5],[20.2,3.5]],Y+.2)
  // Three bands of rope. Loose, each is a tangle across the deck. Tied down, it runs tight along the rail and wraps around its cleat.
  const tint=['#ff5f8f','#2f7de0','#ffb020'],bands=ROPED.map((p,i)=>{
   const q=rand(50+i*7),mat=()=>matte(tint[i]),W=p.x2-p.x1,edge=i===1?p.z1:p.z2,far=i===1?p.z2:p.z1
   const shade=lay(new T.PlaneGeometry(W,p.z2-p.z1),flat(tint[i],{transparent:true,opacity:.2,depthWrite:false}),(p.x1+p.x2)/2,Y+.018,(p.z1+p.z2)/2);shade.raycast=()=>{}
   const loose=group(0,0,edge,0,()=>{for(let k=0;k<5;k++){const x=p.x1+W*(k+.5)/5,n=8,P=[];for(let j=0;j<=n;j++)P.push([x+(j%2?1:-1)*q(.08,.34)+q(-.08,.08),Y+.07+(j%3===1?.05:0),(far-edge)*j/n*(k%2?1:.985)]);cable(P,tint[i],.065,mat())}
    for(const [a,b] of [[.3,.35],[.7,.68]]){const cx=p.x1+W*a,cz=(far-edge)*b,P=[];for(let j=0;j<=14;j++){const u=j/14*12.566;P.push([cx+Math.cos(u)*(.34+j*.012),Y+.13+j*.004,cz+Math.sin(u)*(.34+j*.012)])}cable(P,tint[i],.065,mat())}})
   const [cx,cz]=CLEATS[i],tied=group(0,0,0,0,()=>{const e=edge+(i===1?.24:-.24);for(const d of [0,.15])cable([[p.x1-.2,Y+.07+d*.2,e+(i===1?d:-d)],[(p.x1+p.x2)/2,Y+.07,e+(i===1?d:-d)],[p.x2+.2,Y+.07+d*.2,e+(i===1?d:-d)]],tint[i],.055,mat());const P=[];for(let j=0;j<=20;j++){const u=j/20*18.85,s=j%2?1:1;P.push([cx+Math.sin(u)*.3,Y+.075+j*.002,cz+Math.sin(u*2)*.13*s])}cable(P,tint[i],.05,mat())})
   tied.visible=false
   // The cleat: a low metal horn on a round plate, inside a ring in the rope's color
   const ring=lay(new T.RingGeometry(.64,.75,44),flat(tint[i]),cx,Y+.022,cz);lay(new T.CircleGeometry(.52,36),matte('#fff6e4'),cx,Y+.02,cz).receiveShadow=true
   const horn=group(cx,Y+.02,cz,0,()=>{box(.2,.07,.14,steel,0,.035,0);const a=rod(.045,.66,steel,0,.085,0);a.rotation.z=Math.PI/2;for(const s of [-1,1])ball(.06,steel,s*.33,.095,0)})
   toy(cx,Y+.1,cz,.6,fx=>{fx.blip();fx.say(fx.pick(['That’s a cleat. You wrap the rope around it, and it stays put.','Roll over it and watch the rope.']),'happy');play(700,k=>horn.rotation.y=k*Math.PI*2)})
   return {loose,tied,ring,shade,done:false}})
  const barrels=BARRELS.map((p,i)=>{const w=matte(['#b9743c','#c98a52','#a96834'][i%3]);return {p,g:group(p.x,Y,p.z,i,()=>{const r=p.r;rod(r*.84,.24,w,0,.12,0,r*.74);rod(r*.84,.24,w,0,.36,0,r*.84);rod(r*.74,.24,w,0,.6,0,r*.84);for(const y of [.2,.52])rod(r*.87,.06,steel,0,y,0);rod(r*.68,.03,matte('#8a5730'),0,.735,0)})}})
  barrels.forEach(({p,g},i)=>toy(p.x,Y+.5,p.z,.6,fx=>{fx.thump();fx.say(fx.pick(i===1?['Hollow. Great low end, though.','That one’s full of spare rope. Naturally.']:['Thunk. Nobody’s home.','Barrel solo!']),'happy');play(700,k=>g.rotation.z=wobble(k,2)*.12)}))
  // A crab with a very good knot
  const kx=CRAB.x,kz=CRAB.z,pal=crab(kx,Y+.02,kz,1.05);pal.g.rotation.y=-1.9
  const knot=group(kx-.75,Y+.1,kz-.2,.3,()=>{const P=[];for(let j=0;j<=48;j++){const u=j/48*6.283;P.push([(Math.sin(u)+2*Math.sin(2*u))*.13,Math.max(0,-Math.sin(3*u))*.1,(Math.cos(u)-2*Math.cos(2*u))*.13])}cable(P,'#2fae9a',.05,matte('#2fae9a'))})
  toy(kx-.3,Y+.35,kz,.85,fx=>{fx.note(5);fx.note(9);fx.say(fx.pick(['He ties a very good knot. Eight legs help.','He says over-under. Always over-under.']),'happy');play(1500,k=>{knot.rotation.y=.3+k*Math.PI*2;knot.position.y=Y+.1+Math.sin(k*Math.PI)*.35;pal.claws.forEach((c,i)=>c.rotation.x=Math.sin(k*40+i*2)*.4*(1-k))})})
  // Lamps along the far rail, and a pelican
  for(const x of [-15,-8,-1,6,13]){const z=x<3?-3.35:-6.35;rod(.05,2.5,matte('#8a5a34'),x,Y+1.25,z);ball(.17,flat('#fff0b8'),x,Y+2.6,z,false);rod(0,.18,matte('#e0457b'),x,Y+2.85,z,.26)}
  const pel=pelican(7.2,Y+.8,3.5,-1.2)
  toy(7.2,Y+1.7,3.5,.9,fx=>{fx.quack();fx.say(fx.pick(['He tripped once. He tells everyone about it.','He’s checking the pier for loose ends. That means you.']),'happy');play(1300,k=>{const u=Math.sin(k*Math.PI);pel.beak.rotation.z=-u*.7;pel.wings.forEach((w,i)=>w.rotation.x=(i?1:-1)*Math.abs(Math.sin(k*18))*u*1.1)})})
  out.press=i=>{const B=bands[i];if(!B||B.done)return;B.done=true;B.tied.visible=true;B.ring.material.color.set('#5fd08a');play(calm.matches?1:520,k=>{B.loose.scale.z=Math.max(.01,1-k);B.shade.material.opacity=.2*(1-k);if(k>=1)B.loose.visible=B.shade.visible=false;out.recast=true})}
  out.reset=()=>bands.forEach((B,i)=>{B.done=false;B.tied.visible=false;B.loose.visible=B.shade.visible=true;B.loose.scale.z=1;B.shade.material.opacity=.2;B.ring.material.color.set(tint[i]);out.recast=true})
  out.tick=t=>{water(t);const s=calm.matches?0:t;view.rock(s);bands.forEach(B=>B.ring.scale.setScalar(B.done?1:1+Math.sin(s*3)*.05))}
  out.reset()
 },
 wavelength(h,toy,out){
  const Y=h.y,{tile}=art(),steel=std('#d3dbe6',{metalness:.5,roughness:.35}),dark=std('#1b2130')
  sunrise();const water=sea({glint:[-.36,'#fff0cf']}),W=Y-.07,pool=lagoon(POOL,W),wave=surf(h,W,{lane:[-3.06,2.78],out:[[-46,-3.45],[5.65,46]]})
  // Sand: a bar under the lane, then the island it leads to
  const coast=z=>5+Math.sin(z*.21)*1.6+Math.max(0,Math.abs(z)-12)*.24
  const high=(x,z)=>{const bar=.26*(1-smooth(4.2,8.5,Math.abs(z-1.1)))*smooth(-26,-19,x),isle=smooth(-3,4,x-coast(z))*.37,back=smooth(25,42,x)*1.3+smooth(13,30,Math.abs(z))*smooth(8,20,x)*1.1;return Math.max(bar,isle*(1-smooth(74,92,x)))+back*(1-smooth(70,92,x))+(x>coast(z)+3?Math.sin(x*.8+z*.5)*.018:0)-.02}
  beach(-28,96,-64,64,high,{green:(x,z)=>smooth(28,40,x)*(1-smooth(66,84,x))*.9+smooth(16,26,Math.abs(z))*smooth(14,22,x)*(1-smooth(66,84,x))*.8})
  course(h,.1,out.edges,{rail:'#fff8ec'});
  boardwalk([[POOL.x1,POOL.z2],[POOL.x2,POOL.z2],[POOL.x2,5.4],[POOL.x1,5.4]],Y);ropes(...ROPE,Y,6)
  // Low banks where the grass meets the water, and a fallen log past the far one
  for(const x of [POOL.x1,POOL.x2])box(.12,.12,POOL.z2-POOL.z1,matte('#e9d3a2'),x,Y-.054,(POOL.z1+POOL.z2)/2);box(POOL.x2-POOL.x1,.12,.1,matte('#8a5a34'),(POOL.x1+POOL.x2)/2,Y-.054,POOL.z2)
  {const [[x,z1],[,z2]]=LOG,L=z2-z1,wood0=matte('#b08a68'),end=matte('#e3c39c'),log=group(x,Y+.19,(z1+z2)/2,0,g=>{const m=rod(.2,L,wood0,0,0,0,.23);m.rotation.x=Math.PI/2;for(const s of [-1,1]){const e=rod(.19,.03,end,0,0,s*(L/2+.01));e.rotation.x=Math.PI/2;const f=rod(.09,.034,matte('#c79a6c'),0,0,s*(L/2+.012));f.rotation.x=Math.PI/2}
    for(const [zz,a,l] of [[-1.2,.7,.5],[.7,-.6,.42]]){const t=rod(.055,l,wood0,Math.sin(-a)*.3,.24,zz,.075);t.rotation.z=a}for(const zz of [-.4,1.5]){const l=ball(.13,matte('#5fae5a'),-.04,.18,zz);l.scale.set(1,.45,1.5)}})
   toy(x,Y+.4,(z1+z2)/2-.4,.9,fx=>{fx.thump();fx.say(fx.pick(['Driftwood. A gold wave lifts you right over it.','Solid wood. No built-in Bluetooth.']),'happy');play(800,k=>log.rotation.z=wobble(k,2.5)*.12)})}
  lay(new T.PlaneGeometry(2.4,1.5),matte('#2f9a55'),h.tee[0],Y+.013,h.tee[1]).receiveShadow=true
  // Hills and palms
  hill(66,-34,30,17,3,{far:.22});hill(84,2,26,11,8,{far:.34});hill(70,40,26,12,5,{far:.26});hill(130,-88,46,20,11,{far:.62});hill(180,60,60,24,2,{far:.68});hill(30,-140,40,15,6,{far:.66});hill(-60,-150,46,13,9,{far:.72});hill(20,150,46,14,4,{far:.7})
  const q=rand(27),wood=[];for(let i=0;i<34;i++){const x=q(27,60),z=q(-34,34);if(Math.abs(z)<4&&x<34)continue;wood.push([x,z,q(4,7.6),q(0,6.283),high(x,z)])}
  for(const [x,z,t,a] of [[10,-9.5,5.6,2.4],[15.5,-10.5,6.4,4.2],[24.6,-6.8,6.8,2.7],[25.4,5.6,6.2,3.6],[20,10.6,6,3.9],[12.4,11.2,5.2,4.4],[13,-15,6.6,1.8],[7.2,14,5.6,4.9]])wood.push([x,z,t,a,high(x,z)]);palms(wood)
  shakyPalm(toy,h.posts[2].x,h.posts[2].z,4.6,-.5,Y,['Mind the coconuts.','That palm has terrible reception.','Shake it again. I dare you.'])
  {const g=rod(.34,.16,matte('#c98a52'),h.posts[2].x,Y+.08,h.posts[2].z,.36);g.receiveShadow=true}
  bushes([[24,-3.4,1.5,.36],[24.4,1.2,1.4,.36],[23.6,8,1.6,.4],[8.4,-8.4,1.3],[20.6,-8.2,1.5],[11,8.2,1.3],[17.4,8.6,1.4],[27,-1,1.8,.44]])
  // Harbor houses, right behind the green
  for(const [x,z,t,c,k] of [[29.5,-7.5,-1.25,['#ffb35c','#c9503c'],1.35],[31.5,-.6,-1.57,['#5fc3d8','#1f6f9c'],1.35],[29.8,6.6,-1.9,['#ffd86b','#d4573f'],1.3],[22,-14.5,-.7,['#ff8f8a','#8c3f63'],1.2]])hut(x,z,t,high(x,z)-.1,c,k)
  toy(31,3,-.6,2.2,fx=>{fx.note(0);fx.note(2);fx.say(fx.pick(['Harbor office. They open at show call.','Morning! Coffee’s on the roof.']),'happy')})
  // Boats
  const fleet=[sailboat(-1,-13,.5,1.15),sailboat(9,-31,-.4,1.5,'#ffb020'),sailboat(-13,-25,.9,1.3,'#1f6fe6'),sailboat(40,-70,.2,3,'#e0457b')]
  toy(-1,2.2,-13,2,fx=>{fx.horn();fx.say(fx.pick(['Ahoy! She’s called Phantom Power.','That one has forty-eight sails. Kidding.']),'happy')})
  // The lighthouse is a giant wireless microphone, standing on the rocks. Its rings are the radio waves.
  const MX=13.6,MZ=-21,TOP=11.6,rings=[]
  const rocks=[];for(let i=0;i<13;i++){const a=i*.483*2,r=q(1.6,3.1);rocks.push([MX+Math.cos(a)*r,SEA+.1,MZ+Math.sin(a)*r,q(0,6),q(0,6),q(0,6),q(.8,1.5),q(.6,1.2),q(.8,1.5),['#8d8794','#a59daa','#77717f'][i%3]])}
  scatter(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:1,flatShading:true}),rocks)
  const mic=group(MX,0,MZ,0,()=>{
   rod(.92,8.4,std('#2b3345',{roughness:.45}),0,4.6,0,1.3);for(const y of [2.6,5]){rod(1.17-(y-1)*.055,.9,matte('#fff6e4'),0,y,0,1.2-(y-1)*.055)}
   rod(1.34,.4,std('#1f6fe6',{roughness:.35}),0,8.9,0,1.05);rod(1.5,.36,steel,0,9.28,0,1.36)
   const mesh=texture(512,512,(g,w)=>{g.fillStyle='#8b98ad';g.fillRect(0,0,w,w);g.lineWidth=5;for(const [c,o] of [['#5b6880',3],['#e9f0fa',0]]){g.strokeStyle=c;for(let i=-w;i<w*2;i+=26){g.beginPath();g.moveTo(i+o,0);g.lineTo(i+w+o,w);g.moveTo(i+w+o,0);g.lineTo(i+o,w);g.stroke()}}})
   ball(1.72,std('#fff',{map:mesh,metalness:.45,roughness:.4}),0,10.8,0).scale.y=1.02;const belt=rod(1.76,.34,steel,0,10.75,0);belt.castShadow=false
   box(.1,1.5,.62,dark,-1.2,6.8,0).rotation.z=.055})
  const lamp=ball(.2,flat('#5dff9a'),MX-1.34,7.1,MZ,false);glow(4,4,'#fff',0,-5,0,0).raycast=()=>{}
  for(let i=0;i<3;i++){const m=add(new T.RingGeometry(.93,1,60,1,-.75,1.5),flat('#ffffff',{transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),MX-1,10.8,MZ+1,false);m.rotation.y=-2.2;m.raycast=()=>{};rings.push(m)}
  let on=0
  const call=(ms=2100)=>play(ms,k=>rings.forEach((m,i)=>{const p=k*1.7-i*.24;m.visible=p>0&&p<1;m.scale.setScalar(2+p*5.4);m.material.opacity=p>0&&p<1?(1-p)*.95:0}))
  toy(MX,9,MZ,3.4,fx=>{fx.note(4);fx.note(7);call();fx.say(fx.pick(['Testing, testing. You can hear it from three islands away.','It’s a lighthouse, and it’s a wireless mic. It’s also on.','Check one, two. The boats love it.']),'happy')})
  // The receiver beside the green. Its bars fill up while a wave carries the ball.
  const P=h.posts[3];const bars=[]
  const rack=group(P.x,Y,P.z,0,()=>{
   const shell0=std('#2b3345',{roughness:.5}),edge=std('#c9d2e4',{metalness:.6,roughness:.3});box(.86,.94,.86,shell0,0,.53,0);for(const a of [-1,1])for(const b of [-1,1]){box(.09,.98,.09,edge,a*.43,.53,b*.43);rod(.07,.09,dark,a*.32,.04,b*.32)}
   for(const y of [.08,.98])for(const s of [-1,1]){box(.9,.06,.06,edge,0,y,s*.44);box(.06,.06,.9,edge,s*.44,y,0)}
   const face=add(new T.PlaneGeometry(.72,.72),flat('#fff',{map:words(360,360,'#10182a',(g,W,H)=>{for(let i=0;i<3;i++){g.fillStyle='#1f2b45';g.beginPath();g.roundRect(14,18+i*114,W-28,98,12);g.fill()}g.fillStyle='#bfe3ff';g.font='800 44px Inter,Arial,sans-serif';g.fillText('RECEIVER',W/2,68)})}),-.45,.53,0,false);face.rotation.y=-Math.PI/2
   for(let i=0;i<5;i++){const m=add(new T.PlaneGeometry(.085,.06+i*.035),flat('#25405f'),-.462,.36+i*.0175,-.24+i*.12,false);m.rotation.y=-Math.PI/2;bars.push(m)}
   for(const s of [-1,1]){const r=rod(.025,1.15,dark,0,1.5,s*.36);r.rotation.x=s*.3;ball(.05,std('#ffb020'),0,2.06,s*.53)}})
  const lit=n=>bars.forEach((m,i)=>m.material.color.set(i<n?i<4?'#5dff9a':'#ffd34d':'#25405f'));lit(1)
  toy(P.x,Y+.9,P.z,.8,fx=>{fx.blip();fx.say(fx.pick(['That’s the receiver. It catches the radio waves and passes the sound to the mixer.','Two antennas. If one misses a beat, the other has it.']),'happy');play(900,k=>{rack.rotation.y=wobble(k,2)*.2;lit(k<1?Math.floor(k*3%1*6):1)})})
  // A sandcastle with a flag. Somebody lives in it.
  const C=CASTLE,sand=matte('#eec98c'),sand2=matte('#dfb574')
  const fort=group(C.x,Y,C.z,.3,g=>{g.scale.setScalar(.9)
   rod(1,.34,sand2,0,.17,0,1.05);rod(.62,.62,sand,0,.62,0,.72);const teeth=[];for(let i=0;i<8;i++){const a=i*.785;teeth.push([Math.cos(a)*.54,1,Math.sin(a)*.54,.09,.17])}
   for(let i=0;i<4;i++){const a=i*1.571+.785,x=Math.cos(a)*.76,z=Math.sin(a)*.76;rod(.22,.72,sand,x,.6,z,.26);rod(0,.36,matte('#e0457b'),x,1.14,z,.29)}
   plant(new T.CylinderGeometry(1,1,1,8),sand,teeth);rod(.022,.8,matte('#fff'),0,1.35,0);const f=add(new T.PlaneGeometry(.52,.36),flat('#fff',{map:texture(256,176,(g,w,H)=>{g.fillStyle='#0b5ae8';g.fillRect(0,0,w,H);g.drawImage(tile,40,0,176,176)}),side:T.DoubleSide}),0,1.56,.28,false);f.rotation.y=-Math.PI/2
   const d=lay(new T.CircleGeometry(.16,18),flat('#8a5f34'),-.73,.62,0);d.rotation.set(0,-Math.PI/2,0);d.scale.y=1.3})
  const pal=crab(C.x-.1,Y+.55,C.z,.8);pal.g.visible=false
  toy(C.x,Y+.8,C.z,1.1,fx=>{fx.note(5);fx.note(7);fx.say(fx.pick(['Oh! There’s a crab in there. It says the rent is reasonable.','He’s the front of house manager. Very front.']),'happy');pal.g.visible=true;play(1900,k=>{const u=Math.sin(Math.min(1,k*1.05)*Math.PI);pal.g.position.y=Y+.55+u*.62;pal.claws.forEach((c,i)=>c.rotation.x=Math.sin(k*38+i*2)*.4*u);if(k===1)pal.g.visible=false})})
  // Rocks beside the way to the cup
  scatter(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({roughness:1,flatShading:true}),[[ROCK.x,Y+.12,ROCK.z,.3,.5,.1,.72,.62,.68,'#a59daa'],[ROCK.x+.2,Y+.5,ROCK.z-.1,.9,1.5,.3,.44,.36,.42,'#b9b1bd'],[ROCK.x-.45,Y+.08,ROCK.z+.3,.2,.9,.5,.26,.24,.3,'#8d8794']])
  const star=group(ROCK.x-.3,Y+.62,ROCK.z+.5,.4,()=>{const m=matte('#ff7a52');for(let i=0;i<5;i++){const a=i*1.2566,b=ball(.1,m,Math.cos(a)*.13,0,Math.sin(a)*.13);b.scale.set(1.5,.6,.75);b.rotation.y=-a}});star.rotation.set(.75,.4,0)
  toy(ROCK.x,Y+.5,ROCK.z,.75,fx=>{fx.note(6);fx.say(fx.pick(['That starfish has five points, and every one is “hydrate”.','A real star. Doesn’t even have a rider.']),'happy');play(1200,k=>star.rotation.y=.4+k*Math.PI*2)})
  // A pelican on the last pier post, and a duck in a float ring
  const post=[[-18.8,-5.2],[-18.8,7.4],[-6,7.2],[1,7.6]];plant(new T.CylinderGeometry(1,1,1,10),matte('#8a5a34'),post.map(([x,z],i)=>[x,.6+i%2*.2,z,.2,1.9+i%2*.4]));plant(new T.CylinderGeometry(1,1,1,10),matte('#fff6e4'),post.map(([x,z],i)=>[x,1.5+i%2*.4,z,.22,.18]))
  const pel=pelican(-6,1.58,7.2,-.9)
  toy(-6,2.5,7.2,.9,fx=>{fx.quack();fx.say(fx.pick(['He keeps the spare batteries in there.','That’s our runner. Big pockets.']),'happy');play(1300,k=>{const u=Math.sin(k*Math.PI);pel.beak.rotation.z=-u*.7;pel.wings.forEach((w,i)=>w.rotation.x=(i?1:-1)*Math.abs(Math.sin(k*18))*u*1.1);pel.g.position.y=1.58+Math.abs(Math.sin(k*9))*u*.2})})
  const tub=group(-9,SEA,-6.4,-.5,()=>{const L=[];for(let i=0;i<18;i++){const a=i/18*6.283;L.push([Math.cos(a)*.56,.06,Math.sin(a)*.56,.2,.17,i%6<3?'#ffffff':'#e0457b'])}plant(new T.SphereGeometry(1,10,8),std('#fff',{roughness:.4}),L)})
  const D=duck(toy,-9,SEA+.05,-6.4,-.5,{cool:true,floats:true}),float=Math.random()*6
  // Shells and starfish on the sand, and buoys that rock as each wave goes by
  {const l=[];for(let i=0;i<40;i++){const x=q(7,24),z=(i%2?1:-1)*q(6.6,9);l.push([x,high(x,z)+.03,z,0,q(0,6),0,q(.07,.13),.05,q(.07,.13),['#ffffff','#ffc9b8','#ffe6a8','#f7a9b8'][i%4]])}scatter(new T.SphereGeometry(1,8,5),std('#fff',{roughness:.4}),l)}
  const buoys=[[-14,-5.6],[-5,-5.4],[-10.4,7.6]].map(([x,z],i)=>({x,z,g:group(x,SEA,z,0,()=>{const c=std(i%2?'#ffb020':'#e0342b',{roughness:.4}),w=std('#fff');const b=ball(.42,c,0,.08,0);b.scale.y=.62;rod(.43,.1,w,0,.1,0);for(let k=0;k<3;k++){const a=k*2.094,m=rod(.022,.72,w,Math.cos(a)*.13,.62,Math.sin(a)*.13);m.rotation.set(-Math.sin(a)*.28,0,Math.cos(a)*.28)}rod(.09,.05,c,0,.97,0);ball(.1,flat('#fff3b0'),0,1.06,0,false)})}))
  for(const b of buoys)toy(b.x,SEA+.6,b.z,.55,fx=>{fx.note(9);fx.ripple(b.x,SEA+.1,b.z);play(900,k=>b.g.rotation.x=wobble(k,3)*.35)})
  let rides=false,strength=1
  out.tick=(t,b)=>{
   water(t);pool(t);wave.tick(t,b);const s=calm.matches?0:t
   for(const u of buoys){const up=wave.lift(u.x,t);u.g.position.y=SEA+up*.75+Math.sin(s*1.6+u.x)*.03;u.g.rotation.z=-up*.5}
   fleet.forEach((f,i)=>{f.position.y=SEA+Math.sin(s*1.1+i*2)*.05;f.rotation.z=Math.sin(s*.9+i)*.035})
   const lift=wave.lift(-9,t);tub.position.y=SEA+lift*.8;tub.rotation.z=-lift*.4+Math.sin(s*1.3+float)*.04;D.position.y=SEA+.05+lift*.8
   lamp.visible=s%2<1.5
   const n=b?.surf?Math.min(5,1+Math.floor((b.x-b.surf.x)/(h.surf.near-b.surf.x)*5)):rides?5:1;if(n!==strength){strength=n;lit(n)}
  }
  // A ball in the water floats a little low, bobs up on each wave, and hops over the log when a good one carries it
  let deep=0;out.swell=b=>{const wet=inWater(b,h);deep+=((wet?1:0)-deep)*.25;const s=calm.matches?0:b.t;return deep*(wave.over(b.x,b.t)-.13+Math.sin(s*3)*.012)+(b.surf?.62*Math.exp(-(((b.x-LOG[0][0])/.85)**2)):0)}
  out.surfed=()=>{rides=true;call(1500)}
  out.reset=()=>{rides=false;strength=0}
  out.reset()
 }
}
// The log across part of a green, with a sawn end by the gap
const BARKS=['#b98a5e','#a87650','#c59a6c']
function driftwood({x,z1,z2,gap},Y,hot){
 const L=z2-z1,mid=(z1+z2)/2,end=gap>mid?z2:z1,m=rod(.25,L,matte(hot?'#8a5a34':BARKS[0]),x,Y+.24,mid);m.rotation.x=Math.PI/2
 ball(.245,matte(hot?'#d9a566':'#ecd0a4'),x,Y+.24,end);for(const k of [.25,.62]){const z=z1+L*k,t=rod(.05,.42,matte(hot?'#7a4d2c':BARKS[1]),x+(k>.5?-.1:.12),Y+.52,z);t.rotation.set(.35*(k>.5?-1:1),0,k>.5?.5:-.45)}
}
const buildHole=(h,scene)=>build(h,scene,h.guard?(o,toy,out)=>{DRAW[h.key](o,toy,out);driftwood(h.guard,h.y,h.lava)}:DRAW[h.key])
return {loadArt,buildHole,LIGHTS}}

/* ==================== WAVELENGTH/LINES: what the bear says on each hole ==================== */
FILES['wavelength/lines']=parts=>{'use strict'
// What the caddie says on each hole, and the fact shown after it. g is the game: g.ball, g.pick and g.onGreen.
const talk=g=>({
 wavelength:{
  hello:()=>g.pick(['Welcome to the islands! Putt into the water and a wave carries you over. Let go on gold dots to go farther.','Good morning! See the water? Roll in, and a wave takes you across. Gold dots mean a wave is right there.']),
  hints(){
   const b=g.ball
   if(b.x>14)return ['Nice and easy to the cup.','Follow the dots.']
   if(b.x>6)return b.z>.6?['The receiver bounces. Go around it.','Two ways past the sandcastle. Pick one.']:['There’s a straight line to the cup from here.','Keep left of the sandcastle, and right of the rocks.']
   if(b.x>2.6&&b.z<1.7)return ['Go around the end of the log, on the right.','Catch a wave on gold next time, and it lifts you over the log.']
   if(b.z>2.9&&b.x>-8)return ['Dry all the way across.','No waves up here. Just putt.']
   return ['Let go on gold dots, and the wave lifts you over the log.','You can putt any time. If there’s no wave, you float until the next one.','You can’t lose the ball in here. A wave always brings it across.','A wave comes every four seconds.']
  },
  surf:['Surf’s up! Hang on!','You caught it! Whoooa!','And away it goes!'],
  float:['Floating! Here comes a wave.','It floats. Hang tight.','Bobbing along. The next wave’s got you.'],
  surfed:['Right over the log!','What a ride!','Now that’s good timing.'],
  landed:['Across, and dry again.','Smooth landing.','Safe and sound on the far side.'],
  hit:{rope:()=>'Off the rope.',log:()=>'Bonk. That log’s not moving.',castle:()=>g.pick(['Careful! Somebody lives there.','Sorry about the wall!']),rock:()=>'Bonk. That’s a rock.',palm:()=>'Off the palm!',rack:()=>g.pick(['Off the receiver. It’s fine, it’s in a road case.','Bonk! Still getting signal.'])},
  win:['Loud and clear!','It’s in!','Perfect reception!'],
  fact:'A wireless mic sends sound on radio waves to a receiver, which passes it to the mixer.',link:['microphone-choice','Choosing a microphone']
 },
 dock:{
  hello:()=>g.pick(['Dock Time! Roll into the striped bay, and the crane picks you up.','See that crane? Get to the striped bay and it does the heavy lifting.']),
  hints(){
   const b=g.ball
   if(b.x>12.4)return ['Nice and easy to the cup.','Clear run from here.']
   if(b.x>7)return ['Past the last crates, then turn for the cup.','The gap’s on the right.']
   if(b.x>0)return ['Go around the crates, on the left.','Hit the hook’s mark next time, and you land past these.']
   if(b.x>-10.6)return ['Straight for the striped bay. The gold mark is the hook.','Gold dots mean the hook’s got you.']
   return ['The gap’s on the left, past the first crates.','A hard putt off the back rail gets by both rows.','One of these crates sounds funny. Give it a tap.']
  },
  hook:[['Going up! Hold on.','And… lift!'],['Right on the hook! Going the distance.','Perfect hook. Up and over!']],
  set:[['Special delivery. Welcome to the pier.','Down you go. Gently.'],['Set down past the crates. That’s service!','Express delivery!']],
  hit:{crate:()=>g.pick(['Mind the crates!','Bonk. That one’s heavy.','This side up.'])},
  win:['Delivered!','It’s in! Sign here.','Right on schedule!'],
  fact:'Book the loading dock and the freight elevator before show day.',link:['venue-walkthrough','Venue walkthrough']
 },
 loose:{
  hello:()=>g.pick(['Loose rope everywhere! Roll over a cleat, and it ties the next one down.','Rope slows the ball. Roll over the metal cleat first, then putt on through.']),
  hints(){
   const b=g.ball,i=[-9.4,-.6,8.2].findIndex(x=>b.x<x)
   if(i<0)return ['Cup’s ahead. Mind the barrel.','Nice and easy from here.']
   if(b.open>>i&1)return ['That rope’s tied down. Putt right across.','All clear ahead.']
   return ['Roll over the cleat in the colored ring first.','Hit the cleat hard, and you’re past the rope in the same putt.','In a hurry? A really firm putt gets through loose rope.']
  },
  press:e=>e.opened&&g.pick(['Tied down! Go on through.','Snug as a bug. Rope’s clear.','That’s a tidy cleat.']),
  hit:{crab:()=>g.pick(['Excuse you! He was mid-knot.','Snip snip. Mind the crab.']),barrel:()=>g.pick(['Thunk! Off the barrel.','Barrel roll. Sort of.'])},
  win:['All tied up!','It’s in! No loose ends.','Neat and tidy!'],
  fact:'Crews tape cables down so nobody trips.',link:['av-glossary','AV glossary']
 },
 highpass:{
  moved:['Stuck behind the ramp. I put you back in front of it.','Tight spot! Here’s your ball, back at the ramp.'],
  hello:()=>g.pick(['High Pass! Low rollers stop at the gate. Hit the ramp firmly and fly over.','See the ramp? A good firm putt sails right over the gate.']),
  hints(){
   const b=g.ball
   if(b.x>6.5)return ['Easy does it to the cup.','That’s both gates. Bring it home.']
   if(b.x>-3.8)return ['One more ramp. There’s water behind this gate, so give it plenty.','Line up straight with the ramp first.']
   if(b.x>-12)return ['Straight up the ramp, nice and firm.','The red ramp is steep. Full power clears both gates!','Too soft and you’ll roll back down. No harm done.']
   return ['Set up straight in front of a ramp first.','Blue ramp for one gate, red ramp for both.','There’s a turtle out there with great taste in music.']
  },
  jump:['Up and over!','Wheee!','High pass!'],
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),gate:()=>g.pick(['Too low! The gate stopped it. Try the ramp.','Bonk. Low ones don’t get through.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),ramp:()=>g.pick(['Off the side of the ramp. Try it straight.','Just missed the ramp.'])},
  flag:i=>i?'Over the water! If you splash now, you start from here.':'Over the first gate! If you splash now, you start from here.',
  win:['High and dry!','It’s in! Clean as a whistle.','No rumble there!'],
  fact:'A high-pass filter cuts low rumble, such as footsteps on a stage.',link:['audio-mixers','Audio mixers']
 },
 split:{
  hello:()=>g.pick(['Split Feed! Bump both buoys, and the gate to the green opens.','Two buoys, room and recording. Bump them both to open the gate.']),
  hints(){
   const b=g.ball,n=(b.open&1)+(b.open>>1&1)
   if(b.x>8.4)return ['Gate’s behind you. Go for the cup.','Clear run home.']
   if(n===2)return ['The gate’s open! Straight through the middle.','Both lit. Off to the green!']
   if(n===1)return [b.open&1?'The room’s good. Now bump the recording.':'The recording’s good. Now bump the room.','One lit, one to go.']
   return ['Either way around the reef works. There’s a buoy at the end of each side.','The near side has no coral, but no rail either.','Two fish keep perfect time around here.']
  },
  press:e=>[()=>e.lit?'Recording’s good! That’s one feed checked.':'Room sounds good! That’s one feed checked.',()=>'Both feeds are good! The gate’s open.'][(g.ball.open===3)-0](),
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),reef:()=>g.pick(['Off the reef.','That’s the middle bit. Pick a side!'])},
  flag:i=>i?'Through the gate!':'Around the reef! If you splash now, you start from here.',
  win:['Coming through on both!','It’s in! Room and recording.','Double checked!'],
  fact:'Hearing it in the room doesn’t prove it’s in the recording. Check both.',link:['signal-flow','Signal flow']
 },
 compressor:{
  hello:()=>g.pick(['Compressor! Hit it as hard as you like. The clams bring you down to one speed.','Fast ball? The clam gives it a squeeze. Slow ones pass right through.']),
  hints(){
   const b=g.ball
   if(b.x>7.6)return ['No rail past the cup, so nice and gentle.','Cup’s right there. Easy does it.']
   if(b.x>-4.4)return ['Line up with the pink clam, then let it rip.','The water’s right behind you. The clam ahead will slow you down.']
   return ['Aim for the gap. How hard doesn’t matter much, the clam sorts that out.','Straight at the purple clam, good and firm.','Tap a clam. Go on.']
  },
  squeeze:['Squeezed! Nice and even.','Easy there! Same speed for everyone.','Mmph. That took the edge off.'],
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.'])},
  flag:i=>i?'Second clam done! If you splash now, you start from here.':'Through the first clam! If you splash now, you start from here.',
  win:['Smooth and even!','It’s in! Not too loud, not too soft.','Perfect level!'],
  fact:'A compressor turns down the loudest moments so speech stays even.',link:['audio-mixers','Audio mixers']
 },
 tally:{
  hello:()=>g.pick(['Tally Light! Only the camera with the red light is open. It moves on after every putt.','Look for the red light. That’s your way through.']),
  hints(){
   const b=g.ball
   if(b.x>5.4)return ['Both rows done. Go for the cup.','That’s a wrap on the cameras. Cup next.']
   const row=b.x<-5?0:1,live=(b.turn+1)%3+1,next=live%3+1
   return ['Camera '+live+' is live. Camera '+next+' is up after this putt.','The light goes one, two, three, then back to one.',row?'One more row. Find the red light.':'A small putt now sets you up for the next light.']
  },
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),pier:()=>g.pick(['Off the lighthouse. The light has moved on, so look again.','Just wide of the gate.'])},
  flag:i=>i?'Both rows done! If you splash now, you start from here.':'You’re live! First row done.',
  win:['And we’re clear! It’s in.','Cut! Print that one.','It’s in, and every camera got it.'],
  fact:'A tally light shows which camera is live.',link:['video-switchers','Video switchers']
 },
 lower:{
  hello:()=>g.pick(['Lower Third! The big sail’s the screen, and the cup’s right under the name.','See the name on the sail? The cup’s just below it.']),
  hints(){
   const b=g.ball
   if(b.x>7)return ['Nearly there. The cup’s on the left.','Easy now. The cup’s right under the name.']
   if(b.z<-2.4&&b.x>-5)return ['The wind’s behind you. A gentle putt goes far.']
   return ['The arrows on the left show the windy lane. It’s quick, but there’s no rail.','The wide side is calm. Watch the coral.','Something’s off about the name on that sail.']
  },
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),boom:()=>g.pick(['Off the canvas.','That’s the windbreak.'])},
  flag:i=>i?'You’re on the green! If you splash now, you start from here.':'Past the coral! If you splash now, you start from here.',
  win:['It’s in! Get that player’s name on the screen.','Right on the name!','It’s in. Spelled correctly, too.'],
  fact:'A lower third shows a name and title near the bottom of the picture.',link:['video-switchers','Video switchers']
 },
 holding:{
  hello:()=>g.pick(['Holding Slide! The two wooden rafts swap sides after every putt. The logo raft stays put.','Hop across the rafts. The logo in the middle never moves.']),
  hints(){
   const b=g.ball
   if(b.x>8)return ['Dry land! Go for the cup.','Off the rafts. Cup next.']
   if(b.x>2.9)return ['Your raft waits while you’re on it. Putt when you’re ready.']
   if(b.x>-2.9)return ['Safe on the logo. Now go for the next raft.','Aim across the raft, or stop on it. Both work.']
   if(b.x>-8)return ['Your raft waits while you’re on it. Head for the logo.']
   return ['The white outline shows where the raft goes next.','Roll over the raft to the logo, or stop on the raft. It waits for you.']
  },
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.'])},
  flag:i=>i?'Across the water! If you splash now, you start from here.':'You’re on the logo raft! If you splash now, you start from here.',
  win:['It’s in! Smooth sailing.','And we’re back! It’s in.','Not one frozen screen.'],
  fact:'Keep a logo slide ready. It’s your safe place if a computer freezes.',link:['video-switchers','Video switchers']
 },
 upstream:{
  hello:()=>g.pick(['Upstream! That’s a live video, heading out to the viewers. It slows you down in the middle.','The video runs down the middle and slows your ball. The sides are calm.']),
  hints(){
   const b=g.ball
   if(b.x>11)return ['Past the encoder. Go for the cup.','No current here. Nice and easy.']
   if(Math.abs(b.z)<1.2&&b.x>-10.4)return ['You’re in the stream. Pull farther than you think.','It slows you down, but it won’t push you back.']
   return ['The sides are calm, but watch for the wreck.','The middle’s clear. It just needs a big pull.','One stream goes in. Five viewers get a copy. Count the screens on the left.']
  },
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),wreck:()=>g.pick(['Off the old timber.','That’s a bit of the ship.'])},
  flag:i=>i?'Nearly at the top! If you splash now, you start from here.':'Good progress! If you splash now, you start from here.',
  win:['It’s in! Everybody saw that.','One putt out, a thousand copies.','It’s in, with no buffering.'],
  fact:'A stream leaves the venue once. The platform copies it to every viewer.',link:['live-streaming','Live streaming']
 },
 wired:{
  hello:()=>g.pick(['Hardwired! The bridge is steady. The ferry’s quick, until the gulls get on.','Two ways across: the wired bridge, or the Wi-Fi ferry.']),
  hints(){
   const b=g.ball
   if(b.x>6)return b.x<9.8&&b.z<1?['That timber’s in the way. Go around it on the right.','Over to the bridge side, then on to the cup.']:['Dry land! Go for the cup.','Nearly home. The cup’s on the right.']
   if(b.x>-5)return ['Straight along the bridge. The ropes keep you on.']
   return b.turn<2?['Reach the ferry by your second putt, and it takes you past the timber.','White dots on the water show where the ferry goes.']:['The ferry’s crowded now. It only goes straight across.','Line up with the bridge first. Then one long putt.']
  },
  hook:[['All aboard! It’s packed. Short trip today.','So many gulls. This’ll be slow.'],['All aboard! Plenty of room.','You beat the gulls! Long way around.']],
  set:[['Everybody off. That’s as far as it goes.','That was crowded. Watch the timber.'],['Dropped off past the timber! That’s service.','Quick trip! Cup’s close.']],
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),wreck:()=>g.pick(['Off the old timber.','Go around that bit.'])},
  flag:i=>i?'You’re across! If you splash now, you start from here.':'At the bridge! If you splash now, you start from here.',
  win:['It’s in! Solid connection.','Connected!','It’s in. Full bars.'],
  fact:'Use a wired connection for the show. Guest Wi-Fi slows down when the audience arrives.',link:['live-streaming','Live streaming']
 },
 copy:{
  hello:()=>g.pick(['Safe Copy! The whirlpool’s quick but risky. The chest on the right saves your place.','Left past the whirlpool, or right past the chest. The chest saves your place.']),
  hints(){
   const b=g.ball
   if(b.x>7)return ['Past the wreck. Go for the cup.','Clear water behind you. Cup’s on the left.']
   if(b.z>3.2)return ['Your place is saved. Keep going around the ship.','The long way’s safe. Around the end of the ship.']
   return ['Along the far edge, the whirlpool throws you forward.','A soft putt gets pulled in. Go firmly, or go around.','Have a look in the chest.']
  },
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),coral:()=>g.pick(['Off the coral!','Mind the reef.']),wreck:()=>g.pick(['Off the ship!','She’s been hit by worse.']),chest:()=>g.pick(['Off the treasure chest!','Careful, those are the backups.'])},
  flag:i=>i?'Past the wreck! If you splash now, you start from here.':'Your place is saved! If you splash now, you start from here.',
  win:['It’s in! And we’ve got it on tape.','Saved!','It’s in. Twice, if you count the backup.'],
  fact:'Record in the room too, so you still have a clean copy if the stream breaks up.',link:['live-streaming','Live streaming']
 },
 backup:{
  free:['Tss! That’s lava. First one’s free.','Hot, hot, hot! No charge for the first one.'],lost:['Tss! That’s one stroke. Back you go.','Into the lava. One extra stroke.'],
  hello:()=>g.pick(['Battery Backup! Roll over the switch, and the bridges stay on for two more putts.','No light, no bridge. Roll over the yellow switch first.']),
  hints(){
   const b=g.ball,left=b.charge>=b.turn?b.charge-b.turn+1:0
   if(b.x>10.4)return ['Both bridges done. Go for the cup.','Safe and dry. Cup’s next.']
   if(!left)return ['The bridge is off. Roll over a yellow switch to turn it on.','That dark gap’s lava. Switch first.']
   if(left===1)return ['The light’s flickering. This is the last putt on that charge.','One putt left on the battery.']
   return ['Bridge is on. Off you go!',b.x<-6?'If you stop on a bridge, it stays on until you leave.':'There’s a spare switch on this island, too.']
  },
  press:()=>g.pick(['Power’s on! That’s good for this putt and two more.','Charged! Two more putts, then it’s lights out.']),
  hit:{log:()=>g.pick(['Off the log. Go around the end of it.','Bonk. Solid driftwood.']),rock:()=>g.pick(['Off the rock.','Solid.'])},
  flag:i=>i?'Across both bridges! If you fall in now, you start from here.':'Over the first bridge! If you fall in now, you start from here.',
  win:['It’s in, with power to spare!','Made it before the battery did!','It’s in. Somebody plug that thing back in.'],
  fact:'A battery backup keeps gear running for minutes, not hours.',link:['event-power','Event power']
 },
 stage:{
  free:['Tss! That’s lava. First one’s free.','Hot, hot, hot! No charge for the first one.'],lost:['Tss! That’s one stroke. Back you go.','Into the lava. One extra stroke.'],
  hello:()=>g.pick(['Stage Left! I’m on stage, facing you. So my left is your right.','Read the sign, then think like the performer. They’re facing you.']),
  hints(){
   const b=g.ball
   if(b.x>7.8)return ['No more signs. Go for the cup.','You made it to the stage. Cup’s just ahead.']
   const f=b.x<-4.2?0:1,left=[[1,-1],[-1,1],[1,1]][b.mix%3][f]>0
   if(b.tried>>f&1)return ['That stone’s gone. Take the other one.']
   return ['The sign says stage '+(left?'left':'right')+'. The performer’s facing you.','The wrong stone sinks. Check the sign over the lava.','Stage left is on your right when you’re looking at the stage.']
  },
  hit:{rock:()=>g.pick(['Off the rock.','Solid.'])},
  flag:i=>i?'Right stone! If you fall in now, you start from here.':'You read that right! If you fall in now, you start from here.',
  win:['It’s in! Take a bow.','And exit, stage left!','It’s in. The crowd goes wild.'],
  fact:'Stage left is the performer’s left when they face the audience.',link:['stage-plot','Stage plots']
 },
 strike:{
  free:['Tss! That’s lava. First one’s free.','Hot, hot, hot! No charge for the first one.'],lost:['Tss! That’s one stroke. Back you go.','Into the lava. One extra stroke.'],
  hello:()=>g.pick(['Strike! Show’s over, so knock it all down. Firm putts, please.','Ten coconuts on the left, four on the right. Knock them over!']),
  hints(){
   const b=g.ball,left=[...Array(10).keys()].filter(i=>!(b.down>>i&1)).length
   if(b.x>12.8)return ['Last bit. The cup’s on the left.','All clear. Go for the cup.']
   if(b.x>8.4)return ['Three more coconuts. Right through the middle.','Knock those over, and the cup’s behind them.']
   if(!left)return ['The log bridge is up! Straight over it to the green.']
   if(b.x>-2.4)return ['The stone path’s on the right.',left+' left out of ten. Clear them all and a bridge comes up.']
   return ['Hit them firmly. A soft putt just bounces off.','Aim at the front one. It takes the rest with it.','Four on the right are quicker to get past.']
  },
  bowl:e=>e.strike&&e.set===0?g.pick(['STRIKE! All ten! A bridge is coming up!','Every last one! That’s a strike!']):e.all&&e.set===0?'That’s all ten! A bridge is coming up.':e.all?g.pick(['All clear!','Swept clean!']):null,
  hit:{nut:()=>g.pick(['Too soft. Give it more.','Boink. It didn’t budge.']),log:()=>g.pick(['Off the log.','Solid wood, that.']),rock:()=>g.pick(['Off the rock.','Solid.'])},
  flag:i=>i?'Over the lava! If you fall in now, you start from here.':'Past the coconuts! If you fall in now, you start from here.',
  win:['It’s in! Everything’s down and packed.','That’s a wrap! Truck’s loaded.','It’s in. Somebody sweep up the coconuts.'],
  fact:'Strike means taking everything down and packing it up.',link:['venue-walkthrough','Venue walkthrough']
 },
 walkin:{
  hello:()=>g.pick(['Walk-In! Doors are open. Roll down the aisle while it’s clear.','Two crabs are still finding their seats. Wait for a gap, then go.']),
  hints(){
   const b=g.ball
   if(b.x>4.4)return ['The coral’s in the way of a straight one. Go left of it.','Last bit. The cup’s on the left.']
   if(b.x>-5.8)return ['One more row. Watch the crab.','The wide gap on the left has no crab.']
   return ['He steps out for about a second and a half. Go then.','The dots show if the crab’s in your way.','The wide gap on the right has no crab, but it’s farther.']
  },
  hit:{chair:()=>g.pick(['Off the chairs. Shh, people are sitting.','Bonk. That seat’s taken.']),crab:()=>g.pick(['Excuse me, excuse me, sorry.','He was looking for row two.']),coral:()=>g.pick(['Off the coral!','Mind the reef.'])},
  win:['It’s in! Everybody’s seated.','In the cup, and the first cue’s coming up.','Lovely. House lights down, please.'],
  fact:'Walk-in is the time between doors opening and the first cue.',link:['run-of-show','Run of show']
 },
 sting:{
  free:['Splash! It glows, at least. First one’s free.','In you go. No charge for the first one.'],lost:['Splash! That’s one stroke. Back to the flag.','Off the side. One extra stroke.'],
  hello:()=>g.pick(['Sting! Bump all three jellyfish and a bridge lights up.','Three jellyfish, three notes. Bump them all to cross.']),
  hints(){
   const b=g.ball,left=[0,1,2].filter(i=>!(b.open>>i&1)).length
   if(b.x>12)return ['Around the log and in.','The cup’s on the left.']
   if(b.x>6)return ['The gap’s on the right, past the end of the log.']
   if(!left)return ['The bridge is lit! Straight across. It has no rails.']
   return [left===1?'One more jellyfish.':left+' more jellyfish to go.','They bounce you back a little. Use it to line up the next one.','They only need a tap.']
  },
  press:e=>['First note!','Second note!','Third note!'][[0,1,2].filter(i=>g.ball.open>>i&1).length-1]+([0,1,2].every(i=>g.ball.open>>i&1)?' The bridge is lit!':''),
  hit:{jelly:()=>g.pick(['Boing. That one’s already glowing.','Squish.']),log:()=>g.pick(['Off the log.','Solid wood, that.']),screen:()=>'The bridge isn’t lit yet. Bump the jellyfish first.',coral:()=>g.pick(['Off the coral!','Mind the reef.'])},
  flag:i=>i?'You’re across! If you fall in now, you start from here.':'The bridge is lit! If you fall in now, you start from here.',
  win:['It’s in! Ta-daaa!','In the cup, right on the last note.','And they’re on stage. Perfect.'],
  fact:'A sting is a few seconds of music as someone walks on.',link:['run-of-show','Run of show']
 },
 showtime:{
  hello:()=>g.pick(['Showtime! The last hole. One big wave takes you to the stage.','This is it! Around the sandcastles, then into the water.']),
  hints(){
   const b=g.ball
   if(b.x>13.6)return ['Center stage. The cup’s right there.','Mind the mic stand.']
   if(b.x>8.7)return ['Go around the drums, on either side.','Left of the drums is shorter.']
   if(b.x>5)return ['The gap in the monitors is on the left.','Catch a wave on gold next time, and it lifts you past the monitors.']
   if(b.x>-8.4)return ['Let go on gold dots, and the wave lifts you past the monitors.','You can putt any time. If there’s no wave, you float until the next one.']
   if(b.x>-13.2)return ['Now past the second row, on the left.','Two rows of sandcastles, then the water.']
   return ['Around the end of the sandcastles, on the right.','Then into the water. The wave does the rest.']
  },
  surf:['Here comes the big one!','Whoooa! Hang on!','This is the one!'],
  float:['Floating! Here comes the big one.','Hang tight. Nearly showtime.'],
  surfed:['Right past the monitors! What an entrance!','Now that’s how you walk on.'],
  landed:['You’re on stage!','Made it. You’re on!'],
  hit:{castle:()=>g.pick(['Careful! Somebody lives there.','Sorry about the wall!']),wedge:()=>g.pick(['Off the monitors. They’re built for it.','Bonk. That’s a stage monitor.']),riser:()=>g.pick(['Ba-dum, tss!','Off the drum riser.']),rope:()=>'Off the rope.',mic:()=>g.pick(['Tap tap. Is this on?','Check, one, two.']),coral:()=>g.pick(['Off the coral!','Mind the reef.'])},
  win:['It’s in! What a show! Listen to that crowd!','That’s the show! Take a bow!','In the cup! Thank you, goodnight!'],
  fact:'Before doors, hear every microphone in the room and in the recording.',link:['conference-av-equipment-checklist','Equipment checklist']
 }
})
return {talk}}
