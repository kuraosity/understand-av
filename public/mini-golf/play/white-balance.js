/* white-balance: part of AV Mini Golf. index.html loads this file when the course is played. */
var FILES=FILES||{}
/* ==================== WHITE-BALANCE/HOLES: the layout of each hole, as plain data ==================== */
FILES['white-balance/holes']=parts=>{'use strict'
// White Balance: the layout of each hole. The ground is the game here: turf rolls as always, ice glides, and powder grabs.
// Seen from above: x runs from the tee to the cup, z runs from the back toward the side camera.
const {solid,within,tileAt,exitOf}=parts.physics

const ICE=.14,POWDER=3.2 // how much each surface slows the ball, next to 1 for turf
// live: the snow keeps falling while the ball rests.
// ice, powder, swept and grass are lists of shapes on the green, from the bottom layer to the top: swept is ice cleared through the powder.
// A fade is turf that keeps turning into ice and back.
const on=(list,b)=>!!list?.some(p=>within(p,b.x,b.z))
const surface=(h,b)=>on(h.grass,b)?'turf':on(h.swept,b)?'ice':on(h.powder,b)?'powder':on(h.ice,b)?'ice':h.fade&&within(h.fade,b.x,b.z)?'fade':'turf'
const ground=h=>({live:true,
 slick:b=>({turf:1,ice:ICE,powder:h.deep||POWDER,fade:ICE**fader(b.t)})[surface(h,b)],
 reach:b=>({turf:1,ice:.46,powder:1,fade:.6})[surface(h,b)], // how much of a full pull is needed from here
 ...h})

// Crossfade: 0 is all turf and 1 is all ice. It rests at each end, and takes a moment to blend between them.
const FADE={every:7.6,rest:1.6}
const ease=k=>k*k*(3-2*k)
function fader(t){const half=FADE.every/2,k=(t%FADE.every+FADE.every)%FADE.every,part=k%half,up=ease(Math.max(0,Math.min(1,(part-FADE.rest)/(half-FADE.rest))));return k<half?up:1-up}
// No Signal: the pads to check, from the screen back to the laptop
const CHECK=[{x:-6.2,z:3},{x:-1,z:3.7},{x:7.2,z:-.2}]

// White Balance: a photo reflector stands across one corner, and the white card lies in front of the gate.
const REFLECTOR=[[4.2,2.4],[2.2,4.4]],CARD={x:2.1,z:-2.3}
const reflector={kind:'reflector',bounce:.95}

// Breakout Cabins: a lantern on a wire visits the cabins in turn. A door is open while the lantern hangs over it.
// Each cabin is a passage from its door [0, z] to its back door [3.4, z], and half is half its width.
const CABINS=[{z:2.9,out:4,half:.95},{z:0,out:0,half:.95},{z:-2.9,out:-4,half:.8}],ROUND={stay:2.2,walk:.8,back:1.2}
function lantern(t){ // where it hangs: 0, 1 or 2 over a cabin, and in between on the way
 const {stay,walk,back}=ROUND,all=stay*3+walk*2+back;let k=(t%all+all)%all
 for(const [from,to,time] of [[0,1,walk],[1,2,walk],[2,0,back]]){if(k<stay)return from;k-=stay;if(k<time)return from+(to-from)*ease(k/time);k-=time}
 return 0
}
const doorShut=(i,t)=>Math.max(0,Math.min(1,(Math.abs(lantern(t)-i)-.03)*9))
const FENCE=[[3.4,-2.2],[8.2,-2.2]]

// Loose Loops: one rail winds inward like a coiled cable. a is the angle round the coil, clockwise from the top.
const COIL={x:3,z:0,r:6.3,pitch:2.2,open:Math.PI*1.62,end:Math.PI*3.3},HOP={x1:-4.4,x2:-1.9,z:-2.9,half:.75,high:.5}
const coil=a=>{const r=COIL.r-COIL.pitch*a/Math.PI/2;return [COIL.x+Math.sin(a)*r,COIL.z-Math.cos(a)*r]}
const wind=(a,b,n)=>Array.from({length:n+1},(_,i)=>coil(a+(b-a)*i/n))
const circle=(x,z,r,n=28)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*r,z+Math.sin(i/n*Math.PI*2)*r])
const bends=wind(0,COIL.open,20),inner=wind(COIL.open,COIL.end,20)

// Snowball: the heater, and the swept path from the tee, off the back rail, to the gap
const HEATER={x:2.5,z:-1.7,r:1.3},SWEPT=[[-10,.45],[-4.63,-4.64],[5,2.1]],WIDE=.62
const strip=(a,b,w)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/L*w,z=(b[0]-a[0])/L*w;return [[a[0]+x,a[1]+z],[b[0]+x,b[1]+z],[b[0]-x,b[1]-z],[a[0]-x,a[1]-z]]}
const near=(b,p)=>Math.hypot(b.x-p.x,b.z-p.z)<p.r

// Hit Your Mark: the rings, the curling stones, and the drawbridge
const MARK={x:.8,z:-1.2,r:1.25},STONES=[[1.2,1.2],[-4.4,-2.1]],BRIDGE={x1:4,x2:6.6,z:1.9,half:.9}

// Thin Ice: # is firm snow, o is open water, and - is a tile that holds for one roll
const LAKE=['--#--o','-o-o--','------','o-#--o']
const bits=c=>LAKE.join('').split('').reduce((m,k,i)=>k===c?m|1<<i:m,0)
const TILES={x:-4.5,z:-3,size:1.5,cols:6,rows:4,gone:bits('o'),firm:bits('#')}
const tile=i=>{const x=TILES.x+i%6*1.5,z=TILES.z+Math.floor(i/6)*1.5;return [[x,z],[x+1.5,z],[x+1.5,z+1.5],[x,z+1.5]]}
// How much room a straight line from the ball leaves to the nearest open water, up to .6
const holds=(b,[x,z])=>{const L=Math.hypot(x-b.x,z-b.z)||1,ux=(x-b.x)/L,uz=(z-b.z)/L,home=tileAt({tiles:TILES},b.x,b.z)
 for(let w=0;w<=.6;w+=.1)for(let d=.1;d<L;d+=.15)for(const s of w?[-w,w]:[0]){const i=tileAt({tiles:TILES},b.x+ux*d-uz*s,b.z+uz*d+ux*s);if(i>=0&&i!==home&&b.cracked>>i&1)return w-.1}
 return .6}
const firm=[...Array(24).keys()].filter(i=>TILES.firm>>i&1)

// Clean Feed: the ice machine drives laps around the field. The lane behind it is clear ice, until fresh snow closes it in again.
const LAP={x1:-5.2,x2:4,r:2.1,speed:3.3,trail:15,fade:4,half:.8}
const FLAT=LAP.x2-LAP.x1,TURN=Math.PI*LAP.r
const ROUTE=2*(FLAT+TURN)
function lapAt(s){ // a point on the lap, and which way it is heading
 s=(s%ROUTE+ROUTE)%ROUTE;const {x1,x2,r}=LAP
 if(s<FLAT)return [x1+s,r,0]
 s-=FLAT;if(s<TURN){const a=s/r;return [x2+Math.sin(a)*r,Math.cos(a)*r,-a]}
 s-=TURN;if(s<FLAT)return [x2-s,-r,-Math.PI]
 const a=(s-FLAT)/r;return [x1-Math.sin(a)*r,-Math.cos(a)*r,-Math.PI-a]
}
const lapOf=(x,z)=>{const {x1,x2,r}=LAP;return x>x2?[FLAT+Math.atan2(x-x2,z)*r,Math.abs(Math.hypot(x-x2,z)-r)]:x<x1?[2*FLAT+TURN+Math.atan2(x1-x,-z)*r,Math.abs(Math.hypot(x-x1,z)-r)]:z>0?[x-x1,Math.abs(z-r)]:[FLAT+TURN+x2-x,Math.abs(z+r)]}
const driven=t=>t*LAP.speed
const laneHalf=(s,t)=>{const gone=((driven(t)-s)%ROUTE+ROUTE)%ROUTE;return LAP.half*Math.max(0,Math.min(1,(LAP.trail-gone)/LAP.fade))} // how wide the clear ice is here, right now
const cleared=(x,z,t)=>{const [s,off]=lapOf(x,z);return off<laneHalf(s,t)}

// Mix-Minus: a cave pool to stay out of, the door that needs two knocks, and the pad that takes the echo away
const POOL={x:-3.9,z:-3.2,r:.85},PAD={x:.6,z:-2.7},KNOCK={x:2.1,z:2.5,half:1.1}

// Both Ends: three labeled slides and a steep one with no label. wires is which exit each mouth leads to: one row for each kind of round.
const SLIDES={from:-5,to:3,top:1.7,out:4.2,
 mouths:[{z:-1.55,half:.8},{z:.95,half:.8},{z:3.4,half:.8},{z:-3.8,half:.58}],
 exits:[{z:-2.7},{z:.2},{z:3.1},{z:-4.05,steep:1.25,face:-.036}],
 wires:[[1,2,0,3],[2,0,1,3],[0,2,1,3]]}
const pastPool=(b,[x,z])=>{const dx=x-b.x,dz=z-b.z,k=Math.max(0,Math.min(1,((POOL.x-b.x)*dx+(POOL.z-b.z)*dz)/(dx*dx+dz*dz)));return Math.hypot(b.x+dx*k-POOL.x,b.z+dz*k-POOL.z)-POOL.r}
const labelOf=(exit,mix)=>1+(exit+mix)%3

// Levels: the ground climbs like a sound meter. low, green, yellow and red are where each part starts.
const METER={start:-8.4,low:-6,green:-2.8,yellow:1.7,red:3.5,end:5.6,up:.7,top:1.1,edge:.4}
const climb=x=>{const m=METER;return x<m.low?0:x<m.green?(x-m.low)/(m.green-m.low)*m.up:x<m.yellow?m.up:x<m.red?m.up+(x-m.yellow)/(m.red-m.yellow)*(m.top-m.up):m.top}
const gaps=(x,list)=>list.flatMap(m=>[[x,m.z-m.half],[x,m.z+m.half]]) // openings in a rail that runs along z
const DOWN=[3,0,1,2].map(i=>({z:SLIDES.exits[i].z,half:i===3?.5:.7}))
const UP=[{z:-3.4,half:.7},{z:-1.2,half:.6},{z:2.6,half:.75}]
const zone=(a,b)=>[[a,METER.edge],[b,METER.edge],[b,4.2],[a,4.2]]

// Preview: two ski lifts take turns. LINEUP is the order they leave in. Program is the lift loading now, and preview is the one after it.
const LIFTS={from:-4,to:3.4,top:0,low:1.7,pace:3.1,out:2.6,
 special:2,mouths:[{z:-2.9,half:.85},{z:2.7,half:.85}],
 exits:[{z:-3.4},{z:2.6},{z:-1.2,quick:[3,.68],face:-.249}],wires:[[0,1],[0,1],[0,1]],
 late:(mouth,t)=>liftTurn(t).left<BLINK?2:mouth} // hop on just before it leaves, and it takes you to the top station
const LOAD=3.6,BLINK=.8,LINEUP=[0,1,1,0,1,0,0,1,0,1,1,0]
function liftTurn(t){const n=Math.floor(t/LOAD),at=k=>LINEUP[((k%12)+12)%12];return {n,now:at(n),next:at(n+1),before:at(n-1),into:t-n*LOAD,left:(n+1)*LOAD-t}}

// Countdown: the clock runs to zero over and over. The closer to zero the ball leaves the ramp, the higher it flies.
const JUMP={x:-5.2,half:1,top:2.4,lip:1.6,down:-9.2,flat:-6.2},CLOCK=5
const toZero=t=>{const k=((t%CLOCK)+CLOCK)%CLOCK;return k<CLOCK/2?k:k-CLOCK} // seconds past zero, or before it
const spring=t=>{const k=Math.max(0,1-Math.abs(toZero(t))/.6);return .2+.75*k*k*(3-2*k)}
const HILL=[[-5.2,1.1],[-3,1],[1.5,.45],[4.5,.1],[6,0],[13.4,0]]
const profile=(list,x)=>{for(let i=1;i<list.length;i++)if(x<=list[i][0]){const [a,b]=[list[i-1],list[i]];return a[1]+(b[1]-a[1])*Math.max(0,(x-a[0])/(b[0]-a[0]))}return list.at(-1)[1]}
const J=JUMP,START=[[-13.6,J.top],[J.down,J.top],[J.flat,J.lip],[J.x+.02,J.lip]]

// Contingency: after each putt, more snow slides across the short route. b.turn counts the putts so far.
const SLIPS=[[[2.6,-5],[5.4,-5],[5.1,-2.6],[2.9,-2.6]],[[-1.4,-5],[2,-5],[2.3,-1.4],[-1.7,-1.4]],[[-5.2,-5],[-2,-5],[-1.8,-1.4],[-5.4,-1.4]],[[-5.6,-5],[5.6,-5],[5.6,-1.4],[-5.6,-1.4]]]
const RIDGE=[[-6.4,-.4],[-5.4,-1.4],[5.2,-1.4],[6.2,-.4],[5.2,.6],[-5.4,.6]],BAFFLES=[[-2.6,.6,-2.6,3],[1.8,5,1.8,2.6]]
const buried=b=>SLIPS.slice(0,b.turn).some(p=>within(p,b.x,b.z))

// Say Again: three bells play a short tune, over and over. Each round has its own order.
const BELL=1.15,BELLS=[{x:-4.6,z:-2.3},{x:-1,z:2.6},{x:2.8,z:-2.3}],TUNE={orders:[[0,1,2],[1,0,2],[0,2,1]],every:6,gap:.75}
const playing=(t,called)=>{const k=(t-called)%TUNE.every/TUNE.gap;return k>=0&&k<3?Math.floor(k):-1} // which note of the tune is sounding

// Aurora Chase: bands of light drift along the hole. Under one, the powder is fast ice, and the light takes a rolling ball with it.
const BAND={speed:3.2,wide:3.6,every:9.6},CUES=[[-4,-4.6,-4,-.5],[3.2,4.6,3.2,.7]]
const lit=(x,t)=>{const k=((x-BAND.speed*t)%BAND.every+BAND.every)%BAND.every;return k<BAND.wide} // is a band over this spot right now?

// The Keynote: a bobsled run, a jump over the crowd, and the stage. A side ramp goes around the crowd.
const RUN={from:-12.6,to:-4.4,top:2.8,bay:1.1,bend:.85,half:1.5,bank:.24},LIP={x:1,z1:-1.6,z2:.9,from:-1,high:1.5},CROWD={x1:1,x2:6.6,z1:-4.6,z2:2.6},STAGE=.8
const sway=x=>{const u=Math.max(0,Math.min(1,(x-RUN.from)/(RUN.to-RUN.from)));return RUN.bend*Math.sin(u*Math.PI*2)*Math.sin(u*Math.PI)}
const inCrowd=(x,z)=>x>CROWD.x1&&x<CROWD.x2&&z<CROWD.z2
const venue=(x,z)=>{
 if(x<=RUN.from)return RUN.top
 if(x<RUN.to){const u=(x-RUN.from)/(RUN.to-RUN.from),side=z-sway(x);return RUN.top+(RUN.bay-RUN.top)*ease(u)+RUN.bank*side*side*Math.min(1,u*5,(1-u)*5)}
 if(x<=LIP.x)return z<LIP.z2&&x>LIP.from?RUN.bay+(LIP.high-RUN.bay)*(x-LIP.from)/(LIP.x-LIP.from):RUN.bay
 if(inCrowd(x,z))return 0
 return x<CROWD.x2?RUN.bay+(STAGE-RUN.bay)*(x-LIP.x)/(CROWD.x2-LIP.x):STAGE
}
const chute=Array.from({length:11},(_,i)=>RUN.from+(RUN.to-RUN.from)*i/10)

// The spot to aim for, or a spot beside the first post that is in the way
function around(posts,b,to,room){
 const dx=to[0]-b.x,dz=to[1]-b.z,L=Math.hypot(dx,dz)
 for(const p of posts){const along=((p.x-b.x)*dx+(p.z-b.z)*dz)/L,side=((p.z-b.z)*dx-(p.x-b.x)*dz)/L;if(along>0&&along<L&&Math.abs(side)<room)return [p.x+.9,p.z+(side>0?-1:1)*(room+.4)]}
 return to
}

const DEFS=[
 {
  key:'white',no:1,name:'White Balance',par:4,y:.4,
  tee:[-11.2,2.5],cup:[13.6,3],
  span:{x:2.4,z:0,w:32,r:21},
  path:[[-11.2,2.5],[-.4,2.2],[2.1,-2.3],[12,-2.3],[13.6,3]],
  course:[
   {pts:[[-12.8,.9],[-4.4,.9],[-4.4,-4.4],[4.2,-4.4],[4.2,-3.7],[4.2,-.9],[4.2,2.4],[2.2,4.4],[-12.8,4.4]],open:[4,6]},
   {pts:[[4.2,-3.7],[10.6,-3.7],[10.6,-.9],[4.2,-.9]],open:[1,3]},
   {pts:[[10.6,-4.4],[16.4,-4.4],[17.6,-3.2],[17.6,3.8],[16.2,5.2],[10.6,5.2],[10.6,-.9],[10.6,-3.7]],open:[6]}
  ],
  extra:[[...REFLECTOR[0],...REFLECTOR[1],.12,reflector]],
  ice:[[[-10,2.9],[2.4,2.9],[2.4,4.4],[-10,4.4]],[[5.4,-3.7],[12.4,-3.7],[12.4,-.9],[5.4,-.9]]],
  powder:[[[-4.4,-4.4],[-2.2,-4.4],[-2.6,-2.9],[-4.4,-2.5]],[[14.7,-4.4],[16.4,-4.4],[17.6,-3.2],[17.6,-.4],[15.5,-.8]]],
  posts:[{x:-1.5,z:.45,r:.42,kind:'tripod'},{x:11.9,z:.7,r:.5,kind:'snowman'}],slow:[],
  buttons:[{x:CARD.x,z:CARD.z,r:1.15,opens:[0]}],
  doors:[{x:4.3,z:-2.3,half:1.4}],
  goal(b){
   if(b.x>10.4)return this.cup
   if(b.x>4.2)return [13.4,-2.2]
   if(b.x<-4.6)return [.1,2.2]
   if(!(b.open&1))return b.x<-2&&b.z>-.2&&b.z<1.6?[-.1,-1.9]:[2.1,-2.3]
   return b.z>-.9||b.z<-3.7?[2.4,-2.3]:[13.2,-2.3]
  },
  // The quick way: along the ice, off the reflector and down over the card.
  bold:{here:b=>b.x<-4.4&&!(b.open&1),aim:.1,say:'Slide along the ice and bank off the big white reflector. It drops you right on the card.'}
 },
 {
  key:'nosignal',no:2,name:'No Signal',par:4,y:.4,
  tee:[-9.5,3.2],cup:[-6,-3.3],
  span:{x:-1.2,z:0,w:25,r:18},
  path:[[-9.5,3.2],[-1,3.6],[7,2],[7,-2.6],[4,-3.3],[-6,-3.3]],
  course:[{pts:[[-11.8,1.4],[2.3,1.4],[3.6,.4],[3.6,-.2],[1.7,-1.2],[-8.2,-1.2],[-8.2,-5],[6.6,-5],[8.6,-3],[8.6,2.7],[6.3,5],[-11.8,5]]}],
  ice:[[[.3,1.4],[2.3,1.4],[3.6,.4],[8.6,.4],[8.6,2.7],[6.3,5],[.3,5]],[[-3,-5],[.6,-5],[.6,-1.2],[-3,-1.2]]],
  powder:[[[-3.6,1.4],[.3,1.4],[-.3,2.2],[-3.2,2.3]],[[-8.2,-5],[-7.1,-5],[-7.2,-1.2],[-8.2,-1.2]]],
  posts:[],slow:[],
  buttons:CHECK.map((p,i)=>({...p,r:1.05,opens:[i]})),
  doors:[{x:-3.9,z:3.2,half:1.8},{x:1.7,z:3.2,half:1.8},{x:1.2,z:-3.1,half:1.9}],
  goal(b){
   if(!(b.open&1))return b.x<-7?[-1,3.5]:[CHECK[0].x,CHECK[0].z]
   if(!(b.open&2))return [-.8,3.6]
   if(!(b.open&4))return b.x<4&&b.z<2.9?[4.6,2.9]:[7.2,-.2]
   if(b.x>3&&b.z>-1)return b.x>5.6&&b.z<1?[-3,-3.6]:[7.2,-.8]
   return this.cup
  },
  bold:{here:b=>b.x<-7&&b.z>1&&!b.open,aim:b=>Math.atan2(3.45-b.z,-1-b.x),say:'Full pull, right over the first two pads! The ice carries you around the corner and onto the third.'}
 },
 {
  key:'crossfade',no:3,name:'Crossfade',par:3,y:.4,
  tee:[-10.6,2.1],cup:[10.2,-2],
  span:{x:0,z:0,w:26,r:18},
  path:[[-10.6,2.1],[0,0],[10.2,-2]],
  course:[{pts:[[-12,.1],[-6.4,.1],[-2.2,-2.3],[-1,-2.7],[-1,-3.9],[11,-3.9],[12.4,-2.5],[12.4,.2],[2.8,.2],[1,1.4],[1,4],[-12,4]]}],
  fade:[[-8.6,.1],[-6.4,.1],[-2.2,-2.3],[-1,-2.7],[-1,-3.9],[7.4,-3.9],[7.4,.2],[2.8,.2],[1,1.4],[1,4],[-8.6,4]],
  powder:[[[11,-3.9],[12.4,-2.5],[12.4,.2],[11.5,.2],[11.3,-2.6],[10.4,-3.9]]],
  posts:[{x:5.2,z:-.95,r:.5,kind:'snowman'}],slow:[],
  ready:b=>fader(b.t)>.9,
  goal(b){
   if(b.x>5.4||b.x>-1.6&&b.z<-1.7)return this.cup
   return b.x<-3?[.2,-1.9]:b.x<2.6?[2,-2.5]:[4.4,-2.7]
  },
  bold:{here:b=>b.x<-7,aim:b=>Math.atan2(-2.3-b.z,5.2-b.x),say:'Wait until the lane is all ice, then slip through the gap and under the snowman. You can slide right up to the cup!'}
 },
 {
  key:'cabins',no:4,name:'Breakout Cabins',par:4,y:.4,
  tee:[-8.6,0],cup:[10.7,-3.7],
  span:{x:1.2,z:0,w:27,r:19},
  path:[[-8.6,0],[0,0],[3.4,0],[9.6,0],[10.7,-3.7]],
  course:[
   {pts:[[-10.6,-4.9],[0,-4.9],[0,-3.7],[0,-2.1],[0,-.95],[0,.95],[0,1.95],[0,3.85],[0,4.9],[-10.6,4.9]],open:[2,4,6]},
   {pts:[[0,-3.7],[3.4,-4.8],[3.4,-3.2],[0,-2.1]],open:[1,3]},
   {pts:[[0,-.95],[3.4,-.95],[3.4,.95],[0,.95]],open:[1,3]},
   {pts:[[0,1.95],[3.4,3.05],[3.4,4.95],[0,3.85]],open:[1,3]},
   {pts:[[3.4,-5.2],[6.6,-6.2],[11.4,-6.2],[12.8,-4.8],[12.8,4],[11.4,5.4],[3.4,5.4],[3.4,4.95],[3.4,3.05],[3.4,.95],[3.4,-.95],[3.4,-3.2],[3.4,-4.8]],open:[7,9,11]}
  ],
  extra:[[...FENCE[0],...FENCE[1],.12]],
  ice:[[[-2.8,-4.9],[0,-4.9],[0,4.9],[-2.8,4.9]],...CABINS.map(c=>[[0,c.z-c.half],[3.4,c.out-c.half],[3.4,c.out+c.half],[0,c.z+c.half]]),[[3.4,-5.2],[6.6,-6.2],[8.2,-6.2],[8.2,-2.2],[3.4,-2.2]]],
  powder:[[[-10.6,-4.9],[-7.4,-4.9],[-8.2,-3.4],[-10.6,-2.9]],[[-10.6,4.9],[-7.6,4.9],[-8.4,3.6],[-10.6,3]],[[12.8,.6],[12.8,4],[11.4,5.4],[8,5.4],[9.4,3.9],[11.4,3.2]]],
  posts:[],slow:[],
  gates:CABINS.map((c,i)=>({x:.1,z:c.z,half:c.half,kind:'door',up:t=>doorShut(i,t)})),
  choose:b=>b.x<-5&&Math.abs(b.z)<1.2,
  through(b){return CABINS.reduce((m,c,i)=>Math.abs(c.z-b.z)<Math.abs(CABINS[m].z-b.z)?i:m,0)},
  ready(b){return b.x>0||lantern(b.t)===this.through(b)&&lantern(b.t+1.1)===this.through(b)},
  goal(b){
   if(b.x>8.2||b.z<-2.2&&b.x>3)return this.cup
   if(b.x>2.6)return [10.2,-.6]
   const c=CABINS[this.through(b)],tilt=(c.out-c.z)/3.4,at=c.out+(b.z-c.out)*(b.x<0?3.4/(3.4-b.x):0)
   if(b.x<0&&Math.abs(at-c.z)>c.half-.35)return [-3.6,c.z-tilt*3.6]
   return [5.2,c.out+tilt*1.8]
  },
  bold:{here:b=>b.x<-6,aim:b=>Math.atan2(CABINS[2].out-b.z,3.4-b.x),say:'Room 3 is the tightest fit, but its back door opens right by the cup. Wait for the lantern, then let it glide.'}
 },
 {
  key:'loops',no:5,name:'Loose Loops',par:4,y:.4,
  tee:[-9.4,-3.6],cup:[3,.3],
  span:{x:-1.2,z:-1,w:28,r:18},
  path:[[-9.4,-3.6],[0,-5.3],[5.8,-4],[7.4,0],[5,3.6],[1.4,3.4],[-.4,.6],[3,.3]],
  course:[{pts:[[-11.2,-6.3],...bends,[-11.2,bends.at(-1)[1]]]}],
  extra:inner.slice(1).map((p,i)=>[...inner[i],...p,.12,{kind:'cable'}]).concat([-1,1].map(k=>[HOP.x1,HOP.z+k*(HOP.half+.14),HOP.x2,HOP.z+k*(HOP.half+.14),.1,{kind:'kerb'}])),
  ice:[[[-1.4,-6.3],...bends,[-1.4,bends.at(-1)[1]]]],
  grass:[circle(COIL.x,COIL.z,2.1)],
  posts:[],slow:[],
  rise:(x,z)=>x>HOP.x1&&x<HOP.x2+.1&&Math.abs(z-HOP.z)<HOP.half+.05?Math.min(1,(x-HOP.x1)/(HOP.x2-HOP.x1))*HOP.high:0,
  jumps:[{x:HOP.x2,z:HOP.z,half:HOP.half,high:HOP.high,kick:.62,straight:.35}],
  tall:bends.map((p,i)=>[...(bends[i-1]||[HOP.x2,-6.3]),...p]), // a hard, crooked hop can't clear the outside of the run
  goal(b){
   const x=b.x-COIL.x,z=b.z-COIL.z,d=Math.hypot(x,z),a=(Math.atan2(x,-z)+Math.PI*2)%(Math.PI*2)
   if(d<2.8||a>COIL.end-Math.PI*2-.1&&b.z>-3.4&&b.x>-1.6)return this.cup
   if(b.x<1&&b.z<-1)return [b.x+13,b.z-(b.z>-4.6?2.4:0)] // straight ahead: the outside rail turns the ball
   const n=a+(a>2.4?1.1:.55);return [b.x+Math.cos(n)*(a>2.4?5.5:12),b.z+Math.sin(n)*(a>2.4?5.5:12)]
  },
  bold:{here:b=>b.x<-6,aim:b=>Math.atan2(HOP.z-b.z,HOP.x2-b.x),say:'See the little ramp? Hit it hard and you hop over the cable, straight into the middle of the coil.'}
 },
 {
  key:'snowball',no:6,name:'Snowball',par:4,y:.4,
  tee:SWEPT[0],cup:[11.4,1.8],
  span:{x:1.2,z:.4,w:28,r:19},
  path:[SWEPT[0],[-3,-.2],[2.5,-1.7],[5,2.1],[11.4,1.8]],
  course:[{pts:[[-11.6,-5],[3.2,-5],[4.5,-3.7],[4.6,-1.2],[5.58,1.47],[6.16,2.01],[7.2,-.6],[8.6,-1.6],[12.6,-1.6],[14,-.2],[14,5],[12.8,6.2],[6.6,6.2],[5,3.27],[4.42,2.73],[1.5,2.3],[.6,4.6],[-11.6,4.6]]}],
  powder:[[[-11.6,-5],[3.2,-5],[4.5,-3.7],[4.6,-1.2],[5.2,.4],[3.9,2.65],[1.5,2.3],[.6,4.6],[-11.6,4.6]]],deep:1.6,
  swept:[strip(SWEPT[0],SWEPT[1],WIDE),strip(SWEPT[1],SWEPT[2],WIDE),strip([HEATER.x,HEATER.z],SWEPT[2],WIDE)],
  grass:[circle(...SWEPT[0],1),circle(HEATER.x,HEATER.z,HEATER.r)],
  posts:[{x:-3.2,z:1.1,r:.55,kind:'logs'},{x:5.58,z:1.47,r:.13,kind:'gap'},{x:4.42,z:2.73,r:.13,kind:'gap'}],slow:[],
  snow:{stick:.095,melt:.42,warm:b=>near(b,HEATER)||b.x>6.2,sticky:b=>surface(DEFS[5],b)==='powder'},
  ready:b=>!near(b,HEATER)||b.r<.27,
  goal(b){
   if(b.x>5.4)return this.cup
   if(near(b,HEATER)||b.r<.4&&b.x>1.5&&b.z>-3&&b.z<1.6)return [6,3.2]
   if(b.x<-1.5&&b.z>-.4&&b.z<2.6&&b.x>-9)return [-2.4,-1.4]
   return b.x<-9?[-3,-1.2]:[HEATER.x,HEATER.z]
  },
  bold:{here:b=>b.x<-8,aim:b=>Math.atan2(SWEPT[1][1]-b.z,SWEPT[1][0]-b.x),say:'Follow the swept ice off the back rail. No snow on the ball, so it slips right through the gap.'}
 },
 {
  key:'mark',no:7,name:'Hit Your Mark',par:4,y:.4,
  tee:[-10,1.6],cup:[10.8,-1.6],
  span:{x:.6,z:0,w:28,r:18},
  path:[[-10,1.6],[MARK.x,MARK.z],[2.6,1.4],[7,1.9],[10.8,-1.6]],
  course:[
   {pts:[[-11.8,-3.6],[4,-3.6],[4,1],[4,2.8],[4,3.6],[-11.8,3.6]],open:[2]},
   {pts:[[4,1],[6.6,1],[6.6,2.8],[4,2.8]],open:[1,3],own:true},
   {pts:[[6.6,-3.4],[11.6,-3.4],[13,-2],[13,2.6],[11.8,3.8],[6.6,3.8],[6.6,2.8],[6.6,1]],open:[6]}
  ],
  ice:[[[-8.2,-3.6],[2.6,-3.6],[2.6,3.6],[-8.2,3.6]]],
  powder:[[[-11.8,-3.6],[-9.6,-3.6],[-10.2,-2.3],[-11.8,-1.9]],[[11.6,-3.4],[13,-2],[13,.4],[12.2,-.2],[11.9,-2.4]]],
  posts:[],slow:[],
  mark:MARK,cases:STONES,sheet:{x1:-7.7,x2:2.1,drag:1.4},
  doors:[{x:4.1,z:BRIDGE.z,half:BRIDGE.half}],
  goal(b){
   if(b.x>6.2)return this.cup
   if(!(b.open&1))return [MARK.x,MARK.z]
   if(b.x>3.9||b.z>1.3&&b.x>-1.5)return [8,1.9]
   return [2.9,1.9]
  },
  bold:{here:b=>b.x<-8.6&&!(b.open&1),aim:b=>Math.atan2(1.55-b.z,.6-b.x),say:'Hit the far stone hard. It slides onto the mark for you, and your ball ends up by the bridge.'}
 },
 {
  key:'thin',no:8,name:'Thin Ice',par:4,y:.4,
  tee:[-9.8,-1],cup:[9.8,-1.9],
  span:{x:.6,z:0,w:28,r:18},
  path:[[-9.8,-1],[-.75,-2.25],[5.4,-.9],[9.8,-1.9]],
  course:[{pts:[[-11.6,-3],[4.5,-3],[5.6,-4],[11.4,-4],[12.6,-2.8],[12.6,2.8],[11.4,4],[5.6,4],[4.5,3],[-11.6,3]]}],
  ice:[[[-4.5,-3],[4.5,-3],[4.5,3],[-4.5,3]]],
  powder:[...firm.map(tile),[[10.6,-4],[11.4,-4],[12.6,-2.8],[12.6,2.8],[11.4,4],[9.4,4],[10.4,2.2],[11.5,.6],[11.3,-2.4]]],
  flats:[[[-11.6,-3],[-4.5,-3],[-4.5,3],[-11.6,3]],[[4.5,-3],[5.6,-4],[11.4,-4],[12.6,-2.8],[12.6,2.8],[11.4,4],[5.6,4],[4.5,3]]],
  tiles:TILES,posts:[],slow:[],
  look:b=>b.x<4.4&&b.x>-4.4?[7.5,b.z*.3-.4]:null, // out on the lake, face the far shore
  goal(b){
   if(b.x>4.4)return this.cup
   // Across if there is room, or else to a snow island, or back to shore
   let best=null,room=-1;for(const p of [[6.4,-2.4],[6.4,-1.4],[6.4,-.5],[6.4,.5],[6.4,1.4],[-.75,-2.25],[-.75,2.25],[-5.4,-1],[-5.4,1]]){if(p[0]>6&&b.x<-4.4||Math.hypot(p[0]-b.x,p[1]-b.z)<1.2)continue;const w=holds(b,p)+(p[0]>6?.1:0);if(w>room+.05&&room<.35){room=w;best=p}}
   return best
  },
  bold:{here:b=>b.x<-5,aim:b=>Math.atan2(1.16-b.z,3.6-b.x),say:'One long glide, straight between the holes. Every tile holds you once.'}
 },
 {
  key:'feed',no:9,name:'Clean Feed',par:4,y:.4,
  tee:[-10,2.1],cup:[11.4,-1.6],
  span:{x:.6,z:0,w:28,r:19},
  path:[[-10,2.1],[4,2.1],[8.4,2.1],[11.4,-1.6]],
  course:[
   {pts:[[-11.8,-4.2],[7.6,-4.2],[7.6,1.3],[7.6,2.9],[7.6,4.2],[-11.8,4.2]],open:[2]},
   {pts:[[7.6,-3.8],[12.4,-3.8],[13.6,-2.6],[13.6,2.6],[12.4,3.8],[7.6,3.8],[7.6,2.9],[7.6,1.3]],open:[6]}
  ],
  powder:[[[-8.2,-4.2],[6.4,-4.2],[6.4,4.2],[-8.2,4.2]]],deep:3.6,
  swept:[strip([-8.2,2.1],[LAP.x1,2.1],LAP.half)],grass:[],
  slick(b){return b.x>-8.2&&b.x<6.4&&(b.x<LAP.x1&&Math.abs(b.z-2.1)<LAP.half||cleared(b.x,b.z,b.t))?ICE:b.x>-8.2&&b.x<6.4?this.deep:1},
  posts:[],slow:[],
  movers:[0,1].map(i=>({r:.68,kind:'machine',at:t=>lapAt(driven(t)-i*.95)})),
  ready(b){
   if(b.x>6.4||b.x<-8.2&&b.z<1)return true
   const [x,z]=this.goal(b),L=Math.hypot(x-b.x,z-b.z)
   for(let d=.4;d<L;d+=.4){const t=b.t+d/6,X=b.x+(x-b.x)*d/L,Z=b.z+(z-b.z)*d/L;for(const m of this.movers){const p=m.at(t);if(Math.hypot(p[0]-X,p[1]-Z)<1.1)return false}if(X>LAP.x1&&X<LAP.x2&&Math.abs(Z-2.1)<.7&&!cleared(X,Z,t))return false}
   return true
  },
  goal(b){
   if(b.x>7.4)return this.cup
   if(b.x>1.5&&b.z>.9)return [8.6,2.1]
   if(Math.abs(b.z-2.1)<.75)return [4.2,2.1]
   return [b.x+Math.min(4,Math.max(1.5,6.4-b.x)),2.1]
  },
  bold:{here:b=>b.x<-8.2,aim:0,say:'Tuck in close behind the machine. If the lane stays clear, one long glide goes right through the gap.'}
 },
 {
  key:'minus',no:10,name:'Mix-Minus',par:4,y:.4,
  tee:[-10.2,3.1],cup:[10.4,2.4],
  span:{x:.6,z:0,w:28,r:18},
  path:[[-10.2,3.1],[-5.4,-1.9],[4.4,-2],[10.4,2.4]],
  course:[
   {pts:[[-11.8,.6],[-9.2,.6],[-9.2,-2.8],[-7.8,-4.2],[2.2,-4.2],[2.2,-1],[-1.4,-1],[-3,.6],[2,.6],[2,1.4],[2,3.6],[2,4.4],[-11.8,4.4]],open:[4,9]},
   {pts:[[2,1.4],[3.6,1.4],[3.6,3.6],[2,3.6]],open:[1,3]},
   {pts:[[2.2,-4.2],[11.4,-4.2],[12.8,-2.8],[12.8,3],[11.4,4.4],[3.6,4.4],[3.6,3.6],[3.6,1.4],[3.6,.4],[2.2,-1]],open:[6,9]}
  ],
  ice:[[[-6,.6],[2,.6],[2,4.4],[-6,4.4]],[[2,1.4],[3.6,1.4],[3.6,3.6],[2,3.6]]],
  posts:[{x:8,z:-2.4,r:.5,kind:'crystal'}],slow:[],
  echo:{wait:1.5,more:1.13,off:1},knock:2,spray:['#ffffff','#bfefff','#4fb6ea'],
  land:b=>Math.hypot(b.x-POOL.x,b.z-POOL.z)>POOL.r,
  buttons:[{x:PAD.x,z:PAD.z,r:1.15,opens:[1]}],
  doors:[KNOCK],
  goal(b){
   if(b.x>3.4||b.x>2&&b.z<-1.2)return this.cup
   if(b.z<-.6&&b.x>-4.2||b.z<-.3&&pastPool(b,[4.4,-2])>.3)return [4.4,-2]
   if(b.open&1&&b.z>.75)return Math.abs((b.z-2.5)*4/(6-b.x))<.7?[6,2.5]:[-1,2.5]
   if(b.x>-4.4)return [-6.4,1.6]
   return Math.hypot(b.x+6,b.z+1.4)<1.2?[-6.6,-1]:[-6,-1.3]
  },
  bold:{here:b=>b.x<-6&&b.z>.8&&!(b.open&1),aim:b=>Math.atan2(2.05-b.z,2-b.x),say:'Knock on the frozen door, then get out of the way. Your echo knocks second, and the door opens.'}
 },
 {
  key:'ends',no:11,name:'Both Ends',par:3,y:.4,
  tee:[-10.4,.3],cup:[10.4,-3.8],
  span:{x:.2,z:0,w:28,r:18},
  path:[[-10.4,.3],[-5,.3],[3,-2.7],[10.4,-3.8]],
  course:[
   {pts:[[-12,-4.6],[-5,-4.6],...gaps(-5,[3,0,1,2].map(i=>SLIDES.mouths[i])),[-5,4.6],[-12,4.6]],open:[2,4,6,8]},
   {pts:[[11.6,-4.8],[13,-3.4],[13,3.4],[11.6,4.8],[3,4.8],...gaps(3,DOWN).reverse(),[3,-4.8]],open:[5,7,9,11],own:true}
  ],
  flats:[[[-12,-4.6],[-5,-4.6],[-5,4.6],[-12,4.6]],[[3,-4.8],[11.6,-4.8],[13,-3.4],[13,3.4],[11.6,4.8],[3,4.8]]],
  extra:[[3,-1.25,7.6,-1.25,.12,{kind:'divider'}],[3,1.65,7.6,1.65,.12,{kind:'divider'}],...DOWN.map(e=>[3,e.z-e.half,3,e.z+e.half,.05,{kind:'flap'}])],
  ice:[[[3,-4.8],[6.2,-4.8],[6.2,4.8],[3,4.8]]],
  posts:[],slow:[],slides:SLIDES,
  rise:x=>x<=SLIDES.from?SLIDES.top:x>=SLIDES.to?0:SLIDES.top*(SLIDES.to-x)/(SLIDES.to-SLIDES.from),
  goal(b){
   if(b.x<=SLIDES.from){const i=[0,1,2].find(i=>exitOf(this,i,b.mix)===0);return [SLIDES.from+.8,SLIDES.mouths[i].z]}
   if(b.z<-1.4||b.x>8.2)return this.cup
   return b.z<1.7?[9,b.z>.6?-.3:-.6]:[9.2,1.4]
  },
  bold:{here:b=>b.x<-6,aim:b=>Math.atan2(SLIDES.mouths[3].z-b.z,SLIDES.from-b.x),say:'The skinny one has no label. Somebody forgot. It’s steep and quick. About 80% gets you to the cup.'}
 },
 {
  key:'levels',no:12,name:'Levels',par:4,y:.4,
  tee:[-10,3],cup:[-7.4,-2.4],
  span:{x:-2.4,z:0,w:26,r:17},
  path:[[-10,3],[-.4,2.4],[-.6,-2.1],[-7.4,-2.4]],
  course:[{pts:[[-9.4,-4.2],[1.7,-4.2],[1.7,.4],[3.5,.4],[5.6,.4],[5.6,4.2],[3.5,4.2],[1.7,4.2],[-2.8,4.2],[-6,4.2],[-11.4,4.2],[-11.4,.4],[-9.4,.4],[-9.4,.3]],open:[12]}],
  decks:[[-11.4,.4,-6,4.2],[-6,.4,-2.8,4.2],[-2.8,.4,1.7,4.2],[1.7,.4,3.5,4.2],[3.5,.4,5.6,4.2],[-9.4,-4.2,1.7,.4]],
  extra:[[-9.4,.4,-2.6,.4,.12,{kind:'balcony'}]],
  rise:(x,z)=>z<METER.edge?METER.up:climb(x),
  ice:[zone(METER.start,METER.green),zone(METER.yellow,METER.red),[[-2.4,-2.8],[1.7,-2.8],[1.7,.4],[-2.4,.4]]],reach:()=>1,
  posts:[{x:-4.8,z:-3.2,r:.5,kind:'crystal'}],slow:[],
  land:b=>b.z<METER.edge||b.x<METER.red,spray:['#ff4d42','#ff9a8a','#ffffff'],
  goal(b){
   if(b.z<.2)return b.x>-4.6&&b.z<-2.5?[-5,-1.4]:this.cup
   return b.x>METER.green-.1?[-1.3,-1]:[-.5,2.6]
  },
  bold:{here:b=>b.x<-6&&b.z>METER.edge,aim:-.25,say:'Hit it up into the yellow at an angle. The slope turns the ball around and sends it out the side.'}
 },
 {
  key:'preview',no:13,name:'Preview',par:4,y:.4,
  tee:[-12.2,2.1],cup:[10.9,-3],
  span:{x:.2,z:0,w:29,r:19},
  path:[[-12.2,2.1],[-7,-2.7],[-4,-2.7],[3.4,-3.4],[10.9,-3]],
  course:[
   {pts:[[-13.6,.9],[-9.6,.9],[-9.6,-4.6],[-4,-4.6],...gaps(-4,LIFTS.mouths),[-4,4.6],[-13.6,4.6]],open:[4,6]},
   {pts:[[11.8,-4.8],[13.2,-3.4],[13.2,3.4],[11.8,4.8],[3.4,4.8],...gaps(3.4,UP).reverse(),[3.4,-4.8]],open:[5,7,9]}
  ],
  flats:[[[-13.6,.9],[-9.6,.9],[-9.6,-4.6],[-4,-4.6],[-4,4.6],[-13.6,4.6]],[[3.4,-4.8],[11.8,-4.8],[13.2,-3.4],[13.2,3.4],[11.8,4.8],[3.4,4.8]]],
  extra:[[3.4,.4,8.6,.4,.12,{kind:'fence'}],...UP.map(e=>[3.4,e.z-e.half,3.4,e.z+e.half,.05,{kind:'flap'}])],
  ice:[[[-7.4,-4.6],[-4,-4.6],[-4,-.6],[-7.4,-.6]]],
  powder:[[[-9.6,-4.6],[-8.4,-4.6],[-8.7,-3.4],[-9.6,-2.9]],[[11.9,1.2],[13.2,.8],[13.2,3.4],[11.8,4.8],[9.4,4.8],[10.6,3.4]]],
  posts:[{x:7.4,z:-3.1,r:.42,kind:'pine'}],slow:[],slides:LIFTS,
  gates:LIFTS.mouths.map((m,i)=>({x:-3.9,z:m.z,half:m.half,kind:'lift',up:t=>liftTurn(t).now===i&&liftTurn(t).into>.25?0:1})),
  rise:x=>x<=LIFTS.from?0:x>=LIFTS.to?LIFTS.low:LIFTS.low*(x-LIFTS.from)/(LIFTS.to-LIFTS.from),
  choose:b=>b.x<LIFTS.from&&b.x>-9&&Math.abs(b.z)<1.6,
  look:b=>b.x<-9&&b.z>.9?[-4,.9]:null, // from the tee, both lifts and the big screen
  lane:b=>b.z<-.4?0:1,
  ready(b){if(b.x>LIFTS.from||b.x<-9.4&&b.z<.9)return true;const L=liftTurn(b.t+Math.max(.3,(LIFTS.from-b.x)/5.6));return L.now===this.lane(b)&&L.into>.5&&L.left>.5},
  goal(b){
   if(b.x<=LIFTS.from){const m=LIFTS.mouths[this.lane(b)];return b.z<-.4&&b.z>-1.9&&b.x>-6?[-6.6,-2.9]:[LIFTS.from+.9,m.z]}
   if(b.z>.1&&b.x<8.9)return [9.9,1.5]
   if(b.x<6.6&&b.z<-2.5)return [8.6,-1.7]
   return this.cup
  },
  bold:{here:b=>b.x<-9&&b.z>.9,aim:b=>Math.atan2(LIFTS.mouths[1].z-b.z,LIFTS.from-b.x),say:'Hop on while the sign is blinking, right before it leaves. That chair goes all the way to the top station.'}
 },
 {
  key:'countdown',no:14,name:'Countdown',par:4,y:.4,
  tee:[-12.2,0],cup:[10.4,-1.9],
  span:{x:0,z:0,w:30,r:19},
  path:[[-12.2,0],[JUMP.x,0],[4,-.8],[10.4,-1.9]],
  course:[
   {pts:[[-13.6,-1.9],[-10.6,-1.9],[-9.2,-1],[-6.2,-1],[-5.2,-1],[-5.2,1],[-6.2,1],[-9.2,1],[-10.6,1.9],[-13.6,1.9]],open:[4]},
   {pts:[[-5.17,-4.2],[-3,-4.2],[1.5,-4.2],[4.5,-4.2],[6,-4.2],[12,-4.2],[13.4,-2.8],[13.4,2.8],[12,4.2],[6,4.2],[4.5,4.2],[1.5,4.2],[-3,4.2],[-5.17,4.2],[-5.17,1],[-5.17,-1]],open:[14]}
  ],
  decks:[[-13.6,-1.9,-10.6,1.9],[-9.2,-1,-6.2,1],[-6.2,-1,-5.2,1],...HILL.slice(1).map((p,i)=>[i?HILL[i][0]:-5.17,-4.2,Math.min(12,p[0]),4.2])],
  extra:[[-5.17,-1,-5.17,1,.05,{kind:'step',past:true}]],
  ice:[[[-9.2,-1],[-5.2,-1],[-5.2,1],[-9.2,1]]],
  powder:[[[-5.17,-4.2],[.9,-4.2],[1.4,0],[.9,4.2],[-5.17,4.2]]],reach:b=>b.x<-9.2?.8:1,
  posts:[{x:7.2,z:-1.5,r:.16,kind:'pole'},{x:8.6,z:.2,r:.16,kind:'pole'},{x:6.2,z:1.2,r:.16,kind:'pole'}],slow:[],
  rise:x=>x<=J.x+.02?profile(START,x):profile(HILL,x),deck:x=>x<=J.x+.02?profile(START,x):profile(HILL,x),
  jumps:[{x:J.x,z:0,half:1.1,high:J.lip,power:spring,tracks:.12}],thud:.72,
  ready(b){return b.x>J.x||Math.abs(toZero(b.t+1.08))<.5},
  goal(b){
   if(b.x<J.x)return Math.abs(b.z)>.8&&b.x<-10?[-11.2,0]:[4,-.6]
   if(b.x<2)return [8.6,-2.9]
   return around(this.posts,b,this.cup,.42)
  },
  bold:{here:b=>b.x<-11,aim:b=>Math.atan2(-1.2-b.z,3-b.x),say:'Let go when the clock says 1. You reach the ramp right at zero, and that’s the biggest jump there is.'}
 },
 {
  key:'contingency',no:15,name:'Contingency',par:5,y:.4,
  tee:[-11.4,3.4],cup:[10.6,1.4],
  span:{x:0,z:0,w:29,r:19},
  path:[[-11.4,3.4],[-2.6,4.1],[1.8,1.6],[7,2.4],[10.6,1.4]],
  course:[{pts:[[-13,-2.4],[-10.4,-5],[11.4,-5],[13,-3.4],[13,3.4],[11.4,5],[-13,5]]}],
  extra:[[-12.92,-2.24,-10.24,-4.92,.14,{kind:'panel',bounce:1}],...RIDGE.map((p,i)=>[...p,...RIDGE[(i+1)%6],.12,{kind:'ridge'}]),...BAFFLES.map(l=>[...l,.12,{kind:'fence'}])],
  ice:[[[-13,-2.4],[-10.4,-5],[6.6,-5],[6.6,-1.4],[5.2,-1.4],[-5.4,-1.4],[-13,-1.4]]],
  powder:[[[11.6,-5],[11.4,-5],[13,-3.4],[13,.2],[12.2,-.6],[11.9,-3.4],[9.4,-5]]],
  slick(b){return buried(b)?POWDER:on(this.powder,b)?POWDER:on(this.ice,b)?ICE:1},
  posts:[{x:.9,z:-3.2,r:.42,kind:'pine'}],slow:[],
  goal(b){
   if(b.x>5.9)return this.cup
   if(b.z<(b.x>-6.6?-1:-1.7))return [b.x<-1.6?.9:b.x<.2?3.4:8.4,-2.1]
   if(b.x<-3.2)return b.z<.6?[-9,3]:b.x<-5||b.z<3.5?[-2.2,4.1]:[-.4,b.z<3.8?3:2.6]
   if(b.x<1)return b.z<2.2?[3.4,1.4]:[.4,1.4]
   return [8,b.z>2?2.6:2]
  },
  bold:{here:b=>b.x<-8&&b.z>0&&!b.turn,aim:b=>Math.atan2(-3.4-b.z,-11.45-b.x),say:'The short way is still clear! Bank off the far corner and shoot through before the snow comes down.'}
 },
 {
  key:'again',no:16,name:'Say Again',par:4,y:.4,
  tee:[-9.6,.6],cup:[6.6,1],
  span:{x:-.8,z:0,w:24,r:17},
  path:[[-9.6,.6],[-4.6,-2.5],[-1,2.5],[2.8,-2.5],[6.6,1]],
  course:[{pts:[[-11.4,-3.2],[-10,-4.6],[8,-4.6],[9.4,-3.2],[9.4,3.2],[8,4.6],[-10,4.6],[-11.4,3.2]]}],
  ice:[[[-7.4,-4.6],[5,-4.6],[4.4,-3.6],[-6.6,-3.6]],[[-3.4,-.6],[.2,-1.1],[2.6,.2],[.4,1],[-2.8,.8]]],
  powder:[[[9.4,-3.2],[9.4,-.6],[8.7,-1.2],[8.2,-3],[6.4,-3.7],[6.2,-4.6],[8,-4.6]]],
  posts:[],slow:[],lid:.72,
  // Face the bells that are left, so the choice is the player’s
  look(b){const left=TUNE.orders[b.mix%3].slice(b.rung);return left.length>1?[0,1].map(i=>left.reduce((a,k)=>a+[BELLS[k].x,BELLS[k].z][i],0)/left.length):null},
  tune:TUNE,buttons:BELLS.map(p=>({...p,r:BELL,opens:[]})),
  goal(b){
   if(b.open&1||b.rung>2)return this.cup
   const o=TUNE.orders[b.mix%3],p=BELLS[o[b.rung]],n=BELLS[o[b.rung+1]]||{x:this.cup[0],z:this.cup[1]},L=Math.hypot(n.x-p.x,n.z-p.z)
   return [p.x+(n.x-p.x)/L*.6,p.z+(n.z-p.z)/L*.6]
  },
  bold:{here:b=>b.x<-8&&!b.rung&&b.mix%3===2,aim:()=>-.52,say:'One long bank shot can ring two bells.'}
 },
 {
  key:'aurora',no:17,name:'Aurora Chase',par:4,y:.4,
  tee:[-12.2,1.5],cup:[11.4,-2.5],
  span:{x:0,z:0,w:30,r:19},
  path:[[-12.2,1.5],[-4,.6],[3.2,0],[11.4,-2.5]],
  course:[{pts:[[-13.6,-3.2],[-12.2,-4.6],[12,-4.6],[13.4,-3.2],[13.4,3.2],[12,4.6],[-12.2,4.6],[-13.6,3.2]]}],
  extra:CUES.map(l=>[...l,.14,{kind:'truss'}]),
  ice:[],powder:[[[-9.4,-4.6],[8.4,-4.6],[8.4,4.6],[-9.4,4.6]]],
  slick(b){return on(this.powder,b)?lit(b.x,b.t)?ICE:2.4:1},drift(b){return on(this.powder,b)&&lit(b.x,b.t)?BAND.speed:0},carry:1.2,
  posts:[{x:-.4,z:-2,r:.34,kind:'light'},{x:-.2,z:2.7,r:.34,kind:'light'},{x:6.4,z:-1.1,r:.34,kind:'light'}],slow:[],
  ready(b){const k=(((on(this.powder,b)?b.x-BAND.speed*b.t:-9.4-BAND.speed*(b.t+.35)))%BAND.every+BAND.every)%BAND.every;return b.x>8.4||k>BAND.wide*.4&&k<BAND.wide*.95},
  goal(b){
   if(b.x<-4)return [-2.2,.65]
   return around(this.posts,b,b.x>3.2?this.cup:b.z>.4&&b.x>-1?[2.4,-.6]:[5.2,-.2],.62)
  },
  bold:{here:b=>b.x<-11,aim:b=>Math.atan2(.1-b.z,3.2-b.x),say:'Go just before a band of light reaches you, straight through both gaps. It can carry you the whole way.'}
 },
 {
  key:'keynote',no:18,name:'The Keynote',par:5,y:.4,
  tee:[-13.8,0],cup:[11.4,-2.5],
  span:{x:0,z:0,w:33,r:21},
  path:[[-13.8,0],[-4.4,0],[-1,3.4],[6.6,3.7],[11.4,-2.5]],
  course:[
   {own:true,pts:[[-15.2,-1.5],...chute.map(x=>[x,sway(x)-RUN.half]),...chute.slice().reverse().map(x=>[x,sway(x)+RUN.half]),[-15.2,1.5]],open:[11]},
   {pts:[[RUN.to,-1.6],[LIP.x,-1.6],[LIP.x,LIP.z2],[LIP.x,2.6],[LIP.x,4.8],[RUN.to,4.8],[RUN.to,1.5],[RUN.to,-1.5]],open:[1,3,6]},
   {pts:[[LIP.x,2.6],[6.6,2.6],[6.6,-4.6],[14,-4.6],[15.2,-3.4],[15.2,3.6],[14,4.8],[LIP.x,4.8]],open:[1,7]}
  ],
  extra:[[LIP.from,LIP.z2,LIP.x,LIP.z2,.1,{kind:'rail'}],[6.6,-4.6,6.6,2.6,.05,{kind:'monitor',past:true}]],
  ice:[[[-12.6,-3],[-4.4,-3],[-4.4,3],[-12.6,3]],[[7.6,-4.6],[14,-4.6],[15.2,-3.4],[15.2,3.6],[14,4.8],[7.6,4.8]]],
  grass:[circle(11.4,-2.5,1.6,20)],powder:[],reach:b=>b.x<-12.6?1:on([[[7.6,-4.6],[15.2,-4.6],[15.2,4.8],[7.6,4.8]]],b)?.5:1,
  posts:[{x:9.4,z:1.1,r:.4,kind:'lectern'}],slow:[],
  spray:['#ffffff','#5cffb0','#ff6fae','#5fd8ff','#ffd21f'],rise:venue,deck:venue,lost:b=>inCrowd(b.x,b.z),
  jumps:[{x:LIP.x,z:(LIP.z1+LIP.z2)/2,half:(LIP.z2-LIP.z1)/2,high:LIP.high,kick:.6}],tall:[[LIP.x,-4.6,14,-4.6],[14,-4.6,15.2,-3.4],[15.2,-3.4,15.2,3.6],[15.2,3.6,14,4.8],[14,4.8,LIP.x,4.8]],
  goal(b){
   if(b.x<RUN.to)return [-2.4,.2]
   if(b.x<LIP.x&&b.x>-3.6&&b.z<.55&&b.z>-1.3)return [9,-.7] // lined up with the jump
   if(b.x<LIP.x)return b.z<2.9||b.x<-1?[.2,3.7]:[8.4,3.7]
   if(b.x<7)return [9.6,3.3]
   return b.z>1.4&&b.x<9.8?[11,2.6]:this.cup
  },
  bold:{here:b=>b.x<RUN.from,aim:()=>0,say:'A firm, straight push. Ride the banks, hit the jump, and clear the whole crowd.'}
 }
]
const HOLES=DEFS.map(h=>solid(ground(h)))
return {REFLECTOR,CARD,CHECK,fader,CABINS,FENCE,lantern,doorShut,COIL,coil,HOP,HEATER,MARK,BRIDGE,TILES,LAP,ROUTE,lapAt,driven,laneHalf,POOL,PAD,KNOCK,SLIDES,labelOf,METER,LIFTS,LOAD,BLINK,liftTurn,JUMP,toZero,spring,SLIPS,RIDGE,BAFFLES,BELL,BELLS,TUNE,playing,BAND,CUES,lit,RUN,LIP,CROWD,STAGE,sway,CLOCK,FADE,HOLES,ICE,LINEUP,POWDER,ROUND,STONES,SWEPT,WIDE}}

/* ==================== WHITE-BALANCE/ALPINE: peaks, pines, cabins, ice and snow shared by the mountain holes ==================== */
FILES['white-balance/alpine']=parts=>{'use strict'
// Mountain scenery for White Balance: peaks, pines, cabins, snow, and the ice and powder on the greens.
const {T,std,matte,flat,texture,add,box,rod,ball,lay,group,many,plant,setSpot,calm,play,wobble,soft,inside}=parts.draw
const {rand,mix,shell,dome}=parts.outdoors
const {art}=parts.kit
const {within}=parts.physics

const facets=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,flatShading:true})
// A jagged peak: rock below, snow on top. far mixes it into the sky.
function peak(x,z,r,h,seed,{haze='#b9c6ee',far=0,line=.34,long=1}={}){
 const q=rand(seed),N=34,ridge=Array.from({length:N},(_,i)=>.72+.28*Math.abs(Math.sin(i*1.9+seed))+q(-.1,.12)),M=13,lean=[q(-.18,.18),q(-.18,.18)]
 const rows=Array.from({length:M+1},(_,j)=>{const k=j/M,w=(1-k)**.86;return Array.from({length:N+1},(_,i)=>{const a=i%N/N*Math.PI*2,b=ridge[i%N]*(1-k)+k,n=j&&j<M?q(-.035,.035):0;return [x+(Math.cos(a)*w*b*long+lean[0]*k+n)*r,k*h*(j<M?.9+.12*ridge[(i+j)%N]:1),z+(Math.sin(a)*w*b+lean[1]*k+n)*r]})})
 const snow=new T.Color('#ffffff'),blue=new T.Color('#c3d2f4'),rock=new T.Color('#6d7aa6'),dark=new T.Color('#56628f')
 add(shell(rows,(y,j,i)=>{const s=y/h+Math.sin(i*2.7+seed)*.09;return mix(s>line?(i*3+j)%4?snow:blue:(i+j*5)%5<2?snow:(i+j)%2?rock:dark,haze,far)}),facets(),0,0,0,far<.3)
}
// Snow as far as you can see, with soft drifts. hole leaves a round opening in the middle, for a lake.
function snowfield(color='#f4f7ff',shade='#cdd9f4',hole=0){
 const t=texture(512,512,(g,w)=>{g.fillStyle=color;g.fillRect(0,0,w,w);const q=rand(5)
  for(let i=0;i<14;i++){g.strokeStyle=shade;g.globalAlpha=q(.18,.42);g.lineWidth=q(5,16);g.lineCap='round';g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,i*w/14+Math.sin(x/w*6.283*(1+i%2)+i)*11);g.stroke()}
  g.globalAlpha=1;for(let i=0;i<2600;i++){g.fillStyle=i%3?'#ffffffcc':'#9fb4e455';g.fillRect(q(0,w),q(0,w),q(1,2.4),q(1,2.4))}})
 t.wrapS=t.wrapT=1000;t.repeat.set(75,75);lay(hole?new T.RingGeometry(hole,450,72):new T.PlaneGeometry(900,900),new T.MeshStandardMaterial({map:t,roughness:1}),0,0,0).receiveShadow=true
}
// Rounded heaps of snow: [x, z, width, height]
const heaps=list=>plant(new T.SphereGeometry(1,18,10),matte('#fff'),list.map(([x,z,w,h],i)=>[x,0,z,w,h,i%3?'#ffffff':'#eef3ff']))
// Snow pushed up along the outside of a hole's rails
function banks(h,seed=3,skip=()=>false,tint){
 const q=rand(seed),out=[]
 for(const {pts,open=[]} of h.course)pts.forEach((p,i)=>{if(open.includes(i))return
  const n=pts[(i+1)%pts.length],dx=n[0]-p[0],dz=n[1]-p[1],L=Math.hypot(dx,dz),c=pts.reduce((a,b)=>[a[0]+b[0]/pts.length,a[1]+b[1]/pts.length],[0,0]);let nx=dz/L,nz=-dx/L
  if((p[0]+dx/2-c[0])*nx+(p[1]+dz/2-c[1])*nz<0){nx=-nx;nz=-nz}
  for(let t=0;t<L;t+=q(.6,1)){const o=q(.62,.95),w=q(.8,1.25),x=p[0]+dx*t/L+nx*o,z=p[1]+dz*t/L+nz*o;const tall=q(.2,.36);if(!skip(x,z)&&!h.course.some(c=>within(c.pts,x,z)))out.push([x,z,w,tall])}})
 if(tint)plant(new T.SphereGeometry(1,18,10),matte('#fff'),out.map(([x,z,w,h],i)=>[x,0,z,w,h,tint[i%tint.length]]));else heaps(out)
}
// Pine trees with snow on every layer: [x, z, height]. Few draw calls, however many trees.
const NEEDLES=['#2f7263','#286456','#3a7f6b','#235a55']
function pines(list){
 const trunk=[],green=[],white=[]
 list.forEach(([x,z,h],i)=>{const r=h*.25,c=NEEDLES[i%4];trunk.push([x,h*.08,z,h*.035,h*.18])
  for(let k=0;k<4;k++){const w=r*(1-k*.21),y=h*(.24+k*.2),t=h*.3;green.push([x,y,z,w,t,c]);white.push([x,y+t*.17,z,w*.74,t*.72])}})
 plant(new T.CylinderGeometry(1,1.3,1,8),matte('#6b4632'),trunk);plant(new T.CylinderGeometry(0,1,1,9),new T.MeshStandardMaterial({roughness:1,flatShading:true}),green)
 return plant(new T.CylinderGeometry(0,1,1,9),new T.MeshStandardMaterial({roughness:1,flatShading:true}),white)
}
// One pine that can shake its snow off when tapped
function shakyPine(toy,x,z,h,lines){
 const g=group(x,0,z,0,()=>pines([[0,0,h]]))
 toy(x,h*.5,z,h*.24,fx=>{fx.rustle();if(lines)fx.say(fx.pick(lines),'happy');fx.burst(x,h*.7,z,22,2,['#ffffff','#dfeaff','#ffffff']);play(900,k=>{g.rotation.z=wobble(k,3)*.09})});return g
}
// A log cabin with lit windows and thick snow on the roof. It faces the side its door is on, at +z.
const LOGS=color=>texture(256,256,(g,w)=>{for(let i=0;i<8;i++){const y=i*32,k=g.createLinearGradient(0,y,0,y+32);k.addColorStop(0,'#0003');k.addColorStop(.35,'#fff3');k.addColorStop(1,'#0006');g.fillStyle=color;g.fillRect(0,y,w,32);g.fillStyle=k;g.fillRect(0,y,w,32)}})
function cabin(x,z,turn,w,d,h,{color='#9c5a37',lit='#ffc766',roof=1}={}){
 return group(x,0,z,turn,()=>{
  const wall=std('#fff',{map:LOGS(color),roughness:.9}),trim=std('#5d3424',{roughness:.8}),glass=flat(lit),snow=matte('#fff'),rise=w*.42*roof
  box(w,h,d,wall,0,h/2,0)
  const gable=new T.Shape([[-w/2,0],[w/2,0],[0,rise]].map(p=>new T.Vector2(...p)));for(const s of [-1,1]){const m=add(new T.ShapeGeometry(gable),std(color,{side:T.DoubleSide,roughness:.9}),0,h,s*(d/2-.01))}
  const L=Math.hypot(w/2,rise)+w*.1,tilt=Math.atan2(rise,w/2)
  for(const s of [-1,1]){const cx=s*Math.cos(tilt)*L/2,cy=h+rise-Math.sin(tilt)*L/2;box(L,.1,d+w*.2,trim,cx,cy+.04,0).rotation.z=-s*tilt;const m=box(L*1.01,.24,d+w*.24,snow,cx+s*Math.sin(tilt)*.16,cy+Math.cos(tilt)*.2,0);m.rotation.z=-s*tilt
   const edge=rod(.13,d+w*.24,snow,s*(Math.cos(tilt)*L+.05),h+rise-Math.sin(tilt)*L+.14,0);edge.rotation.x=Math.PI/2}
  const cap=rod(.17,d+w*.24,snow,0,h+rise+.24,0);cap.rotation.x=Math.PI/2
  const door=box(w*.18,h*.62,.08,trim,0,h*.31,d/2+.03);box(w*.12,h*.2,.02,glass,0,h*.45,d/2+.08,false)
  const n=w>4?2:1,panes=[];for(const s of [-1,1])for(let i=0;i<n;i++)panes.push([s*w*(n>1?.19+i*.16:.3),h*.52,d/2+.04])
  many(new T.BoxGeometry(w*.125,h*.36,.05),trim,panes);const lights=many(new T.BoxGeometry(w*.095,h*.28,.03),glass,panes.map(p=>[p[0],p[1],p[2]+.03]));lights.castShadow=false
  const up=box(w*.14,h*.34,.04,glass,0,h+rise*.34,d/2+.02,false)
  // Side windows, so the lodge glows from every angle
  const side=[-1,1].flatMap(s=>[-.25,.25].map(k=>[s*(w/2+.03),h*.52,k*d]));many(new T.BoxGeometry(.04,h*.34,d*.16),glass,side).castShadow=false
  const drip=[];for(const s of [-1,1])for(let i=0;i<9;i++)drip.push([s*(Math.cos(tilt)*L+.05),h+rise-Math.sin(tilt)*L-.06-(i*7%4)*.05,(i/8-.5)*(d+w*.18),.045,.28+(i*7%4)*.1]);plant(new T.CylinderGeometry(1,0,1,6),std('#dff3ff',{roughness:.1}),drip).castShadow=false
  box(w*.12,rise*.9,w*.12,std('#7b7f92',{roughness:1}),w*.24,h+rise*.75,-d*.22);box(w*.14,.12,w*.14,snow,w*.24,h+rise*1.22,-d*.22)
 })
}
/* ---------- the two winter surfaces ---------- */
const shape=pts=>new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1]))))
// Is this side out on the green, not along a rail?
const inner=(p,n,h)=>{const x=(p[0]+n[0])/2,z=(p[1]+n[1])/2;return !h.walls.some(([a,b,c,d])=>{const L=(c-a)**2+(d-b)**2||1,k=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/L));return Math.hypot(a+(c-a)*k-x,b+(d-b)*k-z)<.1})}
let glass,sparkle
function surfaces(h){
 glass||=texture(512,512,(g,w)=>{ // glossy ice: soft reflections, and the scratches skates leave
  const k=g.createLinearGradient(0,0,w,w);k.addColorStop(0,'#6fc3ee');k.addColorStop(.5,'#9bdaf6');k.addColorStop(1,'#6fc3ee');g.fillStyle=k;g.fillRect(0,0,w,w)
  for(const [x,b,a] of [[60,46,.4],[128,14,.4],[300,70,.34],[400,16,.4]]){g.fillStyle=`rgba(255,255,255,${a})`;for(const o of [-w,0,w]){g.beginPath();g.moveTo(x+o,w);g.lineTo(x+b+o,w);g.lineTo(x+b+w+o,0);g.lineTo(x+w+o,0);g.fill()}}
  const q=rand(9);g.lineCap='round';for(let i=0;i<34;i++){g.strokeStyle=i%3?'#ffffffcc':'#5fa9d488';g.lineWidth=q(.8,2.2);const x=q(0,w),y=q(0,w),l=q(30,130),a=q(-.5,.5);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y+a*40,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}})
 sparkle||=texture(512,512,(g,w)=>{g.fillStyle='#fbfcff';g.fillRect(0,0,w,w);const q=rand(21)
  for(let i=0;i<90;i++){const x=q(0,w),y=q(0,w),r=q(16,44),k=g.createRadialGradient(x-r*.2,y-r*.25,1,x,y,r);k.addColorStop(0,'#ffffff');k.addColorStop(.6,'#ffffff00');k.addColorStop(.85,'#a9bce844');k.addColorStop(1,'#a9bce800');g.fillStyle=k;g.fillRect(x-r,y-r,r*2,r*2)}
  for(let i=0;i<260;i++){const x=q(0,w),y=q(0,w),s=q(1.5,4);g.fillStyle=['#7f9be0','#c9a7ff','#6fc7ff'][i%3];g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s*.3,y-s*.3);g.lineTo(x+s,y);g.lineTo(x+s*.3,y+s*.3);g.lineTo(x,y+s);g.lineTo(x-s*.3,y+s*.3);g.lineTo(x-s,y);g.lineTo(x-s*.3,y-s*.3);g.fill()}})
 for(const t of [glass,sparkle])t.wrapS=t.wrapT=1000
 const Y=h.y,put=(pts,map,y,o,size)=>{const g=shape(pts),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/size,u.getY(i)/size);const m=new T.MeshStandardMaterial({map,...o});lay(g,m,0,Y+y,0).receiveShadow=true;return m}
 const sides=pts=>pts.map((p,i)=>[p,pts[(i+1)%pts.length]]).filter(([p,n])=>inner(p,n,h))
 const edge=(pts,mat)=>{for(const [p,n] of sides(pts)){const L=Math.hypot(n[0]-p[0],n[1]-p[1]),m=lay(new T.PlaneGeometry(L+.07,.07),mat,(p[0]+n[0])/2,Y+.008,(p[1]+n[1])/2);m.rotation.z=-Math.atan2(n[1]-p[1],n[0]-p[0])}}
 for(const pts of h.ice||[]){
  put(pts,glass,.005,{roughness:.07,metalness:.15},5);edge(pts,flat('#fff'))
 }
 let fade // a lane that blends from turf (0) to ice (1)
 if(h.fade){const m=put(h.fade,glass,.005,{roughness:.07,metalness:.15,transparent:true},5),line=flat('#fff',{transparent:true});edge(h.fade,line);fade=k=>{m.opacity=k;line.opacity=.35+k*.65}}
 const flatTop=[...(h.swept||[]).map(pts=>[pts,glass,.018,{roughness:.07,metalness:.15},5]),...(h.grass||[]).map(pts=>[pts,art().turf,.024,{roughness:1},7])]
 for(const a of flatTop){put(...a);if(a[1]!==glass)for(const [i,p] of a[0].entries()){const n=a[0][(i+1)%a[0].length],m=lay(new T.PlaneGeometry(Math.hypot(n[0]-p[0],n[1]-p[1])+.05,.07),flat('#fff'),(p[0]+n[0])/2,Y+.027,(p[1]+n[1])/2);m.rotation.z=-Math.atan2(n[1]-p[1],n[0]-p[0])}}
 const cleared=(x,z)=>[...(h.swept||[]),...(h.grass||[])].some(s=>within(s,x,z)) // no lumps of snow where the broom has been
 if(h.swept){const q=rand(17),rim=[];for(const pts of h.swept)for(const [p,n] of [[pts[0],pts[1]],[pts[3],pts[2]]]){const L=Math.hypot(n[0]-p[0],n[1]-p[1]);for(let t=0;t<L;t+=q(.17,.27)){const x=p[0]+(n[0]-p[0])*t/L,z=p[1]+(n[1]-p[1])*t/L,o=(x,z)=>h.swept.some(s=>s!==pts&&within(s,x,z))||h.grass.some(s=>within(s,x,z));if(!o(x,z)&&within(h.course[0].pts,x,z))rim.push([x,Y,z,q(.11,.18),q(.05,.08)])}}plant(new T.SphereGeometry(1,12,8),matte('#fff'),rim)}
 const lumps=[];for(const pts of h.powder||[]){
  put(pts,sparkle,.012,{roughness:1},4);const q=rand(31+pts.length)
  for(const [p,n] of sides(pts)){const L=Math.hypot(n[0]-p[0],n[1]-p[1]);for(let t=.1;t<L;t+=q(.17,.27)){const k=t/L;const x=p[0]+(n[0]-p[0])*k,z=p[1]+(n[1]-p[1])*k,s=[x,Y,z,q(.13,.22),q(.05,.09)];if(!cleared(x,z))lumps.push(s)}}
 }
 if(lumps.length)plant(new T.SphereGeometry(1,12,8),matte('#fff'),lumps)
 return fade
}
// Falling snow. Returns a function to call on every frame.
function snowfall(n,x,z,w,d,high=9,speed=1){
 const q=rand(77),list=Array.from({length:n},()=>[x+q(-w,w),q(0,high),z+q(-d,d),q(.016,.036),0]);list.forEach(s=>s[4]=s[3])
 const m=plant(new T.SphereGeometry(1,6,5),flat('#fff'),list);m.castShadow=m.receiveShadow=false;m.frustumCulled=false;m.raycast=()=>{}
 return t=>{if(calm.matches)return;list.forEach((s,i)=>{const y=((s[1]-t*speed*(.5+s[3]*9))%high+high)%high;setSpot(m,i,[s[0],0,s[2],s[3],s[4]],Math.sin(t*.7+i)*.35,y,Math.cos(t*.6+i*2)*.3)});m.instanceMatrix.needsUpdate=true}
}
// A chairlift that keeps moving, from a to b: [x, y, z]
function chairlift(a,b,n,towers){
 const steel=std('#4c5a86',{metalness:.3}),d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),flatL=Math.hypot(d.x,d.z),side=[-d.z/flatL*.9,d.x/flatL*.9]
 const wire=new T.CylinderGeometry(.025,.025,L,5);for(const s of [-1,1]){const m=add(wire,steel,(a[0]+b[0])/2+side[0]*s,(a[1]+b[1])/2,(a[2]+b[2])/2+side[1]*s,false);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())}
 const at=k=>[a[0]+d.x*k,a[1]+d.y*k,a[2]+d.z*k]
 for(let i=0;i<towers;i++){const p=at((i+.5)/towers);rod(.11,p[1]+.1,steel,p[0],p[1]/2,p[2],.18);const arm=box(.12,.12,2,steel,p[0],p[1]+.1,p[2]);arm.rotation.y=Math.atan2(side[0],side[1])}
 const C=['#e0457b','#ffc02e','#1f6fe6'],spots=Array.from({length:n*2},(_,i)=>C[i%3]),turn=Math.atan2(d.x,d.z),rodG=new T.BoxGeometry(.04,.8,.04).translate(0,-.4,0),seatG=new T.BoxGeometry(.95,.1,.42).translate(0,-.85,0),backG=new T.BoxGeometry(.95,.42,.08).translate(0,-.6,-.2);for(const g of [seatG,backG])g.rotateY(turn)
 const parts=[many(rodG,steel,spots.map(()=>[0,0,0])),many(seatG,std('#fff'),spots.map(c=>[0,0,0,c])),many(backG,std('#fff'),spots.map(c=>[0,0,0,c]))];for(const m of parts)m.frustumCulled=false
 return t=>{for(let i=0;i<n*2;i++){const s=i<n?1:-1,k=((i%n)/n+s*(calm.matches?0:t)*.012+9)%1,p=at(k);for(const m of parts)setSpot(m,i,[p[0]+side[0]*s,p[1],p[2]+side[1]*s,1,1])}for(const m of parts)m.instanceMatrix.needsUpdate=true}
}
// A snowman on the crew: headset, scarf, and a hat that comes off
function snowman(x,y,z,k,turn,scarf='#e0457b'){
 let hat;const g=group(x,y,z,turn,()=>{const w=matte('#fff'),coal=std('#1b2130',{roughness:.6})
  ball(.52,w,0,.42,0).scale.y=.92;ball(.38,w,0,1.08,0);ball(.29,w,0,1.6,0)
  const s=add(new T.CylinderGeometry(.27,.33,.16,20),std(scarf,{roughness:.9}),0,1.36,0),tail=box(.08,.42,.17,std(scarf,{roughness:.9}),.3,1.14,.16);tail.rotation.x=.18
  const nose=rod(0,.36,std('#ff7a1a'),.42,1.6,0,.065);nose.rotation.z=-Math.PI/2
  for(const s of [-1,1]){ball(.04,coal,.25,1.7,s*.11,false);const cup=rod(.12,.1,coal,0,1.62,s*.3);cup.rotation.x=Math.PI/2;const arm=rod(.025,.75,std('#6b4632'),.05,1.22,s*.6);arm.rotation.x=s*1.05}
  for(let i=0;i<3;i++)ball(.035,coal,.37-i*.0,1.2-i*.14,0,false)
  const band=add(new T.RingGeometry(.3,.35,24,1,0,Math.PI),flat('#1b2130',{side:T.DoubleSide}),0,1.64,0,false);band.rotation.y=Math.PI/2
  const mic=rod(.014,.3,coal,.18,1.5,.24);mic.rotation.set(.4,0,1.2)
  hat=group(0,1.86,0,0,()=>{rod(.33,.05,coal,0,0,0);rod(.21,.34,coal,0,.18,0,.2);rod(.215,.08,std('#ffc02e'),0,.07,0)})
 });g.scale.setScalar(k);return {group:g,hat}
}

// A raccoon. It rides whatever you put it on.
const raccoon=(x,y,z,k,turn)=>{const g=group(x,y,z,turn,()=>{const fur=matte('#8a92a6'),dark=matte('#2a3042'),pale=matte('#e9edf6')
 ball(.34,fur,0,.32,0).scale.set(1.15,.9,.9);ball(.27,fur,.3,.74,0);const mask=ball(.2,dark,.42,.77,0,false);mask.scale.set(.75,.5,1.25);const nose=ball(.13,pale,.52,.66,0,false);nose.scale.set(1.1,.7,.8);ball(.04,dark,.66,.69,0,false)
 for(const s of [-1,1]){ball(.09,dark,.24,1,s*.17,false);ball(.035,flat('#fff'),.57,.8,s*.1,false);ball(.09,dark,.38,.36,s*.24,false)}
 for(let i=0;i<5;i++)ball(.15-i*.012,i%2?dark:fur,-.42-i*.15,.36+i*.13,0,false)});g.scale.setScalar(k);return g}
// A wooden sled, about one meter long
const sled=(x,y,z,k,turn,color)=>{const g=group(x,y,z,turn,()=>{const wood=std('#a8683c',{roughness:.8}),steel=std(color)
 for(const s of [-.18,0,.18])box(1.3,.06,.15,wood,0,.26,s);for(const s of [-1,1]){box(1.3,.05,.05,steel,0,.05,s*.24);for(const x of [-.4,.4])box(.05,.2,.05,steel,x,.15,s*.24);const c=box(.3,.05,.05,steel,.74,.15,s*.24);c.rotation.z=.8}});g.scale.setScalar(k);return g}

/* ---------- inside the mountain ---------- */
const iceMap=()=>glass,snowMap=()=>sparkle
const DEEP=['#0d2459','#12306e','#0f2a66'],MID=['#1c4d97','#2459a6','#17448a'],LOW=['#2f7fc4','#3f97d6','#2a6fb6']
// The cave: walls that only show from the inside, a pale floor, icicles overhead, and daylight at the far end.
function cavern(seed,{x=1,rx=35,rz=25,high=14}={}){
 const q=rand(seed),N=46,M=12,rough=Array.from({length:M+1},()=>Array.from({length:N},()=>[q(-.13,.13),q(-.4,.4)]))
 const rows=rough.map((r,j)=>{const e=j/M*Math.PI/2,w=Math.cos(e)**.62;return Array.from({length:N+1},(_,i)=>{const [d,s]=r[i%N],a=(i%N+(j%2?.5:0)+s)/N*Math.PI*2,k=1+(j<M?d:0);return [x+Math.cos(a)*w*rx*k,j?Math.sin(e)*high*(1+r[(i+5)%N][0]*.8):-.2,Math.sin(a)*w*rz*k]})})
 // Paint every facet as if the daylight at the far end were shining on it. The far side comes first, so the near side can be left out.
 const raw=shell(rows,()=>({r:1,g:1,b:1})).attributes.position,faces=[],A=new T.Vector3(),B=new T.Vector3(),D=new T.Vector3(),sun=new T.Vector3(-.55,-.35,.75).normalize()
 for(let f=0;f<raw.count;f+=3){A.fromBufferAttribute(raw,f);B.fromBufferAttribute(raw,f+1).sub(A);D.fromBufferAttribute(raw,f+2).sub(A);const n=B.cross(D).normalize(),lit=Math.abs(n.dot(sun)),k=Math.max(0,Math.min(1,A.y/high)),c=mix(mix(LOW[f/3%3],MID[f/3%2],Math.min(1,k*2.2)),DEEP[f/3%3],Math.max(0,k*1.5-.5)).multiplyScalar(.5+lit*1.05);faces.push([A.z,f,c])}
 faces.sort((a,b)=>a[0]-b[0]);const pos=[],col=[];for(const [,f,c] of faces)for(let v=0;v<3;v++){pos.push(raw.getX(f+v),raw.getY(f+v),raw.getZ(f+v));col.push(c.r,c.g,c.b)}
 const skin=new T.BufferGeometry();skin.setAttribute('position',new T.Float32BufferAttribute(pos,3));skin.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const wall=add(skin,flat('#fff',{vertexColors:true,side:T.DoubleSide}),0,0,0,false),far=faces.findIndex(f=>f[0]>-rz*.35)*3;wall.raycast=()=>{};wall.frustumCulled=false
 wall.onBeforeRender=(a,b,cam)=>{const p=cam.position,out=Math.hypot((p.x-x)/rx,p.z/rz)>.86||p.y>high*.75;skin.setDrawRange(0,out?far:Infinity)} // seen from above, the roof and the near side are lifted off
 const t=texture(512,512,(g,w)=>{g.fillStyle='#6f9fdd';g.fillRect(0,0,w,w);const p=rand(seed+1);for(let i=0;i<60;i++){const a=p(0,w),b=p(0,w),r=p(30,90),s=g.createRadialGradient(a,b,2,a,b,r);s.addColorStop(0,i%2?'#9cc6f5aa':'#4676bfaa');s.addColorStop(1,'#6f9fdd00');g.fillStyle=s;g.fillRect(a-r,b-r,r*2,r*2)}for(let i=0;i<500;i++){g.fillStyle=i%2?'#d9eeffcc':'#3a68b066';g.fillRect(p(0,w),p(0,w),2,2)}})
 t.wrapS=t.wrapT=1000;t.repeat.set(7,7);const floor=lay(new T.CircleGeometry(1,64),new T.MeshStandardMaterial({map:t,roughness:.75}),x,0,0);floor.scale.set(rx*1.02,rz*1.02,1);floor.receiveShadow=true
 // Icicles along the far wall and overhead, and their partners growing up from the floor
 const down=[],up=[];for(let i=0;i<70;i++){const a=q(-2.7,.75),r=q(.62,.93),X=x+Math.cos(a)*rx*r,Z=Math.sin(a)*rz*r;if(X<-9&&Math.abs(Z)<11)continue;const top=high*Math.sqrt(1-r*r*.92),h=q(1.2,3.8);down.push([X,top-h/2+.5,Z,q(.16,.42),h,LOW[i%3]])}
 for(let i=0;i<40;i++){const a=q(0,6.283),r=q(.7,.95),h=q(.8,3);up.push([x+Math.cos(a)*rx*r,h/2,Math.sin(a)*rz*r,q(.3,.8),h,i%2?'#8fc4ee':'#6aa9e0'])}
 const ice=()=>new T.MeshStandardMaterial({roughness:.25,metalness:.05,flatShading:true,emissive:'#123a78',emissiveIntensity:.5});plant(new T.CylinderGeometry(1,.02,1,7),ice(),down).castShadow=false;plant(new T.CylinderGeometry(.04,1,1,7),ice(),up)
 // The way out, far ahead: daylight, and one snowy peak
 const p=rand(seed+3),arch=new T.Shape(Array.from({length:17},(_,i)=>{const a=i/16*Math.PI,k=p(.86,1.1);return new T.Vector2(Math.cos(a)*4.4*k,Math.sin(a)*6.2*k)})),view=texture(512,512,(g,w)=>{const k=g.createLinearGradient(0,0,0,w);k.addColorStop(0,'#6fb6f5');k.addColorStop(1,'#f3fbff');g.fillStyle=k;g.fillRect(0,0,w,w);g.fillStyle='#ffffff';g.beginPath();g.moveTo(0,430);g.lineTo(190,190);g.lineTo(300,330);g.lineTo(380,250);g.lineTo(w,420);g.lineTo(w,w);g.lineTo(0,w);g.fill();g.fillStyle='#a9c6ee';g.beginPath();g.moveTo(190,190);g.lineTo(300,330);g.lineTo(290,w);g.lineTo(210,w);g.fill()})
 const mouth=new T.ShapeGeometry(arch),uv=mouth.attributes.uv,at=mouth.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,at.getX(i)/10+.5,at.getY(i)/7)
 group(x+rx*.78,-.1,-6.5,-Math.PI/2+.2,()=>{add(mouth,flat('#fff',{map:view}),0,0,0,false);const m=add(new T.PlaneGeometry(22,18),flat('#7fcfff',{alphaMap:soft,transparent:true,opacity:.6,blending:2,depthWrite:false}),0,3,.3,false);m.raycast=()=>{};const l=lay(new T.PlaneGeometry(10,16),flat('#bfe6ff',{alphaMap:soft,transparent:true,opacity:.5,blending:2,depthWrite:false}),0,.16,5);l.raycast=()=>{}})
}
// Glowing crystals: [x, y, z, width, height, color, lean along x, lean along z]. One draw call for all of them.
function crystals(list){
 const rows=[[.78,0],[1,.12],[.86,.72],[.02,1]].map(([r,y])=>Array.from({length:7},(_,i)=>[Math.cos(i/6*Math.PI*2)*r,y,Math.sin(i/6*Math.PI*2)*r])),tint=[.66,1,.82,1.15,.74,.92]
 const m=new T.InstancedMesh(shell(rows,(y,j,i)=>{const v=tint[i]*(j===2?1.18:1);return {r:v,g:v,b:v}}),flat('#fff',{vertexColors:true}),list.length),d=new T.Group()
 list.forEach(([x,y,z,w,h,c,a=0,b=0],i)=>{d.position.set(x,y,z);d.scale.set(w,h,w);d.rotation.set(b,i*1.3,-a);d.updateMatrix();m.setMatrixAt(i,d.matrix);m.setColorAt(i,new T.Color(c))})
 m.castShadow=true;group(0,0,0,0,g=>g.add(m));return m
}
// A bunch of crystals growing from one spot
const bunch=(x,y,z,k,color,seed=3)=>{const q=rand(seed+Math.round(x*7+z*3+99));return [[x,y,z,.24*k,1.5*k,color],...Array.from({length:5},(_,i)=>{const a=i*1.257+q(-.3,.3),r=.24*k;return [x+Math.cos(a)*r,y,z+Math.sin(a)*r,q(.12,.18)*k,q(.6,1.05)*k,color,Math.cos(a)*q(.35,.6),Math.sin(a)*q(.35,.6)]})]}

/* ---------- the top of the mountain ---------- */
// The Summit at sunset: a snowy top, a sea of clouds below, and other peaks sticking out of it
function summit(seed,{x=0,r=33}={}){
 dome([[0,'#3a3f95'],[.36,'#8560b8'],[.62,'#e4809c'],[.82,'#ffac78'],[.95,'#ffdc9a'],[1,'#ffe9b8']],(g,w,H)=>{
  for(const [x,y,r,c] of [[1190,474,430,'#ffd08a'],[1190,474,190,'#fff0c0'],[1190,474,70,'#ffffff']]){const s=g.createRadialGradient(x,y,4,x,y,r);s.addColorStop(0,c+'ee');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)}
  const q=rand(seed);for(let i=0;i<34;i++){const x=q(0,w),y=q(270,462),r=q(60,190);g.save();g.translate(x,y);g.scale(1,q(.05,.1));const s=g.createRadialGradient(0,0,2,0,0,r),c=['#ffd9b0','#ff9fa6','#b983c9'][i%3];s.addColorStop(0,c+'cc');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(-r,-r,r*2,r*2);g.restore()}})
 const q=rand(seed+1)
 // The clouds: one soft sheet out to the horizon, with puffs on top of it
 const sheet=texture(1024,1024,(g,w)=>{const k=g.createRadialGradient(w/2,w/2,20,w/2,w/2,w/2);k.addColorStop(0,'#c49ad0');k.addColorStop(.4,'#f0b0b4');k.addColorStop(1,'#ffdfae');g.fillStyle=k;g.fillRect(0,0,w,w)
  for(let i=0;i<420;i++){const a=q(0,6.283),d=q(20,500),x=w/2+Math.cos(a)*d,y=w/2+Math.sin(a)*d,r=q(8,34),s=g.createRadialGradient(x,y,1,x,y,r),c=i%3?'#fff1e2':'#a884c6';s.addColorStop(0,c+'99');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)}})
 lay(new T.CircleGeometry(372,72),flat('#fff',{map:sheet}),0,-11,0)
 const puffs=[];for(let i=0;i<150;i++){const a=q(0,6.283),d=q(r+13,190),k=d/60;const X=x+Math.cos(a)*d,Z=Math.sin(a)*d;for(let j=0;j<3;j++)puffs.push([X+q(-5,5)*k,-11,Z+q(-4,4)*k,q(3,6.5)*k,q(1.4,3)*Math.min(2,k),['#fff0e4','#ffd3c2','#eec0d6','#ffe4c8'][i%4]])}
 const m=plant(new T.SphereGeometry(1,12,8),flat('#fff'),puffs);m.castShadow=m.receiveShadow=false;m.frustumCulled=false
 group(0,-13,0,0,()=>{for(const [a,b,c,d,k,f] of [[150,-74,42,40,3,.5],[205,20,60,54,7,.62],[128,66,38,36,5,.48],[92,-26,20,22,9,.34],[60,-128,46,44,4,.56],[-20,-130,46,38,6,.6],[30,118,44,38,11,.56],[-120,-60,50,40,2,.6]])peak(a,b,c,d,k,{far:f,haze:'#f2a29c',line:.24})})
 // The mountaintop: soft snow in the evening light, and rock below its edge
 const snow=texture(512,512,(g,w)=>{g.fillStyle='#fdf3f6';g.fillRect(0,0,w,w);for(let i=0;i<16;i++){g.strokeStyle='#d8c2e4';g.globalAlpha=q(.2,.5);g.lineWidth=q(5,15);g.lineCap='round';g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,i*w/16+Math.sin(x/w*6.283*(1+i%2)+i)*10);g.stroke()}g.globalAlpha=1;for(let i=0;i<1800;i++){g.fillStyle=i%3?'#ffffffcc':'#c49ad455';g.fillRect(q(0,w),q(0,w),q(1,2.4),q(1,2.4))}})
 snow.wrapS=snow.wrapT=1000;snow.repeat.set(9,9);lay(new T.CircleGeometry(r,64),new T.MeshStandardMaterial({map:snow,roughness:1}),x,0,0).receiveShadow=true
 const N=52,rows=[[1,-.05],[1.05,-1.2],[1.12,-4],[1.3,-9],[1.6,-14]].map(([k,y],j)=>Array.from({length:N+1},(_,i)=>{const a=i%N/N*6.283,w=j?1+.05*Math.sin(i%N*2.7+j*2+seed):1;return [x+Math.cos(a)*r*k*w,y,Math.sin(a)*r*k*w]}))
 add(shell(rows,(y,j,i)=>new T.Color(j<1?'#fbeef4':(i*3+j)%5<2?'#f0dbe8':(i+j)%2?'#8f7ba6':'#7a6896')),facets(),0,0,0,false)
 const rim=[];for(let i=0;i<60;i++){const a=i/60*6.283+q(-.05,.05),d=r-q(.4,2.4);rim.push([x+Math.cos(a)*d,Math.sin(a)*d,q(1.6,3.4),q(.4,1.15)])}
 plant(new T.SphereGeometry(1,16,10),matte('#fff'),rim.map(([x,z,w,h],i)=>[x,0,z,w,h,i%3?'#fff6f6':'#f2e2f0']))
}
// Snowy ground that rises and falls: height(x,z) gives how high it is.
function slope([x1,x2],[z1,z2],height,tints=['#fff6f4','#f6e8f2','#fdeee8']){
 const n=Math.round((x2-x1)/1.05),m=Math.round((z2-z1)/1.05),q=rand(41),rows=Array.from({length:m+1},(_,j)=>Array.from({length:n+1},(_,i)=>{const e=i&&j&&i<n&&j<m,x=x1+(x2-x1)*i/n+(e?q(-.22,.22):0),z=z1+(z2-z1)*j/m+(e?q(-.22,.22):0);return [x,height(x,z),z]}))
 const g=add(shell(rows,(y,j,i)=>new T.Color(tints[(i*3+j*2)%3])),facets());g.material.side=T.DoubleSide;return g
}

/* ---------- the Northern Lights ---------- */
// A clear night: stars, dark peaks, and curtains of light across the sky. Returns tick(t) and wave(), which makes them flare.
function northern(seed){
 dome([[0,'#040822'],[.4,'#0a1644'],[.72,'#163470'],[.92,'#245a86'],[1,'#3f9a9c']],(g,w,H)=>{const q=rand(seed);for(let i=0;i<620;i++){const y=q(0,H*.86);g.fillStyle=`rgba(${i%4?'235,244,255':'255,232,200'},${q(.25,.95)*(1-y/H*.7)})`;g.beginPath();g.arc(q(0,w),y,q(.5,1.7),0,7);g.fill()}
  for(const [x,y,r,c] of [[1000,480,420,'#58f0b4'],[1500,480,300,'#6f8cff']]){const s=g.createRadialGradient(x,y,4,x,y,r);s.addColorStop(0,c+'66');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)}
  g.fillStyle='#fdf6e3';g.beginPath();g.arc(700,250,26,0,7);g.fill();const m=g.createRadialGradient(700,250,20,700,250,110);m.addColorStop(0,'#fdf6e366');m.addColorStop(1,'#fdf6e300');g.fillStyle=m;g.fillRect(590,140,220,220)})
 snowfield('#93a8e0','#5068b4')
 for(const [a,b,c,d,k,f] of [[128,-58,42,27,3,.42],[170,10,60,31,7,.55],[122,52,40,25,5,.4],[64,-78,36,26,4,.34],[50,84,36,25,11,.34],[-30,-96,46,30,6,.4],[-90,30,50,32,2,.5]])peak(a,b,c,d,k,{far:f,haze:'#21457f',line:.3})
 const ribbons=[[96,-.95,.75,9,40,'#4dffb0','#8a6bff',.014,.95],[112,-.5,1.05,14,54,'#59f7d2','#ff6fc8',-.01,.8],[88,-1.5,-.1,16,46,'#6bffa0','#5c8dff',.018,.6]].map(([r,a1,a2,y1,y2,low,high,drift,base],n)=>{
  const q=rand(seed+n*5),ph=[q(0,6),q(0,6),q(0,6)],map=texture(1024,128,(g,w,H)=>{for(let x=0;x<w;x+=3){const u=x/w*6.2832,v=Math.max(.08,.5+.28*Math.sin(u*3+ph[0])+.2*Math.sin(u*11+ph[1])+.16*Math.sin(u*29+ph[2])),k=g.createLinearGradient(0,H,0,H*(1-.6-.4*v));k.addColorStop(0,low+'00');k.addColorStop(.1,low+'ff');k.addColorStop(.4,low+'99');k.addColorStop(.72,high+'55');k.addColorStop(1,high+'00');g.globalAlpha=Math.min(1,v);g.fillStyle=k;g.fillRect(x,0,3,H)}});map.wrapS=1000
  const g=new T.PlaneGeometry(1,1,72,1),p=g.attributes.position,fade=[];for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,up=p.getY(i)>0,e=Math.min(1,u/.28,(1-u)/.28),f=e*e*(3-2*e);fade.push(f,f,f);const a=a1+(a2-a1)*u,R=r+Math.sin(u*9+ph[0])*9+Math.sin(u*21+ph[1])*3;p.setXYZ(i,Math.cos(a)*R,up?y2+Math.sin(u*7+ph[2])*6:y1+Math.sin(u*8+ph[1])*3,Math.sin(a)*R)}g.setAttribute('color',new T.Float32BufferAttribute(fade,3)) // each curtain fades out at both ends
  const mat=flat('#fff',{map,vertexColors:true,transparent:true,opacity:base,blending:2,depthWrite:false,side:T.DoubleSide}),m=add(g,mat,0,0,0,false);m.raycast=()=>{};m.frustumCulled=false;return {map,mat,drift,base,n}})
 let flare=0
 return {tick(t){for(const r of ribbons){if(!calm.matches)r.map.offset.x=t*r.drift;r.mat.opacity=Math.min(1.7,r.base*(.8+(calm.matches?.2:.2*Math.sin(t*.5+r.n*2)))+flare*.8);r.mat.color.setScalar(1+flare*.7)}},wave(ms=2600){play(ms,k=>{flare=Math.sin(Math.PI*Math.min(1,k*1.02))})},glow(v){flare=v}}
}
// A small moving light on the floor, with its beam. Returns the head, to turn it.
function movingLight(x,y,z,color,k=1){
 const dark=std('#1b2130'),out={};out.group=group(x,y,z,0,()=>{rod(.32,.22,dark,0,.11,0);out.yoke=group(0,.2,0,0,()=>{for(const s of [-1,1])box(.1,.5,.08,dark,0,.25,s*.25);out.head=group(0,.42,0,0,()=>{rod(.17,.46,dark,0,.06,0,.2);out.lens=lay(new T.CircleGeometry(.15,20),flat(color),0,.3,0)
  out.beam=add(new T.CylinderGeometry(.75,.13,4.4,20,1,true),flat(color,{transparent:true,opacity:.16,blending:2,depthWrite:false,side:T.DoubleSide}),0,2.5,0,false);out.beam.raycast=()=>{}})})});out.group.scale.setScalar(k);return out
}
// An owl on headset. It keeps its earmuffs on top.
function owl(x,y,z,k,turn){const o={};o.group=group(x,y,z,turn,()=>{const fur=matte('#8a5f3c'),pale=matte('#e2c49a'),dark=std('#12161d');ball(.4,fur,0,.45,0).scale.set(.9,1.15,.95);ball(.3,pale,.13,.4,0,false).scale.set(.9,1.1,.9);o.eyes=[]
  for(const s of [-1,1]){const e=add(new T.CircleGeometry(.15,24),flat('#ffd23c'),.36,.66,s*.16,false),p=add(new T.CircleGeometry(.075,20),flat('#160c26'),.38,.66,s*.15,false);e.rotation.y=p.rotation.y=Math.PI/2;o.eyes.push(e,p);const w=ball(.26,fur,-.04,.4,s*.33);w.scale.set(.7,1.1,.35);const cup=rod(.12,.09,dark,.06,.62,s*.4);cup.rotation.x=Math.PI/2;ball(.17,matte('#e0457b'),-.03,.74,s*.42).scale.z=.6}
  ball(.06,std('#ff8a2a'),.4,.55,0,false).scale.y=1.4;for(const [r,c,d] of [[.42,'#12161d',.06],[.47,'#e0457b',-.03]]){const b=add(new T.RingGeometry(r,r+.06,24,1,0,Math.PI),flat(c,{side:T.DoubleSide}),d,.68,0,false);b.rotation.y=Math.PI/2}
 });o.group.scale.setScalar(k);return o}

// Joins the plain parts of a group that never move against each other into one mesh, so a busy scene stays quick to draw.
// Pictures, see-through parts, lights and repeated parts stay as they are.
function bake(g,roughness=.75){
 g.updateMatrixWorld(true);const home=g.matrixWorld.clone().invert(),pos=[],nor=[],col=[],used=[],p=new T.Vector3(),m4=new T.Matrix4();let shade=false
 g.traverse(m=>{const t=m.material;if(!m.isMesh||m.isInstancedMesh||!t.isMeshStandardMaterial||t.map||t.transparent||t.vertexColors)return
  used.push(m);shade||=m.castShadow;m4.multiplyMatrices(home,m.matrixWorld);const own=m.geometry.clone().applyMatrix4(m4),a=own.attributes,ix=own.index,flip=m4.determinant()<0,N=ix?ix.count:a.position.count
  for(let i=0;i<N;i++){const j=flip?i-i%3+2-i%3:i,k=ix?ix.getX(j):j;p.fromBufferAttribute(a.position,k);pos.push(p.x,p.y,p.z);p.fromBufferAttribute(a.normal,k);nor.push(p.x,p.y,p.z);col.push(t.color.r,t.color.g,t.color.b)}})
 for(const m of used){m.parent.remove(m);m.geometry.dispose();m.material.dispose()}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness:.05}));m.castShadow=m.receiveShadow=shade;g.add(m);return g
}
return {peak,snowfield,heaps,banks,pines,shakyPine,cabin,surfaces,snowfall,chairlift,snowman,raccoon,sled,cavern,crystals,bunch,iceMap,snowMap,summit,slope,northern,movingLight,owl,bake}}

/* ==================== WHITE-BALANCE/SCENES: what each hole looks like, its lights, and its hidden taps ==================== */
FILES['white-balance/scenes']=parts=>{'use strict'
// What each White Balance hole looks like, how it lights up, and its hidden taps.
const {T,calm,soft,std,matte,flat,texture,inside,add,box,rod,ball,lay,group,glow,cable,plant,play,wobble,setSpot}=parts.draw
const {slideAt,within}=parts.physics
const {loadArt:loadShared,art,duck,course,speaker,buildHole:build}=parts.kit
const {dome,bulbs,rand,mix,shell,truss,tower,hung}=parts.outdoors
const {peak,snowfield,heaps,banks,pines,shakyPine,cabin,surfaces,snowfall,chairlift,snowman,raccoon,sled,cavern,crystals,bunch,iceMap,snowMap,summit,slope,northern,movingLight,owl,bake}=parts['white-balance/alpine']
const {REFLECTOR,CARD,CHECK,fader,CABINS,FENCE,lantern,doorShut,COIL,coil,HOP,HEATER,MARK,BRIDGE,TILES,LAP,ROUTE,lapAt,driven,laneHalf,POOL,PAD,KNOCK,SLIDES,labelOf,METER,LIFTS,LOAD,BLINK,liftTurn,JUMP,toZero,spring,SLIPS,RIDGE,BAFFLES,BELL,BELLS,TUNE,playing,BAND,CUES,lit,RUN,LIP,CROWD,STAGE,sway}=parts['white-balance/holes']

const loadArt=loadShared
const LIGHTS={
 white:{sky:'#c9d3f3',key:['#ffdcb6',3.6,[-9,8.5,8]],rim:['#ffb0c4',.7],fill:['#cfdcff',.7],air:['#e4ecff','#b4c6f6',2.05]},
 nosignal:{sky:'#c9d6f6',key:['#ffe0bd',3.4,[-8,9.5,8]],rim:['#ffb0c4',.6],fill:['#cfdcff',.7],air:['#e4ecff','#b4c6f6',2]},
 crossfade:{sky:'#bfd6f8',key:['#ffeacb',3.5,[-7,11,8]],rim:['#ffc4cf',.5],fill:['#d6e2ff',.7],air:['#e8f0ff','#b4c6f6',2]},
 cabins:{sky:'#b9c8e4',key:['#e6ecff',2.7,[-6,12,7]],rim:['#ffcf9a',.5],fill:['#c9d8ff',.7],air:['#dfe8ff','#9fb2e0',2.15]},
 loops:{sky:'#b4c6e6',key:['#eef2ff',2.8,[-7,12,6]],rim:['#ffd3a4',.4],fill:['#c9d8ff',.7],air:['#e2eaff','#a3b6e4',2.15]},
 snowball:{sky:'#aebfe0',key:['#f1edff',2.7,[-6,12,8]],rim:['#ffb878',.6],fill:['#c9d8ff',.7],air:['#dfe7ff','#9db0de',2.15]},
 mark:{sky:'#9cc9f7',key:['#fff3da',3.1,[-6,13,8]],rim:['#bfe4ff',.6],fill:['#d6e8ff',.7],air:['#dcecff','#8fb8ee',1.75]},
 thin:{sky:'#9cc9f7',key:['#fff3da',3.1,[-5,13,8]],rim:['#bfe4ff',.6],fill:['#d6e8ff',.7],air:['#dcecff','#8fb8ee',1.75]},
 feed:{sky:'#9cc9f7',key:['#fff3da',3.1,[-7,13,8]],rim:['#bfe4ff',.6],fill:['#d6e8ff',.7],air:['#dcecff','#8fb8ee',1.75]},
 minus:{sky:'#0a1a44',key:['#d3ebff',2.3,[-6,13,8]],rim:['#ff9ad0',.5],fill:['#6fb4ff',.8],air:['#a9ceff','#2f58a8',1.6]},
 ends:{sky:'#0a1a44',key:['#d3ebff',2.3,[-7,13,7]],rim:['#b48bff',.6],fill:['#6fb4ff',.8],air:['#a9ceff','#2f58a8',1.6]},
 levels:{sky:'#0a1a44',key:['#d3ebff',2.3,[-6,13,8]],rim:['#5fe0c8',.5],fill:['#6fb4ff',.8],air:['#a9ceff','#2f58a8',1.6]},
 preview:{sky:'#ffc08e',key:['#ffc08a',3.5,[5,8.5,-9]],rim:['#ff8fa8',.7],fill:['#c9b8ff',.9],air:['#ffdfe0','#b093d8',1.95]},
 countdown:{sky:'#ffc08e',key:['#ffbd84',3.5,[4,9,-9]],rim:['#ff8fa8',.7],fill:['#c9b8ff',.9],air:['#ffdfe0','#b093d8',1.95]},
 contingency:{sky:'#ffc08e',key:['#ffb67c',3.6,[6,9,-7]],rim:['#ff8fa8',.7],fill:['#c9b8ff',.9],air:['#ffdcdf','#a98cd6',1.95]},
 again:{sky:'#0b1c4c',key:['#c4d6ff',1.7,[-6,13,7]],rim:['#4dffb0',1.3],fill:['#8f8cff',.55],air:['#7ea6f0','#1d3580',1.15]},
 aurora:{sky:'#0b1c4c',key:['#bcd8ff',1.55,[-5,13,7]],rim:['#4dffb0',1.5],fill:['#a07cff',.6],air:['#78a8ee','#1d3580',1.05]},
 keynote:{sky:'#0b1c4c',key:['#cdd8ff',1.75,[-6,13,8]],rim:['#4dffb0',1.3],fill:['#a07cff',.7],air:['#7ea6f0','#20388a',1.15]}
}
const CEDAR='#7d5140',CAVE=['#b9d6f7','#a3c6f0','#c9e2fb'],DUSK=['#fff4f2','#f4e4f0','#ffeae2'],NIGHT=['#e6eeff','#d2ddfb','#dcf2f6'],smooth=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)}

// Two friends from the Summit, who come back for the finale
const goat=(x,y,z,turn,k)=>{const dark=std('#1b2130');let nod;const g=group(x,y,z,turn,()=>{const w=matte('#fffaf2'),t=matte('#e6d3c0'),horn=std('#5b4a3a');const b=ball(.42,w,0,.36,0);b.scale.set(1.5,.85,.95);ball(.12,w,-.62,.5,0);for(const s of [-1,1]){const l=ball(.12,t,.45,.1,s*.26);l.scale.set(2,.7,.8);const k=ball(.12,t,-.35,.08,s*.3);k.scale.set(1.8,.7,.8)}
   nod=group(.62,.78,0,0,()=>{ball(.24,w,0,0,0).scale.set(1.15,1.05,.9);const m=ball(.15,t,.24,-.07,0);m.scale.set(1.2,.85,.9);const d=add(new T.CylinderGeometry(.07,0,.3,8),w,.2,-.3,0);for(const s of [-1,1]){for(let i=0;i<5;i++)rod(.055-i*.008,.13,horn,-.05-i*.075,.24+Math.sin(i*.55)*.17,s*(.1+i*.02)).rotation.z=.5+i*.35;const e=ball(.09,t,-.08,.06,s*.26);e.scale.set(.7,.5,1.5)}box(.06,.11,.4,dark,.23,.06,0,false)
   const c=add(new T.RingGeometry(.25,.3,24,1,0,Math.PI),flat('#1b2130',{side:T.DoubleSide}),-.02,.02,0,false);c.rotation.y=Math.PI/2})});g.scale.setScalar(k);return {g,nod}}
const sleeper=(x,y,z,turn)=>{const dark=std('#1b2130');let head;const g=group(x,y,z,turn,()=>{const fur=matte('#8a5a34'),pale=matte('#e2b98a'),hat=matte('#e0457b');const b=ball(.5,fur,.05,.42,.2);b.scale.set(.85,.8,1.35);for(const s of [-1,1])ball(.17,fur,-.32,.14,.25+s*.3)
   head=group(-.05,.62,-.62,0,()=>{ball(.38,fur,0,0,0);ball(.17,pale,-.3,-.08,0).scale.y=.8;ball(.06,dark,-.46,-.03,0,false);for(const s of [-1,1]){ball(.12,fur,0,.3,s*.27);box(.02,.03,.13,dark,-.345,.07,s*.15,false)}const h=ball(.37,hat,.05,.12,0);h.scale.set(1,.85,1);ball(.11,matte('#fff'),.08,.48,0);const r=rod(.37,.13,matte('#fff'),.05,.1,0);r.scale.set(1.02,1,1.02)});head.rotation.x=.35});return {g,head}}

// Extras at night: tap the sky and it flares
function sleepers(toy,sky,at){if(sky)toy(at[0],at[1],at[2],12,fx=>{fx.note(4);fx.note(6);sky.wave();fx.say('Ooh. Do that again.','happy')})}

// Tints everything on screen, the way a camera sees the wrong white. Returns a function that sets the color.
function cast(){
 const m=new T.MeshBasicMaterial({color:'#fff',toneMapped:false,side:T.BackSide,blending:4,premultipliedAlpha:true,transparent:true,depthTest:false,depthWrite:false})
 const s=add(new T.SphereGeometry(300,12,8),m,0,0,0,false);s.renderOrder=1000;s.raycast=()=>{};s.frustumCulled=false
 return c=>{m.color.copy(c);s.visible=c.r+c.g+c.b<2.99}
}
const ORANGE=new T.Color('#ffb766'),TRUE=new T.Color('#ffffff'),COOL=new T.Color('#dcecff')

// Morning over the Base Lodge: the sky, the snow, and the peaks all around
function valley(){
 dome([[0,'#5f82cf'],[.4,'#a9bdec'],[.66,'#f3c9d8'],[.84,'#ffd9b8'],[1,'#fff0d8']],(g,w,H)=>{for(const [x,y,r,c] of [[900,452,300,'#fff3d0'],[1000,470,150,'#ffffff']]){const s=g.createRadialGradient(x,y,4,x,y,r);s.addColorStop(0,c+'dd');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)}
  const q=rand(8);for(let i=0;i<26;i++){const x=q(0,w),y=q(300,440),r=q(40,130);g.save();g.translate(x,y);g.scale(1,.12);const s=g.createRadialGradient(0,0,2,0,0,r);s.addColorStop(0,'#ffffffaa');s.addColorStop(1,'#ffffff00');g.fillStyle=s;g.fillRect(-r,-r,r*2,r*2);g.restore()}})
 snowfield()
 for(const [x,z,r,t,s,o] of [[150,-62,46,34,3,{far:.4}],[190,6,62,50,7,{far:.5}],[150,70,46,31,5,{far:.42}],[112,-20,26,17,9,{far:.3}],[118,34,30,20,12,{far:.32}],[70,-110,46,32,4,{far:.44}],[0,-130,56,36,6,{far:.5}],[-80,-104,44,30,8,{far:.5}],[40,120,46,30,11,{far:.5}],[-150,20,56,34,2,{far:.5}]])peak(x,z,r,t,s,o)
}
// Pine Run: a soft gray sky, a deep forest, and snow that keeps coming down. clear is the ground to leave open: [x from, x to, z from, z to]
function forest(clear,seed,homes){ // homes: cabins the trees keep away from
 dome([[0,'#6f86b8'],[.45,'#a6b8da'],[.75,'#cfd9ee'],[1,'#e6ebf6']],(g,w,H)=>{const q=rand(seed);for(let i=0;i<60;i++){const x=q(0,w),y=q(60,420),r=q(90,260);g.save();g.translate(x,y);g.scale(1,.34);const s=g.createRadialGradient(0,0,2,0,0,r),c=i%3?'#ffffff':'#7f93c2';s.addColorStop(0,c+'3c');s.addColorStop(1,c+'00');g.fillStyle=s;g.fillRect(-r,-r,r*2,r*2);g.restore()}})
 snowfield('#eef2fb','#bfcbe6')
 for(const [x,z,r,t,k,far] of [[120,-70,46,30,3,.62],[150,20,56,40,7,.66],[70,-120,46,28,4,.62],[0,-130,56,32,6,.68],[90,60,40,24,9,.6],[-90,-90,44,26,8,.68],[30,120,46,26,11,.68]])peak(x,z,r,t,k,{far,haze:'#c6d2ea'})
 const q=rand(seed+4),[x1,x2,z1,z2]=clear,wood=[]
 for(let i=0;i<150;i++){const x=q(-30,52),z=q(-40,30),h=q(3.6,8.4);if(x>x1-h*.3&&x<x2+h*.3&&z>z1-h*.3&&z<z2+h*.3||z>0&&x<x2&&h>5.4&&z<24||x<-14&&Math.abs(z)<9||homes.some(([a,b])=>Math.hypot(x-a,z-b)<3.6+h*.25))continue;wood.push([x,z,h])}
 pines(wood)
}
// The Frozen Lake at noon: blue sky, a wide sheet of ice, and trees along the far shore
function lake(seed,huts=[]){
 dome([[0,'#2f7be0'],[.45,'#78b4f6'],[.8,'#cfe7ff'],[1,'#f2f9ff']],(g,w,H)=>{const q=rand(seed);for(let i=0;i<9;i++){const x=q(0,w),y=q(230,410);for(let k=0;k<7;k++){const r=q(26,62),a=x+q(-95,95),b=y+q(-10,12),s=g.createRadialGradient(a,b,2,a,b,r);s.addColorStop(0,'#ffffffcc');s.addColorStop(1,'#ffffff00');g.fillStyle=s;g.fillRect(a-r,b-r,r*2,r*2)}}})
 snowfield('#f7faff','#c9dcf6',39)
 for(const [x,z,r,t,k,far] of [[130,-60,46,38,3,.36],[176,16,60,52,7,.42],[140,78,46,32,5,.4],[70,-120,46,34,4,.42],[0,-140,56,40,6,.46],[-90,-104,44,30,8,.48],[40,126,46,28,11,.5]])peak(x,z,r,t,k,{far,haze:'#b4d4f8'})
 const ice=texture(1024,1024,(g,w)=>{const k=g.createRadialGradient(w/2,w/2,60,w/2,w/2,w/2);k.addColorStop(0,'#63b4e4');k.addColorStop(.75,'#86c9ee');k.addColorStop(1,'#d8eefb');g.fillStyle=k;g.fillRect(0,0,w,w);const q=rand(seed+2);g.lineCap='round'
  for(let i=0;i<170;i++){g.strokeStyle=i%4?'#ffffffbb':'#6bb4dd88';g.lineWidth=q(.7,2.4);const x=q(0,w),y=q(0,w),r=q(20,110),a=q(0,6.3);g.beginPath();g.arc(x,y,r,a,a+q(.4,1.7));g.stroke()}
  for(let i=0;i<26;i++){const x=q(0,w),y=q(0,w),r=q(20,60),s=g.createRadialGradient(x,y,2,x,y,r);s.addColorStop(0,'#ffffffcc');s.addColorStop(1,'#ffffff00');g.fillStyle=s;g.fillRect(x-r,y-r,r*2,r*2)}})
 lay(new T.CircleGeometry(40,72),std('#fff',{map:ice,roughness:.22,metalness:.05}),0,.012,0).receiveShadow=true
 const q=rand(seed+5),shore=[],wood=[];for(let i=0;i<54;i++){const a=i/54*Math.PI*2+q(-.04,.04),r=40+q(-1,1.6);shore.push([Math.cos(a)*r,Math.sin(a)*r,q(3.4,6),q(.7,1.5)])}heaps(shore)
 for(let i=0;i<120;i++){const a=q(0,6.283),r=q(44,70);wood.push([2+Math.cos(a)*r,Math.sin(a)*r,q(4.5,9.5)])}pines(wood)
 for(const [x,z,turn,c] of huts){cabin(x,z,turn,2.6,2.4,1.7,{color:c});heaps([[x+1.6,z+.6,.9,.35],[x-1.5,z-.5,1,.4]])}
}
const water=(x,z,w,d,y)=>{const m=lay(new T.PlaneGeometry(w,d),std('#1c6fb5',{roughness:.12,metalness:.2}),x,y,z);m.receiveShadow=true;return m}
const floes=(list,y)=>{const m=plant(new T.CylinderGeometry(1,.9,1,7),matte('#f3fbff'),list.map(([x,z,r])=>[x,y,z,r,.12]));return m}
// A handheld microphone, standing up
const mic=(x,y,z,k,turn,lamp)=>{const g=group(x,y,z,turn,()=>{rod(.17,1.05,std('#1f2634',{roughness:.4}),0,.52,0,.12);ball(.29,std('#aab4c8',{metalness:.6,roughness:.4}),0,1.26,0);rod(.295,.07,std('#1f6fe6'),0,1.2,0);if(lamp)ball(.055,lamp,-.17,.72,0,false)});g.scale.setScalar(k);return g}
// Printed boards: draws lines of text in the middle of a rounded card
const card=(w,H,bg,draw)=>texture(w,H,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,H);g.textAlign='center';draw(g,w,H)})
const words=(g,t,x,y,size,color='#fff',weight=800)=>{g.fillStyle=color;g.font=`${weight} ${size}px Inter,Arial,sans-serif`;g.fillText(t,x,y)}
const BARS=['#ffffff','#ffd21f','#19c8d8','#3fc35f','#d94fc0','#e8443a','#2a50d8']
// The bear on a snowy mountain: the picture on every screen here. at blends the colors of the sky and the snow.
const portrait=(sky,low,snow,say)=>texture(1024,580,(g,w,H)=>{const {bearArt}=art(),k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,sky);k.addColorStop(1,low);g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle=snow;g.beginPath();g.moveTo(0,400);g.lineTo(220,170);g.lineTo(400,360);g.lineTo(640,110);g.lineTo(w,420);g.lineTo(w,H);g.lineTo(0,H);g.fill();g.drawImage(bearArt,w/2-190,150,380,380*bearArt.height/bearArt.width)
 if(say){g.fillStyle='#1f6fe6';g.fillRect(0,H-86,w,86);g.fillStyle='#fff';g.font='800 54px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(say,w/2,H-24)}})
// Two wooden posts and a screen. Returns the picture.
function board(x,z,turn,w,y,map){
 let face;const H=w*.566;group(x,0,z,turn,()=>{for(const s of [-1,1]){box(.26,y+H/2+.35,.26,std('#6b4632',{roughness:.9}),s*w*.44,(y+H/2+.35)/2,-.27);box(.4,.14,.4,matte('#fff'),s*w*.44,y+H/2+.4,-.27)}box(w+.3,.2,.5,matte('#fff'),0,y+H/2+.2,0);box(w+.24,H+.24,.26,std('#141a26'),0,y,0);face=add(new T.PlaneGeometry(w,H),flat('#fff',{map}),0,y,.15,false)});return face
}

const DRAW={
 white(h,toy,out){
  const Y=h.y,{bearArt}=art(),steel=std('#c9d2e4',{metalness:.5,roughness:.35}),dark=std('#1b2130')
  valley()
  course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,3,(x,z)=>Math.abs(x-4.2)<.9&&z<.2&&z>-4.6)
  heaps([[-9,-9.6,5,.9],[1,-11,6,1.1],[11,-11.6,6,1.1],[26,8,6,1.2],[-20,-6,5,.8],[-19,7,4,.6],[7.6,2.4,2,.5],[15,13,6,.9],[2,12,6,.8],[-10,12,6,.7]])

  // The lodge, right past the green, with its lights on
  cabin(23.5,-2.2,-Math.PI/2,8.4,6.4,3)
  {const m=add(new T.PlaneGeometry(3.6,.8),flat('#fff',{map:texture(720,160,(g,w,H)=>{g.fillStyle='#5d3424';g.fillRect(0,0,w,H);g.fillStyle='#fff4df';g.font='800 92px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('BASE LODGE',w/2,113)})}),20.05,3.32,-2.2,false);m.rotation.y=-Math.PI/2}
  cabin(1.6,-14.5,.35,4,3.6,1.9,{color:'#8a4a34'});cabin(13.5,-15,-.35,3.8,3.4,1.8,{color:'#7a4a3a'})
  for(const [x,z] of [[19.6,-2.2],[1.6,-12],[13,-12.6]])glow(6,6,'#ffb257',x,.03,z,.55).raycast=()=>{}
  const puffs=[0,1,2,3].map(i=>{const m=ball(.3,matte('#fff',{transparent:true,opacity:.6}),21.9,7,-4.2,false);m.userData.i=i;return m})
  toy(20.6,2.2,-2.2,2.4,fx=>{fx.note(0);fx.note(2);fx.say(fx.pick(['Hot chocolate is on the way. Crew gets the big mugs.','The lodge is warm. The lodge is always warm.']),'happy')})
  bulbs([[-13.4,2.5,-2.4],[-7.4,2.8,-6.2],[-1,2.8,-6.2],[5.4,2.7,-5.6],[11.4,2.7,-6.2],[18.6,3,-6]]);for(const [x,z,t] of [[-13.4,-2.4,2.5],[-7.4,-6.2,2.8],[-1,-6.2,2.8],[5.4,-5.6,2.7],[11.4,-6.2,2.7]])rod(.05,t,std('#6b4632'),x,t/2,z,.07)
  const lift=chairlift([34,4,-30],[78,19,6],8,4)

  // Trees: a forest in the distance, and three close enough to shake
  const q=rand(15),wood=[];for(let i=0;i<46;i++){const a=q(0,1);wood.push(a<.5?[q(-26,40),q(-17,-34),q(3,7)]:[q(30,58),q(5,34)*(q()<.5?-1:1),q(4,8)])}for(let i=0;i<12;i++)wood.push([q(-26,24),q(14,24),q(3,5)]);for(const p of [[-20,-7,5],[-22,2.6,4.4],[-4,-10.4,4.6],[7.6,-11,5.2],[21,9.6,5]])wood.push(p);pines(wood)
  shakyPine(toy,-9.6,-7.8,4,['Poof! Snow on the cables. Again.','That tree was saving that snow.']);shakyPine(toy,8.9,4.4,3);shakyPine(toy,19.6,6.6,3.8,['Careful, it sheds.'])

  // The white card on the green, taped down at the corners
  group(CARD.x,Y,CARD.z,0,()=>{
   lay(new T.PlaneGeometry(2.3,2.3),flat('#8f9bb5'),0,.01,0);const face=lay(new T.PlaneGeometry(2.14,2.14),flat('#fff',{map:texture(512,512,(g,w)=>{g.fillStyle='#fff';g.fillRect(0,0,w,w);g.strokeStyle='#8794b4';g.lineWidth=7;g.beginPath();for(const [a,b] of [[70,1],[w-70,-1]])for(const [c,d] of [[70,1],[w-70,-1]]){g.moveTo(a+b*60,c);g.lineTo(a,c);g.lineTo(a,c+d*60)}g.moveTo(w/2-44,w/2);g.lineTo(w/2+44,w/2);g.moveTo(w/2,w/2-44);g.lineTo(w/2,w/2+44);g.stroke()})}),0,.016,0);face.rotation.z=-Math.PI/2
   for(const a of [-1,1])for(const b of [-1,1]){const m=lay(new T.PlaneGeometry(.5,.16),flat('#ffc02e'),a*1.08,.02,b*1.08);m.rotation.z=a*b*Math.PI/4}})
  const shine=glow(5,5,'#ffffff',CARD.x,Y+.03,CARD.z,0);shine.raycast=()=>{}

  // The big reflector across the corner: the bank shot
  {const [a,b]=REFLECTOR,L=Math.hypot(b[0]-a[0],b[1]-a[1]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,turn=-Math.atan2(b[1]-a[1],b[0]-a[0])
   const frame=group(cx+.1,Y,cz+.1,turn,()=>{box(L+.5,2.1,.08,std('#fff',{roughness:.5,emissive:'#fff',emissiveIntensity:.25}),0,1.24,0);for(const s of [-1,1]){rod(.05,2.5,dark,s*(L/2+.28),1.05,0);box(L+.6,.09,.13,std('#1f6fe6'),0,1.24+s*1.07,0)}
    for(const s of [-1,1]){rod(.03,1.5,dark,s*(L/2+.28),.3,.42).rotation.x=.62}})
   toy(cx,1.7,cz,1.2,fx=>{fx.blip();fx.say(fx.pick(['It’s a reflector. It bounces light, and it’s good with golf balls too.','Bounce card, bounce ball. Same idea.']),'happy');play(700,k=>{frame.rotation.z=wobble(k,3)*.05})})}

  // The camera on its tripod. Its little screen shows what it sees.
  const P0=h.posts[0],shot=c=>texture(320,200,(g,w,H)=>{g.fillStyle=c[0];g.fillRect(0,0,w,H);g.fillStyle=c[1];g.beginPath();g.moveTo(0,150);g.lineTo(80,60);g.lineTo(150,130);g.lineTo(230,40);g.lineTo(w,140);g.lineTo(w,H);g.lineTo(0,H);g.fill();g.drawImage(bearArt,100,56,130,130*bearArt.height/bearArt.width);g.fillStyle='#e0342b';g.beginPath();g.arc(28,28,10,0,7);g.fill()})
  const off=shot(['#f0a860','#ffd9a0']),right=shot(['#8fb6f2','#ffffff']),view=flat('#fff',{map:right})
  const rig=group(P0.x,Y,P0.z,0,()=>{for(let i=0;i<3;i++){const a=i*2.094+.5,m=rod(.035,1.45,dark,Math.cos(a)*.21,.68,Math.sin(a)*.21);m.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*-.3)}rod(.07,.3,steel,0,1.42,0)})
  const cam=group(P0.x,Y+1.75,P0.z,.62,()=>{box(.78,.42,.36,std('#2b3345',{roughness:.45}),0,0,0);const l=rod(.15,.34,dark,.52,.02,0,.17);l.rotation.z=-Math.PI/2;const g=rod(.13,.02,std('#3f7be0',{roughness:.05,metalness:.6}),.7,.02,0);g.rotation.z=-Math.PI/2;box(.34,.06,.1,dark,0,.33,0);for(const s of [-1,1])box(.05,.14,.08,dark,s*.15,.26,0)
   box(.05,.44,.68,dark,-.46,.2,-.34).rotation.y=0;const m=add(new T.PlaneGeometry(.62,.39),view,-.49,.2,-.34,false);m.rotation.y=-Math.PI/2;ball(.035,flat('#ff3b30'),-.41,.13,.12,false)})
  heaps([[P0.x,P0.z,.52,.1]]).position.y=Y
  toy(P0.x,Y+1.6,P0.z,.75,fx=>{fx.blip();fx.say(warm?'Way too orange. It needs to see something white first.':'Now that’s white. Nice picture!',warm?'watch':'happy');play(800,k=>{cam.rotation.y=.62+Math.sin(k*Math.PI*2)*.5})})

  // The snowman beside the cup
  const P1=h.posts[1],{group:man,hat}=snowman(P1.x,Y,P1.z,.98,-2.75);let tip=0
  toy(P1.x,Y+1.1,P1.z,.85,fx=>{fx.note(3);fx.say(fx.pick(['How do you do? That’s our head of cooling.','What a polite snowman.','He’s chilled. Get it?']),'happy');play(1300,k=>{const s=Math.sin(k*Math.PI);hat.position.set(s*.22,1.86+s*.55,s*.25);hat.rotation.z=-s*.6;man.rotation.z=s*.05})})

  // The gate: a striped barrier with a sign that agrees with the camera
  const G=h.doors[0],red=std('#e0342b',{roughness:.5});box(.4,1.25,.4,std('#2b3345'),G.x,Y+.5,G.z-G.half-.32);box(.46,.1,.46,std('#1f6fe6'),G.x,Y+1.17,G.z-G.half-.32);box(.3,.72,.3,std('#2b3345'),G.x,Y+.3,G.z+G.half+.26)
  const arm=group(G.x,Y+.42,G.z-G.half-.2,0,()=>{for(let i=0;i<8;i++)box(.13,.2,.38,i%2?std('#fff'):red,0,.02,.36+i*.38,true);for(let i=0;i<8;i++)box(.04,.3,.05,i%2?std('#fff'):red,0,-.22,.36+i*.38)})
  const lamp=flat('#ff4d42');ball(.13,lamp,G.x,Y+1.31,G.z-G.half-.32,false)
  // The big screen past the gate: the same camera picture, for everybody
  const sx=9.2,sz=-6.5,wall=flat('#fff',{map:right});for(const s of [-1,1]){box(.26,4.1,.26,std('#6b4632',{roughness:.9}),sx+s*2.2,2.05,sz-.25);box(.4,.14,.4,matte('#fff'),sx+s*2.2,4.14,sz-.25)}box(5.3,.2,.5,matte('#fff'),sx,4.06,sz);box(5,2.95,.26,std('#141a26'),sx,2.5,sz);add(new T.PlaneGeometry(4.7,2.66),wall,sx,2.5,sz+.15,false)
  const big=(bad)=>texture(1024,580,(g,w,H)=>{const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,bad?'#d98a45':'#4a86e8');k.addColorStop(1,bad?'#ffc27a':'#cfe2ff');g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle=bad?'#ffd9a0':'#fff';g.beginPath();g.moveTo(0,400);g.lineTo(220,170);g.lineTo(400,360);g.lineTo(640,110);g.lineTo(w,420);g.lineTo(w,H);g.lineTo(0,H);g.fill();g.drawImage(bearArt,w/2-190,150,380,380*bearArt.height/bearArt.width)
   ;(bad?['#d9a066','#c98d3c','#b0843a','#a8743a','#c06a38','#c05a2c','#6d5a4a']:['#ffffff','#ffd21f','#19c8d8','#3fc35f','#d94fc0','#e8443a','#2a50d8']).forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,H-62,w/7+1,62)})})
  const bad=big(true),good=big(false)
  toy(sx,2.5,sz,1.9,fx=>{fx.blip();fx.say('Hey, I look good up there!','happy');play(600,k=>{wall.color.setScalar(.75+.25*Math.abs(Math.cos(k*9)))})})
  duck(toy,-13.9,.5,-1.6,-.4,{cool:true});heaps([[-13.9,-1.6,.9,.55]])
  // Skis planted in the snow by the start
  heaps([[-9.2,6.9,1.1,.5]]);for(const [dz,c,lean] of [[-.46,'#e0457b',-.09],[-.22,'#e0457b',-.04],[.24,'#1f6fe6',.04],[.48,'#1f6fe6',.1]])group(-9.2,.2,6.9+dz,-Math.PI/2,g=>{g.rotation.order='YXZ';g.rotation.z=lean;const k=new T.Shape([[-.085,0],[.085,0],[.085,1.62],[.075,1.74],[.045,1.84],[0,1.9],[-.045,1.84],[-.075,1.74],[-.085,1.62]].map(q=>new T.Vector2(...q)));add(new T.ShapeGeometry(k),std(c,{side:T.DoubleSide}),0,0,.03);add(new T.ShapeGeometry(k),std('#c9d2e4',{side:T.DoubleSide}),0,0,0);box(.175,.2,.06,std('#fff'),0,1.1,.015)})

  // Everything is too orange until the camera has seen the card
  const tint=cast(),c=new T.Color();let warm=true,run=0
  const show=w=>{warm=w;view.map=w?off:right;wall.map=w?bad:good;lamp.color.set(w?'#ff4d42':'#3fe07a')}
  out.reset=()=>{run++;show(true);tint(ORANGE);arm.rotation.x=0;shine.material.opacity=0}
  out.home=()=>{show(false);tint(TRUE)}
  out.press=()=>{if(!warm)return;show(false);const mine=++run
   play(900,k=>{if(mine!==run)return;const a=Math.min(1,k/.35),b=Math.max(0,(k-.35)/.65);tint(c.copy(ORANGE).lerp(COOL,a*a*(3-2*a)).lerp(TRUE,b));shine.material.opacity=Math.sin(k*Math.PI)*.9})
   play(1100,k=>{if(mine!==run)return;const s=Math.min(1,k*1.25);arm.rotation.x=-1.32*(1-(1-s)**3)+wobble(k,2)*.06})}
  const snow=snowfall(110,2,0,24,13,9,.55)
  out.tick=t=>{snow(t);lift(t);puffs.forEach(m=>{const k=(t*.16+m.userData.i/4)%1;m.position.set(21.9+k*1.4,6.6+k*2.6,-4.2+k*.6);m.scale.setScalar(.5+k*1.7);m.material.opacity=(1-k)*.6})}
  out.reset();out.tick(0)
 },
 nosignal(h,toy,out){
  const Y=h.y,dark=std('#1b2130'),metal=std('#d5dbe8',{metalness:.6,roughness:.3})
  valley();course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,4,(x,z)=>z<1.5&&z>-1.3&&x<3.8)
  heaps([[-4,-9.4,6,1],[8,-9.6,6,1.1],[-17,1,4,.7],[15,6,5,.9],[3,9.4,6,.8],[-10,10,5,.7],[18,-2,5,.8]])
  // Packed snow between the lanes, where the cable runs
  box(13.4,.5,2.35,matte('#fff'),-5.1,.29,.1);heaps([[-11.6,.1,.9,.75]])

  // The dark screen. The cable leads from it back to the laptop.
  const none=texture(1024,580,(g,w,H)=>{g.fillStyle='#0a1130';g.fillRect(0,0,w,H);g.strokeStyle='#5f7fe0';g.lineWidth=8;g.strokeRect(w/2-255,H/2-80,510,160);g.fillStyle='#fff';g.font='800 84px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('No Signal',w/2,H/2+30)}),good=portrait('#4a86e8','#cfe2ff','#fff','We have a picture!')
  const face=board(-12.2,-3.1,Math.PI/2,5.6,2.95,none)
  const swim=add(new T.PlaneGeometry(.62,.5),flat('#fff',{transparent:true,map:texture(248,200,(g)=>{g.fillStyle='#ffd23c';g.beginPath();g.ellipse(105,130,85,52,0,0,7);g.fill();g.beginPath();g.arc(176,72,44,0,7);g.fill();g.beginPath();g.moveTo(30,120);g.lineTo(6,74);g.lineTo(66,96);g.fill();g.fillStyle='#ff8a2a';g.beginPath();g.moveTo(214,66);g.lineTo(246,80);g.lineTo(212,92);g.fill();g.fillStyle='#12161d';g.beginPath();g.arc(188,62,7,0,7);g.fill()})}),-12,1.75,-1,false);swim.rotation.y=Math.PI/2;swim.visible=false
  toy(-12,2.95,-3.1,2.4,fx=>{fx.quack();fx.say(fx.pick(['That’s not the signal. That’s a duck.','Technically, it’s a picture.']),'happy');swim.visible=true;play(2600,k=>{swim.position.z=-.75-k*4.7;swim.position.y=1.72+Math.abs(Math.sin(k*26))*.09;swim.visible=k<1})})

  // The cable, in three lengths. Each one lights up when its pad is checked.
  const wires=[[[-11.8,1.5,-1.3],[-11.3,.75,-.5],[-9.4,.6,.35],[-7.6,.6,-.1],[-6.75,.62,.1]],[[-5.65,.62,.1],[-4.2,.6,.4],[-3,.6,-.15],[-2.2,.7,.05],[-1.75,.8,.1]],[[.45,.62,.1],[1.5,.72,.15],[2.6,.62,-.05]]].map(p=>{let m;group(0,0,0,0,g=>{cable(p,'#39435f');m=g.children[0].material});return m})
  // Station 1, the input. Station 2, the plug. Station 3, the laptop.
  const tag=(t,on)=>texture(512,320,(g,w,H)=>{g.fillStyle=on?'#1f6fe6':'#222b45';g.fillRect(0,0,w,H);g.fillStyle='#fff';g.font='800 96px Inter,Arial,sans-serif';g.textAlign='center';g.fillText('INPUT',w/2,126);['1','2','3'].forEach((c,i)=>{const x=w/2+(i-1)*140;g.fillStyle=on&&!i?'#ffc02e':'#4a5677';g.beginPath();g.roundRect(x-54,176,108,96,20);g.fill();g.fillStyle=on&&!i?'#2b1c00':'#c9d2ea';g.font='800 64px Inter,Arial,sans-serif';g.fillText(c,x,247)})})
  const inputs=[tag('INPUT',false),tag('INPUT',true)],input=flat('#fff',{map:inputs[0]}),select=group(-6.2,.54,.1,-.95,()=>{box(1.75,1.2,.3,dark,0,.72,0);add(new T.PlaneGeometry(1.6,1),input,0,.72,.16,false);const back=add(new T.PlaneGeometry(1.6,1),input,0,.72,-.16,false);back.rotation.y=Math.PI;box(1.85,.12,.42,matte('#fff'),0,1.36,0)})
  const plug=group(-1.75,.84,.1,0,()=>{box(.62,.5,.62,dark,0,0,0);box(.5,.28,.46,metal,.5,0,0);const boot=rod(.1,.4,dark,-.45,-.08,0,.16);boot.rotation.z=Math.PI/2-.3}),socket=group(-.05,.54,.1,0,()=>{box(.7,.95,1.1,std('#4a5677',{roughness:.5}),.15,.42,0);box(.04,.36,.54,flat('#05070d'),-.21,.36,0,false);box(.8,.12,1.2,matte('#fff'),.15,.94,0)}),spark=glow(2,2,'#8fd0ff',-.3,1.1,.1,0);spark.raycast=()=>{}
  const desk=texture(1024,640,(g,w,H)=>{g.fillStyle='#0a0d16';g.fillRect(0,0,w,H);g.fillStyle='#39435f';g.beginPath();g.arc(w/2,H/2,46,0,7);g.fill()}),screen=flat('#fff',{map:desk})
  const laptop=group(10.6,.1,-1,-Math.PI/2+.12,()=>{box(3.5,.2,2.3,metal,0,.75,0);box(3.3,.03,1.2,dark,0,.86,-.35);box(1.1,.03,.6,std('#aab4c8'),0,.86,.68);for(let i=0;i<3;i++)box(3,.02,.05,std('#4a5677'),0,.885,-.62+i*.28,false)
   const lid=group(0,.85,-1.12,0,g=>{g.rotation.x=-.16;box(3.5,2.2,.12,metal,0,1.1,0);add(new T.PlaneGeometry(3.25,1.95),screen,0,1.1,.07,false)});box(3.7,.65,2.5,std('#8a5a3c',{roughness:.9}),0,.32,0)})
  toy(-6.2,1.2,.1,.85,fx=>{fx.blip();fx.say(fx.pick(['The cable’s in socket 1, so the screen goes on input 1.','Right screen, right input. Always look here first.']),'happy');play(600,k=>{select.rotation.z=wobble(k,3)*.08})})
  toy(-1,1,.1,.8,fx=>{fx.thump();fx.say(fx.pick(['Push it in all the way. Half in is all out.','Click. Best sound in show business.']),'happy');play(500,k=>{socket.rotation.z=wobble(k,3)*.07})})
  toy(10.4,1.7,-1,1.7,fx=>{for(let i=0;i<4;i++)setTimeout(()=>fx.blip(),i*110);fx.say(fx.pick(['Duplicate the display, not the problem.','Who left 42 tabs open?']),'happy');play(500,k=>{laptop.position.y=.1+Math.abs(Math.sin(k*9))*.09*(1-k)})})

  // Pads and doors. A door drops when its pad lights up.
  const icon=(n,on)=>texture(256,256,(g,w)=>{g.fillStyle=on?'#1f6fe6':'#25304f';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.strokeStyle=on?'#fff':'#93a3cc';g.lineWidth=11;g.beginPath();g.arc(128,128,112,0,7);g.stroke();g.lineCap=g.lineJoin='round';g.lineWidth=13;g.beginPath()
   if(n===0){g.moveTo(136,74);g.lineTo(186,74);g.lineTo(186,182);g.lineTo(136,182);g.moveTo(62,128);g.lineTo(146,128);g.moveTo(116,98);g.lineTo(146,128);g.lineTo(116,158)}
   else if(n===1){g.moveTo(92,92);g.lineTo(164,92);g.lineTo(164,126);g.quadraticCurveTo(164,158,128,158);g.quadraticCurveTo(92,158,92,126);g.closePath();g.moveTo(110,92);g.lineTo(110,64);g.moveTo(146,92);g.lineTo(146,64);g.moveTo(128,158);g.lineTo(128,196)}
   else{g.roundRect(76,82,104,72,9);g.moveTo(56,176);g.lineTo(200,176)}g.stroke()})
  const pads=CHECK.map((p,i)=>{const maps=[icon(i,false),icon(i,true)],m=flat('#fff',{map:maps[0],transparent:true}),d=lay(new T.PlaneGeometry(2.1,2.1),m,p.x,Y+.018,p.z),halo=glow(4.4,4.4,'#8fd0ff',p.x,Y+.03,p.z,0);out.floor.push(d);halo.raycast=()=>{};return on=>{m.map=maps[on?1:0];halo.material.opacity=on?.55:0}})
  const NAMES=['1  Input','2  Plug','3  Laptop'],doors=h.doors.map((d,i)=>{const w=d.half*2,map=texture(720,190,(g,W,H)=>{g.fillStyle='#1b2442';g.fillRect(0,0,W,H);for(let x=-H;x<W;x+=60){g.fillStyle='#26315a';g.beginPath();g.moveTo(x,H);g.lineTo(x+30,H);g.lineTo(x+30+H,0);g.lineTo(x+H,0);g.fill()}g.fillStyle='#fff';g.font='800 92px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(NAMES[i],W/2,128)})
   for(const s of [-1,1])box(.3,1.25,.3,std('#2b3345'),d.x,Y+.5,d.z+s*(d.half+.16));const lamps=[-1,1].map(s=>{const m=flat('#ff4d42');ball(.13,m,d.x,Y+1.22,d.z+s*(d.half+.16),false);return m})
   const g=group(d.x,Y,d.z,0,()=>{box(.16,.95,w,std('#1b2442'),0,.475,0);for(const s of [-1,1]){const f=add(new T.PlaneGeometry(w,.95),flat('#fff',{map}),s*.09,.475,0,false);f.rotation.y=s*Math.PI/2}box(.2,.08,w,std('#ffc02e'),0,.96,0)})
   return k=>{g.position.y=Y-1.12*k;g.visible=k<1;for(const m of lamps)m.color.set(k?'#3fe07a':'#ff4d42')}})

  cabin(17.5,-10,-.7,5.4,4.6,2.3,{color:'#8a4a34'});glow(6,6,'#ffb257',15.4,.03,-7.4,.5).raycast=()=>{};cabin(-3,-14,.1,4,3.4,1.9,{color:'#9c5a37'})
  const {group:man,hat}=snowman(12.6,.1,3.6,1,-2.9,'#1f6fe6');toy(12.6,1.2,3.6,.9,fx=>{fx.note(4);fx.say('Have you tried turning it off and on again?','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.5;man.rotation.z=Math.sin(k*Math.PI*2)*.07})})
  bulbs([[-13.5,3,-7],[-7,2.8,-7.4],[-.6,2.8,-7.4],[5.8,2.8,-7.4],[12.6,3,-7]]);for(const x of [-7,-.6,5.8])rod(.05,2.8,std('#6b4632'),x,1.4,-7.4,.07)
  const q=rand(27),wood=[];for(let i=0;i<40;i++)wood.push(q()<.55?[q(-28,30),q(-18,-34),q(3,7)]:[q(24,50),q(-14,30),q(4,8)]);for(let i=0;i<10;i++)wood.push([q(-24,20),q(13,22),q(3,5)]);for(const p of [[-17,-8,5],[-8.6,-10,4.2],[4,-11.4,5],[17,3,5],[-17.5,4,4.4]])wood.push(p);pines(wood);shakyPine(toy,10.6,-8,4,['Snow on the laptop is not covered.']);shakyPine(toy,-3.4,7.6,2.7)
  const lift=chairlift([30,4,-34],[74,18,0],8,4),snow=snowfall(110,-1,0,22,13,9,.55)

  let on=[0,0,0],run=0
  const show=()=>{input.map=inputs[on[0]];pads.forEach((f,i)=>f(on[i]));wires.forEach((m,i)=>m.color.set(on[i]?'#38a0ff':'#39435f'));screen.map=on[2]?good:desk;face.material.map=on[2]?good:none}
  out.reset=()=>{run++;on=[0,0,0];show();doors.forEach(f=>f(0));plug.position.x=-1.75;spark.material.opacity=0}
  out.home=()=>{on=[1,1,1];show();doors.forEach(f=>f(1));plug.position.x=-1.06}
  out.press=i=>{if(on[i])return;on[i]=1;show();const mine=run
   play(520,k=>{if(mine===run)doors[i](k*k*(3-2*k))})
   if(i===1)play(420,k=>{if(mine!==run)return;plug.position.x=-1.75+.69*Math.min(1,k*1.4)**2;spark.material.opacity=Math.sin(k*Math.PI)*.9})
   if(i===2)play(700,k=>{if(mine===run)face.material.color.setScalar(.35+.65*k)})}
  out.tick=t=>{snow(t);lift(t)}
  out.reset();out.tick(0)
 },
 crossfade(h,toy,out){
  const Y=h.y,dark=std('#1b2130')
  valley();course(h,0,out.edges,{rail:CEDAR});const lane=surfaces(h);banks(h,5)
  heaps([[-8,-9,6,1],[6,-9.8,6,1.1],[-17,-2,4.6,.8],[16,5,5,.8],[6,5.4,3.4,.6],[-3,9.6,6,.8],[19,-6,5,.9]])

  // The big screen blends two pictures, and the fader under it shows which way the lane is going
  const turn=-.72,bx=.6,bz=-7.4,A=portrait('#3f9a56','#bfe8b8','#4fae4a','Turf'),B=portrait('#4a86e8','#cfe2ff','#fff','Ice')
  const face=board(bx,bz,turn,6.2,4.1,A),over=face.parent.children.at(-1).clone();over.material=flat('#fff',{map:B,transparent:true});over.position.z+=.01;face.parent.add(over)
  let knob;const deck=group(bx-1.3,0,bz+1.6,turn,()=>{
   box(6.2,.9,1.1,dark,0,.45,-.1);const top=group(0,1.15,.15,0,g=>{g.rotation.x=.85;box(6.1,.16,1.7,std('#2b3345',{roughness:.45}),0,0,0);box(4.3,.05,.16,flat('#05070d'),0,.09,0,false)
    const word=(t,c,x)=>{const m=add(new T.PlaneGeometry(1.5,.5),flat('#fff',{map:texture(384,128,(g,w,H)=>{g.fillStyle=c;g.fillRect(0,0,w,H);g.fillStyle='#fff';g.font='800 84px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(t,w/2,95)})}),x,.1,.52,false);m.rotation.x=-Math.PI/2};word('TURF','#2f8a3c',-2.1);word('ICE','#2f86d8',2.1)
    for(let i=0;i<9;i++)box(.04,.03,i%4?.2:.34,flat('#8fa0c8'),-2+i*.5,.095,-.32,false)
    knob=group(0,.1,0,0,()=>{box(.5,.42,.95,std('#ffc02e',{roughness:.4}),0,.2,0);box(.07,.02,.95,flat('#fff'),0,.42,0,false)})})})
  toy(bx-1.3,1.2,bz+1.6,1.5,fx=>{fx.arpeggio?.();fx.note(1);setTimeout(()=>fx.note(3),160);fx.say(fx.pick(['Smooth hands. Never rush a fade.','A cut is instant. A fade takes its time.']),'happy')})
  toy(bx,4.1,bz,2,fx=>{fx.blip();fx.say(fx.pick(['I look good in both.','Halfway through, there are two of me.']),'happy')})

  // The snowman on the green, and two more by the lane who share one spot
  const P0=h.posts[0],mid=snowman(P0.x,Y,P0.z,.98,-2.9,'#1f6fe6');toy(P0.x,Y+1.1,P0.z,.85,fx=>{fx.note(3);fx.say(fx.pick(['He says he’ll fade away by spring.','Mind the gap, please.']),'happy');play(1200,k=>{const s=Math.sin(k*Math.PI);mid.hat.position.set(s*.22,1.86+s*.55,s*.25);mid.hat.rotation.z=-s*.6})})
  const pair=[snowman(-6.4,.1,6.4,1.05,-2.2,'#e0457b').group,snowman(-6.4,.1,6.4,1.05,-2.2,'#7fe3a8').group],blend=(g,k)=>{g.visible=k>.01;g.traverse(m=>{if(m.material){m.material.transparent=k<1;m.material.opacity=k}})};let who=0;blend(pair[1],0);pair[1].scale.set(1.2,.92,1.2)
  toy(-6.4,1.2,6.4,.95,fx=>{fx.note(0);setTimeout(()=>fx.note(2),260);fx.say(fx.pick(['And… dissolve!','One snowman fades into another. Classic.']),'happy');const from=pair[who],to=pair[who=1-who];play(1500,k=>{blend(from,1-k);blend(to,k)})})
  duck(toy,8.8,.55,3.6,-2.4,{cool:true});box(1.1,.12,.62,std('#e0457b'),8.8,.48,3.6);for(const s of [-1,1])box(1.4,.07,.08,std('#6b4632'),8.8,.32,3.6+s*.24)

  cabin(20.5,-1.6,-Math.PI/2,6.4,5.2,2.6);glow(6,6,'#ffb257',17.4,.03,-1.6,.5).raycast=()=>{};cabin(12.4,-14,-.4,4,3.4,1.9,{color:'#8a4a34'})
  bulbs([[5,2.8,-6.4],[10.6,2.8,-6.2],[16.4,3,-5]]);for(const [x,z,t] of [[5,-6.4,2.8],[10.6,-6.2,2.8],[16.4,-5,3]])rod(.05,t,std('#6b4632'),x,t/2,z,.07)
  const q=rand(39),wood=[];for(let i=0;i<42;i++)wood.push(q()<.5?[q(-28,36),q(-18,-34),q(3,7)]:[q(27,54),q(3,32)*(q()<.5?-1:1),q(4,8)]);for(let i=0;i<10;i++)wood.push([q(-24,22),q(13,22),q(3,5)]);for(const p of [[-15,-7.4,5],[-9.6,-10.6,4.4],[17.4,5.6,5],[-17.4,5,4.4]])wood.push(p);pines(wood);shakyPine(toy,-6.6,-5.4,3.6,['Fade to white.','Snow transition. Very retro.']);shakyPine(toy,14.6,3.4,3.2)
  const lift=chairlift([32,4,-32],[76,18,4],8,4),snow=snowfall(120,1,0,22,13,9,.6)
  out.tick=t=>{const k=fader(t);lane(k);over.material.opacity=k;knob.position.x=-2+k*4;snow(t);lift(t)}
  out.tick(0)
 },
 cabins(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130')
  forest([-14,15,-8.6,8],51,[[18.5,-9.6],[20,8]]);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,6,(x,z)=>x>-.9&&x<4.3)
  heaps([[-7,-9.6,6,1],[8,-10,6,1.1],[-17,3,4.6,.8],[17,1,4.6,.9],[4,9.6,6,.8],[-8,9.8,6,.8]])

  // Three cabins to roll through. The roof lifts away while the ball is inside.
  const show=(g,v)=>{if(g.visible!==v)g.traverse(o=>{o.visible=v})},COLORS=['#9c5a37','#8a4a34','#7a4a3a'],lids=[],logs=[],doors=[],lamps=[],panes=[]
  CABINS.forEach((c,i)=>{
   const L=Math.hypot(3.4,c.out-c.z),turn=-Math.atan2(c.out-c.z,3.4),w=c.half*2+.56,bark=std(COLORS[i],{roughness:.9}),wall=new T.Shape([[-w/2,1.75],[w/2,1.75],[0,2.85]].map(p=>new T.Vector2(...p)))
   group(1.7,Y,(c.z+c.out)/2,turn,()=>{
    logs.push(group(0,0,0,0,()=>{for(const s of [-1,1]){for(let k=0;k<6;k++){const m=rod(.16,L+.1,bark,0,.16+k*.29,s*(c.half+.2));m.rotation.z=Math.PI/2}box(.7,.5,.06,flat('#ffcf78'),0,1.02,s*(c.half+.36),false)
     for(const e of [-1,1])box(.22,1.8,.3,wood,e*L/2,.9,s*(c.half+.16))}}))
    lids.push(group(0,0,0,0,()=>{
     const rise=1.1,half=w/2+.3,S=Math.hypot(half,rise),tilt=Math.atan2(rise,w/2)
     for(const e of [-1,1]){const g=add(new T.ShapeGeometry(wall),std(COLORS[i],{side:T.DoubleSide,roughness:.9}),e*(L/2-.04),0,0);g.rotation.y=Math.PI/2;box(.24,.24,w+.1,wood,e*L/2,1.72,0)}
     for(const s of [-1,1]){const a=s*Math.cos(tilt)*S/2,b=2.95-Math.sin(tilt)*S/2;box(L+.7,.1,S,wood,0,b,a).rotation.x=s*tilt;box(L+.76,.24,S*1.02,snow,0,b+.17,a+s*.07).rotation.x=s*tilt;const e=rod(.13,L+.76,snow,0,2.95-Math.sin(tilt)*S+.1,s*Math.cos(tilt)*S);e.rotation.z=Math.PI/2}
     const top=rod(.16,L+.76,snow,0,3.14,0);top.rotation.z=Math.PI/2
     const sign=add(new T.PlaneGeometry(1.5,.5),flat('#fff',{map:card(480,160,'#1f3f9c',(g,W,H)=>{words(g,'Room '+(i+1),W/2,112,92)})}),-L/2-.17,1.86,0,false);sign.rotation.y=-Math.PI/2;box(.05,.6,1.6,snow,-L/2-.12,1.86,0,false)
    }))
    const door=group(-L/2+.1,0,0,0,()=>{box(.12,1.62,c.half*2,std('#c98a4e',{roughness:.8}),0,.81,0);for(const y of [.28,1.36])box(.15,.13,c.half*2,wood,0,y,0);const p=box(.14,.4,.44,flat('#ffcf78'),0,.86,0,false);panes.push(p.material);box(.2,.08,.1,std('#ffc02e'),-.05,.8,c.half*.72,false)});doors.push(door)
    const m=flat('#ff4d42');lamps.push(m);for(const s of [-1,1])ball(.12,m,-L/2-.1,1.92,s*(c.half+.12),false)
   })
   toy(-.2,1.4,c.z,1.05,fx=>{fx.thump();setTimeout(()=>fx.thump(),190);fx.say(fx.pick([['Room 1 is fine, thanks!','“Is this the snack room?”'],['Room 2 needs a slide remote. And cocoa.','“Occupied! We’re on slide four.”'],['Room 3 says hello, and is this mic on?','“Come in! Wait, not you, golf ball.”']][i]),'happy');play(1500,k=>{panes[i].color.set(k<1&&Math.floor(k*9)%2?'#fff6d8':'#ffcf78')})})
  })
  // The crew's one technician, on a wire. A door opens while the lantern hangs over it.
  const wire=4.15,X=-.75;for(const s of [-1,1]){rod(.09,wire+.2,wood,X,wire/2,s*5.7,.13);rod(.2,.12,snow,X,wire+.3,s*5.7)}
  const line=rod(.025,11.4,dark,X,wire,0);line.rotation.x=Math.PI/2
  const car=group(X,wire,0,0,()=>{rod(.09,.08,dark,0,.02,0).rotation.x=Math.PI/2;for(const s of [-1,1])box(.03,.5,.03,dark,0,-.25,s*.34)
   box(.72,.34,.86,std('#e0457b',{roughness:.5}),0,-.62,0);box(.78,.06,.92,std('#fff'),0,-.46,0);const d=duck(()=>{},0,-.72,0,Math.PI,{});d.scale.setScalar(.95)
   const set=rod(.05,.1,dark,-.19,-.2,.2,.05,false);set.rotation.x=Math.PI/2
   rod(.012,.24,dark,0,-.9,0);rod(.13,.26,flat('#fff0b8'),0,-1.12,0,.13,false);rod(.16,.06,dark,0,-.97,0)
   const g=add(new T.PlaneGeometry(2.2,2.2),flat('#ffd36b',{alphaMap:soft,transparent:true,opacity:.75,blending:2,depthWrite:false}),-.2,-1.12,0,false);g.rotation.y=-Math.PI/2;g.raycast=()=>{}})
  const pool=glow(3.4,2.6,'#ffd36b',-1.2,Y+.03,0,.55);pool.raycast=()=>{}

  // The fence that makes rooms 1 and 2 the long way round
  {const [a,b]=FENCE,L=b[0]-a[0];group((a[0]+b[0])/2,Y,a[1],0,()=>{for(const y of [.2,.52])box(L,.12,.09,wood,0,y,0);for(let i=0;i<=5;i++){box(.14,.76,.16,wood,-L/2+i*L/5,.38,0);const c=ball(.13,snow,-L/2+i*L/5,.78,0);c.scale.y=.6}box(L,.05,.14,snow,0,.6,0)})}
  // Which way to each room, and how far on foot
  group(-6.2,0,-9,.2,()=>{rod(.1,3.5,wood,0,1.75,0,.13);ball(.2,snow,0,3.5,0).scale.y=.6;['Room 1','Room 2','Room 3'].forEach((t,i)=>{const p=group(.1,3-i*.62,.12,[.16,-.1,.08][i],()=>{box(2.2,.5,.1,std(['#1f6fe6','#e0457b','#2f8a5a'][i]),.4,0,0);box(2.2,.06,.16,snow,.4,.27,0);add(new T.PlaneGeometry(2.1,.44),flat('#fff',{map:card(630,132,['#1f6fe6','#e0457b','#2f8a5a'][i],(g,W,H)=>{words(g,t+': 2 min walk',W/2,90,60)})}),.4,0,.06,false)});return p})})
  toy(-5.8,2.4,-8.9,1.1,fx=>{fx.rustle();fx.say(fx.pick(['Two minutes each way. Four if you stop for cocoa.','Walk it before you promise it.']),'happy')})
  const {group:man,hat}=snowman(14.6,.1,1.6,1,-2.8,'#ffc02e');toy(14.6,1.2,1.6,.9,fx=>{fx.note(1);fx.say('He’s covering all three rooms today. Slowly.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.5;man.rotation.z=Math.sin(k*Math.PI*2)*.07})})
  cabin(18.5,-9.6,-.8,5,4.4,2.3,{color:'#8a4a34'});glow(6,6,'#ffb257',16.4,.03,-7.2,.5).raycast=()=>{};cabin(20,8,-1.9,4.4,3.8,2.1);glow(5,5,'#ffb257',17.6,.03,7.4,.45).raycast=()=>{}
  bulbs([[4.4,2.7,-7.4],[9.4,2.6,-7.8],[14.6,2.8,-6.6]]);for(const [x,z] of [[4.4,-7.4],[9.4,-7.8],[14.6,-6.6]])rod(.05,2.7,wood,x,1.35,z,.07)
  shakyPine(toy,-10.4,-8.2,4.4,['Snow break! Everyone take five.']);shakyPine(toy,8.6,8.4,4)
  const snowing=snowfall(190,0,0,22,14,9,.85)
  out.tick=(t,b)=>{
   const p=lantern(t),z=CABINS[0].z-p*(CABINS[0].z-CABINS[1].z);car.position.z=z;pool.position.z=z;car.rotation.x=calm.matches?0:Math.sin(t*2.2)*.05
   CABINS.forEach((c,i)=>{const shut=doorShut(i,t);doors[i].position.y=-1.66*(1-shut);const away=!!b&&b.x>=3.2&&b.x<=8;show(logs[i],!away);const here=!!b&&Math.abs(b.z-(c.z+(c.out-c.z)*Math.max(0,Math.min(1,b.x/3.4))))<1.5;show(doors[i],!away&&shut>0&&!(here&&b.x>.2));lamps[i].color.set(shut>.35?'#ff4d42':'#3fe07a')
    show(lids[i],!away&&(!b||b.x<-.5||b.x>8||!here))})
   snowing(t)}
  out.tick(0)
 },
 loops(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130'),metal=std('#d5dbe8',{metalness:.65,roughness:.28})
  forest([-14,13.5,-9.4,8.6],63,[[18,-12],[19,6.6],[14,-9.6]]);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,8)
  heaps([[-7,-15.4,5.6,1],[12.8,-4.6,3.4,1.2],[13,3.6,3.6,1.1],[4,11.4,6,1],[-7,3.6,4.4,.8],[-15.4,-3,3.8,.8],[-6,10,6,.8]])

  // One long cable, coiled in loose loops. It is the rail of the whole run.
  const N=70,run=Array.from({length:N+1},(_,i)=>{const [x,z]=coil(COIL.end*i/N);return [x,Y+.17,z]}),yellow=std('#ffc02e',{roughness:.45})
  cable([[13.4,.3,-9.4],[11,.3,-8.4],[8,.35,-7.7],[5.4,.5,-7.1],[4,Y+.17,-6.5],...run],'',.23,yellow)
  const rings=[];for(let a=.35;a<COIL.end;a+=.62){const [x,z]=coil(a);rings.push([x,z,a])} // black bands, so the coil reads as a cable
  for(const [x,z,a] of rings){const m=add(new T.CylinderGeometry(.245,.245,.2,16),dark,x,Y+.17,z);m.rotation.set(0,-a,Math.PI/2)}
  // The plug on the loose end, and the socket it belongs to
  const [ex,ez]=coil(COIL.end),plug=group(ex,Y+.3,ez,-COIL.end,()=>{const a=rod(.4,.95,metal,.5,.06,0,.3);a.rotation.z=-Math.PI/2;const c=rod(.31,.04,dark,.99,.06,0);c.rotation.z=Math.PI/2;for(const [y,z] of [[.2,0],[-.06,-.13],[-.06,.13]]){const p=rod(.035,.2,std('#ffd36b',{metalness:.6}),1.08,y,z);p.rotation.z=Math.PI/2}box(.3,.12,.16,std('#1f6fe6'),.45,.46,0)})
  toy(ex,Y+.5,ez,.8,fx=>{fx.blip();fx.say(fx.pick(['Three pins. That’s an XLR.','The pins point the way the sound is going.']),'happy');play(700,k=>{plug.position.y=Y+.3+Math.abs(Math.sin(k*9))*.16*(1-k)})})
  // A stage box at the other end, half buried
  group(13.9,0,-9.6,-.6,()=>{box(2.2,1.5,1.2,dark,0,.7,0);box(2.3,.2,1.3,snow,0,1.5,0);for(let i=0;i<8;i++){const c=rod(.15,.05,metal,-.75+(i%4)*.5,.5+Math.floor(i/4)*.5,.61);c.rotation.x=Math.PI/2}})

  // The little ramp that hops over the cable
  {const L=HOP.x2-HOP.x1,m=lay(new T.PlaneGeometry(Math.hypot(L,HOP.high),HOP.half*2),std('#fff',{roughness:.5,map:texture(512,300,(g,w,H)=>{g.fillStyle='#e0457b';g.fillRect(0,0,w,H);g.strokeStyle='#fff';g.lineWidth=30;for(const k of [70,200,330]){g.beginPath();g.moveTo(k,60);g.lineTo(k+70,H/2);g.lineTo(k,H-60);g.stroke()}g.fillStyle='#ffc02e';g.fillRect(w-20,0,20,H)})}),(HOP.x1+HOP.x2)/2,Y+HOP.high/2+.008,HOP.z);m.rotation.set(-Math.PI/2,-Math.atan2(HOP.high,L),0,'XYZ');m.receiveShadow=true
   box(.1,HOP.high+.3,HOP.half*2,wood,HOP.x2-.05,Y+HOP.high/2-.17,HOP.z)
   for(const s of [-1,1]){const k=box(L+.1,.13,.2,snow,(HOP.x1+HOP.x2)/2,Y+HOP.high/2+.16,HOP.z+s*(HOP.half+.14));k.rotation.z=Math.atan2(HOP.high,L);const f=add(new T.ShapeGeometry(new T.Shape([[0,0],[L,0],[L,HOP.high+.12],[0,.12]].map(p=>new T.Vector2(...p)))),std('#b8c6e8',{side:T.DoubleSide}),HOP.x1,Y,HOP.z+s*(HOP.half+.04))}}
  // Sleds by the start, and somebody who borrowed one
  const parked=[sled(-8.6,.12,-8.1,1.15,.5,'#1f6fe6'),sled(-7.2,.12,-8.5,1.15,.2,'#e0457b')];group(-7.9,0,-9.6,.2,()=>{for(const s of [-1,1])rod(.08,2.3,wood,s*.95,1.15,0,.11);box(2.3,.75,.12,wood,0,1.95,0);box(2.4,.12,.3,snow,0,2.36,0);add(new T.PlaneGeometry(2.2,.66),flat('#fff',{map:card(660,198,'#7d4a30',g=>words(g,'Loose loops only',330,120,58,'#fff4df'))}),0,1.95,.07,false)})
  const rider=group(-13,.5,-8.9,0,()=>{sled(0,0,0,1.2,0,'#ffc02e');raccoon(-.1,.3,0,1,0);const s=add(new T.CylinderGeometry(.2,.26,.12,16),std('#e0342b'),.14,.88,0);return s});rider.visible=false
  toy(-7.9,1.3,-8.9,1.4,fx=>{fx.whirr();fx.say(fx.pick(['That raccoon does not have a sled permit.','He’s been at the cable trunk again.']),'happy');rider.visible=true;play(3600,k=>{rider.position.set(-13+k*30,.45+Math.abs(Math.sin(k*17))*.3*(1-k),-9.2+Math.sin(k*5)*.7);rider.rotation.z=Math.cos(k*17)*.12;rider.visible=k<1;if(k<1&&Math.random()<.3)fx.burst(rider.position.x-.6,.4,rider.position.z,2,1.4,['#ffffff'])})})
  for(const m of parked)toy(m.position.x,.5,m.position.z+.3,.45,fx=>{fx.rustle();play(700,k=>{m.position.x+=Math.sin(k*20)*.006*(1-k);m.rotation.z=wobble(k,2)*.12})})
  duck(toy,12.2,1.25,-4.4,-2.6,{cool:true})
  cabin(18,-12,-.9,5,4.4,2.3);glow(6,6,'#ffb257',15.8,.03,-9.6,.5).raycast=()=>{};cabin(19,6.6,-1.7,4.4,3.8,2.1,{color:'#8a4a34'});glow(5,5,'#ffb257',16.4,.03,6.4,.45).raycast=()=>{}
  bulbs([[-4,2.8,-8.2],[2,2.7,-9],[8,2.7,-9.4]]);for(const [x,z] of [[-4,-8.2],[2,-9],[8,-9.4]])rod(.05,2.75,wood,x,1.37,z,.07)
  shakyPine(toy,-11.4,-9,4.4,['Timber! No, wait. Just snow.']);shakyPine(toy,-5.2,3.6,3.4)
  const snowing=snowfall(190,0,0,22,14,9,.85);out.tick=t=>snowing(t);out.tick(0)
 },
 snowball(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130'),steel=std('#c9d2e4',{metalness:.55,roughness:.3})
  forest([-14,17.5,-8.4,9.4],77,[[20.5,-8],[20,10],[-9,-8]]);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,9,(x,z)=>x>4&&x<7.4&&z>-1&&z<5)
  heaps([[-8,-9.4,6,1],[9.4,-6,4.6,1],[-16.4,2,4,.8],[18.4,2,4,.9],[2.2,8.4,4.6,.9],[-7,8.6,6,.8]])

  // The heater. The turf under it stays warm, and melts whatever rolls over it.
  const warm=glow(HEATER.r*3,HEATER.r*3,'#ff8a3a',HEATER.x,Y+.034,HEATER.z,.6);warm.raycast=()=>{}
  {const m=lay(new T.RingGeometry(HEATER.r-.09,HEATER.r+.04,48),flat('#ff7a2a'),HEATER.x,Y+.032,HEATER.z)}
  const hx=5.9,hz=-3.1,coil=flat('#ff8a3a');group(hx,0,hz,.35,()=>{rod(.42,.7,steel,0,.45,0,.5);rod(.07,2.4,steel,0,1.9,0);const hood=group(0,3.1,0,0,g=>{g.rotation.z=.3;rod(.44,.5,coil,0,-.3,0,.36,false);rod(.46,.06,steel,0,-.58,0);rod(.12,.42,std('#c9452a'),0,.14,0,.86);rod(.86,.05,std('#c9452a'),0,-.08,0)})})
  const heat=glow(3,3,'#ff9a4a',hx-.4,2.9,hz,.6);heat.rotation.set(0,-Math.PI/2,0);heat.raycast=()=>{}
  toy(hx,2.6,hz,1,fx=>{fx.purr();fx.say(fx.pick(['Ahh. Toasty.','That’s the best seat on the mountain.']),'happy')})

  // The gap, with a sign to check your ball against
  const [,A,B]=h.posts;for(const p of [A,B]){rod(.17,2.3,wood,p.x,Y+1.1,p.z,.19);ball(.24,snow,p.x,Y+2.32,p.z).scale.y=.6}
  const span=Math.hypot(B.x-A.x,B.z-A.z),arch=group((A.x+B.x)/2,Y+1.95,(A.z+B.z)/2,-Math.atan2(B.z-A.z,B.x-A.x),()=>{box(span+.5,.6,.14,std('#1f3f9c'),0,.1,0);box(span+.6,.12,.3,snow,0,.46,0);for(const s of [-1,1]){const m=add(new T.PlaneGeometry(span+.3,.52),flat('#fff',{map:card(700,190,'#1f3f9c',g=>words(g,'Does it fit?',350,122,88))}),0,.1,s*.08,false);if(s<0)m.rotation.y=Math.PI}})
  toy(arch.position.x,Y+2,arch.position.z,.9,fx=>{fx.blip();fx.say(fx.pick(['Same rule as the overhead bins.','Small balls only. No exceptions. Okay, one duck.']),'happy');play(700,k=>{arch.rotation.z=wobble(k,3)*.06})})

  // The quote. A line lights up each time the ball picks up a little more.
  const LINES=['Extra cable','Rush delivery','Late finish','One more mic'],page=n=>texture(900,1000,(g,w,H)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,H);g.fillStyle='#1f3f9c';g.fillRect(0,0,w,170);g.textAlign='left';words(g,'The quote',60,118,92);LINES.forEach((t,i)=>{const on=i<n,y=300+i*132;words(g,on?t:'',60,y,72,'#1b2130',700);g.fillStyle=on?'#ff7a1a':'#dbe1ee';if(on){g.textAlign='right';words(g,'+ a little',w-60,y,60,'#d2560a',800);g.textAlign='left'}else g.fillRect(60,y-30,w-120,16)})
   g.fillStyle='#dbe1ee';g.fillRect(60,812,w-120,6);words(g,'Total',60,920,84,'#1b2130');g.fillStyle=['#3fae5a','#8fae3a','#e0a01f','#e8741a','#e0342b'][n];g.beginPath();g.roundRect(330,850,80+n*107,84,42);g.fill()})
  const pages=[0,1,2,3,4].map(page),sheet=flat('#fff',{map:pages[0]});let shown=0
  const quote=group(-.6,0,-7.5,-.42,()=>{for(const s of [-1,1])rod(.12,4.8,wood,s*1.75,2.4,-.2,.15);box(3.7,4.1,.16,wood,0,2.9,-.08);add(new T.PlaneGeometry(3.42,3.8),sheet,0,2.9,.02,false);box(3.9,.2,.5,snow,0,5.02,-.08)})
  toy(-.6,2.9,-7.4,1.9,fx=>{fx.blip();fx.say(fx.pick(['Read every line. Especially the small ones.','“A little” is not a number. Ask for the number.']),'happy')})

  // A stack of firewood in the way
  const P0=h.posts[0];group(P0.x,Y,P0.z,.5,()=>{const end=flat('#e2b27c');[[-.34,.17],[0,.17],[.34,.17],[-.17,.47],[.17,.47],[0,.77]].forEach(([z,y],i)=>{const m=rod(.17,.86,wood,0,y,z);m.rotation.z=Math.PI/2;for(const s of [-1,1]){const e=rod(.13,.02,end,s*.435,y,z,.13,false);e.rotation.z=Math.PI/2}});const c=ball(.32,snow,0,.92,0);c.scale.set(1.2,.35,.8)})
  toy(P0.x,Y+.5,P0.z,.6,fx=>{fx.thump();fx.say('Firewood. For the heater. Which is electric.','happy')})

  // A snowball at the top of a bank. It has places to be.
  const roller=group(-9,.95,-8.2,0,()=>{const b=ball(.42,snow,0,0,0);return b}),legs=group(-9,.5,-8.2,0,()=>{for(const s of [-1,1]){rod(.05,.55,std('#ff8a2a'),0,0,s*.16);box(.26,.06,.14,std('#ff8a2a'),.07,-.27,s*.16)}for(const s of [-1,1])ball(.05,dark,.4,.62,s*.13,false)});legs.visible=false
  toy(-9,1,-8.2,.7,fx=>{fx.whirr();fx.say(fx.pick(['Look at it go. Wait. Are those feet?','It grew legs. The budget did that once.']),'happy');play(4600,k=>{const g=Math.min(1,k/.5),x=-9+g*7.4+Math.max(0,k-.6)*26,z=-8.2+g*1.1-Math.max(0,k-.6)*7,s=.7+g*.7,run=k>.6;legs.visible=k>.52&&k<1;roller.visible=k<1;roller.scale.setScalar(s);const hop=run?Math.abs(Math.sin(k*70))*.2:0;roller.position.set(x,.1+.42*s+(legs.visible?.5:0)+hop,z);roller.rotation.z=run?0:-g*14;legs.position.set(x,.32+hop,z);legs.scale.setScalar(1.15);if(k===1){roller.visible=true;roller.scale.setScalar(1);roller.position.set(-9,.95,-8.2)}})})
  heaps([[-9,-8.2,1.6,.6]])
  const {group:man,hat}=snowman(15.6,.1,-1.6,1.05,-2.6,'#1f6fe6');toy(15.6,1.2,-1.6,.95,fx=>{fx.note(2);fx.say('He started out ball-sized, you know.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.5;man.rotation.z=Math.sin(k*Math.PI*2)*.07})})
  cabin(20.5,-8,-.9,5,4.4,2.3);glow(6,6,'#ffb257',18.2,.03,-6,.5).raycast=()=>{};cabin(20,10,-2,4.4,3.8,2.1,{color:'#8a4a34'})
  bulbs([[4.4,2.8,-7.4],[9.6,2.7,-4.6],[14.4,2.8,-4.2]]);for(const [x,z] of [[4.4,-7.4],[9.6,-4.6],[14.4,-4.2]])rod(.05,2.75,wood,x,1.37,z,.07)
  shakyPine(toy,-12.6,-7.6,4.6,['More snow. Exactly what we needed.']);shakyPine(toy,10,8.8,3.8)
  const snowing=snowfall(190,1,0,22,14,9,.85)
  out.tick=(t,b)=>{const n=b?.r?Math.min(4,Math.floor((b.r-.24)/.6*4.7)):0;if(n!==shown){shown=n;sheet.map=pages[n]}
   const k=calm.matches?.6:.55+Math.sin(t*3.1)*.09;warm.material.opacity=k;heat.material.opacity=k;coil.color.set(b?.r>.3&&Math.hypot(b.x-HEATER.x,b.z-HEATER.z)<HEATER.r?'#ffd08a':'#ff8a3a');snowing(t)}
  out.tick(0)
 },
 mark(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130'),steel=std('#c9d2e4',{metalness:.5,roughness:.3})
  lake(12,[[16.5,-9,-.7,'#c9452a'],[20,7,-1.8,'#2f6fb5']]);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,12,(x,z)=>x>2.6&&x<8.2)
  // The channel, with the drawbridge over it
  water(5.3,0,2.5,30,.05);const cakes=[[5.1,-6,.5],[5.8,-8.2,.7],[4.9,-10.4,.6],[5.6,6,.6],[5,8,.45],[5.7,10,.7],[5.4,-2,.4],[5.2,.1,.3]],drift=floes(cakes,.07);heaps(Array.from({length:16},(_,i)=>[i%2?3.75:6.85,(i<8?-5.2-i*1.2:5+(i-8)*1.2),.62,.26]))
  const deck=group(4,Y-.1,BRIDGE.z,0,()=>{for(let i=0;i<9;i++)box(.27,.12,BRIDGE.half*2-.08,std(i%2?'#b9793f':'#a56a35',{roughness:.85}),.16+i*.285,.04,0);for(const s of [-1,1])box(2.55,.1,.1,wood,1.3,-.04,s*.6)
   const face=add(new T.PlaneGeometry(1.5,1.5),flat('#fff',{map:card(512,512,'#1f3f9c',g=>{g.strokeStyle='#ffd21f';g.lineWidth=26;g.beginPath();g.arc(256,190,104,0,7);g.stroke();g.fillStyle='#ffd21f';g.beginPath();g.arc(256,190,42,0,7);g.fill();words(g,'Hit your mark',256,410,66)})}),1.42,.115,0,false);face.rotation.set(-Math.PI/2,0,-Math.PI/2);face.visible=true;out.face=face})
  for(const s of [-1,1]){rod(.13,2.9,wood,4,1.45,BRIDGE.z+s*1.16,.17);ball(.18,snow,4,2.92,BRIDGE.z+s*1.16).scale.y=.6}
  box(.16,.16,2.5,wood,4,2.72,BRIDGE.z);box(.24,.08,2.5,snow,4,2.84,BRIDGE.z);const lamp=flat('#ff4d42');for(const s of [-1,1])ball(.12,lamp,3.86,2.5,BRIDGE.z+s*1.16,false)

  // The mark: rings on the ice, a taped cross, and two lights
  const disc=(r,c,y)=>lay(new T.CircleGeometry(r,56),std(c,{roughness:.2}),MARK.x,Y+y,MARK.z);disc(MARK.r,'#1f6fe6',.012);disc(MARK.r*.7,'#ffffff',.015);disc(MARK.r*.42,'#e0457b',.018);for(const t of [Math.PI/4,-Math.PI/4]){const m=lay(new T.PlaneGeometry(.62,.13),flat('#fff'),MARK.x,Y+.022,MARK.z);m.rotation.z=t}
  const pool=glow(4.4,4.4,'#ffe7a0',MARK.x,Y+.03,MARK.z,.25),path=glow(4,2.4,'#ffe7a0',2.7,Y+.03,1.6,0);for(const m of [pool,path])m.raycast=()=>{}
  const beams=[],heads=[[-2.2,-5.3,MARK.x,MARK.z],[1.8,-5.4,2.9,1.5]].map(([x,z,tx,tz])=>{rod(.06,4,dark,x,2,z,.1);for(let i=0;i<3;i++){const a=i*2.1,l=rod(.035,.9,dark,x+Math.cos(a)*.3,.36,z+Math.sin(a)*.3);l.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*-.7)}
   const d=new T.Vector3(tx-x,Y-4,tz-z),L=d.length(),n=d.clone().normalize(),can=rod(.24,.6,dark,x,4,z,.3);can.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),n)
   const m=flat('#ffeeb8',{transparent:true,opacity:0,blending:2,depthWrite:false,side:T.DoubleSide}),c=add(new T.CylinderGeometry(.26,1.05,L,28,1,true),m,x+d.x/2,4+d.y/2,z+d.z/2,false);c.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),n);c.raycast=()=>{};beams.push(m);return can})
  toy(-2.2,4,-5.3,.7,fx=>{fx.blip();fx.say(fx.pick(['Stand on the mark, then walk the path. Look for dark spots.','Bright enough? Now try it with someone standing there.']),'happy');play(900,k=>{beams[0].opacity=.16+.3*Math.abs(Math.sin(k*9))*(1-k)})})

  // The lighting checklist
  const page=n=>texture(900,700,(g,w,H)=>{g.fillStyle='#14204c';g.fillRect(0,0,w,H);g.textAlign='left';words(g,'Light check',60,120,88,'#ffd21f');['The mark','The path','The bridge'].forEach((t,i)=>{const on=i<n;words(g,t,190,270+i*150,80,on?'#fff':'#8d9ccb');g.lineWidth=10;g.strokeStyle=on?'#3fe07a':'#5b6ba3';g.beginPath();g.arc(105,243+i*150,36,0,7);g.stroke();if(on){g.lineWidth=14;g.beginPath();g.moveTo(86,244+i*150);g.lineTo(101,260+i*150);g.lineTo(127,226+i*150);g.stroke()}})})
  const pages=[page(0),page(3)],list=board(10.8,-6.6,-.62,4.4,2.9,pages[0]);toy(10.8,2.9,-6.5,1.8,fx=>{fx.blip();fx.say('Check the mark, the path, and wherever they walk next.','happy')})

  // Curling stones, and a snowman crew with brooms
  const gran=std('#8f98a8',{roughness:.35}),COL=['#e0342b','#ffc02e'],stones=h.cases.map((_,i)=>group(0,Y,0,0,()=>{rod(.44,.2,gran,0,.17,0,.4);rod(.4,.08,gran,0,.31,0,.44);rod(.4,.07,gran,0,.035,0,.3);rod(.26,.05,std(COL[i]),0,.37,0);rod(.05,.16,std(COL[i]),-.13,.46,0);const b=box(.42,.08,.1,std(COL[i]),.02,.55,0)}))
  const taps=stones.map((g,i)=>out.toys[toy(0,Y+.35,0,.5,fx=>{[0,2,4].forEach((n,k)=>setTimeout(()=>fx.note(n+i),k*230));fx.say(fx.pick(['Hmmm-hmm-hmmm. It hums!','That stone knows one song.']),'happy');play(900,k=>{g.rotation.y=Math.sin(k*18)*.2*(1-k)})})-1])
  for(const [x,z,k,t,c,line] of [[-5.2,-5.3,.95,-1.7,'#e0342b','Sweeping makes it slide farther. He’s very committed.'],[-6,5.3,.95,1.7,'#1f6fe6','Hurry hard! That’s curling for “sweep faster”.']]){const {group:g,hat}=snowman(x,.05,z,k,t,c),b=group(x+.5,.1,z+(z<0?.75:-.75),0,()=>{const r=rod(.035,1.7,wood,0,.85,0);box(.5,.14,.16,std('#ffc02e'),0,.07,0)});b.rotation.z=.16
   toy(x,1.1,z,.8,fx=>{fx.rustle();fx.say(line,'happy');play(1300,k=>{b.position.x=x+.5+Math.sin(k*26)*.34*(1-k);hat.position.y=1.86+Math.abs(Math.sin(k*9))*.2*(1-k);g.rotation.z=Math.sin(k*13)*.05*(1-k)})})}
  duck(toy,5.3,.04,-4.6,-2.4,{floats:true,cool:true})
  bulbs([[-9,2.8,-5.4],[-6.6,2.7,-6.6],[-2.2,3.4,-5.4]]);for(const [x,z,t] of [[-9,-5.4,2.8],[-6.6,-6.6,2.7]])rod(.05,t,wood,x,t/2,z,.07)
  let run=0,lit=0;const set=k=>{lit=k;deck.rotation.z=Math.PI/2*(1-k);pool.material.opacity=.12+k*.2;path.material.opacity=k*.3;beams[0].opacity=.07+k*.05;beams[1].opacity=k*.08;lamp.color.set(k>.9?'#3fe07a':'#ff4d42')}
  out.reset=()=>{run++;list.material.map=pages[0];set(0)}
  out.press=()=>{if(lit)return;const mine=++run;list.material.map=pages[1];play(calm.matches?1:1150,k=>{if(mine!==run)return;const s=k*k*(3-2*k);set(Math.max(.001,Math.min(1,s*1.02)));if(k<1)deck.rotation.z+=k>.75?Math.abs(Math.sin((k-.75)*25))*.05*(1-k)*4:0})}
  out.tick=(t,b)=>{(b?.cases||h.cases.map(([x,z])=>({x,z}))).forEach((c,i)=>{if(!stones[i])return;stones[i].position.x=taps[i].at.x=c.x;stones[i].position.z=taps[i].at.z=c.z});drift.position.y=calm.matches?0:Math.sin(t*1.3)*.015;const far=!b||b.x<-5||b.x>7;for(const m of beams)m.visible=far} // a beam looks wrong from inside
  out.reset();out.tick(0)
 },
 thin(h,toy,out){
  const Y=h.y,{x:X,z:Z,size:S,cols}=TILES,wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130')
  lake(23,[[17,-8.6,-.8,'#2f6fb5'],[19,8,-1.9,'#ffb02e'],[-5,-14,.2,'#c9452a']]);course(h,0,out.edges,{rail:CEDAR});surfaces({...h,ice:[]});banks(h,14,(x,z)=>Math.abs(x)<5)
  const at=i=>[X+(i%cols+.5)*S,Z+(Math.floor(i/cols)+.5)*S],all=[...Array(24).keys()],firm=all.filter(i=>TILES.firm>>i&1),thin=all.filter(i=>!(TILES.firm>>i&1))
  // Dark water, with fish below
  water(0,0,9,6,Y-.3);for(const s of [-1,1])box(.1,.32,6,std('#8a5a3c'),s*4.5,Y-.17,0)
  const fishy=(c,k)=>{const g=group(0,0,0,0,()=>{const m=std(c,{roughness:.4});ball(.3,m,0,0,0).scale.set(1.35,.95,.7);const t=add(new T.CylinderGeometry(0,.26,.34,4),m,-.5,0,0);t.rotation.z=-Math.PI/2;t.scale.z=.35;const f=add(new T.CylinderGeometry(0,.14,.24,4),m,-.02,.3,0);f.scale.z=.3;for(const s of [-1,1]){ball(.085,flat('#fff'),.25,.09,s*.15,false);ball(.045,dark,.3,.1,s*.19,false)}});g.scale.setScalar(k);return g}
  const under=[0,1,2,3].map(i=>{const m=lay(new T.CircleGeometry(.3,18),flat('#0d3f73',{transparent:true,opacity:.5}),0,Y-.29,0);m.scale.set(1.5,.6,1);return m})
  // The tiles. Each has a frosty edge, and shows cracks while the ball is on it.
  const top=texture(256,256,(g,w)=>{const k=g.createLinearGradient(0,0,w,w);k.addColorStop(0,'#a9e2fa');k.addColorStop(1,'#83cdf0');g.fillStyle=k;g.fillRect(0,0,w,w);g.fillStyle='#ffffff66';g.beginPath();g.moveTo(40,w);g.lineTo(110,w);g.lineTo(w,60);g.lineTo(w,0);g.fill();g.strokeStyle='#ffffff';g.lineWidth=22;g.strokeRect(5,5,w-10,w-10);g.lineWidth=3;g.strokeStyle='#ffffffcc';for(const [a,b,c,d] of [[60,60,120,84],[150,180,210,160],[50,170,96,200]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}})
  const jag=texture(256,256,(g,w)=>{g.clearRect(0,0,w,w);const q=rand(4);g.strokeStyle='#174f86';g.lineCap='round';for(let i=0;i<8;i++){let a=i*.785+q(-.2,.2),x=128,y=128;g.lineWidth=7;for(let k=0;k<4;k++){g.beginPath();g.moveTo(x,y);a+=q(-.55,.55);x+=Math.cos(a)*q(22,36);y+=Math.sin(a)*q(22,36);g.lineTo(x,y);g.stroke();g.lineWidth-=1.4}}})
  const slab=new T.BoxGeometry(S-.06,.16,S-.06),face=std('#fff',{map:top,roughness:.1,metalness:.1}),tiles=[]
  for(const i of thin){const [x,z]=at(i);tiles[i]=group(x,Y-.075,z,0,()=>{add(slab,face)});}
  const crack=lay(new T.PlaneGeometry(S-.1,S-.1),flat('#fff',{map:jag,transparent:true,depthWrite:false}),0,-5,0)
  for(const i of firm){const [x,z]=at(i);box(S,.6,S,snow,x,Y-.3,z)}
  const q=rand(6),shards=plant(new T.CylinderGeometry(1,.92,1,5),std('#d9f3ff',{roughness:.2}),thin.flatMap(i=>{const [x,z]=at(i);return [0,1,2,3].map(k=>[x+(k%2?.36:-.36)+q(-.1,.1),Y-.27,z+(k>1?.36:-.36)+q(-.1,.1),q(.12,.24),.08])})),spots=[],mat=new T.Matrix4();thin.forEach((_,n)=>{for(let k=0;k<4;k++){shards.getMatrixAt(n*4+k,mat);spots.push(mat.clone())}})
  const none=new T.Matrix4().makeScale(0,0,0);let was=-1,falling=0
  const show=mask=>{thin.forEach((i,n)=>{const broken=mask>>i&1;for(let k=0;k<4;k++)shards.setMatrixAt(n*4+k,broken?spots[n*4+k]:none);const g=tiles[i];g.userData.gone=!!broken;if(!broken){g.visible=true;g.position.y=Y-.075;g.rotation.set(0,0,0)}else if(TILES.gone>>i&1)g.visible=false});shards.instanceMatrix.needsUpdate=true}
  out.crack=i=>{const g=tiles[i];if(!g)return null;falling++;play(620,k=>{if(!g.userData.gone){if(k===1)falling--;return}g.position.y=Y-.075-k*k*.42;g.rotation.set(k*.35,0,k*(i%2?.4:-.4));if(k===1){falling--;g.visible=false}});return at(i)}

  // Signs of a careful crew: the main microphone, and a spare with its light on
  const green=flat('#3fe07a');for(const [x,z,t,l] of [[5.8,-6.8,'Main',null],[9.8,-5.9,'Spare',green]]){box(1.5,.5,1.3,wood,x,.25,z);box(1.6,.1,1.4,snow,x,.55,z);const m=mic(x,.6,z,1.5,0,l),s=add(new T.PlaneGeometry(1.2,.4),flat('#fff',{map:card(420,140,l?'#1f7a45':'#1f3f9c',g=>words(g,t,210,100,86))}),x-.76,.27,z,false);s.rotation.y=-Math.PI/2;const s2=add(new T.PlaneGeometry(1.3,.4),s.material,x,.27,z+.66,false)
   toy(x,1.8,z,.85,l?fx=>{[0,2,4].forEach((n,k)=>setTimeout(()=>fx.note(n),k*140));fx.say(fx.pick(['Spare’s on, tested, and right by the stage. Love that.','Check one, check spare.']),'happy');play(800,k=>{m.rotation.z=wobble(k,3)*.12})}:fx=>{fx.thump();fx.say(fx.pick(['Is this thing on? …No. Good thing there’s a spare.','Main mic’s having a day.']),'watch');play(800,k=>{m.rotation.z=wobble(k,2)*.25})})}
  group(-7.2,0,-4.9,-.35,()=>{for(const s of [-1,1])rod(.08,2.2,wood,s*.95,1.1,0,.11);box(2.4,.95,.12,std('#ffc02e'),0,1.85,0);box(2.5,.12,.3,snow,0,2.38,0);add(new T.PlaneGeometry(2.3,.85),flat('#fff',{map:card(690,255,'#ffc02e',g=>{words(g,'Thin ice',345,112,96,'#1b2130');words(g,'One roll per tile',345,205,62,'#1b2130',700)})}),0,1.85,.07,false)})
  toy(-7.2,1.9,-4.8,1,fx=>{fx.blip();fx.say(fx.pick(['That goes for me, too. I’ve had a big lunch.','One roll per tile. The fish made the rules.']),'happy')})

  // Somebody lives down there
  const hole=at(7),pal=group(hole[0],Y-1.2,hole[1],-2.6,()=>fishy('#ff7a3a',1.05));pal.visible=false
  toy(hole[0],Y,hole[1],.75,fx=>{fx.ripple(hole[0],Y-.2,hole[1]);fx.say(fx.pick(['Oh! Hello down there.','He wants to know if you’re using the spare.','That fish has better seats than we do.']),'happy');pal.visible=true;play(2300,k=>{const s=Math.sin(Math.min(1,k*1.05)*Math.PI);pal.position.y=Y-1+s*1.15;pal.rotation.y=-2.6+Math.sin(k*8)*.35;pal.rotation.z=.25*s;pal.visible=k<1})})
  // An ice fisher on a stool, with a line in the wrong hole
  const {group:man,hat}=snowman(-1.4,.05,5.4,1,1.35,'#2f8a5a'),pole=group(-1.1,1.35,4.9,0,()=>{const r=rod(.03,2.3,wood,0,.4,-.85);r.rotation.x=-1.1;rod(.008,1.3,dark,0,.35,-1.86)});box(.9,.45,.9,std('#c9452a'),.2,.22,5.7)
  toy(-1.4,1.2,5.4,.85,fx=>{fx.rustle();fx.say(fx.pick(['Any bites? …He says two golf balls.','He’s been there since Tuesday.']),'happy');play(1200,k=>{pole.rotation.x=-Math.abs(Math.sin(k*10))*.25*(1-k);hat.position.y=1.86+Math.sin(k*Math.PI)*.4})})
  duck(toy,14.4,.03,3.4,-2.7,{cool:true})
  out.reset=()=>{was=-1}
  out.tick=(t,b)=>{const mask=b?.cracked??TILES.gone;if(mask!==was){was=mask;show(mask)}
   const i=b?.moving===undefined?-1:b.tile??-1,on=i>=0&&tiles[i]&&!(mask>>i&1);if(on){const [x,z]=at(i);crack.position.set(x,Y+.012,z)}else crack.position.y=-5
   under.forEach((m,n)=>{const a=(calm.matches?0:t)*(.22+n*.05)+n*1.7;m.position.x=Math.cos(a)*(2.2+n*.5);m.position.z=Math.sin(a*1.3)*2.3;m.rotation.z=-Math.atan2(Math.cos(a*1.3)*3,-Math.sin(a)*2.4)})}
  out.reset();out.tick(0)
 },
 feed(h,toy,out){
  const Y=h.y,badge=texture(256,256,(g,w)=>g.drawImage(art().tile,0,0,w,w)),wood=std('#6b4632',{roughness:.9}),snow=matte('#fff'),dark=std('#1b2130'),steel=std('#c9d2e4',{metalness:.5,roughness:.3})
  lake(31,[[18.5,-8,-.9,'#ffb02e'],[19.5,8,-1.9,'#2f6fb5']]);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,16)
  // The lane: short pieces of ice that open up behind the machine, and narrow again as snow drifts in
  const N=92,len=ROUTE/N,strip=new T.InstancedMesh(new T.BoxGeometry(1,.012,1),std('#4fb2ea',{roughness:.08,metalness:.15}),N),shine=new T.InstancedMesh(new T.BoxGeometry(1,.004,1),flat('#ffffff',{transparent:true,opacity:.5}),N),rim=new T.InstancedMesh(new T.SphereGeometry(1,10,7),snow,N*2),m4=new T.Matrix4(),p3=new T.Vector3(),q4=new T.Quaternion(),s3=new T.Vector3(),up=new T.Vector3(0,1,0)
  const G=group(0,0,0,0,g=>{for(const m of [strip,shine,rim]){m.frustumCulled=false;m.receiveShadow=true;g.add(m)}})
  const lane=t=>{for(let i=0;i<N;i++){const s=(i+.5)*len,[x,z,a]=lapAt(s),w=laneHalf(s,t),nx=-Math.sin(a),nz=Math.cos(a),on=w>.03;q4.setFromAxisAngle(up,-a)
    strip.setMatrixAt(i,m4.compose(p3.set(x,Y+.026,z),q4,on?s3.set(len*1.45,1,w*2):s3.set(0,0,0)));const k=.32*w;shine.setMatrixAt(i,m4.compose(p3.set(x+nx*k,Y+.034,z+nz*k),q4,on&&i%6<4?s3.set(len*1.2,1,w*.14):s3.set(0,0,0)))
    for(const e of [0,1]){const o=(e?1:-1)*(w+.07),j=(i*7+e*3)%5*.018;rim.setMatrixAt(i*2+e,m4.compose(p3.set(x+nx*o,Y+.01,z+nz*o),q4,on?s3.set(.2,.09+j,.12+j):s3.set(0,0,0)))}}
   for(const m of [strip,shine,rim])m.instanceMatrix.needsUpdate=true}

  // The ice machine, and its very serious driver
  const blue=std('#1f6fe6',{roughness:.4}),white=std('#fff',{roughness:.4}),wheels=[],beacon=flat('#ffb02e'),body=group(0,Y,0,0,()=>{
   box(1.75,.5,1.1,blue,0,.52,0);box(.85,.62,1.04,white,.42,1.02,0);box(.88,.08,1.1,blue,.42,1.36,0);box(.5,.12,.9,dark,-.42,.82,0);box(.12,.5,.9,dark,-.66,1.02,0)
   for(const s of [-1,1]){for(const x of [-.52,.55]){const w=rod(.27,.18,dark,x,.27,s*.52);w.rotation.x=Math.PI/2;const c=rod(.12,.2,steel,x,.27,s*.52,.12,false);c.rotation.x=Math.PI/2;wheels.push(w)}const l=add(new T.PlaneGeometry(.52,.52),flat('#fff',{map:badge}),.42,1.02,s*.526,false);if(s<0)l.rotation.y=Math.PI}
   box(.5,.2,1.5,steel,-1.08,.14,0);const roll=rod(.13,1.46,std('#ffc02e'),-1.36,.15,0);roll.rotation.x=Math.PI/2;wheels.push(roll)
   for(const s of [-1,1])ball(.09,flat('#fff6c8'),.88,.66,s*.34,false);rod(.09,.14,beacon,.42,1.47,0,.09,false);const w=rod(.16,.04,dark,-.1,1.14,0);w.rotation.z=.9})
  const driver=group(0,0,0,0,()=>{});body.add(driver);const d=duck(()=>{},0,0,0,0,{cool:true});body.add(d);d.position.set(-.38,.86,0);d.scale.setScalar(.95)
  let tune=0;const NOTES=[4,2,0,2,4,4,4],tap=out.toys[toy(0,Y+.9,0,1.05,fx=>{NOTES.forEach((n,k)=>setTimeout(()=>fx.note(n),k*210));fx.say(fx.pick(['It plays the organ! Of course it does.','Every ice machine secretly wants to be in a band.']),'happy');play(1700,k=>{tune=Math.sin(k*30)*.09*(1-k)})})-1]

  // Captions on the big screen. They come out clean while the ball is on clean ice, and garbled in the deep snow.
  const TEXT=[['Welcome to the frozen lake.','Well, come to the frozen cake.'],['Please mute your phones.','Please moot your foams.'],['Our next speaker is here.','Our necks beaker is hair.'],['Watch your step on the ice.','Wash your steak on the ice.']]
  const paint=(t,ok)=>texture(1024,580,(g,w,H)=>{const {bearArt}=art(),k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#3f86e6');k.addColorStop(1,'#d5ebff');g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle='#fff';g.beginPath();g.moveTo(0,330);g.lineTo(230,150);g.lineTo(420,320);g.lineTo(680,120);g.lineTo(w,340);g.lineTo(w,H);g.lineTo(0,H);g.fill();g.drawImage(bearArt,w/2-150,90,300,300*bearArt.height/bearArt.width);g.fillStyle='#0b1020';g.fillRect(0,H-150,w,150);g.textAlign='center';words(g,t,w/2,H-56,62,ok?'#ffffff':'#ffb35c',700)})
  const pics=TEXT.map(([a,b])=>[paint(a,true),paint(b,false)]),wall=board(4.6,-7.6,-.5,6,3.5,pics[0][0]);let shown=pics[0][0]
  toy(4.6,3.5,-7.4,2.2,fx=>{fx.blip();fx.say(fx.pick(['Clean sound in, clean captions out.','“Frozen cake”? Now I’m hungry.']),'happy')})
  // One microphone for every speaker
  for(const [x,z,c,n] of [[-6.4,-6.2,'#e0457b',0],[-4,-6.6,'#1f6fe6',1],[-1.6,-6.4,'#2f8a5a',2]]){const {group:g,hat}=snowman(x,.05,z,.95,-1.15,c),lamp=flat('#3fe07a');rod(.03,1.35,dark,x+.35,.7,z+.7,.05);rod(.22,.05,dark,x+.35,.04,z+.7);mic(x+.35,1.35,z+.7,.38,0,lamp)
   toy(x,1.2,z,.8,fx=>{fx.note(n*2);fx.say(['“Hello, hello.” Loud and clear!','He’s using the mic, even in a small room.','One mic each. Nobody has to share.'][n],'happy');play(1000,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;g.rotation.z=Math.sin(k*Math.PI*2)*.07})})}
  for(const p of [[7.6,1.3],[7.6,2.9]]){rod(.12,1.7,wood,p[0],Y+.75,p[1],.15);ball(.19,snow,p[0],Y+1.62,p[1]).scale.y=.6;for(let i=0;i<2;i++)rod(.135,.16,std('#e0342b'),p[0],Y+.6+i*.5,p[1],.14)}
  bulbs([[9,2.8,-5.4],[13,2.8,-5],[15,2.7,-1.4]]);for(const [x,z] of [[9,-5.4],[13,-5],[15,-1.4]])rod(.05,2.8,wood,x,1.4,z,.07)
  const lampGlow=glow(3.4,3.4,'#ffcf6a',0,Y+.04,0,.35);lampGlow.raycast=()=>{}
  out.tick=(t,b)=>{lane(t);const [x,z,a]=lapAt(driven(t)-.475);body.position.set(x,Y+Math.abs(tune),z);body.rotation.set(0,-a,tune);tap.at.x=x;tap.at.z=z;for(const w of wheels)w.rotation.y=-t*8;d.rotation.y=calm.matches?0:Math.sin(t*1.7)*.18
   beacon.color.set(Math.floor(t*3)%2&&!calm.matches?'#ff7a1a':'#ffd36b');lampGlow.position.x=x+Math.cos(a)*1.5;lampGlow.position.z=z+Math.sin(a)*1.5
   const clean=!b||!b.x||h.slick(b)<=1,pic=pics[Math.floor(Math.max(0,t)/5)%pics.length][clean?0:1];if(pic!==shown){shown=pic;wall.material.map=pic}}
  out.tick(0)
 },
 minus(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),snow=matte('#eaf4ff'),dark=std('#1b2130'),steel=std('#c9d2e4',{metalness:.5,roughness:.3})
  cavern(41);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,21,(x,z)=>x>1.6&&x<4&&z>.6&&z<4.4,CAVE)
  // The pool the echo loves to push people into
  {const w=lay(new T.CircleGeometry(POOL.r,40),std('#0c3f86',{roughness:.08,metalness:.3}),POOL.x,Y+.012,POOL.z);w.receiveShadow=true;lay(new T.CircleGeometry(POOL.r*.62,32),std('#1766b4',{roughness:.08}),POOL.x,Y+.015,POOL.z)
   const q=rand(5);plant(new T.SphereGeometry(1,9,7),std('#d9f0ff',{roughness:.3}),Array.from({length:17},(_,i)=>{const a=i/17*6.283;return [POOL.x+Math.cos(a)*(POOL.r+.05),Y+.01,POOL.z+Math.sin(a)*(POOL.r+.05),q(.14,.22),q(.06,.12)]}));glow(3.4,3.4,'#4fc3ff',POOL.x,Y+.03,POOL.z,.35).raycast=()=>{}}
  const rings=[0,1].map(()=>{const m=lay(new T.RingGeometry(.92,1,40),flat('#bfeaff',{transparent:true,opacity:0,depthWrite:false}),POOL.x,Y+.02,POOL.z);m.raycast=()=>{};return m})
  toy(POOL.x,Y+.1,POOL.z,.75,fx=>{fx.ripple(POOL.x,Y+.04,POOL.z);fx.note(1);setTimeout(()=>fx.note(1),420);fx.say(fx.pick(['Plip. …plip. Even the drips have an echo.','It’s deeper than it looks. Ask me how I know.']),'happy')})

  // The frozen door. The first knock cracks it, and the second one opens it.
  const lamp=flat('#ff4d42'),slab=std('#a9e2ff',{roughness:.08,metalness:.1,transparent:true,opacity:.86,emissive:'#2b86c8',emissiveIntensity:.35}),jag=texture(512,512,(g,w)=>{g.clearRect(0,0,w,w);const q=rand(8);g.strokeStyle='#ffffff';g.lineCap='round';for(let i=0;i<10;i++){let a=i*.628+q(-.2,.2),x=256,y=270;g.lineWidth=12;for(let k=0;k<5;k++){g.beginPath();g.moveTo(x,y);a+=q(-.6,.6);x+=Math.cos(a)*q(34,60);y+=Math.sin(a)*q(34,60);g.lineTo(x,y);g.stroke();g.lineWidth-=2}}})
  const door=group(KNOCK.x+.12,Y,KNOCK.z,0,()=>{box(.26,1.5,KNOCK.half*2-.08,slab,0,.75,0);for(const z of [-.7,0,.7])box(.3,1.42,.1,std('#e6f7ff',{roughness:.2}),0,.75,z);const k=add(new T.RingGeometry(.15,.21,24),std('#ffc02e',{side:T.DoubleSide,metalness:.5}),-.2,.62,0);k.rotation.y=-Math.PI/2})
  const cracks=add(new T.PlaneGeometry(2,1.4),flat('#fff',{map:jag,transparent:true,depthWrite:false}),KNOCK.x-.17,Y+.76,KNOCK.z,false);cracks.rotation.y=-Math.PI/2;cracks.raycast=()=>{}
  for(const s of [-1,1]){rod(.17,2.6,wood,KNOCK.x+.1,1.3,KNOCK.z+s*1.32,.2);ball(.22,snow,KNOCK.x+.1,2.62,KNOCK.z+s*1.32).scale.y=.6;ball(.12,lamp,KNOCK.x-.1,2.3,KNOCK.z+s*1.32,false)}
  box(.2,.62,2.5,std('#1f3f9c'),KNOCK.x+.1,2.42,KNOCK.z);box(.36,.12,2.6,snow,KNOCK.x+.1,2.79,KNOCK.z);for(const s of [-1,1]){const m=add(new T.PlaneGeometry(2.3,.55),flat('#fff',{map:card(920,220,'#1f3f9c',g=>words(g,'Knock twice',460,146,112))}),KNOCK.x+.1+s*.11,2.42,KNOCK.z,false);m.rotation.y=s*Math.PI/2}
  toy(KNOCK.x,Y+1,KNOCK.z,.9,fx=>{fx.thump();setTimeout(()=>fx.thump(),360);fx.say(fx.pick(['Who’s there? …there? …there?','Knocking with a finger doesn’t count. Nice try.']),'happy')})

  // The pad that takes your own voice out of the mix
  const PADS=[['#1f3f9c','#ffffff'],['#2fae68','#ffffff']].map(([a,b])=>texture(512,512,(g,w)=>{g.clearRect(0,0,w,w);g.fillStyle=a;g.beginPath();g.arc(256,256,252,0,7);g.fill();g.strokeStyle=b;g.lineWidth=16;g.beginPath();g.arc(256,256,228,0,7);g.stroke();g.fillStyle=b;g.beginPath();g.arc(206,190,46,0,7);g.fill();g.beginPath();g.roundRect(136,250,140,74,36);g.fill();g.fillRect(302,212,104,26);g.textAlign='center';words(g,'Minus me',256,404,68,b)}))
  const pad=flat('#fff',{map:PADS[0],transparent:true}),disc=lay(new T.CircleGeometry(1.1,48),pad,PAD.x,Y+.014,PAD.z);disc.rotation.z=-Math.PI/2;const halo=glow(4,4,'#8fe3ff',PAD.x,Y+.03,PAD.z,.3);halo.raycast=()=>{}

  // The remote guest on the big screen
  const call=ok=>texture(1024,580,(g,w,H)=>{const {bearArt}=art(),k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,'#3a4fb0');k.addColorStop(1,'#7f9be8');g.fillStyle=k;g.fillRect(0,0,w,H);g.fillStyle='#ffffff22';for(let i=0;i<4;i++)g.fillRect(70+i*240,60,170,230);g.drawImage(bearArt,w/2-170,110,340,340*bearArt.height/bearArt.width);g.fillStyle='#0b1020';g.fillRect(0,H-130,w,130);g.textAlign='center'
   if(ok)words(g,'Hello! I can hear you now.',w/2,H-46,60);else['Hello?','hello?','hello?'].forEach((t,i)=>{g.globalAlpha=1-i*.32;words(g,t,250+i*270,H-46,72-i*14,'#ffb35c')});g.globalAlpha=1;g.fillStyle=ok?'#3fe07a':'#ff4d42';g.beginPath();g.arc(56,54,20,0,7);g.fill();g.textAlign='left';words(g,'Remote guest',92,70,46)})
  const shots=[call(false),call(true)],wall=board(1.4,-7.4,-.28,5.4,3.3,shots[0]);toy(1.4,3.3,-7.2,2,fx=>{fx.blip();setTimeout(()=>fx.blip(),400);fx.say(fx.pick(['It’s very hard to talk over your own echo.','Everything in the room, minus yourself. That’s the whole trick.']),'happy')})

  // Crystals that hold a note, and an icicle that answers twice
  const [P0]=h.posts,gem=group(P0.x,Y,P0.z,0,()=>crystals(bunch(0,-.1,0,1.15,'#c79bff')));glow(3.4,3.4,'#b07bff',P0.x,Y+.03,P0.z,.45).raycast=()=>{}
  toy(P0.x,Y+.7,P0.z,.75,fx=>{fx.note(7);fx.say('Purple. That’s an A.','happy');play(800,k=>{gem.scale.setScalar(1+wobble(k,3)*.08)})})
  const wild=[[-7,-6.4,1.7,'#5fd8ff'],[-12.8,-3.4,1.4,'#8f9bff'],[6.4,-6.8,1.9,'#ff8fd0'],[10.6,-7.4,2.6,'#5fd8ff'],[15.4,-3.6,2,'#b48bff'],[15.6,3.4,2.4,'#5fe0c8'],[-6,6.6,1.5,'#5fe0c8'],[4.6,6.6,1.6,'#8f9bff'],[14.2,-9.6,2.4,'#8f9bff'],[-10.4,-9.4,2.4,'#b48bff']]
  crystals(wild.flatMap(([x,z,k,c],i)=>bunch(x,0,z,k,c,i)));for(const [x,z,k,c] of wild)glow(k*2.6,k*2.6,c,x,.04,z,.5).raycast=()=>{}
  const drip=group(-3.4,5.6,-6.6,0,()=>{const m=rod(.34,3.4,std('#9fdcff',{roughness:.1,emissive:'#2b78c0',emissiveIntensity:.45}),0,-1.7,0,.02);return m});rod(.9,.5,std('#2459a6',{roughness:.9}),-3.4,5.75,-6.6,.5);rod(.12,5.9,std('#2459a6'),-3.4,8.6,-6.6)
  toy(-3.4,4.2,-6.6,.8,fx=>{fx.note(5);fx.wake();setTimeout(()=>{fx.note(5);fx.wake()},520);setTimeout(()=>fx.note(5),1040);fx.say('Hello! …Hello. …Hello. It answered twice!','happy');for(const d of [0,.35,.7])play(500+d*1000,k=>{drip.rotation.z=wobble(k,4)*.07})})
  const {group:man,hat}=snowman(-12.9,.05,-7,1,-.7,'#ffc02e');toy(-12.9,1.2,-7,.85,fx=>{fx.note(3);fx.say('He runs the call. Headphones on, so his mic can’t hear the room.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  duck(toy,14,.03,.4,-2.7,{cool:true})
  bulbs([[-13.6,2.9,-5.6],[-8.6,2.8,-6],[-5,2.9,-5.8]]);for(const [x,z] of [[-13.6,-5.6],[-8.6,-6],[-5,-5.8]])rod(.05,2.85,wood,x,1.42,z,.07)

  // The echo: a glassy blue ball, with fading copies behind it
  const ghost=[0,1,2,3].map(i=>{const m=ball(.24-i*.03,flat('#8fe3ff',{transparent:true,opacity:.8-i*.2,depthWrite:false}),0,-5,0,false);m.raycast=()=>{};return m}),aura=glow(1.7,1.7,'#6fd8ff',0,-5,0,.7);aura.raycast=()=>{};let past=[]
  let run=0,open=false;const set=k=>{door.position.y=Y-1.62*k;cracks.position.y=k?-5:Y+.76}
  out.knock=(n,opened)=>{cracks.visible=n===1;const mine=run;play(420,k=>{if(mine===run)door.rotation.x=wobble(k,4)*.03});if(opened){open=true;lamp.color.set('#3fe07a');play(calm.matches?1:900,k=>{if(mine===run)set(Math.max(.001,k*k))})}}
  out.press=i=>{if(i===0){pad.map=PADS[1];wall.material.map=shots[1];halo.material.color.set('#7dffb0')}}
  out.reset=()=>{run++;open=false;door.rotation.x=0;cracks.visible=false;lamp.color.set('#ff4d42');pad.map=PADS[0];wall.material.map=shots[0];halo.material.color.set('#8fe3ff');past=[];set(0)}
  out.tick=(t,b)=>{const e=b?.moving&&b.echo;if(e)past.unshift([e.x,e.z]);else past=[];past.length=Math.min(past.length,16);ghost.forEach((m,i)=>{const p=past[i*4];if(p)m.position.set(p[0],Y+.24,p[1]);else m.position.y=-5});if(e)aura.position.set(e.x,Y+.035,e.z);else aura.position.y=-5
   rings.forEach((m,i)=>{const k=((calm.matches?.4:t*.28)+i*.5)%1;m.scale.setScalar(.1+k*.72);m.material.opacity=.5*(1-k)});door.visible=!open||door.position.y>Y-1.6}
  out.reset();out.tick(0)
 },
 ends(h,toy,out){
  const Y=h.y,S=SLIDES,wood=std('#6b4632',{roughness:.9}),snow=matte('#eaf4ff'),dark=flat('#050b1e'),pipe=std('#6fd0f6',{roughness:.12,metalness:.1,side:T.DoubleSide,emissive:'#1c6fb0',emissiveIntensity:.35})
  cavern(57);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,23,(x,z)=>x>-5.4&&x<3.4||x<-4&&x>-6,CAVE)
  box(6.96,Y+S.top-.03,9.16,std('#4d7fc4',{roughness:.8}),-8.5,(Y+S.top-.03)/2,0)
  // The dark rock in the middle, where the slides swap places
  {const q=rand(6),N=22,M=6,bump=Array.from({length:N},()=>q(.88,1.08)),rows=Array.from({length:M+1},(_,j)=>{const e=j/M*Math.PI/2,w=Math.cos(e)**.5;return Array.from({length:N+1},(_,i)=>{const a=i%N/N*Math.PI*2,b=bump[i%N];return [-.9+Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.55*w*2.35,Math.sin(e)*2.5*(j===M?1:bump[(i*3+j)%N]),Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.7*w*6.1*b]})})
   add(shell(rows,(y,j,i)=>mix(['#2a4f96','#35609f','#23447f','#2f58a6'][(i*3+j)%4],'#a9d2f6',j>M-2?.55:(i+j)%5===0?.25:0)),new T.MeshStandardMaterial({vertexColors:true,roughness:.7,flatShading:true}))}
  // The slides: an open channel from each mouth into the rock, and another from the rock to each exit
  const trough=(z,k1,k2,steep,r)=>{const n=10,m=8,rows=Array.from({length:n+1},(_,i)=>{const k=k1+(k2-k1)*i/n,x=S.from+(S.to-S.from)*k,y=Y+S.top*(1-(steep?Math.min(1,k*1.25)**1.4:k*k*(3-2*k)));return Array.from({length:m+1},(_,j)=>{const a=Math.PI*(1+j/m);return [x,y+r+Math.sin(a)*r-.02,z+Math.cos(a)*r]})});const g=add(shell(rows,()=>({r:1,g:1,b:1})),pipe);g.geometry.computeVertexNormals();return g}
  S.mouths.forEach((m,i)=>trough(m.z,0,.3,i===3,i===3?.42:.6));S.exits.forEach((m,i)=>trough(m.z,.72,1,i===3,i===3?.42:.6))
  const hole=(x,y,z,r,turn)=>{const a=add(new T.CircleGeometry(r,28),dark,x,y,z,false);a.rotation.y=turn;const e=add(new T.RingGeometry(r,r+.09,28),flat('#8fe3ff'),x+Math.sign(turn)*.005,y,z,false);e.rotation.y=turn}
  S.mouths.forEach((m,i)=>hole(-3.32,Y+(i===3?.95:1.5)+.5,m.z,i===3?.5:.68,-Math.PI/2));S.exits.forEach((m,i)=>hole(1.52,Y+(i===3?.04:.2)+.5,m.z,i===3?.48:.66,Math.PI/2))
  // Rubber flaps, so nothing rolls back up
  for(const e of h.extra.filter(w=>w[5].kind==='flap')){const L=e[3]-e[1];for(let i=0;i<5;i++)box(.03,.34,L/5-.03,std('#e0457b',{transparent:true,opacity:.55}),3,Y+.62,e[1]+L*(i+.5)/5,false)}
  for(const e of h.extra.filter(w=>w[5].kind==='divider')){box(4.6,.62,.24,wood,5.3,Y+.1,e[1]);box(4.7,.1,.34,snow,5.3,Y+.45,e[1]);ball(.2,snow,7.6,Y+.48,e[1])}

  // Labels, like flags of tape on a cable. The numbers change every round.
  const COL=['#ffd21f','#ff7ab8','#5fe0ff'],tag=n=>texture(400,300,(g,w,H)=>{g.fillStyle=n?COL[n-1]:'#c9d2e4';g.fillRect(0,0,w,H);g.fillStyle='#ffffffaa';g.fillRect(0,0,w,34);g.fillRect(0,H-34,w,34);g.textAlign='center';if(n)words(g,String(n),w/2,235,230,'#10183a',900);else{g.fillStyle='#8a94ab';g.fillRect(90,150,220,14)}}),tags=[0,1,2,3].map(tag)
  const sign=(x,y,z,k,back)=>{const mat=flat('#fff',{map:tags[0]}),s=group(x,y,z,0,()=>{box(.1,.98,1.3,std('#10183a'),0,0,0);for(const e of back?[-1,1]:[-1]){const m=add(new T.PlaneGeometry(1.2,.9),mat,e*.06,0,0,false);m.rotation.y=e*Math.PI/2}});s.scale.setScalar(k);return {s,mat}}
  const topY=Y+S.top,tops=S.mouths.map((m,i)=>{for(const e of [-1,1])rod(.05,1.9,wood,S.from+.1,topY+.85,m.z+e*(m.half+.02),.06);return sign(S.from+.1,topY+1.45,m.z,i===3?.62:.86)})
  const above=group(S.to-.12,0,0,0,()=>{}),ends=S.exits.slice(0,3).map((m,i)=>{let sign2;return inside(above,()=>{for(const e of [-1,1])rod(.06,4.5,wood,0,2.25,m.z+e*.78,.08);sign2=sign(0,4.35,m.z,1.1,true);if(!i)out.pennant=group(0,4.95,m.z,0,()=>{rod(.03,.9,std('#f4f8ff'),0,.4,0);for(const e of [-1,1]){const f=add(new T.PlaneGeometry(.62,.42),flat('#1f74ee'),e*.004,.62,.33,false);f.rotation.y=e*Math.PI/2}});return sign2})})
  const marks=S.exits.slice(0,3).map((m,i)=>{const mat=flat('#fff',{map:tags[0]}),p=lay(new T.PlaneGeometry(1.2,.9),mat,6.9-(i===0?.1:0),Y+.012,[-2.4,.2,3.2][i]);p.rotation.z=-Math.PI/2;return mat})
  out.tick=(t,b)=>{above.visible=!b||b.x<S.to} // down in the bay, the numbers on the floor are enough
  let lit=-1;out.aimed=i=>{if(i===lit)return;tops.forEach((t,n)=>t.s.scale.setScalar((n===3?.62:.86)*(n===i?1.22:1)));lit=i}
  out.reset=mix=>{const row=S.wires[mix%3];tops.forEach((t,i)=>t.mat.map=tags[i===3?0:labelOf(row[i],mix)]);ends.forEach((t,i)=>t.mat.map=tags[labelOf(i,mix)]);marks.forEach((m,i)=>m.map=tags[labelOf(i,mix)])}
  tops.forEach((t,i)=>toy(S.from,topY+1.6,S.mouths[i].z,.6,fx=>{fx.blip();fx.say(i===3?fx.pick(['Blank. Somebody was in a hurry.','No label. This is how mysteries start.']):fx.pick(['Same number at the other end. That’s the whole system.','A label at one end is only half a label.']),i===3?'watch':'happy');play(700,k=>{t.s.rotation.x=wobble(k,3)*.12})}))
  toy(-.9,2,0,1.5,fx=>{fx.echo(300);fx.say(fx.pick(['Hello in there! …It’s dark in there.','A very tidy tangle, if you could see it.']),'happy')})

  // Two bats, wearing matching labels
  const bat=(x,y,z,n)=>{const wings=[],g=group(x,y,z,0,()=>{const fur=matte('#4a3d78'),skin=std('#7a63b8',{side:T.DoubleSide,roughness:.8});ball(.24,fur,0,0,0).scale.y=1.15;ball(.19,fur,-.04,.3,0);for(const s of [-1,1]){const e=rod(0,.2,fur,-.02,.52,s*.11,.07);e.rotation.x=s*.25;ball(.045,flat('#fff'),-.19,.34,s*.075,false);ball(.022,flat('#10183a'),-.23,.34,s*.075,false)
    const f=new T.Shape([[0,.14],[.5,.3],[.95,.12],[.78,-.12],[.56,-.02],[.38,-.2],[.2,-.06],[0,-.16]].map(p=>new T.Vector2(...p)));wings.push(group(0,0,s*.16,s>0?-Math.PI/2:Math.PI/2,()=>add(new T.ShapeGeometry(f),skin)))}
    const m=add(new T.PlaneGeometry(.34,.255),flat('#fff',{map:tags[n],side:T.DoubleSide}),-.27,-.02,0,false);m.rotation.y=-Math.PI/2});return {g,wings,x,y,z}}
  const perch=[2.2,3.7],bats=perch.map((z,i)=>bat(12.4,4.5,-6.2+i*1.5,2));rod(.07,4.4,std('#2f58a6'),12.55,5.25,-5.4,.07).rotation.x=Math.PI/2;for(const z of [-7.4,-3.4])rod(.09,5.3,wood,12.55,2.65,z,.12)
  bats.forEach((b,i)=>{b.g.rotation.x=Math.PI;b.y=4.75;b.g.position.y=b.y})
  toy(12.4,4.7,-5.4,1.4,fx=>{for(let i=0;i<5;i++)setTimeout(()=>fx.note(9+i%2),i*110);fx.say(fx.pick(['Two bats, one label each. They always find each other.','Bat 2 to bat 2. Good connection.']),'happy')
   play(3200,k=>bats.forEach((b,i)=>{const s=Math.sin(k*Math.PI),a=k*Math.PI*4+i*Math.PI;b.g.rotation.x=k<.06||k>.96?Math.PI:0;b.g.position.set(b.x-s*3+Math.cos(a)*s*1.5,b.y+s*.6+Math.sin(a*1.5)*s*.5,b.z+s*1.6+Math.sin(a)*s*1.6);b.wings.forEach((w,j)=>{w.rotation.x=k===1?0:Math.sin(k*90)*.8*(j?1:1)});if(k===1)b.g.position.set(b.x,b.y,b.z)}))})
  const wild=[[-13.6,-6.4,1.7,'#8f9bff'],[-9,-7,2,'#5fd8ff'],[-4.2,-8,2.5,'#ff8fd0'],[2.4,-7.8,2.1,'#5fd8ff'],[8,-7.6,2,'#b48bff'],[15.6,-2,2.2,'#5fe0c8'],[15.4,4,2.4,'#8f9bff'],[7,7,1.6,'#5fd8ff'],[-2,7.6,1.6,'#b48bff'],[-8,7,1.7,'#5fe0c8'],[16.6,-8.6,2.8,'#5fd8ff']]
  crystals(wild.flatMap(([x,z,k,c],i)=>bunch(x,0,z,k,c,i)));for(const [x,z,k,c] of wild)glow(k*2.6,k*2.6,c,x,.04,z,.5).raycast=()=>{}
  toy(-4.2,1.8,-8,1.3,fx=>{fx.note(4);fx.note(6);fx.say('Pretty. And no label needed.','happy')})
  const {group:man,hat}=snowman(14.4,.05,1.4,1,-2.8,'#5fd8ff');toy(14.4,1.2,1.4,.85,fx=>{fx.note(2);fx.say('He labels everything. Look, there’s one on his hat.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  duck(toy,8.6,.03,6.4,-1.9,{cool:true})
  bulbs([[4.6,2.9,-6],[8,2.8,-6.2],[11.4,2.9,-5.9]]);for(const [x,z] of [[4.6,-6],[8,-6.2]])rod(.05,2.85,wood,x,1.42,z,.07)
  out.reset(0)
 },
 levels(h,toy,out){
  const Y=h.y,M=METER,wood=std('#6b4632',{roughness:.9}),snow=matte('#eaf4ff'),dark=std('#1b2130'),up=(x,z)=>Y+h.rise(x,z)
  cavern(73);course(h,0,out.edges,{rail:CEDAR});surfaces({...h,ice:[]});banks(h,27,(x,z)=>z<5&&z>-5&&x>-9.2&&x<1.9,CAVE)
  // Slopes and shelves: ice below, turf in the middle, yellow ice above, and red at the top
  const sheet=(x1,z1,x2,z2,o,dy=.006)=>{const g=new T.PlaneGeometry(x2-x1,z2-z1),a=g.attributes.position,z=(z1+z2)/2;for(let i=0;i<4;i++){const x=a.getX(i)<0?x1:x2,y=a.getY(i)-z;a.setXYZ(i,x,y,h.rise(x,z));g.attributes.uv.setXY(i,x/5,y/5)}g.computeVertexNormals();lay(g,new T.MeshStandardMaterial(o),0,Y+dy,0).receiveShadow=true}
  const ice={map:iceMap(),roughness:.07,metalness:.15};sheet(M.start,.4,M.low,4.2,ice);sheet(M.low,.4,M.green,4.2,ice);sheet(M.yellow,.4,M.red,4.2,{color:'#ffd21f',roughness:.12,emissive:'#7a5a00',emissiveIntensity:.35});sheet(M.red,.4,M.end,4.2,{color:'#e0342b',roughness:.4,emissive:'#7a0f0a',emissiveIntensity:.6});sheet(-2.4,-2.8,1.7,.4,ice)
  for(const [x,z1,z2] of [[M.start,.4,4.2],[M.green,.4,4.2],[M.yellow,.4,4.2],[-2.4,-2.8,.4],[1.66,-2.8,.4]])lay(new T.PlaneGeometry(.08,z2-z1),flat('#fff'),x,up(x,(z1+z2)/2)+.012,(z1+z2)/2);lay(new T.PlaneGeometry(4.1,.08),flat('#fff'),-.35,up(0,-1)+.012,-2.8)
  // The balcony wall between the low lane and the high green
  box(6.8,Y+M.up+.24,.24,matte(CEDAR,{roughness:.6}),-6,(Y+M.up+.24)/2,M.edge);box(6.86,.035,.07,flat('#1f74ee'),-6,Y+M.up+.255,M.edge,false);rod(.12,Y+M.up+.24,matte(CEDAR),-2.6,(Y+M.up+.24)/2,M.edge)

  // The meter: bars across the lane, crystals beside it, and a tall display at the end. All of them follow the ball.
  const N=15,X=i=>M.start+(M.end-.5-M.start)*(i+.5)/N,kind=i=>X(i)<M.green?0:X(i)<M.yellow?1:X(i)<M.red?2:3,OFF=['#1d5a78','#1f6b45','#7a651a','#7a2320'].map(c=>new T.Color(c)),ON=['#6fe8ff','#3dff8a','#ffe03a','#ff4a3a'].map(c=>new T.Color(c)),all=[...Array(N).keys()]
  const bars=plant(new T.BoxGeometry(1,1,3.5/.13),flat('#fff'),all.map(i=>[X(i),up(X(i),2)+.012,2.3,.13,.02,'#ffffff']));bars.castShadow=false
  const gems=crystals(all.flatMap(i=>{const q=.8+i*.17;return [[X(i),up(X(i),5)-.35,5.05,.27,q+.35,'#ffffff',(i%3-1)*.08,.06]]}))
  const TX=8.1,TZ=.6;group(TX,0,TZ,0,()=>{box(.5,6.2,2.7,dark,0,3.1,0);box(.7,.2,2.9,snow,0,6.28,0);box(.9,.5,3,wood,0,.2,0)})
  const leds=plant(new T.BoxGeometry(1,1,1.05/.1),flat('#fff'),all.map(i=>[TX-.29,.95+i*.34,TZ-.55,.1,.27,'#ffffff']));leds.castShadow=false
  const say=['Too quiet','Just right','Careful','Too loud'];for(const [n,y] of [[0,1.75],[1,3.55],[2,5.05],[3,5.75]]){const m=add(new T.PlaneGeometry(1.25,.36),flat('#fff',{map:card(500,144,'#1b2130',g=>words(g,say[n],250,98,84,['#6fe8ff','#3dff8a','#ffe03a','#ff6a5a'][n]))}),TX-.27,y,TZ+.66,false);m.rotation.y=-Math.PI/2}
  let shown=-2,peak=0;const light=n=>{if(n===shown)return;shown=n;for(const i of all){const c=(i<=n?ON:OFF)[kind(i)];bars.setColorAt(i,c);gems.setColorAt(i,c);leds.setColorAt(i,c)}for(const m of [bars,gems,leds])m.instanceColor.needsUpdate=true}
  let sweep=null;const run=fx=>{for(let i=0;i<N;i+=1)setTimeout(()=>{fx.note(i);fx.wake()},i*70);play(1500,k=>{sweep=k===1?null:Math.round(Math.sin(k*Math.PI)*N)-1})}
  toy(TX,3.4,TZ,1.9,fx=>{run(fx);fx.say(fx.pick(['Green is good. Yellow is a warning. Red is a phone call.','If the meter moves, the voice made it to the mixer.']),'happy')})
  for(const i of [3,7,11])toy(X(i),up(X(i),5)+.6,5.05,.7,fx=>{run(fx);fx.say(fx.pick(['It sings! The whole row sings.','Do re mi fa… loud.']),'happy')})

  // Somebody to listen to: a singer, a microphone and a speaker
  const {group:man,hat}=snowman(-12.9,.05,-1.2,1.05,-.25,'#ff7ab8');mic(-12.15,1.25,-1.35,.4,0,flat('#3fe07a'));rod(.03,1.3,dark,-12.15,.65,-1.35,.05);rod(.24,.05,dark,-12.15,.04,-1.35)
  toy(-12.9,1.3,-1.2,.95,fx=>{[0,2,4,7].forEach((n,k)=>setTimeout(()=>fx.note(n),k*180));fx.say(fx.pick(['Now sing it the way you’ll sing it in the show.','Laaa! Quiet part, then the loud part. Test both.']),'happy');play(1500,k=>{hat.position.y=1.86+Math.abs(Math.sin(k*9))*.3*(1-k);man.scale.setScalar(1.05*(1+Math.sin(k*20)*.04*(1-k)));sweep=k===1?null:Math.round((.35+.45*Math.abs(Math.sin(k*11)))*N)})})
  speaker(toy,-11.4,0,-6.2,.6,1.3,2.5,1);speaker(toy,3.6,0,-6.6,-.35,1.3,2.5,1)

  // Red crystals crowd the top of the hill
  crystals([[4.4,1.2,.38],[4.9,2,.5],[4.5,2.9,.42],[5.1,3.6,.5],[5.2,1,.45]].flatMap(([x,z,k],i)=>bunch(x,up(x,2)-.05,z,k*1.5,'#ff5a4a',i)));glow(4,5,'#ff4a3a',4.6,up(4.6,2)+.03,2.3,.5).raycast=()=>{}
  const [P0]=h.posts,gem=group(P0.x,up(P0.x,P0.z),P0.z,0,()=>crystals(bunch(0,-.1,0,1.1,'#5fe0c8')));toy(P0.x,Y+1.4,P0.z,.75,fx=>{fx.note(6);fx.say('In tune, and on time.','happy');play(800,k=>{gem.scale.setScalar(1+wobble(k,3)*.08)})})
  const wild=[[-7,-6.8,1.9,'#5fd8ff'],[-2.6,-7,2.3,'#b48bff'],[1,-8,2,'#5fe0c8'],[7.6,-5.6,2.4,'#8f9bff'],[11.4,-3.4,2.6,'#5fd8ff'],[11,4.6,2.4,'#ff8fd0'],[6.4,7.4,1.8,'#8f9bff'],[-14,3,1.6,'#5fe0c8'],[13.6,-8.4,2.8,'#b48bff']]
  crystals(wild.flatMap(([x,z,k,c],i)=>bunch(x,0,z,k,c,i)));for(const [x,z,k,c] of wild)glow(k*2.6,k*2.6,c,x,.04,z,.5).raycast=()=>{}
  duck(toy,3,.03,-2.4,-2.7,{cool:true})
  bulbs([[-9.8,3,-5.4],[-5,2.9,-5.8],[.4,3,-5.5]]);for(const [x,z] of [[-9.8,-5.4],[-5,-5.8],[.4,-5.5]])rod(.05,2.95,wood,x,1.47,z,.07)
  out.reset=()=>{peak=-1;sweep=null}
  out.tick=(t,b)=>{const on=b&&b.z>M.edge?Math.floor((b.x-M.start)/(M.end-.5-M.start)*N):b?.open===undefined?-1:7;light(sweep??on);gems.visible=!b||b.moving||b.z<M.edge||b.x<M.green-.1} // out of the way when the camera turns to look out the side
  out.reset();out.tick(0)
 },
 preview(h,toy,out){
  const Y=h.y,S=LIFTS,wood=std('#6b4632',{roughness:.9}),dark=std('#1b2130'),steel=std('#54608c',{metalness:.35}),snow=matte('#fff6f4'),HUE=['#ffd21f','#5fe0ff']
  summit(11);slope([-3.7,17.6],[-10.4,10.4],(x,z)=>1.98*smooth(-3.9,3.1,x)*(1-smooth(13.6,17.4,x))*(1-smooth(5.4,9.8,Math.abs(z)))-.04)
  course(h,0,out.edges,{rail:CEDAR});surfaces({...h,powder:h.powder.slice(0,1)});banks(h,33,(x,z)=>x>-5,DUSK)
  group(0,S.low,0,0,()=>surfaces({...h,ice:[],powder:h.powder.slice(1)}))
  const lumps=[];{const q=rand(5);for(let i=0;i<26;i++){const x=4+i*.37,s=i%2?1:-1;lumps.push([x,1.9,s*q(5.4,5.9),q(.7,1.1),q(.25,.4)]);if(i%3===0)lumps.push([q(13.9,14.4),1.85,q(-3.4,3.4),q(.7,1),q(.3,.45)])}}plant(new T.SphereGeometry(1,16,10),matte('#fff'),lumps.map((s,i)=>[...s,DUSK[i%3]]))
  for(const w of h.extra)if(w[5].kind==='fence'){const L=w[2]-w[0];box(L,.5,.22,wood,w[0]+L/2,Y+S.low+.2,w[1]);box(L+.1,.12,.32,snow,w[0]+L/2,Y+S.low+.5,w[1]);ball(.19,snow,w[2],Y+S.low+.5,w[1])}
  for(const w of h.extra.filter(w=>w[5].kind==='flap')){const L=w[3]-w[1];for(let i=0;i<4;i++)box(.03,.34,L/4-.04,std('#e0457b',{transparent:true,opacity:.5}),S.to,Y+S.low+.2,w[1]+L*(i+.5)/4,false)}

  // The overhead rails the chairs hang from: a dark one to each stop, and a gold one to the top station
  const rails=group(0,0,0,0,()=>{}),HIGH=2.05,over=(mouth,exit,c,r)=>cable([[S.from-1.5,Y+HIGH,S.mouths[mouth].z],...Array.from({length:9},(_,i)=>{const [x,y,z]=slideAt(h,mouth,exit,i/8);return [x,Y+y+HIGH,z]}),[S.to+1.1,Y+S.low+HIGH,S.exits[exit].z]],c,r,std(c,{metalness:.3}))
  inside(rails,()=>{over(0,0,'#54608c',.032);over(1,1,'#54608c',.032);over(0,2,'#e8a52e',.024);over(1,2,'#e8a52e',.024)
   for(const s of [-1,1])rod(.11,S.low+HIGH+.6,steel,S.to+1.1,(S.low+HIGH+.6)/2,s*5.3,.16);box(.2,.2,10.8,steel,S.to+1.1,Y+S.low+HIGH+.1,0)})
  const chair=c=>group(0,-9,0,0,()=>{const m=std(c,{roughness:.4});box(.98,.07,1.12,m,0,-.05,0);for(const s of [-1,1]){rod(.035,1.72,steel,0,.82,s*.55);box(.7,.06,.06,m,0,.5,s*.55)}box(.09,.09,1.18,steel,0,1.68,0);rod(.045,.36,steel,0,1.86,0);const w=rod(.13,.07,dark,0,2.04,0);w.rotation.x=Math.PI/2})
  const wait=[0,1].map(i=>chair(HUE[i])),away=[0,1].map(i=>chair(HUE[i])),took=[-9,-9]

  // The stations: a number and a sign that says Now, Next or Wait
  const status=[['NOW','#e0342b'],['NEXT','#1f9d57'],['WAIT','#4b5675'],['LEAVING','#e0342b'],['LEAVING','#ffffff']].map(([t,c])=>card(420,150,c,g=>words(g,t,210,106,t.length>5?76:92,c==='#ffffff'?'#e0342b':'#fff',900)))
  const num=[0,1].map(i=>card(220,220,HUE[i],g=>words(g,String(i+1),110,176,190,'#10183a',900)))
  const posts=S.mouths.map((m,i)=>inside(group(0,0,0,0,()=>{}),all=>{const mat=flat('#fff',{map:status[2]}),bar=group(S.from+.1,Y,m.z-m.half,0,()=>{box(.1,.12,m.half*2-.1,std('#e0342b'),0,.34,m.half,false);for(let k=0;k<3;k++)box(.12,.13,.2,flat('#fff'),0,.34,m.half*(.4+k*.6),false)})
   for(const s of [-1,1]){box(.26,2.9,.26,wood,S.from+.12,Y+1.3,m.z+s*(m.half+.16));box(.4,.12,.4,snow,S.from+.12,Y+2.8,m.z+s*(m.half+.16))}
   box(.2,.78,2.2,dark,S.from+.1,Y+2.36,m.z);const n=add(new T.PlaneGeometry(.66,.66),flat('#fff',{map:num[i]}),S.from-.02,Y+2.36,m.z-.72,false),s=add(new T.PlaneGeometry(1.36,.5),mat,S.from-.02,Y+2.36,m.z+.32,false);n.rotation.y=s.rotation.y=-Math.PI/2
   return {mat,bar,all}}))

  // The big screen in the middle: what is on now, and what comes next
  const view=(now,next)=>card(1024,560,'#0f1530',g=>{for(const [x,n,t,c,k] of [[34,now,'NOW','#e0342b','Program'],[524,next,'NEXT','#1f9d57','Preview']]){g.fillStyle=c;g.fillRect(x,34,466,492);g.fillStyle='#8fa6dc';g.fillRect(x+18,52,430,330);g.fillStyle='#fff';g.beginPath();g.moveTo(x+18,382);g.lineTo(x+150,210);g.lineTo(x+250,310);g.lineTo(x+350,170);g.lineTo(x+448,382);g.fill();g.fillStyle=HUE[n];g.beginPath();g.arc(x+233,210,112,0,7);g.fill();words(g,String(n+1),x+233,276,190,'#10183a',900);words(g,t,x+233,460,82,'#fff',900);words(g,k,x+233,508,38,'#ffffffdd',700)}})
  const views=[0,1].map(a=>[0,1].map(b=>view(a,b))),SX=S.from+1.1,face=flat('#fff',{map:views[0][1]});group(SX,Y-.55,-.1,-Math.PI/2,()=>{for(const s of [-1,1])box(.2,3,.2,wood,s*1.2,1.4,-.2);box(3.25,1.98,.2,dark,0,3.05,-.02);box(3.35,.16,.4,snow,0,4.1,0);add(new T.PlaneGeometry(3,1.64),face,0,3.12,.1,false);box(3,.1,.03,std('#2b3345'),0,2.2,.1,false)})
  const bar=box(.04,.1,1,flat('#ffffff'),SX-.13,Y+1.65,-.1,false)
  toy(SX,Y+2.55,-.1,1.5,fx=>{fx.blip();fx.say(fx.pick(['Now is program. Next is preview. That’s the whole job.','Check what’s next before you press anything.']),'happy');play(600,k=>{face.color.setScalar(1+wobble(k,4)*.4)})})
  S.mouths.forEach((m,i)=>toy(S.from,Y+2.4,m.z,.85,fx=>{fx.note(i*3);fx.note(i*3+2);fx.say(i?'Lift 2. Lovely view, longer walk.':'Lift 1. It lets you off on the cup’s side.','happy')}))

  let seen=-1;out.reset=()=>{took[0]=took[1]=-9}
  out.tick=(t,b)=>{
   const L=liftTurn(t),blink=L.left<BLINK,swing=calm.matches?0:Math.sin(t*2.4)*.03,on=b?.slide
   if(on)took[on.mouth]=on.from??=L.n
   face.map=views[L.now][L.next];bar.scale.z=Math.max(.01,L.left/LOAD)*3;bar.material.color.set(blink?'#ff5a4a':'#ffffff')
   rails.visible=!b||b.x<S.to+.5||b.open===undefined // off the lift, nothing hangs over the ball
   for(const i of [0,1]){
    const now=L.now===i,taken=took[i]===L.n
    posts[i].all.visible=on?.mouth!==i||on.k<.06 // out of the way once the chair has left
    posts[i].mat.map=status[now?blink?3+(calm.matches?0:Math.floor(t*6)%2):0:L.next===i?1:2]
    posts[i].bar.rotation.x=-1.35*(now?Math.min(1,L.into*4):L.before===i?Math.max(0,1-L.into*4):0)
    const w=wait[i],ready=now&&!taken||!now&&L.next===i;w.visible=ready;if(ready){const drop=now?Math.max(0,1-L.into*3.4):1;w.position.set(S.from+.62+drop*.5,Y+drop*1.15,S.mouths[i].z);w.rotation.x=swing}
    const a=away[i];if(on?.mouth===i){const [x,y,z]=slideAt(h,i,on.exit,Math.min(1,on.k));a.visible=true;a.position.set(x,Y+y,z);a.rotation.x=swing*2}
    else{const k=(L.into*S.pace)/(S.to-S.from);a.visible=L.before===i&&took[i]!==L.n-1&&k<1;if(a.visible){const [x,y,z]=slideAt(h,i,2,k);a.position.set(x,Y+y,z);a.rotation.x=swing*2}}
   }}
  out.aimed=i=>posts.forEach((p,k)=>p.mat.color.setScalar(i===k?1.35:1))

  // Chair nine, parked for the day, with somebody asleep on it
  const nap=group(-7.4,0,-7.6,-.3,()=>{for(const s of [-1,1])rod(.1,4,steel,0,2,s*1.5,.15);box(.16,.16,3.3,steel,0,4,0);rod(.05,2.3,steel,0,2.9,-.9);rod(.05,2.3,steel,0,2.9,.9);box(1,.12,2.1,std('#e0457b'),0,1.45,0);box(.12,.9,2.1,std('#e0457b'),.5,1.9,0)
   const p=add(new T.PlaneGeometry(.6,.6),flat('#fff',{map:card(200,200,'#fff',g=>words(g,'9',100,158,170,'#10183a',900))}),-.09,4.35,0,false);p.rotation.y=-Math.PI/2;box(.1,.7,.7,dark,0,4.35,0)})
  const {g:bear,head}=inside(nap,()=>sleeper(-.05,1.52,0,0))
  const zed=['z','z','Z'].map((c,i)=>{const m=add(new T.PlaneGeometry(.5+i*.16,.5+i*.16),flat('#fff',{map:texture(128,128,g=>{g.fillStyle='#ffffff';g.font='900 110px Inter,Arial,sans-serif';g.textAlign='center';g.fillText(c,64,104)}),transparent:true}),-8-i*.1,3+i*.55,-8+i*.35,false);out.signs.push(m);return m}),tick=out.tick
  out.tick=(t,b)=>{tick(t,b);if(!calm.matches)zed.forEach((z,i)=>{z.position.y=2.9+i*.5+(t*.35%1)*.5;z.material.opacity=Math.sin((t*.35%1)*Math.PI)*.9})}
  toy(-7.6,2.3,-7.8,1.4,fx=>{fx.purr();fx.say(fx.pick(['Shh. He’s been on chair nine since lunch.','Five more minutes, he says.']),'happy');play(1600,k=>{bear.scale.y=1+Math.sin(k*Math.PI*3)*.08*(1-k);head.rotation.x=.35+Math.sin(k*Math.PI)*.5})})
  const {group:man,hat}=snowman(12.4,Y+S.low-.42,6.3,1,-2.2,'#ffd21f');toy(12.4,3.3,6.3,.9,fx=>{fx.note(4);fx.say('He took lift 2. No regrets.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  duck(toy,-6.6,.03,6.3,-1.9,{cool:true})
  const P0=h.posts[0];group(0,Y+S.low-.02,0,0,()=>shakyPine(toy,P0.x,P0.z,1.7));pines([[-16,-9,4],[-18,6,4.6],[-1,-9.4,3.4],[-13.8,-10.6,5],[2,9.6,3.6],[-11,9.4,4.2],[16.6,-9.6,4.4],[19,7.4,5],[22,-3,4.6],[23.6,1.8,3.6]])
  bulbs([[4.2,5.1,-5.9],[8.4,5,-6.3],[12.6,5.1,-5.9]]);for(const [x,z] of [[4.2,-5.9],[8.4,-6.3],[12.6,-5.9]])rod(.05,5.1,wood,x,2.55,z,.07)
  out.tick(0)
 },
 countdown(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),dark=std('#1b2130'),snow=matte('#fff6f4'),up=x=>Y+h.rise(x)
  summit(23);slope([-5,15.6],[-9.6,9.6],(x,z)=>(up(Math.max(x,-5.1))-.42)*(1-smooth(4.9,9.2,Math.abs(z)))*(1-smooth(13.4,15.4,x))-.03)
  course(h,0,out.edges,{rail:CEDAR});surfaces({...h,ice:[],powder:[]});banks(h,37,(x,z)=>x<1&&x>-14.6,DUSK)
  // Snow that follows the ground: packed tracks on the ramp and deep snow on the hill
  const sheet=(x1,z1,x2,z2,map,size,dy,o)=>{const g=new T.PlaneGeometry(x2-x1,z2-z1),a=g.attributes.position,z=(z1+z2)/2,e=.001;for(let i=0;i<4;i++){const l=a.getX(i)<0,x=l?x1:x2,y=a.getY(i)-z;a.setXYZ(i,x,y,h.rise(l?x+e:x-e));g.attributes.uv.setXY(i,x/size,y/size)}g.computeVertexNormals();lay(g,new T.MeshStandardMaterial({map,...o}),0,Y+dy,0).receiveShadow=true}
  const ice={roughness:.07,metalness:.15};sheet(JUMP.down,-1,JUMP.flat,1,iceMap(),5,.007,ice);sheet(JUMP.flat,-1,JUMP.x,1,iceMap(),5,.007,ice);sheet(-5.17,-4.2,-3,4.2,snowMap(),4,.01,{roughness:1});sheet(-3,-4.2,1,4.2,snowMap(),4,.01,{roughness:1})
  for(const s of [-1,1]){sheet(JUMP.down,s*.42-.05,JUMP.flat,s*.42+.05,null,1,.012,{color:'#3d7fc4'});sheet(JUMP.flat,s*.42-.05,JUMP.x,s*.42+.05,null,1,.012,{color:'#3d7fc4'})}
  {const q=rand(6),l=[];for(let z=-4;z<4.1;z+=.24)l.push([1+q(-.12,.12),up(1),z,q(.14,.22),q(.05,.09)]);plant(new T.SphereGeometry(1,12,8),matte('#fff'),l)}
  for(const [y,...pts] of [[up(-10),[-10.6,-1.9],[-9.2,-1],[-9.2,1],[-10.6,1.9]],[Y,[12,-4.2],[13.4,-2.8],[13.4,2.8],[12,4.2]]]){const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])))),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/7,u.getY(i)/7);lay(g,new T.MeshStandardMaterial({map:art().turf,roughness:1}),0,y,0).receiveShadow=true}
  // How far did you fly? Lines and flags along the hill
  const sticks=[];for(const [x,n] of [[-2,3],[1.6,7],[5,10],[8.4,13]]){sheet(x-.05,-4.1,x+.05,4.1,null,1,.016,{color:x<1?'#e0457b':'#ffffff',roughness:.8})
   for(const s of [-1,1]){sticks.push([x,up(x)+.5,s*4.75,.04,1.2,'#6b4632']);const m=add(new T.PlaneGeometry(.95,.62),flat('#fff',{map:card(260,170,'#e0457b',g=>words(g,n+' m',130,120,96,'#fff',900)),side:T.DoubleSide}),x-.02,up(x)+1.25,s*4.75,false);m.rotation.y=-Math.PI/2}}
  // The ramp: a timber frame, and lights along both sides that count down
  {const beams=[];for(let i=0;i<4;i++){const x=-9.1+i*1.25,t=up(x);for(const s of [-1,1]){beams.push([x,t/2,s*1.2,.16,t+.1,'#6b4632']);const d=rod(.05,1.7,wood,x+.6,t*.45,s*1.24);d.rotation.z=.8}}plant(new T.BoxGeometry(1,1,1),matte('#fff'),beams);plant(new T.CylinderGeometry(1,1,1,8),matte('#fff'),sticks)}
  const lamps=[],LAMP=['#4b5675','#ffc02e','#3dff8a'].map(c=>new T.Color(c));for(const s of [-1,1])for(let i=0;i<5;i++)lamps.push([JUMP.down+.4+i*.86,up(JUMP.down+.4+i*.86)+.42,s*1.02,.11,.11,'#ffffff'])
  const row=plant(new T.SphereGeometry(1,12,10),flat('#fff'),lamps);row.castShadow=false
  const lip=lay(new T.PlaneGeometry(.34,1.86),flat('#3dff8a',{transparent:true,opacity:.3}),JUMP.x-.2,up(JUMP.x)+.016,0),halo=glow(4,4,'#3dff8a',JUMP.x-.3,up(JUMP.x)+.05,0,0);halo.raycast=()=>{}
  // The clock
  const faces=['GO!',1,2,3,4,5].map(n=>card(512,420,n==='GO!'?'#1f9d57':n<3?'#c9372c':'#10183a',g=>words(g,String(n),256,n==='GO!'?290:345,n==='GO!'?230:380,'#fff',900))),face=flat('#fff',{map:faces[5]}),CX=-6.3,CZ=-2.3 // close to the ramp, so it also fits on a phone
  const clock=group(CX,0,CZ,-Math.PI/2-.12,()=>{for(const s of [-1,1])box(.14,4,.14,wood,s*.66,2,-.1);box(1.72,1.46,.2,dark,0,3.75,0);box(1.84,.14,.36,snow,0,4.53,0);add(new T.PlaneGeometry(1.56,1.28),face,0,3.75,.11,false)})
  toy(CX,3.75,CZ,1,fx=>{for(let i=0;i<3;i++)setTimeout(()=>fx.note(0),i*260);setTimeout(()=>fx.note(5),780);fx.say(fx.pick(['Three, two, one… and then what? Agree on that first.','At zero, the speaker gets one more sentence. That’s the deal.']),'happy');play(900,k=>{clock.rotation.z=wobble(k,3)*.03})})
  let shown=-1;out.tick=t=>{const z=toZero(t),n=Math.abs(z)<.35?0:Math.ceil(z<0?-z:5-z);if(n!==shown){shown=n;face.map=faces[n];lamps.forEach((_,i)=>row.setColorAt(i,LAMP[n===0?2:5-i%5>=n?1:0]));row.instanceColor.needsUpdate=true}const k=(spring(t)-.2)/.75;lip.material.opacity=.22+k*.78;halo.material.opacity=k*.9}
  // The judges
  const marks=[...Array(11).keys()].flatMap(n=>[n,n+.5]).filter(n=>n>=4&&n<=10),score=new Map(marks.map(n=>[n,card(260,200,'#fff',g=>words(g,n===10?'10':n.toFixed(1),130,142,n===10?150:120,'#10183a',900))])),JX=8.4,JZ=-6.5
  const jury=[-1.25,0,1.25].map((d,i)=>{const x=JX+d*.9,z=JZ+d*.42,o={};group(x,.36,z,-2.05,()=>{o.duck=group(0,1,0,0,()=>{const y=std(['#ffd23c','#ffffff','#8fd0ff'][i],{roughness:.4});ball(.3,y,0,.2,0).scale.set(1.2,.85,1);ball(.21,y,.17,.55,0);const k=ball(.09,std('#ff8a2a'),.38,.52,0,false);k.scale.set(1.2,.5,1);for(const s of [-1,1])ball(.035,dark,.33,.62,s*.1,false);if(i===1)box(.05,.09,.36,dark,.36,.63,0,false);else{rod(.17,.05,dark,.1,.75,0);rod(.12,.16,dark,.1,.84,0)}})
   o.card=group(.42,1.05,0,0,()=>{rod(.025,.6,wood,0,.1,0);const m=flat('#fff',{map:score.get(9.5)}),p=add(new T.PlaneGeometry(.78,.6),m,.03,.62,0,false);p.rotation.y=Math.PI/2;box(.04,.66,.84,dark,0,.62,0);o.mat=m});o.card.visible=false});return o})
  group(JX,.36,JZ,-2.05+Math.PI/2,()=>{box(4,.95,.5,std('#1f6fe6',{roughness:.7}),0,.45,.52);box(4.1,.1,.66,snow,0,.96,.52);const m=add(new T.PlaneGeometry(2.6,.55),flat('#fff',{map:card(780,165,'#1f6fe6',g=>words(g,'THE JUDGES',390,118,104,'#fff',900))}),0,.5,.78,false)})
  const vote=(base,keep)=>{jury.forEach((j,i)=>{const n=Math.max(4,Math.min(10,Math.round((base+[-.5,.5,0][i])*2)/2));j.mat.map=score.get(n);j.card.visible=true;play(600+i*160,k=>{j.card.position.y=.45+Math.min(1,k*1.6)*.6;j.duck.position.y=1+Math.abs(Math.sin(k*Math.PI*2))*.25*(1-k)})});clearTimeout(vote.t);vote.t=setTimeout(()=>jury.forEach(j=>j.card.visible=false),keep)}
  let flying=false;out.jump=()=>{flying=true};out.landed=x=>{if(flying){flying=false;vote(6+(x+2.5)*.7,6000)}};out.reset=()=>{flying=false;jury.forEach(j=>j.card.visible=false)}
  toy(JX,1.7,JZ,1.7,fx=>{fx.quack();vote(4+Math.random()*6,3000);fx.say(fx.pick(['The judges are ducks. They’re tough but fair.','Quack, quack, quack. High praise.']),'happy')})
  // Slalom poles
  h.posts.forEach((p,i)=>{const c=['#e0342b','#1f6fe6','#e0342b'][i],g=group(p.x,up(p.x),p.z,0,()=>{rod(.05,1.5,std(c),0,.7,0);const f=add(new T.PlaneGeometry(.6,.4),flat(c,{side:T.DoubleSide}),0,1.2,.32,false);f.rotation.y=Math.PI/2;rod(.16,.14,std(c),0,.07,0)});toy(p.x,up(p.x)+1,p.z,.55,fx=>{fx.blip();play(900,k=>{g.rotation.z=wobble(k,4)*.3})})})
  const {group:man,hat}=snowman(14.9,.05,2.2,1.05,-2.9,'#1f6fe6');toy(14.9,1.3,2.2,.95,fx=>{fx.note(5);fx.say('He’s the landing crew. He hasn’t moved yet.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.5;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  duck(toy,2.4,.4,7.4,-1.8,{cool:true})
  pines([[-15,-8,4.4],[-17,7,4.8],[-9,-8.6,4],[-7.4,8.4,3.8],[-1,-11.4,4.6],[4,11,4.2],[13,-10,4],[17,-7,5],[20,6.6,4.6],[-12.6,10,5],[24,-1.4,4.2]])
  bulbs([[-6,3.4,5.8],[-.5,2.9,6.2],[5,2.6,6.2]]);for(const [x,z,t] of [[-6,5.8,3.4],[-.5,6.2,2.9],[5,6.2,2.6]])rod(.05,t,wood,x,t/2,z,.07)
  out.reset();out.tick(0)
 },
 contingency(h,toy,out){
  const Y=h.y,wood=std('#6b4632',{roughness:.9}),dark=std('#1b2130'),snow=matte('#fff6f4'),q=rand(19)
  summit(37);course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,41,(x,z)=>z<-5&&x<8,DUSK)
  // The mountainside the snow comes from: rock with three smooth chutes in it
  const SHUTE=[4,.3,-3.5],steep=(x,z)=>{const k=Math.max(0,(-5.35-z)/9.4),d=Math.min(...SHUTE.map(c=>Math.abs(x-c)));return -.1+9.2*k**.8*(1-smooth(6.5,12.5,Math.abs(x-.2)))*(1+.13*Math.sin(x*2.3+z))*(d<1.3?.86:1)}
  {const n=26,m=9,p=rand(8),rows=Array.from({length:m+1},(_,j)=>Array.from({length:n+1},(_,i)=>{const x=-12.8+26*i/n+(j&&j<m?p(-.25,.25):0),z=-5.35-9.4*j/m+(j&&j<m?p(-.3,.3):0);return [x,steep(x,z),z]})),back=rows.at(-1).map(([x,y,z])=>[x*1.1,-.2,z-7]);rows.push(back)
   const g=add(shell(rows,(y,j,i)=>{const x=-12.8+26*(i+.5)/n,near=Math.min(...SHUTE.map(c=>Math.abs(x-c)));return new T.Color(y>6.6?(i+j)%2?'#fff6f4':'#ffe9e4':near<1.15?(i+j)%2?'#b79fd2':'#a98fc8':(i*3+j)%5<2?'#f3dde8':(i+j)%2?'#8a7299':'#775f88')}),new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true,side:T.DoubleSide}));g.receiveShadow=true}
  // Each slide: snow that rushes down a chute and settles on the short way
  const clouds=SLIPS.map((p,n)=>Array.from({length:6},(_,i)=>{const m=add(new T.PlaneGeometry(3.4,3.4),flat('#fff',{alphaMap:soft,transparent:true,opacity:0,depthWrite:false}),0,-9,0,false);m.raycast=()=>{};out.signs.push(m);return {m,x:q(-1,1),r:q(.5,1),late:i*.09}}))
  const puff=(n,k)=>clouds[n].forEach(c=>{const e=Math.max(0,Math.min(1,(k-c.late)/.6)),x=SHUTE[n===3?1:n]+c.x*(n===3?4:1.1),z=-11+e*6.6;c.m.visible=e>0&&e<1;c.m.position.set(x,Math.max(Y,steep(x,z))+.5,z);c.m.scale.setScalar(c.r*(.6+e*1.5));c.m.material.opacity=Math.sin(e*Math.PI)})
  const slabs=SLIPS.map((pts,n)=>{
   const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(p[0],-p[1])))),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/4,u.getY(i)/4)
   const m=new T.MeshStandardMaterial({map:snowMap(),roughness:1,transparent:true,opacity:0}),slab=lay(g,m,0,Y+.014+n*.003,0);slab.receiveShadow=true
   const xs=pts.map(p=>p[0]),x1=Math.min(...xs),x2=Math.max(...xs),spots=[];for(let i=0;i<400&&spots.length<(n===3?46:26);i++){const x=q(x1,x2),z=q(-5,-1.4);if(within(pts,x,z)&&(i%3===0||z<-4.3||n!==3)){const w=z<-4.4?q(.2,.42):q(.07,.17);spots.push([x,Y,z,w,w*(z<-4.4?.7:.42)])}}
   const lumps=plant(new T.SphereGeometry(1,10,7),matte('#fff'),spots);lumps.frustumCulled=false;const from=spots.map(s=>[SHUTE[n===3?Math.floor(q(0,3)):n]+q(-.9,.9),q(-13.6,-10),q(0,.35)])
   const place=k=>{m.opacity=smooth(.55,1,k);slab.visible=k>.5;lumps.visible=k>0;spots.forEach((s,i)=>{const [x0,z0,late]=from[i],e=Math.max(0,Math.min(1,(k-late)/(1-late))),r=e*e,x=x0+(s[0]-x0)*r,z=z0+(s[2]-z0)*r,air=z<-5.35?Math.max(Y,steep(x,z)):Y;setSpot(lumps,i,[x,air+Math.abs(Math.sin(e*9+i))*.5*(1-e),z,s[3]*(1.5-e*.5),s[4]*(2.6-e*1.6)])});lumps.instanceMatrix.needsUpdate=true}
   return {k:-1,place:k=>{place(k);puff(n,k)}}})
  let last=0,heard=0;out.reset=()=>{heard=0;slabs.forEach(s=>{s.k=0;s.place(0)})}
  out.tick=(t,b)=>{const n=b?.turn||0,dt=Math.max(0,Math.min(.06,t-last));last=t;slabs.forEach((s,i)=>{const to=n>i?1:0;if(s.k===to)return;s.k=calm.matches?to:to?Math.min(1,s.k+dt/1.15):0;s.place(s.k)});if(n>heard){heard=n;if(n<5&&b.x<6)out.slip?.(n)}}
  out.reset()

  // The ridge between the two ways, and its goat
  {const N=24,cx=-.1,cz=-.4,rim=a=>{const c=Math.cos(a),s=Math.sin(a);let k=9;RIDGE.forEach((p,i)=>{const [x1,z1]=[p[0]-cx,p[1]-cz],[x2,z2]=[RIDGE[(i+1)%6][0]-cx,RIDGE[(i+1)%6][1]-cz],dx=x2-x1,dz=z2-z1,D=c*dz-s*dx;if(Math.abs(D)<1e-9)return;const t=(x1*dz-z1*dx)/D,u=(x1*s-z1*c)/D;if(t>0&&u>=-.001&&u<=1.001)k=Math.min(k,t)});return k},A=Array.from({length:N},(_,i)=>{const u=i/N*2*Math.PI;return Math.atan2(Math.sin(u)*.9,Math.cos(u)*6)})
   const rows=[[1.02,0],[1,.36],[.8,.56],[.42,.74],[.02,.8]].map(([k,y],j)=>Array.from({length:N+1},(_,i)=>{const a=A[i%N],r=rim(a)*k;return [cx+Math.cos(a)*r,Y*(j?1:0)+y+(j>1&&j<4?Math.sin(i%N*2.1)*.12:0),cz+Math.sin(a)*r]}))
   add(shell(rows,(y,j,i)=>new T.Color(j>1?(i+j)%2?'#fff6f4':'#ffe9e4':(i+j)%2?'#8a7299':'#9c84aa')),new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true,side:T.DoubleSide}))}
  RIDGE.forEach((p,i)=>{const n=RIDGE[(i+1)%6],L=Math.hypot(n[0]-p[0],n[1]-p[1]),m=box(L+.1,.42,.24,matte(CEDAR,{roughness:.6}),(p[0]+n[0])/2,Y+.03,(p[1]+n[1])/2),e=box(L+.1,.035,.07,flat('#1f74ee'),(p[0]+n[0])/2,Y+.255,(p[1]+n[1])/2,false);m.rotation.y=e.rotation.y=-Math.atan2(n[1]-p[1],n[0]-p[0])})
  const {g:goatBody,nod}=goat(-4,Y+.62,-.35,-2.5,1)
  toy(-4,Y+1.2,-.35,.9,fx=>{fx.honk();fx.say(fx.pick(['Baaa. He always takes the long way. No stress.','That goat has a backup plan for his backup plan.']),'happy');play(1500,k=>{nod.rotation.z=Math.sin(k*Math.PI*4)*.25*(1-k);goatBody.position.y=Y+.62+Math.abs(Math.sin(k*Math.PI*2))*.2*(1-k)})})

  // The other fences, and a signpost for the choice
  for(const [x1,z1,x2,z2] of BAFFLES){const L=z2-z1;box(.22,.5,Math.abs(L),wood,x1,Y+.18,(z1+z2)/2);box(.32,.12,Math.abs(L)+.1,snow,x1,Y+.48,(z1+z2)/2);ball(.19,snow,x2,Y+.48,z2)}
  {const [a,b,c,d]=h.extra[0],L=Math.hypot(c-a,d-b),m=box(L,.7,.2,std('#1f6fe6',{roughness:.4}),(a+c)/2,Y+.32,(b+d)/2);m.rotation.y=-Math.atan2(d-b,c-a);for(let i=0;i<4;i++){const k=(i+.5)/4,s=add(new T.PlaneGeometry(.34,.34),flat('#fff',{map:card(128,128,'#1f6fe6',g=>{g.strokeStyle='#fff';g.lineWidth=22;g.lineJoin='round';g.beginPath();g.moveTo(40,20);g.lineTo(90,64);g.lineTo(40,108);g.stroke()})}),a+(c-a)*k+.085,Y+.38,b+(d-b)*k+.085,false);s.rotation.y=Math.PI/4}}
  const plank=(t,s,c)=>card(760,230,c,g=>{words(g,t,380,108,92,'#fff',900);words(g,s,380,184,54,'#fff',700)}),sign=(x,z,turn,map,y=1.75)=>group(x,0,z,turn,()=>{rod(.07,y+.4,wood,0,(y+.4)/2,-.08);box(2.3,.74,.1,wood,0,y,0);box(2.36,.1,.2,snow,0,y+.41,0);add(new T.PlaneGeometry(2.2,.666),flat('#fff',{map}),0,y,.06,false)})
  const short=sign(-5.6,-5.9,-Math.PI/2+.32,plank('SHORT WAY','More snow after every putt','#c9372c'),2.7),long=sign(-6,6.2,-Math.PI/2-.35,plank('LONG WAY','Always clear','#1f9d57'),1.9)
  toy(-5.6,2.8,-5.9,1,fx=>{fx.blip();fx.say('Fast now. Slower later. That’s how surprises work.','watch');play(800,k=>{short.rotation.z=wobble(k,3)*.08})});toy(-6,2,6.2,1,fx=>{fx.blip();fx.say('That’s your contingency. Boring, and wonderful.','happy');play(800,k=>{long.rotation.z=wobble(k,3)*.08})})
  const P0=h.posts[0];group(0,Y-.02,0,0,()=>shakyPine(toy,P0.x,P0.z,1.7))
  const {group:man,hat}=snowman(14.6,.05,-1.6,1,-2.9,'#1f9d57');toy(14.6,1.2,-1.6,.9,fx=>{fx.note(3);fx.say('He started as a surprise.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  duck(toy,1.6,.03,6.4,-1.9,{cool:true})
  pines([[-15.6,-7,4.6],[-18,5,5],[-14.6,8.6,4],[-9,9,4.4],[-1,9.4,3.6],[12.8,8.4,4.4],[17,-7.4,5],[20,3.4,4.4],[13.4,-9,4],[23.4,-3,4.6]])
  bulbs([[4,2.8,6.8],[8.4,2.7,7],[12.6,2.8,6.6]]);for(const [x,z] of [[4,6.8],[8.4,7],[12.6,6.6]])rod(.05,2.8,wood,x,1.4,z,.07)
 },
 again(h,toy,out){
  const Y=h.y,wood=std('#5a3c33',{roughness:.9}),dark=std('#1b2130'),snow=matte('#eaf0ff'),HUE=['#ffd21f','#ff6fae','#5fe0ff'],sky=northern(5)
  course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,53,undefined,NIGHT)
  // Each bell has a shape as well as a color
  const symbol=(g,i,x,y,r)=>{g.beginPath();if(i===0)g.arc(x,y,r,0,7);else if(i===1){g.moveTo(x,y-r*1.1);g.lineTo(x+r*1.1,y+r*.85);g.lineTo(x-r*1.1,y+r*.85)}else g.rect(x-r*.9,y-r*.9,r*1.8,r*1.8);g.closePath();g.fill()}
  const bells=BELLS.map((p,i)=>{
   const pad=lay(new T.CircleGeometry(BELL-.04,48),flat('#fff',{map:texture(256,256,(g,w)=>{g.fillStyle='#10183a';g.fillRect(0,0,w,w);g.strokeStyle=HUE[i];g.lineWidth=16;g.beginPath();g.arc(128,128,116,0,7);g.stroke();g.fillStyle=HUE[i];symbol(g,i,128,i===1?134:128,56)}),transparent:true,opacity:.92}),p.x,Y+.02,p.z);pad.rotation.z=-Math.PI/2
   const halo=glow(4.6,4.6,HUE[i],p.x,Y+.05,p.z,0);halo.raycast=()=>{}
   const s=Math.sign(p.z),zz=s*5.5,arm=group(p.x,0,0,0,()=>{rod(.09,3.7,wood,0,1.85,zz,.12);rod(.06,Math.abs(zz)-Math.abs(p.z)+.5,wood,0,3.6,(zz+p.z)/2).rotation.x=Math.PI/2;ball(.17,snow,0,3.75,zz)})
   const b=group(p.x,3.55,p.z,0,()=>{const m=std(HUE[i],{metalness:.35,roughness:.3});rod(.02,.3,dark,0,-.12,0);const d=add(new T.SphereGeometry(.36,24,12,0,Math.PI*2,0,Math.PI/2),m,0,-.62,0);d.material.side=T.DoubleSide;rod(.36,.3,m,0,-.76,0,.46);rod(.49,.07,m,0,-.93,0);ball(.1,dark,0,-1,0)})
   return {b,halo,swing:0,arm,p}})
  // The cup waits under one big bell
  const lid=group(h.cup[0],Y,h.cup[1],0,()=>{const m=std('#e8a52e',{metalness:.5,roughness:.28});const d=add(new T.SphereGeometry(.52,28,14,0,Math.PI*2,0,Math.PI/2),m,0,.62,0);d.material.side=T.DoubleSide;rod(.52,.5,m,0,.38,0,.68);rod(.72,.12,m,0,.08,0);rod(.1,.16,m,0,1.18,0)})
  // The call board shows the tune, one shape at a time, and what has been rung
  const face=texture(960,440,()=>{}),g=face.image.getContext('2d'),BX=10.4,BZ=-2.1
  let shown='';const draw=(order,n,now,done)=>{const key=[order,n,now,done].join();if(key===shown)return;shown=key;g.fillStyle='#10183a';g.fillRect(0,0,960,440);words(g,done===3?'GOT IT!':'RING IN THIS ORDER',480,92,58,'#ffffff',900)
   order.forEach((b,i)=>{const x=190+i*290;g.fillStyle=i<done?'#1f9d57':i===now?'#33447e':'#1c2754';g.beginPath();g.roundRect(x-120,132,240,270,30);g.fill();if(i<=n||i<done){g.fillStyle=i<done?'#ffffff':HUE[b];symbol(g,b,x,272,68)}else words(g,'?',x,312,120,'#56679f',900)});face.needsUpdate=true}
  g.textAlign='center'
  const board=group(BX,0,BZ,-Math.PI/2,()=>{for(const s of [-1,1])box(.2,1.4,.2,wood,s*1.5,.7,-.12);box(4,1.98,.24,dark,0,1.72,-.02);box(4.1,.16,.46,snow,0,2.78,0);add(new T.PlaneGeometry(3.82,1.75),flat('#fff',{map:face}),0,1.72,.12,false)})
  const bird=owl(BX,2.84,BZ+1.2,.9,Math.PI)
  toy(BX,3.35,BZ+1.2,.75,fx=>{fx.note(0);setTimeout(()=>fx.note(1),220);fx.say(fx.pick(['Whooo… said that? Say again?','Earmuffs over the headset. She hears every call.']),'happy');play(900,k=>{const v=Math.max(.06,Math.abs(Math.cos(k*Math.PI*2)));bird.eyes.forEach(m=>m.scale.y=v);bird.group.rotation.z=Math.sin(k*Math.PI*2)*.12})})
  toy(BX,1.7,BZ-.4,1.2,fx=>{fx.blip();fx.say('Missed a call? Say “say again.” Nobody minds.','happy')})
  bells.forEach((o,i)=>toy(o.p.x,2.8,o.p.z,.75,fx=>{fx.note([0,2,4][i]);o.swing=1;fx.say(fx.pick(['Ding!','Pretty! That one doesn’t count, though.']),'happy')}))
  let up=0,pt=0;out.reset=()=>{up=0;lid.visible=true;lid.position.y=Y;lid.rotation.z=0;shown=''}
  out.ring=(i,ok)=>{bells[i].swing=ok?1.6:.7;if(ok)sky.wave(1500)}
  const near=(e,x,z,r)=>!!e&&e.y<9&&Math.hypot(e.x-x,e.z-z)<r // anything right in front of the camera steps out of the way
  out.tick=(t,b,eye)=>{sky.tick(t);const dt=Math.max(0,Math.min(.06,t-pt));pt=t
   bells.forEach(o=>{o.arm.visible=!near(eye,o.p.x,Math.sign(o.p.z)*5.5,3.4)&&!near(eye,o.p.x,o.p.z,3.2);o.b.visible=o.arm.visible})
   const order=TUNE.orders[(b?.mix||0)%3],n=playing(t,b?.called||0),done=b?.rung||0,open=!!(b?.open&1);draw(order,n<0?2:n,n,done)
   bells.forEach((o,i)=>{const now=order[n]===i&&!open;if(now&&o.was!==n)o.swing=Math.max(o.swing,.7);o.was=now?n:-1;o.swing=Math.max(0,o.swing-dt*.8);o.b.rotation.z=calm.matches?0:Math.sin(t*9)*o.swing*.4;o.halo.material.opacity=Math.max(o.halo.material.opacity-dt*1.6,now?.95:order.indexOf(i)<done?.42:.08)})
   if(open&&up<1){up=calm.matches?1:Math.min(1,up+dt/1.5);const e=up*up;lid.position.y=Y+e*9;lid.rotation.z=Math.sin(up*9)*.25*(1-up);lid.visible=up<1}}
  sleepers(toy,sky,[54,17,-26])
  cabin(-13.8,-8.2,.5,3,2.6,1.6);cabin(-4,9.6,3.4,3.2,2.6,1.7,{color:'#7d4a3a'})
  duck(toy,-7.2,.03,6.4,-1.9,{cool:true});const {group:man,hat}=snowman(3.6,.05,6.7,1,-2.1,'#5fe0ff');toy(3.6,1.2,6.7,.9,fx=>{fx.note(5);fx.say('He heard the call the first time. Show-off.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  pines([[-15,6,4.2],[-9,-7.6,3.8],[1,-8.4,4.4],[7.6,-7.4,3.8],[12.6,-6.6,4.8],[15,4.6,4.4],[9.8,7.6,4],[17,-1.5,5],[-17,-2,5]])
  out.reset();out.tick(0)
 },
 aurora(h,toy,out){
  const Y=h.y,dark=std('#1b2130'),steel=std('#aeb9d6',{metalness:.5,roughness:.35}),snow=matte('#eaf0ff'),sky=northern(9),ZX1=-9.4,ZX2=8.4,HUE=['#5cffb0','#b78cff','#5fd8ff'],DEEP=['#12dc86','#8f4dff','#18aaff']
  course(h,0,out.edges,{rail:CEDAR});surfaces(h);banks(h,59,undefined,NIGHT)
  // The bands: shining ice on the snow, with a curtain of light at the front edge
  const floor=texture(512,256,(g,w,H)=>{const k=g.createLinearGradient(0,0,w,0);k.addColorStop(0,'#ffffff00');k.addColorStop(.14,'#ffffffb0');k.addColorStop(.8,'#ffffffcc');k.addColorStop(.97,'#ffffff');k.addColorStop(1,'#ffffff');g.fillStyle=k;g.fillRect(0,0,w,H);const q=rand(4);g.globalCompositeOperation='destination-out';g.lineCap='round';for(let i=0;i<26;i++){g.strokeStyle=`rgba(0,0,0,${q(.15,.5)})`;g.lineWidth=q(1.5,6);const x=q(30,w-30),y=q(0,H),l=q(40,150);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+q(-8,8));g.stroke()}})
  const veil=texture(256,128,(g,w,H)=>{const q=rand(7);for(let x=0;x<w;x+=2){const v=.45+.3*Math.sin(x*.09)+.25*Math.sin(x*.31+1),k=g.createLinearGradient(0,H,0,H*(.75-.7*v));k.addColorStop(0,'#ffffffee');k.addColorStop(.35,'#ffffff77');k.addColorStop(1,'#ffffff00');g.fillStyle=k;g.fillRect(x,0,2,H)}})
  const bands=[0,1,2].map(()=>{const map=floor.clone();map.needsUpdate=true;const m=flat('#fff',{map,transparent:true,opacity:.72,depthWrite:false}),f=lay(new T.PlaneGeometry(1,9.1),m,0,Y+.05,0),v=flat('#fff',{map:veil,transparent:true,opacity:.5,blending:2,depthWrite:false,side:T.DoubleSide}),c=add(new T.PlaneGeometry(9.1,2.5),v,0,Y+1.28,0,false);c.rotation.y=Math.PI/2;f.raycast=c.raycast=()=>{};return {map,m,f,v,c}})
  // One line of lights, joined by a cable, with a terminator in the last one
  const lamps=h.posts.map((p,i)=>movingLight(p.x,Y,p.z,HUE[i])),wire=[[-12.6,.06,-5.6],[-9,.06,-5.7],[-4.2,.06,-5.5],[-1.4,Y+.32,-4.62],[-.9,Y+.05,-3.4],[h.posts[0].x,Y+.05,h.posts[0].z+.3],[-.9,Y+.05,.6],[h.posts[1].x,Y+.05,h.posts[1].z-.3],[2,Y+.05,1.4],[4.6,Y+.05,-.3],[h.posts[2].x-.3,Y+.05,h.posts[2].z]]
  cable(wire,'#1b2130',.045,std('#232a3d'))
  const plug=group(h.posts[2].x+.36,Y+.1,h.posts[2].z,0,()=>{const r=rod(.09,.3,std('#ff5a3c',{roughness:.4}),.1,0,0);r.rotation.z=Math.PI/2;const c=rod(.1,.07,steel,-.05,0,0);c.rotation.z=Math.PI/2})
  toy(h.posts[2].x+.4,Y+.3,h.posts[2].z,.45,fx=>{fx.blip();fx.say('That little plug is the terminator. It stops the signal from bouncing back.','happy');play(800,k=>{plug.scale.setScalar(1+Math.sin(k*Math.PI)*.9)})})
  lamps.forEach((l,i)=>toy(h.posts[i].x,Y+.7,h.posts[i].z,.55,fx=>{fx.note(i*2);fx.say(fx.pick(['Light '+(i+1)+' on the line.','One cable in, one cable out.']),'happy');play(1300,k=>{l.yoke.rotation.y=k*Math.PI*4})}))
  // The gaps: trusses that lie across the snow
  for(const [x,z1,,z2] of CUES){truss(x,x,Y+.3,Math.min(z1,z2),Math.max(z1,z2),'#c3cee8');const e=group(x,Y+.3,z2,0,()=>{box(.52,.6,.1,dark,0,0,0)});box(.5,.1,Math.abs(z2-z1),snow,x,Y+.56,(z1+z2)/2,false)}
  // The lighting desk, with a duck at it
  const desk=group(-12.6,.1,-6.5,-.35,()=>{box(2.1,.9,.9,dark,0,.45,0);const t=box(2,.1,.9,std('#2c3550'),0,.98,.04);t.rotation.x=.2;for(let i=0;i<9;i++)box(.09,.07,.18,flat(HUE[i%3]),-.8+i*.2,1.06,.1+((i*7)%4)*.08,false)});duck(toy,-12.6,.1,-7.7,-1.2,{cool:true})
  toy(-12.6,1,-6.4,1.1,fx=>{for(let i=0;i<4;i++)setTimeout(()=>fx.note(i*2),i*120);fx.say('One line, thirty-two devices at most. The sky isn’t on it. I checked.','happy');play(700,k=>{desk.position.y=.1+Math.abs(Math.sin(k*Math.PI*2))*.06})})
  toy(84,27,-6,20,fx=>{for(let i=0;i<6;i++)setTimeout(()=>fx.note(i),i*110);fx.say(fx.pick(['It waved back!','Hello up there! Best light show on Earth, and no cable at all.']),'happy');sky.wave(3200)})
  out.tick=(t,b)=>{sky.tick(t)
   const go=t*BAND.speed+BAND.wide-ZX1+BAND.every*8,lead=(go%BAND.every+BAND.every)%BAND.every,turn=Math.floor(go/BAND.every)
   bands.forEach((o,i)=>{const a=ZX1-BAND.wide+lead+i*BAND.every,x1=Math.max(a,ZX1),x2=Math.min(a+BAND.wide,ZX2),on=x2-x1>.02;o.f.visible=on;o.c.visible=on&&a+BAND.wide<ZX2;if(!on)return
    const n=((turn-i)%3+3)%3;o.m.color.set(DEEP[n]);o.v.color.set(HUE[n]);o.f.position.x=(x1+x2)/2;o.f.scale.x=x2-x1;o.map.repeat.x=(x2-x1)/BAND.wide;o.map.offset.x=(x1-a)/BAND.wide;o.c.position.x=a+BAND.wide;o.v.opacity=.42+(calm.matches?0:.08*Math.sin(t*5+i))})
   lamps.forEach((l,i)=>{const on=lit(h.posts[i].x,t);l.beam.material.opacity=on?.34:.1;l.lens.material.color.set(HUE[i]).multiplyScalar(on?1.5:.7);if(!calm.matches){l.head.rotation.z=Math.sin(t*.7+i*2)*.4;l.head.rotation.x=Math.cos(t*.6+i)*.35}})}
  out.sunk=()=>sky.wave(4200)
  const {group:man,hat}=snowman(14.8,.05,1.6,1.05,-2.9,'#b78cff');toy(14.8,1.3,1.6,.95,fx=>{fx.note(5);fx.say('He’s on follow spot. The sky keeps moving.','happy');play(1100,k=>{hat.position.y=1.86+Math.sin(k*Math.PI)*.45;man.rotation.z=Math.sin(k*Math.PI*2)*.06})})
  sleepers(toy,null,[])
  pines([[-16.4,3,4.6],[-15.6,-3.4,4],[-7,-8.4,4],[-1,-9,4.8],[6,-7.6,4],[12.6,-7.4,4.8],[-8,8.6,4.2],[1,8.4,3.8],[9,7.8,4.4],[17.4,-3.6,5],[18,6,4.6]])
  out.tick(0)
 },
 keynote(h,toy,out){
  const Y=h.y,wood=std('#5a3c33',{roughness:.9}),dark=std('#1b2130'),snow=matte('#eaf0ff'),sky=northern(14),HUE=['#5cffb0','#ff6fae','#5fd8ff','#ffd21f','#b78cff'],{tile}=art()
  const up=(x,z)=>Y+h.rise(x,z)
  slope([-16.6,-3.6],[-7.4,7.4],(x,z)=>{const c=x<RUN.from?0:sway(x),d=Math.abs(z-c),base=x<RUN.from?RUN.top:h.rise(x,c);return Math.max(0,Y+base-.5)*(1-smooth(1.5,6.6,d))*smooth(-16.6,-15,x)*(1-smooth(-5,-3.7,x))-.04},NIGHT)
  bake(group(0,0,0,0,()=>course(h,0,out.edges,{rail:CEDAR})),.6);banks(h,61,(x,z)=>x<1||x>7.2&&z<0||x<6.8&&z<2.6,NIGHT)
  // Greens and ice that follow the ground
  const panel=(x1,z1,x2,z2,map,size,dy,nx=1,nz=1,o={roughness:1})=>{const g=new T.PlaneGeometry(x2-x1,z2-z1,nx,nz),a=g.attributes.position,zc=(z1+z2)/2,xc=(x1+x2)/2;for(let i=0;i<a.count;i++){const x=Math.max(x1+.001,Math.min(x2-.001,a.getX(i)+xc)),z=Math.max(z1+.001,Math.min(z2-.001,zc-a.getY(i)));a.setXYZ(i,x,-z,h.rise(x,z));g.attributes.uv.setXY(i,x/size,-z/size)}g.computeVertexNormals();const m=lay(g,new T.MeshStandardMaterial({map,...o}),0,Y+dy,0);m.receiveShadow=true;return m}
  const {turf}=art();surfaces({...h,ice:[],grass:[],powder:[]})
  panel(-15.2,-1.5,RUN.from,1.5,turf,7,0);panel(RUN.to,-1.6,LIP.from,LIP.z2,turf,7,0);panel(RUN.to,LIP.z2,LIP.x,4.8,turf,7,0);panel(LIP.from,LIP.z1,LIP.x,LIP.z2,turf,7,.004);panel(LIP.x,CROWD.z2,CROWD.x2,4.8,turf,7,0);panel(CROWD.x2,-4.6,7.6,4.8,turf,7,0)
  {const N=44,M=12,g=new T.PlaneGeometry(1,1,N,M),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=RUN.from+(RUN.to-RUN.from)*(a.getX(i)+.5),z=sway(x)-a.getY(i)*2*(RUN.half);const X=Math.min(RUN.to-.002,Math.max(RUN.from+.002,x));a.setXYZ(i,x,-z,h.rise(X,z));g.attributes.uv.setXY(i,x/5,-z/5)}g.computeVertexNormals();lay(g,new T.MeshStandardMaterial({map:iceMap(),roughness:.07,metalness:.15}),0,Y+.004,0).receiveShadow=true
   for(const s of [-1,1])cable(Array.from({length:23},(_,i)=>{const x=RUN.from+(RUN.to-RUN.from)*i/22,z=sway(x)+s*.55;return [x,up(Math.min(RUN.to-.002,Math.max(RUN.from+.002,x)),z)+.012,z]}),'#5fd8ff',.022,flat('#3d7fc4'))}
  group(0,STAGE,0,0,()=>surfaces({...h,ice:[h.ice[1]],powder:[]}))
  // Painted arrows up to the jump, and its lip
  for(let i=0;i<3;i++){const x=-.55+i*.55,m=lay(new T.PlaneGeometry(.46,.8),flat('#ffd21f',{map:texture(64,64,g=>{g.clearRect(0,0,64,64);g.strokeStyle='#fff';g.lineWidth=13;g.lineJoin='round';g.beginPath();g.moveTo(16,8);g.lineTo(44,32);g.lineTo(16,56);g.stroke()}),transparent:true}),x,up(x,-.35)+.02,-.35);m.rotation.y=-Math.atan(.2)}
  box(.12,.12,LIP.z2-LIP.z1,flat('#ffd21f'),LIP.x,Y+LIP.high-.05,(LIP.z1+LIP.z2)/2,false);box(LIP.x-LIP.from,.42,.2,matte(CEDAR),(LIP.from+LIP.x)/2,Y+RUN.bay+.24,LIP.z2);box(LIP.x-LIP.from+.04,.06,.24,flat('#ffd21f'),(LIP.from+LIP.x)/2,Y+RUN.bay+.47,LIP.z2,false)
  box(.08,LIP.high+Y,LIP.z2-LIP.z1,wood,LIP.x-.02,(LIP.high+Y)/2-.04,(LIP.z1+LIP.z2)/2)
  // The start of the run
  for(const s of [-1,1]){box(.2,1.5,.2,wood,-12.5,Y+RUN.top+.6,s*1.72);ball(.17,snow,-12.5,Y+RUN.top+1.42,s*1.72)}
  group(-10.6,Y+1.5,-3.5,-Math.PI/2+.42,()=>{for(const s of [-1,1])box(.13,2.6,.13,wood,s*1.1,0,-.09);box(2.9,.82,.12,std('#0b5ae8'),0,1.05,0);box(3,.12,.26,snow,0,1.5,0);add(new T.PlaneGeometry(2.75,.68),flat('#fff',{map:card(1020,252,'#0b5ae8',g=>{words(g,'BOBSLED RUN',510,132,118,'#fff',900);words(g,'Jump ahead. Way around on the right.',510,206,48,'#cfe0ff',700)})}),0,1.05,.07,false)})
  // The crowd: snow people in headsets with light sticks. Four draw calls in all.
  const seats=[];for(let r=0;r<6;r++)for(let c=0;c<7;c++)seats.push([1.75+r*.84,-4.05+c*.98+(r%2?.34:0),.86+((r*5+c*3)%4)*.06]);const q=rand(3)
  const body=[],trim=[],ears=[],stick=[];seats.forEach(([x,z,k],i)=>{const c=HUE[i%5];body.push([x,.34*k,z,.4*k,.38*k,'#ffffff'],[x,.92*k,z,.27*k,.27*k,'#ffffff']);trim.push([x,.66*k,z,.29*k,.09*k,c]);for(const s of [-1,1])ears.push([x,.95*k,z+s*.27*k,.09*k,.1*k,'#1b2130']);ears.push([x,1.21*k,z,.2*k,.07*k,'#1b2130']);stick.push([x+.05,1.2*k,z+.42*k,.045,.26,c])})
  const parts=[[body,plant(new T.SphereGeometry(1,14,10),matte('#fff'),body),2],[trim,plant(new T.SphereGeometry(1,12,6),std('#fff',{roughness:.8}),trim),1],[ears,plant(new T.SphereGeometry(1,8,6),matte('#fff'),ears),3],[stick,plant(new T.CapsuleGeometry(1,1,3,8),flat('#fff'),stick),1]];for(const p of parts)p[1].frustumCulled=false;parts[3][1].castShadow=false
  let joy=0,pt=0,won=0;const cheer=v=>joy=Math.max(joy,v)
  toy(3.8,1,-1,2.6,fx=>{for(let i=0;i<5;i++)setTimeout(()=>fx.note(i),i*80);cheer(1.6);fx.say(fx.pick(['The crowd goes wild!','Forty-two snow people, and every one of them has a headset.']),'happy')})
  // The stage: a big screen, trusses, moving lights and speakers
  const show=['THE KEYNOTE','THANK YOU!'].map((t,n)=>texture(1280,560,(g,w,H)=>{g.textAlign='center';const k=g.createLinearGradient(0,0,w,H);k.addColorStop(0,'#0b5ae8');k.addColorStop(.6,n?'#7a4be0':'#1240a8');k.addColorStop(1,n?'#e0457b':'#0c7f8f');g.fillStyle=k;g.fillRect(0,0,w,H);g.globalAlpha=.2;for(let i=0;i<7;i++){g.fillStyle=i%2?'#5cffb0':'#fff';g.beginPath();g.moveTo(640+(i-3)*60,H);g.lineTo((i-.2)*210,0);g.lineTo((i+.35)*210,0);g.fill()}g.globalAlpha=1;g.drawImage(tile,70,170,220,220);words(g,t,760,300,n?140:124,'#fff',900);words(g,n?'White Balance, complete':'Tonight, on the frozen stage',760,386,48,'#ffffffdd',700)})),wall=flat('#fff',{map:show[0]}),WX=17.2
  const set=bake(group(0,0,0,0,()=>{box(.3,4.7,10.4,dark,WX+.2,4,0);const wm=add(new T.PlaneGeometry(10.1,4.42),wall,WX,4,0,false);wm.rotation.y=-Math.PI/2;for(const z of [-4.4,4.4])box(.4,2,.4,dark,WX+.2,.9,z)
  for(const z of [-6,6])tower(16.4,z,7.2);truss(16.4,16.4,7,-6.4,6.4);hung(15.7,6.5,-6.1,4,-.25);hung(15.7,6.5,6.1,4,.25)}))
  const beams=[-4.6,-2.3,0,2.3,4.6].map((z,i)=>{const l=movingLight(16.2,6.72,z,HUE[i]);bake(l.head);l.group.rotation.x=Math.PI;l.beam.scale.set(1.3,1.5,1.3);l.beam.position.y=3.6;return l})
  toy(WX,4,0,2.4,fx=>{fx.arpeggio?.();fx.say(fx.pick(['That’s the biggest screen on the mountain. We checked the back row first.','Slides loaded, clicker tested, spare laptop ready.']),'happy');sky.wave()})
  const pod=h.posts[0];group(pod.x,Y+STAGE,pod.z,0,()=>{const m=std('#0b5ae8',{roughness:.4});box(.5,1.1,.62,m,0,.55,0);const t=box(.6,.07,.76,dark,-.02,1.14,0);t.rotation.z=.2;const f=add(new T.PlaneGeometry(.44,.44),flat('#fff',{map:texture(256,256,(g,w)=>g.drawImage(tile,0,0,w,w))}),-.26,.6,0,false);f.rotation.y=-Math.PI/2;rod(.014,.4,dark,.16,1.34,.14).rotation.z=.3;ball(.05,dark,.1,1.53,.14,false)})
  toy(pod.x,Y+STAGE+.8,pod.z,.6,fx=>{fx.note(3);fx.say('Tap, tap. Is this thing on? Good.','happy')})
  for(let i=0;i<4;i++)group(6.72,Y+STAGE,-3.8+i*1.75,Math.PI,()=>{const m=box(.42,.3,.8,dark,-.02,.12,0);m.rotation.z=.4})
  lay(new T.CircleGeometry(1.75,40),flat('#fff6d0',{alphaMap:soft,transparent:true,opacity:.5,blending:2,depthWrite:false}),h.cup[0],Y+STAGE+.04,h.cup[1])
  // Everybody you met on the mountain is in the front row
  const VX=8,VZ=-6.5;box(6.8,1.1,1.5,std('#1c2a5e'),VX+2.9,.55,VZ);box(6.9,.12,1.6,snow,VX+2.9,1.14,VZ);const faces=-2.2,pals=[raccoon(VX+.2,1.18,VZ,.95,faces),snowman(VX+1.4,1.18,VZ-.1,.62,faces,'#e0457b').group,goat(VX+2.6,1.18,VZ,faces,.62).g,owl(VX+3.8,1.18,VZ,.85,faces).group,sleeper(VX+5,1.18,VZ,faces+Math.PI*.5).g];bake(duck(toy,VX+6,1.18,VZ,faces,{cool:true}));pals.forEach(g=>bake(g,.95))
  toy(VX+2.8,1.8,VZ,2,fx=>{for(let i=0;i<6;i++)setTimeout(()=>fx.note(i),i*90);fx.say(fx.pick(['Everybody you met on the mountain! They saved you a seat.','Front row! Even chair nine woke up. Almost.']),'happy');play(1400,k=>pals.forEach((p,i)=>{p.position.y=1.18+Math.abs(Math.sin(k*Math.PI*3+i))*.35*(1-k)}))})
  // Fireworks for the last putt
  const spark=Array.from({length:150},(_,i)=>{const n=Math.floor(i/30),a=q(0,6.283),b=q(-1,1),r=q(2,3.6);return {c:[15+n*.8,9+(n*37%5),-8+n*4],d:[Math.sqrt(1-b*b)*Math.cos(a)*r,b*r,Math.sqrt(1-b*b)*Math.sin(a)*r],late:n*.13,hue:HUE[n]}}),stars=plant(new T.SphereGeometry(1,6,5),flat('#fff'),spark.map(s=>[0,-20,0,.1,.1,s.hue]));stars.castShadow=false;stars.frustumCulled=false;stars.raycast=()=>{}
  out.sunk=()=>{won=1;wall.map=show[1];cheer(6);sky.wave(5200);if(!calm.matches)play(4200,k=>{spark.forEach((s,i)=>{const e=Math.max(0,Math.min(1,(k*2.1%1.05-s.late)/.45)),r=1-(1-e)**3;setSpot(stars,i,e>0&&e<1?[s.c[0]+s.d[0]*r,s.c[1]+s.d[1]*r-e*e*1.2,s.c[2]+s.d[2]*r,.13*(1-e*.8),.13*(1-e*.8)]:[0,-20,0,.01,.01])});stars.instanceMatrix.needsUpdate=true})}
  out.jump=()=>cheer(2.4);out.landed=()=>cheer(2);out.reset=()=>{won=0;joy=0;wall.map=show[0]}
  out.tick=(t,b)=>{sky.tick(t);const dt=Math.max(0,Math.min(.06,t-pt));pt=t;joy=Math.max(0,joy-dt)
   if(!calm.matches){const a=.05+Math.min(1,joy)*.3,hop=i=>Math.abs(Math.sin(t*(joy?6:2.4)+i*1.7))*a;for(const [list,m,per] of parts){list.forEach((s,i)=>setSpot(m,i,s,0,hop(Math.floor(i/per)),per===1&&list===stick?Math.sin(t*3+i)*.1:0));m.instanceMatrix.needsUpdate=true}
    beams.forEach((l,i)=>{l.head.rotation.z=.5+Math.sin(t*.8+i)*.35;l.head.rotation.x=Math.cos(t*.7+i*1.3)*.4})}}
  pines([[-18,-7,5],[-18.6,6,4.6],[-9.6,-9,4.4],[-7.4,8.6,4.2],[-1,8.4,3.6],[5.4,8,4],[12,8.2,4.6],[20.6,-8,5.4],[20.6,8.6,5],[-1.4,-7.4,4],[3.6,-8.4,4.6]])
  {const l=[];for(const s of [-1,1])for(let i=0;i<13;i++){const x=RUN.from+(RUN.to-RUN.from)*i/12,X=Math.min(RUN.to-.01,Math.max(RUN.from+.01,x));l.push([x,Y+h.rise(X,sway(X)+s*RUN.half)+.36,sway(x)+s*RUN.half,.085,.085,HUE[i%5]])}for(let i=0;i<10;i++)l.push([1.4+i*.62,Y+1.35,4.8,.085,.085,HUE[i%5]]);plant(new T.SphereGeometry(1,10,8),flat('#fff'),l).castShadow=false}
  out.reset();out.tick(0)
 }
}
const buildHole=(h,scene)=>build(h,scene,DRAW[h.key])
return {loadArt,buildHole,LIGHTS}}

/* ==================== WHITE-BALANCE/LINES: what the bear says on each hole ==================== */
FILES['white-balance/lines']=parts=>{'use strict'
// What the caddie says on each hole, and the fact shown after it. g is the game: g.ball, g.pick and g.onGreen.
const talk=g=>({
 white:{
  hello:()=>g.pick(['Is it me, or is everything very orange? Roll over the white card to fix it.','Good morning! The camera needs to see something white. Find the card.']),
  hints(){
   const b=g.ball
   if(b.x>10.4)return ['Turn for the cup. Mind the snowman.','Back on grass. Nice and easy now.']
   if(b.x>4.2)return ['Ice is slippery! A small tap goes a long way.']
   if(b.open&1)return b.z>-.7||b.z<-3.9?['Line up with the open gate first.']:['The gate’s up. It’s icy on the other side, so go easy.','A soft putt will slide right through.']
   if(b.x>-5)return ['The white card is up the lane. Roll right over it.','The dots know about ice and snow. Trust the dots.']
   return ['Ice is fast, snow is slow. The dots show you where you’ll stop.','Feeling brave? The big reflector points right at the card.']
  },
  press:e=>e.opened&&g.pick(['There it is! Now white looks white. And the gate’s open!','Snap! Every color just fell into place. Off you go!']),
  hit:{reflector:()=>'Bounced off the reflector!',tripod:()=>'Careful with the camera!',snowman:()=>'Excuse me, sir.',screen:()=>'The gate stays shut until the camera sees white.'},
  win:['Perfectly balanced!','It’s in!','Picture perfect!'],
  fact:'White balance is the camera setting that decides what counts as white. Set it under the show lighting.',link:['color-temperature','Color temperature']
 },
 nosignal:{
  hello:()=>g.pick(['The screen says No Signal. No panic! Start at the screen and check back toward the laptop.','No picture? Check the input, then the plug, then the laptop. Three pads, three doors.']),
  hints(){
   const b=g.ball
   if(b.open===7)return b.x>5?['There’s the picture! Now follow it back to the screen.','The cup is right by the big screen.']:['Back to where we started, with a picture this time.']
   if(b.open&2)return ['Input, yes. Plug, yes. Now the laptop, around the corner.','The laptop pad is past the ice. Go easy on it.']
   if(b.open&1)return ['Right input! Next, is the plug pushed all the way in?']
   return b.x<-7?['Roll over the input pad first. The plug pad is right behind it.','A really firm putt here can light more than one pad.']:['Get back to the input pad. It opens the first door.']
  },
  press:e=>e.opened&&[()=>g.pick(['Input 1. That’s the one!','Right input! Door one is open.']),()=>g.pick(['Click! The plug’s all the way in.','Pushed in tight. Door two is open.']),()=>g.pick(['The laptop’s awake, and we have a picture!','There it is! The laptop is sharing its screen.'])][e.button](),
  hit:{screen:()=>g.pick(['That door’s still dark. Check its pad first.','Locked. Find the pad on this side.'])},
  win:['We have a picture!','It’s in!','Signal found!'],
  fact:'No picture? Start at the screen and check back toward the laptop: the input, the plugs, then the display setting.',link:['no-signal','No Signal']
 },
 crossfade:{
  hello:()=>g.pick(['Watch the lane! It fades from turf to ice and back again.','See that big fader? When it slides to Ice, so does the lane.']),
  hints(){
   const b=g.ball
   if(b.x>7)return ['Back on solid turf. Tap it in.']
   if(b.x>-1)return ['Go under the snowman, then on to the cup.','Check the fader before you putt.']
   return ['On ice, half a pull goes a long way.','Your dots grow and shrink with the fade. Let go when you like them.']
  },
  hit:{snowman:()=>g.pick(['Excuse me, sir.','He didn’t even blink.'])},
  win:['Smooth transition!','It’s in!','And… fade to black!'],
  fact:'A cut is instant. A fade blends one picture into the next.',link:['video-switchers','Video switchers']
 },
 cabins:{
  hello:()=>g.pick(['Three rooms, one technician. A door opens when the lantern gets there.','Watch the lantern on the wire. Wherever it stops, that door opens.']),
  hints(){
   const b=g.ball
   if(b.x>8||b.z<-2.2&&b.x>3)return ['The cup’s in the corner. Easy does it.']
   if(b.x>2.6)return ['Go around the end of the fence.','Past the fence, then turn for the cup.']
   return ['Aim at a door, then wait for the lantern.','Putt when the lantern arrives, not when it leaves.','Room 3 is a tight fit, but it’s the quick way.']
  },
  hit:{door:()=>g.pick(['Room’s in use! Wait for the lantern.','Knock knock. Nobody’s free yet.'])},
  nudge:['Mind the door! It gave you a push.'],
  win:['On time, every room!','It’s in!','Session complete!'],
  fact:'When one technician covers several rooms, plan the time it takes to walk between them.',link:['breakout-rooms','Breakout rooms']
 },
 loops:{
  hello:()=>g.pick(['It’s a giant coiled cable, and we get to slide around it!','All ice, all curves. A firm putt whips right around the coil.']),
  hints(){
   const b=g.ball,d=Math.hypot(b.x-3,b.z)
   if(d<2.8)return ['You made it to the middle. The cup’s right there.']
   if(b.x<-5)return ['Go straight along the back and let the outside rail turn you.','Feeling brave? The little ramp hops right over the cable.']
   return ['Aim along the curve. The rail does the turning.','Follow the coil around. It gets tighter in the middle.']
  },
  jump:['Wheee!','Up and over!'],
  hit:{cable:()=>g.pick(['Boing! Good thick cable.','Don’t kink it!']),kerb:()=>''},
  win:['Neatly coiled!','It’s in!','Not a single twist!'],
  fact:'Coil cables in loose loops. Tight wraps around an elbow can twist the wires inside.',link:['av-cables','AV cables']
 },
 snowball:{
  hello:()=>g.pick(['Snow sticks to the ball here. Get too big and you won’t fit through that gap.','See the glowing circle? That’s the heater. It melts the snow right off.']),
  hints(){
   const b=g.ball
   if(b.x>5.4)return ['Through the gap! Now finish it off.']
   if(Math.hypot(b.x-2.5,b.z+1.7)<1.3)return b.r>.3?['Hang on a second. You’re melting nicely.']:['Small again! Now slide through the gap.']
   if(b.r>.45)return ['You’re a snowball now! Stop on the warm circle to melt.','Too big for the gap. Warm up first.']
   return ['Deep snow makes you bigger. The swept ice keeps you small.','The gold ring shows how big you’ll be when you stop.']
  },
  hit:{gap:()=>g.ball.r>.7?g.pick(['Too big! Go warm up at the heater.','Nope. That’s a whole snowman.']):g.pick(['So close to fitting!','Clipped the post.']),logs:()=>'Thunk. Firewood.'},
  win:['Under budget!','It’s in!','Snow problem at all!'],
  fact:'Small changes add up on show day. Tell the whole crew about each one.',link:['run-of-show','Run of show']
 },
 mark:{
  hello:()=>g.pick(['Curling time! Stop on the rings and the bridge comes down.','Hit your mark! Your ball or a stone, either one will do.']),
  hints(){
   const b=g.ball
   if(b.x>6.2)return ['Over the bridge! The cup’s in the back corner.']
   if(b.open&1)return ['The bridge is down. Line it up and roll across.','Aim for the middle of the bridge.']
   return ['It’s ice, so a little goes a long way. Stop your ball on the rings.','Watch the ring at the end of your dots. That’s where you’ll stop.']
  },
  marked:mine=>mine?g.pick(['Right on your mark! Bridge coming down.','Perfect spot. The light looks great there!']):g.pick(['The stone hit the mark for you! Bridge coming down.','That counts! Good job, stone.']),
  hit:{case:e=>e.force>1.2?g.pick(['Clack! Nice stone.','Sweep, sweep, sweep!','Go, stone, go!']):'',screen:()=>g.pick(['The bridge is still up. Something has to stop on the rings.','Not yet. Hit your mark first.'])},
  win:['Hit your mark!','It’s in!','Spotlight’s on you!'],
  fact:'Mark where the speaker will stand and how far they’ll walk. Then look for dark gaps where two lights meet.',link:['stage-lighting','Stage lighting']
 },
 thin:{
  hello:()=>g.pick(['Thin ice! Each tile holds you once, then it breaks.','Pick your way across. You can’t use the same tile twice.']),
  hints(){
   const b=g.ball
   if(b.x>4.4)return ['Solid ground! Now finish it off.']
   if(b.x>-4.4)return ['Take your time. The tile only breaks after you leave.','Look for a clear line with no open water.']
   return ['The snowy islands are safe. They never crack.','Red dots mean you’d get wet.','Always have a second way across.']
  },
  wet:'That line ends in the water.',
  lost:['Splash! No extra stroke. The ice froze over again.','Brrr! Back you go. The tiles are all new.','Plop! A fish says hi. Try another way.'],
  win:['Made it across!','It’s in!','Cool under pressure!'],
  fact:'Keep a spare microphone switched on, tested, and close to the stage. It’s the fastest fix.',link:['microphone-choice','Choosing a microphone']
 },
 feed:{
  hello:()=>g.pick(['Deep snow! Wait for the ice machine, then follow the lane it clears.','See the machine? The ice behind it is fast. For a while.']),
  hints(){
   const b=g.ball
   if(b.x>7.4)return ['Through the gap! The cup’s in the back corner.']
   if(b.x>1.5)return ['The gap’s right there. Give it a firm putt.','Let the machine go by first.']
   return ['Wait for the machine to pass, then putt behind it.','Blue is fast, white is slow. Go while it’s blue.','The lane snows over after a bit. Another lap is coming.']
  },
  hit:{machine:()=>{const n=performance.now(),quiet=n-(g.beep||0)<4000;g.beep=n;return quiet?'':g.pick(['Beep beep! Mind the machine.','Give the driver some room!'])}},
  nudge:['Beep beep! It’s giving you a push.','Coming through! Hop on.'],
  win:['Crystal clear!','It’s in!','Every word came through!'],
  fact:'Good captions start with clear sound from every microphone.',link:['captions','Captions']
 },
 minus:{
  hello:()=>g.pick(['Hello… hello! Whatever you putt, the cave putts again.','Mind the echo. It copies your putt, then gives you a push.']),
  hints(){
   const b=g.ball
   if(b.x>3.4)return b.open&2?['No more echo. Just you and the cup.']:['The echo still follows you in here. It might even help.']
   if(b.open&1)return ['The frozen door is open! Straight on through.','Nice knocking. Line up with the open door.']
   if(b.z<0)return ['Roll over the Minus me pad. It takes your voice out of the mix.','Stay clear of the pool. The echo loves to push.']
   return ['The gold ring counts the push. That’s where you’ll end up.','The little blue ring is your stop. Then the echo bumps you to the gold one.','That door needs two knocks. You only have to do one.']
  },
  press:()=>g.pick(['Mix-minus on! No more echo.','Everything except yourself. The echo’s gone!']),
  echo:()=>Math.random()<.5?g.pick(['Here comes the echo…','Listen. There it goes again.']):'',
  bump:['Bonk! That was you, a moment ago.','The echo caught up.','Pushed by your own putt!'],
  knock:[['Knock! One more. Will the echo get it?','That’s one knock. Out of the way!'],['Knock, knock! The door’s open!','Two knocks! Nice teamwork, echo.']],
  hit:{crystal:()=>g.pick(['Ting!','What a lovely note.']),screen:()=>''},
  wet:'You’d end up in the pool.',
  lost:['Plop! No extra stroke. Cave water is cold.','Splash! …splash. …splash. Go again, no extra stroke.'],
  win:['Loud and clear, only once!','It’s in!','No echo on that one!'],
  fact:'Remote guests should hear everything except their own voice. That mix is called a mix-minus.',link:['hybrid-events','Hybrid events']
 },
 ends:{
  hello:()=>g.pick(['Find the cup’s number down below, then take the slide with the same number.','Three slides, and they cross in the dark. Match the labels.']),
  hints(){
   const b=g.ball
   if(b.x>0)return b.z<-1.2?['Right bay! The cup’s in the back corner.']:['Wrong bay, but no harm done. Go around the end of the wall.']
   return ['Don’t guess. Read the number over the cup’s bay.','The slides swap places in the rock. Trust the label.','The skinny one? No label. Nobody knows. Okay, I know.']
  },
  slide:[['Down you go!','Into the dark… wheee!'],['No label? Bold choice!','Hold on to your hat!']],
  slid:exit=>exit===3?['Fast! Told you it was quick.','happy']:exit===0?[g.pick(['Matching labels, right bay!','That’s the one!']),'happy']:[g.pick(['Oops, that’s another bay. Check both ends next time.','Wrong end of the cable. It happens to everybody.']),'oops'],
  hit:{divider:()=>'',flap:()=>g.pick(['One way only.','Slides don’t go up.'])},
  win:['Plugged into the right place!','It’s in!','Perfect patch!'],
  fact:'Label both ends of a cable with the same number, and read the label before you plug in.',link:['av-cables','AV cables']
 },
 levels:{
  hello:()=>g.pick(['This hill is a sound meter. Land in the green, not the red.','Not too quiet, not too loud. Aim for the green shelf.']),
  hints(){
   const b=g.ball
   if(b.z<.2)return ['Good level! The cup’s along the balcony.','Careful, it’s icy where you came in.']
   if(b.x>-2.9)return ['You’re in the green! Now roll out the side.','The way out is on your left.']
   return ['Too soft and you roll back. Too hard and you clip.','Yellow is fine. The slope brings you back to green.','Watch the big meter. It shows how loud your putt is.']
  },
  hit:{crystal:()=>g.pick(['Ting!','That one’s in tune.']),balcony:()=>''},
  wet:'Too loud! That one ends in the red.',
  lost:['Clipping! No extra stroke. Turn it down a little.','Into the red! Try again, a bit softer.','Ouch, too loud. No extra stroke.'],
  win:['Perfect level!','It’s in!','Right in the green!'],
  fact:'Gain sets how much signal comes into the mixer. Set it first, while someone talks as loudly as they will on stage.',link:['pa-system','PA systems']
 },
 preview:{
  hello:()=>g.pick(['Two lifts, and they take turns. The big screen shows Now and Next.','Check the screen before you go. Now is loading. Next is getting ready.']),
  hints(){
   const b=g.ball
   if(b.x>3)return b.z>.1&&b.x<8.9?['Go around the end of the fence, then turn for the cup.']:['Top of the mountain! The cup’s in the back corner.','Mind the little pine.']
   if(b.x<-9.4&&b.z<.9)return ['Get back out in the open, then pick a lift.']
   return ['Watch Next, line up, then putt when it turns to Now.','Lift 1 lets you off on the cup’s side of the fence.','When the sign blinks, the chair is about to leave. That’s the express!']
  },
  slide:[['Going up!','Feet up, hold on!'],['Just in time! That’s the express!','Last call, and you made it! All the way to the top.']],
  slid:exit=>exit===2?['Top station! Look at that view.','happy']:exit===0?[g.pick(['Off you hop. The cup’s on this side.','Smooth ride!']),'happy']:['Nice view! The cup’s around the fence.','happy'],
  hit:{lift:()=>g.pick(['Not that one yet. Check the screen.','That lift isn’t loading. Which one is Next?']),pine:()=>'Mind the tree.',flap:()=>'This way’s exit only.',fence:()=>''},
  nudge:['The gate closed. It gave you a push.'],
  win:['And… take it!','It’s in!','Perfect switch!'],
  fact:'Preview is the picture you’re getting ready. Program is the picture the audience sees.',link:['video-switchers','Video switchers']
 },
 countdown:{
  hello:()=>g.pick(['Ski jump! Leave the ramp when the clock hits zero, and you’ll really fly.','Watch the clock. The closer to zero, the bigger the jump.']),
  hints(){
   const b=g.ball
   if(b.x>1.5)return ['Great landing! Now around the poles to the cup.','Mind the slalom poles.']
   if(b.x>-5)return ['Deep snow slows you down. Give it a firm putt.']
   return ['Watch your dots. They stretch out as the clock gets close to zero.','It takes about a second to reach the ramp. So go at 1!','No rush. The clock starts over every time.']
  },
  jump:()=>Math.abs(((g.ball.t+2.5)%5)-2.5)<.22?['Right on zero! Wheeeee!','ZERO! Look at you go!']:Math.abs(((g.ball.t+2.5)%5)-2.5)<.5?['Close to zero! Nice jump.']:['Hop! A bit early or late, but down you go.','Small jump. Try to hit zero next time.'],
  hit:{pole:()=>g.pick(['Clack! Slalom pole.','That pole had it coming.']),step:()=>'You can’t jump back up. I’ve tried.'},
  win:['Right on time!','It’s in!','Time’s up, and so is your score. In a good way!'],
  fact:'Give the speaker a timer they can see, and agree on what happens when it reaches zero.',link:['confidence-monitor','Confidence monitors']
 },
 contingency:{
  hello:()=>g.pick(['Short way or long way? More snow slides over the short one after every putt.','The short way is clear right now. The long way is always clear. Your call!']),
  hints(){
   const b=g.ball
   if(b.x>5.9)return ['You’re through! The cup’s on the right.']
   if(b.z<-1.6&&b.x>-9.6)return b.turn>1?['Snow is slow. Give it a good firm pull.']:['Quick, before more snow comes down!']
   if(b.x>-8)return ['The long way has a few turns, but no surprises.','Around the fence, one turn at a time.']
   return b.turn>1?['The short way is filling up. That’s what the long way is for.']:['Have a backup plan. Here, it’s the long way around.','The far corner points right down the short way.']
  },
  slip:['Whoomp! More snow on the short way.','There goes another slide.','Rumble rumble… more snow.'],
  hit:{panel:()=>'Off the corner. Go, go, go!',pine:()=>'Mind the tree.',ridge:()=>'',fence:()=>''},
  win:['Under budget and on time!','It’s in!','Surprises? Handled!'],
  fact:'A contingency is a backup plan. Decide who does what before you need it.',link:['run-of-show','Run of show']
 },
 again:{
  hello:()=>g.pick(['Three bells play a tune. Ring them in the same order.','Listen to the bells, or watch the board. Then ring them in that order.']),
  hints(){
   const b=g.ball
   if(b.open&1)return ['The cup’s open! Go get it.']
   return [b.rung?['One down. Which bell comes next?','Two down! One more bell to go.'][b.rung-1]:'Each bell has a shape. The board shows the order.','Rolling over a bell is enough. You don’t need to stop on it.','Try to finish near the next bell.']
  },
  ring:e=>e.wrong?g.pick(['Say again? Here’s the tune once more.','Not that one yet. Listen again!']):e.opened?g.pick(['That’s the tune! The big bell is off the cup.','All three! The cup is open.']):e.n===1?g.pick(['Ding! That’s the first one.','Right bell! Two to go.']):g.pick(['Two in a row!','Lovely. One bell left.']),
  hit:{lid:()=>g.pick(['Bong! The cup’s covered until all three bells ring.','That’s the big bell. The small ones come first.'])},
  win:['Loud and clear!','It’s in!','Copy that!'],
  fact:'If you miss a call on the headset, say “say again.” Don’t guess.',link:['show-calling','Show calling']
 },
 aurora:{
  hello:()=>g.pick(['Deep snow! But when the lights drift over it, it turns to fast ice.','See those bands of light? Putt when one reaches you, and it carries you along.']),
  hints(){
   const b=g.ball
   if(b.x>8.4)return ['Back on turf. Tap it in.']
   if(b.x>3.2)return ['Almost there. Mind the last light.','Catch one more band to the end.']
   if(b.x>-9.4)return ['Wait for the light, then putt.','Between bands, the snow stops you fast.','Your dots show it all. Let go when they reach far.']
   return ['Watch the dots grow when a band is close. That’s your moment.','The light moves toward the cup, and it takes you with it.','Two gaps ahead. Aim through both.']
  },
  hit:{light:()=>g.pick(['Clonk! That’s one of the lights on the line.','Mind the fixture.']),truss:()=>g.pick(['Off the truss.','Through the gap, not over it.'])},
  win:['What a light show!','It’s in!','You rode the aurora!'],
  fact:'DMX links lights in one line, from light to light. Finish the line with a terminator in the last one.',link:['dmx-lighting','DMX lighting']
 },
 keynote:{
  hello:()=>g.pick(['Last hole! Down the bobsled run, over the crowd, and onto the stage.','This is it. The whole mountain came to watch you.']),
  hints(){
   const b=g.ball
   if(b.x>6.6)return ['You’re on stage! The cup’s in the spotlight.','Careful, the stage is ice.']
   if(b.x>1)return ['Backstage ramp. Keep going, then turn for the cup.']
   if(b.x>-4.4)return b.z<.9?['Lined up with the jump! Give it plenty, or roll back and go around.','If the dots end in the crowd, pull farther or go around.']:['The ramp on the right goes around the crowd. No jump needed.']
   return ['A soft push rolls you down to the landing. A firm one takes the jump.','Straight and firm clears the crowd. Watch where the dots land.']
  },
  jump:['Wheeeee!','Here we goooo!','Over the crowd!'],
  lost:['The crowd caught you! They passed you back, for one extra stroke.','Crowd surfing! One extra stroke, and back you go.'],
  hit:{lectern:()=>g.pick(['Tap, tap. Is this thing on?','Off the lectern!']),rail:()=>'',monitor:()=>'',tall:()=>'Off the edge of the set, and still on stage!'},
  win:['Standing ovation!','It’s in! What a finish!','Thank you, and good night!'],
  fact:'Start with the agenda: who speaks, what people need to see and hear, and what happens between sessions.',link:['conference-av','Conference AV']
 }
})
return {talk}}
