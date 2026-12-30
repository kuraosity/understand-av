// The cartoons: a bear who asks, and an old microphone who has heard it all.
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',O='#ffbe50',C='#ff5a50',A='#b4401f',G='#3cd296',R='#fff4dc'
const n=v=>+(+v).toFixed(1)
const rect=(x,y,w,h,f,r=0,k='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" ${k}/>`
const dot=(x,y,r,f,k='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" ${k}/>`
const oval=(x,y,a,b,f,k='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" ${k}/>`
const fill=(d,f,k='')=>`<path d="${d}" fill="${f}" ${k}/>`
const line=(d,s,w,k='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${k}/>`
const put=(t,...k)=>`<g transform="${t}">${k.join('')}</g>`
const act=(c,...k)=>`<g class="${c}">${k.join('')}</g>`
const word=(x,y,s,f,t,k='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" ${k}>${t}</text>`
// Upper part of a circle, down to a share of its height. Used for eyelids.
const lidOf=(x,y,r,q,f)=>{if(q<=0)return'';const h=y-r+2*r*q,w=Math.sqrt(Math.max(0,r*r-(h-y)**2));return fill(`M${n(x-w)} ${n(h)}A${r} ${r} 0 ${q>.5?1:0} 1 ${n(x+w)} ${n(h)}Q${n(x)} ${n(h+r*.16)} ${n(x-w)} ${n(h)}Z`,f)}
const eye=(x,y,r,[a,b],lid,skin,q=.46)=>act('eye',dot(x,y,r,W)+act('look',dot(x+a*r*.42,y+b*r*.42,r*q,K)+dot(x+a*r*.42-r*.15,y+b*r*.42-r*.18,r*.15,W))+lidOf(x,y,r+.8,lid,skin))
// ---- the bear. The same head as public/bear.svg, with a body so he can act. Feet at x, y. On a dark background, use light:true.
const FUR='#865331',TUFT='#a8734a',EAR='#6f4327',PAW='#b57f55',MUZZLE='#e8c8a2',NOSE='#1d1512'
const ARMS={down:[-62,-128,-104,-92,-88,-48],hip:[-62,-128,-128,-92,-74,-62],wave:[-62,-128,-132,-120,-146,-190],cheer:[-62,-128,-132,-120,-150,-186],point:[-62,-128,-118,-118,-172,-138],think:[-66,-112,-104,-66,-44,-142]}
const arm=(p,side,c,d)=>{const [a,b,q,w,e,f]=ARMS[p],path=`M${a} ${b}Q${q} ${w} ${e} ${f}`;return put(`scale(${side} 1)`,line(path,c,42),line(path,d,42,'opacity=".18"'),dot(e,f,23,FUR),dot(e,f+3,11,PAW,'opacity=".7"'))}
const BROWS={soft:'M56 79C61 74 68 73 75 76M144 79C139 74 132 73 125 76',up:'M56 74C61 67 68 66 75 69M144 74C139 67 132 66 125 69',curious:'M56 80C62 77 69 77 75 80M144 71C139 63 131 62 125 67',worry:'M56 80C61 75 68 71 75 70M144 80C139 75 132 71 125 70'}
const LIPS={smile:line('M100 129v7m0 0c-4 7-13 7-17 1m17-1c4 7 13 7 17 1',NOSE,4),grin:fill('M80 133Q100 139 120 133Q117 151 100 151T80 133Z',NOSE)+fill('M89 146Q100 139 111 146Q107 151 100 151T89 146Z',C),oh:line('M100 129v5',NOSE,4)+oval(100,141,6.5,6,NOSE),hmm:line('M100 129v7M91 137Q101 143 112 135',NOSE,4)}
// The head, drawn on the same 200 by 200 square as the badge.
const bearHead=({look:[a,b]=[.4,0],mouth='smile',brow='soft',eyes='open',ear=B,boom=true})=>{
 const see=c=>eyes==='happy'||eyes==='wink'&&c>99?line(`M${c-9} 97Q${c} 86 ${c+9} 97`,NOSE,5):eyes==='squint'?line(`M${c-9} 97Q${c} 90 ${c+9} 97`,NOSE,5):act('eye',dot(c+a*7,95+b*5,8.4,NOSE)+dot(c+a*7+2.6,92+b*5,2.7,W))
 return [48,152].map(c=>dot(c,52,23,EAR)+dot(c+(c<99?1:-1),54,12,PAW)).join('')
  +fill('M100 30c40 0 68 24 72 62l8 12-9 5 4 12-11 3c-8 24-32 40-64 40s-56-16-64-40l-11-3 4-12-9-5 8-12c4-38 32-62 72-62z',FUR)
  +fill('M100 30c20 0 37 6 50 17-14 7-24 5-31 14-6-7-12-8-19-1-7-7-13-6-19 1-7-9-17-7-31-14 13-11 30-17 50-17z',TUFT)
  +put(`translate(${n(a*4)} ${n(b*3)})`,oval(100,126,36,28,MUZZLE),fill('M86 108h28c5 0 7 5 4 9l-12 11c-3 3-9 3-12 0l-12-11c-3-4-1-9 4-9z',NOSE),oval(94,112,6,2.4,W,'opacity=".28"'),LIPS[mouth],line(BROWS[brow],EAR,5))
  +see(68)+see(132)
  +line('M24 98C22 46 56 17 100 17s78 29 76 81',K,9)+[11,167].map(c=>rect(c,82,22,42,K,11)+rect(c+(c<99?5:10),93,7,20,ear,3.5)).join('')
  +(boom?line('M22 122c2 24 14 33 34 35',K,5)+rect(52,150,22,13,K,6.5):'')}
// He comes in three sizes. cartoon: every scene and card. close: his face fills a camera shot. file: the loose drawings the games place.
export const BEAR={cartoon:.86,close:1.75,file:1}
function bear({x,y,size='file',turn=1,tilt=0,left='down',right='down',light=false,k='bob',...face}){
 const s=BEAR[size]
 if(!s||'s' in face)throw new Error('The bear comes in three sizes: '+Object.keys(BEAR).join(', '))
 const [c,d,e]=light?[B,M,F]:[S,D,B]
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,2,118,15,K,'opacity=".18"'),act(k,
  ...[-38,38].map(q=>rect(q-29,-62,58,58,d,20)+oval(q*1.12,-9,38,17,FUR)),
  right==='think'||right==='none'?'':arm(right,-1,c,d),
  fill('M-72 -118Q-68 -168 0 -168T72 -118L80 -54Q80 -34 58 -34H-58Q-80 -34 -80 -54Z',c),rect(-44,-92,88,42,d,16,'opacity=".55"'),line('M-15 -136V-108M15 -136V-108',W,5),
  arm(left,1,c,d),put(`translate(-155 -388) scale(1.55) rotate(${tilt} 100 150)`,bearHead({ear:e,...face})),right==='think'?arm(right,-1,c,d):''))}
// ---- a loudspeaker. Plain equipment, no face. The side with the cone is the front.
const box=({x,y,s=1,turn=1,k='pump'})=>put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(10,4,150,17,K,'opacity=".18"'),act(k,rect(-72,-20,46,30,K,9),rect(72,-20,46,30,K,9),
 fill('M-108 -262Q-108 -292 -78 -292L60 -300L60 -6L-84 -8Q-108 -10 -108 -34Z',K),fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -30Q138 -4 112 -4L-22 -6Q-48 -7 -48 -32Z','#4a5a75'),
 fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -262Q138 -286 112 -285L-24 -277Q-48 -276 -48 -254Z','#7488a6'),dot(116,-32,6.5,G),
 oval(44,-236,34,36,K),oval(44,-236,15,16,'#7488a6'),`<g class="cone" style="transform-origin:42px -112px">`+oval(42,-112,74,78,K)+oval(42,-112,58,62,'#7488a6')+oval(42,-112,44,47,'#4a5a75')+oval(42,-112,20,22,K)+'</g>'))
// ---- the calm one, on a round base. Never raises its voice.
function calm({x,y,s=1,turn=1,look=[.5,.1],lid=.42,bend=0,tilt=0,specs=0,mouth='flat',k='sway',wear=''}){
 const tip=bend*1.0,head=put(`translate(${tip} -262) rotate(${tilt})`,
  rect(-17,-12,34,46,K,8),
  rect(-86,-214,172,216,S,78),fill('M-8 -214A78 78 0 0 0 -86 -136V-76A78 78 0 0 0 -8 2C-52 -14 -58 -40 -58 -106S-52 -198 -8 -214Z',D),
  rect(-70,-198,140,184,P,64),fill('M-2 -198A64 64 0 0 0 -70 -134V-78A64 64 0 0 0 -2 -14C-40 -30 -46 -54 -46 -106S-40 -182 -2 -198Z',M),
  ...[-44,-22,0,22,44].map((a,i)=>rect(a-5,-190+[18,6,2,6,18][i],10,[26,34,38,34,26][i],S,5)),
  ...[-44,-22,0,22,44].map((a,i)=>rect(a-5,-58,10,[24,34,38,34,24][i],S,5)),
  rect(-86,-84,172,22,W,6),rect(-86,-84,34,22,P,6),
  mouth==='flat'?line('M-6 -73H26',K,7):mouth==='smile'?line('M-8 -76Q10 -62 30 -77',K,7):oval(12,-73,9,8,K),
  put(`translate(0 ${specs}) rotate(${specs/2.4})`,eye(-30,-124,33,look,lid,M),eye(44,-124,33,look,lid,M),`<circle cx="-30" cy="-124" r="37" fill="none" stroke="${K}" stroke-width="9"/><circle cx="44" cy="-124" r="37" fill="none" stroke="${K}" stroke-width="9"/>`,line('M-67 -130L-84 -138M81 -130L88 -134',K,8)),wear)
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,4,104,14,K,'opacity=".18"'),act(k,line(`M0 -14C0 -110 ${n(tip*.25)} -170 ${tip} -252`,K,15),line(`M-4 -18C-4 -110 ${n(tip*.25-4)} -170 ${tip-4} -246`,'#4a5a75',4),head),fill('M-76 0Q-76 -22 -46 -24H46Q76 -22 76 0Q0 12 -76 0Z',K),fill('M-46 -24H46Q60 -23 68 -17Q0 -8 -68 -17Q-60 -23 -46 -24Z','#4a5a75'))}
const chair=(x,y,s,c,d)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,2,74,9,K,'opacity=".18"'),line('M-46 -2L-34 -66M44 -2L34 -66',K,9),rect(-62,-92,118,34,c,16),put('rotate(9 44 -84)',rect(26,-212,34,140,d,17),rect(20,-206,24,120,c,12)))
const curtain=(x,w,h,c,d,way)=>{let o='';const m=5,q=w/m;for(let i=0;i<m;i++){const a=way>0?x+i*q:x+w-(i+1)*q,b=h-i*i*7;o+=fill(`M${n(a)} -10V${n(b-14)}Q${n(a+q/2)} ${n(b+18)} ${n(a+q)} ${n(b-14)}V-10Z`,i%2?d:c)}return o}
const boards=(y,c,d)=>rect(0,y,1200,750-y,c)+[-9,-6.4,-4.2,-2.4,-.8,.8,2.4,4.2,6.4,9].map(i=>line(`M${600+i*62} ${y}L${600+i*150} 760`,d,3,'opacity=".5"')).join('')+rect(0,y,1200,8,d,0,'opacity=".6"')
const truss=(y,c)=>line(`M-10 ${y}H1210M-10 ${y+42}H1210`,c,8)+line('M'+Array.from({length:31},(_,i)=>`${i*42-20} ${y+(i%2?42:0)}`).join('L'),c,5)
const lamp=(x,y,a,g)=>put(`translate(${x} ${y})`,rect(-6,-22,12,26,K),put(`rotate(${a})`,rect(-27,-4,54,64,K,16),rect(-33,52,66,17,K,6),rect(-25,66,50,8,g,4)))
const bubble=(x,y,w,t,[a,b],c=W,ink=K,s=48)=>{const L=t.split('|'),h=40+L.length*56,m=Math.max(x-w/2+46,Math.min(x+w/2-46,x+(a-x)*.35)),e=b>y?y+h-4:y+4;return act('say',fill(`M${n(m-24)} ${e}L${a} ${b}L${n(m+26)} ${e}Z`,c),rect(x-w/2,y,w,h,c,34),...L.map((q,i)=>word(x,y+68+i*56,s,ink,q)))}
const wave=(x,y,r,way,c,w=14,num=3)=>Array.from({length:num},(_,i)=>{const q=r+i*r*.62;return `<g class="wave w${i}">`+line(`M${n(x+way*q*.72)} ${n(y-q*.72)}A${n(q)} ${n(q)} 0 0 ${way>0?1:0} ${n(x+way*q*.72)} ${n(y+q*.72)}`,c,w)+'</g>'}).join('')
const pool=(x,y,a,b,c,o)=>oval(x,y,a,b,c,`opacity="${o}"`)
const day=(w=190,top=true)=>rect(0,0,1200,750,B)+dot(600,330,430,P)+dot(600,330,300,F,'opacity=".75"')+(top?truss(34,S):'')+boards(548,M,S)+pool(600,650,520,70,B,.7)+curtain(0,w,600,S,D,1)+curtain(1200-w,w,600,S,D,-1)
const scene=(label,...k)=>`<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${k.join('')}</svg>`
// One lap of the loop: an arrow bent around the middle of the picture.
const lap=(a,b,w,c)=>{const q=250,at=(d,r)=>[n(600+r*Math.cos(d*Math.PI/180)),n(375+r*Math.sin(d*Math.PI/180))].join(' '),h=w*.95;return line(`M${at(a,q)}A${q} ${q} 0 0 1 ${at(b,q)}`,c,w,'style="stroke-linecap:butt"')+dot(...at(a,q).split(' '),w/2,c)+line(`M${at(b,q-h)}L${at(b+w*.38,q)}L${at(b,q+h)}Z`,c,12,`style="fill:${c}"`)}
const E=(x,y,s,a,f)=>word(0,0,s,f,'E',`transform="translate(${x} ${y}) rotate(${a})"`)
const squeal=[
 [scene('A bear in a headset hurries up to an old microphone wearing round glasses.',day(),
   lamp(232,76,16,Y),lamp(960,76,-16,Y),
   calm({x:812,y:640,s:1.02,turn:-1,look:[.75,.12],lid:.44}),bear({x:392,y:656,size:'cartoon',right:'point',look:[.9,-.3],mouth:'grin',brow:'up',k:'hop'}),box({x:606,y:648,s:.6,k:'still'}),
   bubble(498,104,420,'Say something!',[486,262])),
  'The mic does the listening. The speaker does the talking.'],
 [scene('The bear sings into the microphone. A cable carries it to the speaker, which plays it much bigger.',day(120),
   line('M402 650C470 724 580 712 650 664',K,13),line('M402 650C470 724 580 712 650 664',Y,7,'class="pulse"'),
   word(262,322,58,K,'la',`transform="rotate(-8 262 322)"`),
   calm({x:400,y:640,s:1.02,turn:-1,look:[.8,.1],lid:.3}),
   box({x:720,y:650,s:.98}),bear({x:196,y:676,size:'cartoon',light:true,look:[.9,-.4],mouth:'grin',brow:'up'}),
   wave(842,540,76,1,W,15,2),act('shout',word(966,296,128,S,'LA!',`transform="rotate(7 966 296)"`))),
  'The mic hears a small sound. The speaker plays it much bigger.'],
 [scene('The loudspeaker is turned around to face the microphone. Its sound goes straight back into the mic.',day(),
   line('M400 652C480 730 720 730 800 664',K,13),line('M400 652C480 730 720 730 800 664',Y,7,'class="pulse"'),
   calm({x:396,y:640,s:1.1,look:[.2,.05],lid:0,tilt:-9,bend:-26,specs:9,mouth:'o',k:'sway'}),
   box({x:822,y:648,s:1.06,turn:-1}),bear({x:1060,y:690,size:'cartoon',turn:-1,light:true,look:[.9,-.1],mouth:'smile',brow:'curious',right:'wave'}),
   wave(676,522,70,-1,W,15,2),
   bubble(820,90,420,'How was that?',[1016,404]),act('shout',word(574,404,92,S,'LA!',`transform="rotate(-7 574 404)"`))),
  'Then the speaker turns around. Now the mic hears the speaker too.'],
 [scene('Between them, the same sound goes around and around, getting bigger on every lap.',rect(0,0,1200,750,M),dot(600,375,560,B),dot(600,375,440,M),dot(600,375,330,B),dot(600,375,168,S),
   act('spin',lap(-84,-20,30,Y),lap(4,62,46,Y),lap(92,146,62,O),lap(180,232,82,C)),
   word(600,322,50,W,'la'),word(600,392,78,W,'la'),word(600,486,108,W,'LA!'),
   calm({x:212,y:690,s:.96,look:[.6,-.15],lid:0,tilt:-6,mouth:'o'}),box({x:988,y:694,s:.88,turn:-1})),
  'The same sound goes around again and again. Each lap is louder.'],
 [scene('The loudspeaker squeals. The blast bends the microphone backward, and the bear squeezes his eyes shut.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M760 470L${n(760+q*Math.cos(a))} ${n(470+q*Math.sin(a))}L${n(760+q*Math.cos(b))} ${n(470+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   fill('M0 640Q600 590 1200 640V750H0Z',A),
   calm({x:330,y:700,s:1.02,look:[.1,0],lid:0,bend:-84,tilt:-27,specs:14,mouth:'o',k:'shake'}),
   box({x:850,y:720,s:1.3,turn:-1,k:'shake'}),bear({x:1074,y:728,size:'cartoon',turn:-1,left:'cheer',right:'cheer',brow:'worry',mouth:'oh',eyes:'squint',k:'shake'}),
   act('shout',E(612,292,92,14,W),E(540,256,114,10,W),E(452,224,140,6,Y),E(344,200,170,2,W),E(214,190,200,-3,Y))),
  'That’s the squeal. It’s called feedback.'],
 [scene('The loudspeaker now stands in front, pointed at the seats. The microphone and the bear stand behind it, relaxed.',rect(0,0,1200,750,D),dot(520,330,440,S),truss(34,M),
   dot(350,360,250,M,'opacity=".55"'),fill('M452 116L130 660H600L520 130Z',R,'opacity=".3"'),fill('M956 122L560 660H1040L1026 146Z',Y,'opacity=".26"'),lamp(492,76,28,R),lamp(1000,76,30,Y),
   boards(560,S,D),pool(350,652,290,38,Y,.3),pool(790,655,280,38,R,.3),curtain(0,120,620,S,D,1),
   line('M392 652C470 716 600 716 690 668',K,13),
   calm({x:350,y:640,s:.94,look:[.6,.1],lid:.42,mouth:'smile'}),box({x:776,y:654,s:.8}),bear({x:566,y:690,size:'cartoon',light:true,look:[-.9,-.4],right:'point',mouth:'grin',brow:'up'}),
   wave(886,560,48,1,W,13,2),chair(1006,668,.86,B,P),chair(1120,690,.94,B,P),
   bubble(720,124,310,'Like this?',[594,392]),bubble(286,56,270,'Perfect.',[340,196])),
  'Point the speaker at the seats and keep the mic behind it. Much better.']
]

// ---- LED wall. The picture on the wall is the bear, drawn as lights. A dark spot is a light that's off.
const face=(u,v)=>{
 const x=100+(u-22)/2,y=92+(v+166)/2,el=(a,b,c,d)=>((x-a)/c)**2+((y-b)/d)**2<1
 if(el(13+9,103,11,21)||el(178,103,11,21))return K
 if(el(100,98,81,81)&&!el(100,100,70,74)&&y<92)return K
 for(const c of [68,132])if(el(c+2,95,9.5,10))return el(c+5,91,3.4,3.4)?W:NOSE
 if(el(100,114,16,8)||(y>122&&y<137&&Math.abs(x-100)<2.4)||(el(100,130,18,11)&&!el(100,127,18,10)))return NOSE
 if(el(100,126,36,28))return MUZZLE
 if(el(100,97,73,67))return y<52+6*Math.abs(Math.sin(x/9))?TUFT:FUR
 if(el(49,53,13,13)||el(151,53,13,13))return PAW
 if(el(48,52,23,23)||el(152,52,23,23))return EAR
 if(y>156&&el(100,200,70,44))return S
 return el(100,92,117,117)?M:S
}
// Lights on a grid, one path for each color. at(x,y) turns a spot on the wall into a spot on the face.
const lights=(x,y,cols,rows,gap,size,at,k='')=>{
 const by={}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=n(x+(i+.5)*gap),b=n(y+(j+.5)*gap),c=face(...at(a,b));if(c)by[c]=(by[c]||'')+`M${a} ${b}h0`}
 return `<g ${k}>`+Object.entries(by).map(([c,d])=>line(d,c,size)).join('')+'</g>'
}
const frame=(x,y,w,h)=>rect(x-14,y-14,w+28,h+28,D,10)+rect(x,y,w,h,K,3)
const smooth=(x,y,w,h,u,v,tall)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${n(u-tall*w/h/2)} ${n(v-tall/2)} ${n(tall*w/h)} ${tall}">`+rect(-600,-600,1400,1000,S)+dot(20,-165,235,M)+put('translate(22 -166) scale(2) translate(-100 -92)',fill('M30 200c2-30 28-44 70-44s68 14 70 44z',S),bearHead({look:[.3,-.1],mouth:'smile',brow:'up'}))+'</svg>'
const hall=(y=560)=>rect(0,0,1200,750,B)+dot(700,300,520,P)+boards(y,M,S)+pool(560,y+110,520,60,B,.7)
const tag=(x,y,t,c=W,ink=S,s=40)=>{const w=t.length*s*.58+s*1.3;return rect(x-w/2,y-s*.86,w,s*1.62,c,s*.81)+word(x,y+s*.32,s,ink,t)}
// One light up close: three tiny lamps, red, green, and blue.
const pixel=(x,y,r)=>dot(x,y,r,'#4a5a75')+dot(x,y,r*.86,K)+dot(x,y-r*.36,r*.27,C)+dot(x-r*.35,y+r*.26,r*.27,G)+dot(x+r*.35,y+r*.26,r*.27,M)
const ledWall=[
 [scene('The bear stands right at a giant wall of colored lights and sees nothing but dots.',rect(0,0,1200,750,K),
   lights(-10,-20,20,13,62,50,(a,b)=>[(a-900)*.34+22,(b-330)*.34-130]),
   bear({x:330,y:742,size:'cartoon',light:true,look:[1,-.7],mouth:'oh',brow:'up'}),
   bubble(470,86,430,'It’s all dots!',[470,354])),
  'Up close, an LED wall is a grid of tiny lights.'],
 [scene('Two lights up close, each made of a red, a green, and a blue lamp. A ruler runs from the middle of one to the middle of the next.',rect(0,0,1200,750,D),
   ...[-1,0,1,2].flatMap(i=>[-1,0,1].map(j=>pixel(400+i*400,310+j*400,150))),
   line('M400 310H800',Y,14),line('M400 266V354M800 266V354',Y,14),tag(600,310,'2.5 mm',Y,K,46),
   calm({x:1004,y:812,s:.94,turn:-1,look:[.8,-.7],lid:.2}),bear({x:266,y:806,size:'cartoon',light:true,look:[.9,-.8],right:'think',mouth:'hmm',brow:'curious'})),
  'Pixel pitch is the distance from the middle of one light to the next.'],
 [scene('The bear hops backward, away from the wall. The dots look smaller and start to form a picture.',hall(),
   frame(560,70,576,432),lights(560,70,32,24,18,15.5,(a,b)=>[(a-848)*.86+22,(b-286)*.86-166]),
   calm({x:186,y:672,s:.86,look:[.7,-.05],lid:.42}),
   act('shout',line('M640 640H560M650 672H540M640 704H570',W,10)),
   bear({x:430,y:700,size:'cartoon',look:[.9,-.6],mouth:'smile',brow:'up',k:'hop'}),
   bubble(282,70,330,'Keep going.',[196,246])),
  'Step back, and the dots start to blend together.'],
 [scene('From farther back, the wall shows one smooth picture. It is a portrait of the bear.',hall(520),
   frame(566,64,500,384),smooth(566,64,500,384,22,-166,372),
   calm({x:186,y:700,s:.86,look:[.75,-.3],lid:.3,mouth:'smile'}),
   bear({x:410,y:722,size:'cartoon',look:[.9,-.7],left:'cheer',right:'point',mouth:'grin',brow:'up',k:'hop'}),
   bubble(330,70,330,'That’s me!',[420,376])),
  'Far enough back, your eyes see one smooth picture.'],
 [scene('Two walls. The one with a 2.5 millimeter pitch looks smooth from 25 feet. The one with a 5 millimeter pitch looks smooth from 50 feet.',rect(0,0,1200,750,B),rect(0,375,1200,375,M),
   ...[[0,2.5,25,634,16],[375,5,50,924,8]].map(([y,p,ft,x,c],i)=>rect(0,y+306,1200,69,i?D:S)
     +frame(126,y+70,208,208)+lights(126,y+70,c,c,208/c,176/c,(a,b)=>[(a-230)*1.72+22,(b-y-174)*1.72-166])
     +tag(230,y+341,p+' mm',W,S,36)
     +line(`M344 ${y+341}H${x}M344 ${y+325}V${y+357}M${x} ${y+325}V${y+357}`,Y,9)+tag((344+x)/2,y+341,ft+' feet',Y,K,34)),
   calm({x:634,y:308,s:.55,turn:-1,look:[.8,-.1],lid:.42,mouth:'smile'}),bear({x:924,y:684,size:'cartoon',turn:-1,look:[.9,-.1],right:'point',mouth:'smile',brow:'up'}),
   word(910,190,70,S,'pitch × 10')),
  'Pitch times 10 is about how many feet back the wall looks smooth.'],
 [scene('The bear has run back to his own portrait, right in front of the giant nose, and sees only dots again.',rect(0,0,1200,750,K),
   lights(430,-20,13,13,62,50,(a,b)=>[(a-824)*.26+22,(b-400)*.26-112]),fill('M0 0H438V750H0Z',B),fill('M0 610H438V750H0Z',M),rect(428,0,16,750,D),
   calm({x:262,y:706,s:.96,look:[.8,-.1],lid:.5}),
   bear({x:812,y:744,size:'cartoon',light:true,look:[.4,-.9],mouth:'oh',brow:'worry'}),
   bubble(826,212,392,'Where’d I go?',[838,374]),bubble(264,70,306,'Step back.',[264,236])),
  'Get too close and the dots come back. Give the wall some room.']
]

// ---- Props shared by the stories below. x and y are where each one stands on the floor.
const EDGE='#7488a6',SLATE='#4a5a75',PALE='#dae5f3'
const watts=v=>String(v).replace(/(\d)(\d{3})$/,'$1,$2')
const view=(x,y,w,h,box,...k)=>rect(x-16,y-16,w+32,h+32,K,18)+`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${box}" preserveAspectRatio="xMidYMid slice">${k.join('')}</svg>`
const camera=(x,y,s,turn=1)=>put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,4,110,12,K,'opacity=".18"'),line('M0 -210L-78 0M0 -210L78 0M0 -210V-24',SLATE,13),rect(-18,-236,36,44,K,8),rect(-108,-342,176,114,K,16),rect(-108,-342,176,32,SLATE,14),rect(62,-318,62,68,SLATE,8),rect(118,-330,28,92,K,8),oval(147,-284,9,36,B),rect(-154,-334,52,44,K,8),dot(-76,-264,12,C),line('M-66 -344V-374H30V-344',K,13))
const spot=(x,y,s,turn,g)=>put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,3,70,9,K,'opacity=".18"'),line('M0 -300V-8M0 -70L-54 0M0 -70L54 0',SLATE,11),put('translate(0 -318) rotate(-62)',rect(-34,-30,68,84,K,18),rect(-42,50,84,20,K,7),rect(-32,68,64,10,g,4)))
const laptop=(x,y,s,c=S)=>put(`translate(${x} ${y}) scale(${s})`,rect(-92,-126,184,116,K,10),rect(-80,-115,160,94,c,4),line('M-52 -64Q-26 -100 0 -66T52 -68',B,7),fill('M-104 -10H104L122 6H-122Z',EDGE))
const table=(x,y,w,h)=>rect(x-w/2,y-h,w,18,W,8)+rect(x-w/2+14,y-h+18,w-28,h-18,P,4)+rect(x-w/2+14,y-h+18,w-28,12,M,0,'opacity=".5"')
const strip=(x,y)=>rect(x-120,y-30,240,46,K,14)+[-84,-42,0,42,84].map(i=>dot(x+i,y-7,13,SLATE)).join('')
const cord=(d,c=K)=>line(d,c,11)
const urn=(x,y,s,steam=1)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,3,120,12,K,'opacity=".18"'),steam?act('say',line('M-40 -386C-66 -416 -16 -430 -40 -466M8 -390C-18 -424 34 -440 8 -482M54 -386C30 -414 78 -430 54 -462',W,12)):'',rect(-98,-34,196,34,K,10),rect(-88,-318,176,288,PALE,20),rect(-88,-318,42,288,EDGE,20,'opacity=".45"'),rect(-88,-252,176,16,EDGE),rect(-88,-78,176,16,EDGE),fill('M-94 -314Q0 -384 94 -314Z',EDGE),rect(-20,-372,40,24,K,10),line('M-92 -262H-124V-190H-92M92 -262H124V-190H92',K,13),rect(-15,-128,30,44,K,6),rect(-28,-146,56,16,K,6),dot(54,-48+100-70,0,C))
// How full a circuit is. The bar ends at 3,200 watts and the mark sits at the limit.
const meter=(x,y,w,used,more=0)=>{const k=w/3200,at=v=>x+v*k;return rect(x-34,y-92,w+68,214,W,30)+word(x+used*k/2,y-22,46,S,watts(used)+(more?'':' watts'))+(more?word(at(used)+more*k/2,y-22,46,A,'+ '+watts(more)):'')+rect(x,y,w,58,P,14)+rect(x,y,used*k,58,S,14)+(more?rect(at(used)-14,y,more*k+14,58,C,14)+rect(at(used)-14,y,14,58,S):'')+line(`M${n(at(2400))} ${y-14}V${y+72}`,K,10)+word(at(2400),y+108,34,K,'Limit: 2,400')}
const breaker=(x,y,s,on)=>put(`translate(${x} ${y}) scale(${s})`,rect(-86,-130,172,260,K,22),rect(-70,-114,140,228,SLATE,14),word(0,-74,34,on?W:EDGE,'ON'),word(0,98,34,on?EDGE:W,'OFF'),rect(-32,-52,64,108,K,14),on?rect(-26,-48,52,54,G,10):rect(-26,2,52,54,C,10))
const sine=(x,y,w,a,turns,c,t)=>{let d=`M${n(x)} ${n(y)}`;const q=w/turns/2;for(let i=0;i<turns*2;i++)d+=`q${n(q/2)} ${n(i%2?a*2:-a*2)} ${n(q)} 0`;return line(d,c,t)}
// The path of a sound, with the part we're looking at lit up.
const trail=on=>['Mic','Mixer','Amp','Speaker'].map((t,i)=>[t,[238,470,692,944][i],i]).map(([t,x,i])=>(i?line(`M${[0,310,560,770][i]} 72H${[0,370,600,836][i]}`,i<=on?O:M,9):'')+tag(x,72,t,i===on?Y:i<on?R:W,i<=on?K:S,38)).join('')
const headsetCalm=line('M-96 -108V-140A96 96 0 0 1 96 -140V-108',K,17)+rect(-120,-154,40,74,K,16)+rect(80,-154,40,74,K,16)+line('M98 -88C98 -40 70 -36 40 -44',K,9)+dot(38,-46,13,K)
// The same drawing under a warm light, the way a camera sees it before anyone sets the white balance.
const ORANGE={[W]:Y,[F]:Y,[P]:Y,[B]:O,[M]:O,[S]:A,[D]:A,[Y]:O,[O]:C,[R]:Y,[FUR]:O,[TUFT]:Y,[EAR]:A,[PAW]:Y,[MUZZLE]:R}
const orange=t=>t.replace(/#[0-9a-f]{6}/g,c=>ORANGE[c]||c)
const beam=(d,c,o)=>fill(d,c,`opacity="${o}"`)

const portrait=rect(0,0,1200,750,B)+dot(600,330,430,P)+boards(560,M,S)+calm({x:380,y:690,s:1.16,look:[.4,.05],lid:.34,mouth:'smile',k:'still'})+bear({x:790,y:694,size:'cartoon',turn:-1,look:[.5,0],right:'hip',left:'wave',mouth:'grin',brow:'up',k:'still'})
const whiteBalance=[
 [scene('Two stage lights. The left one makes a warm yellow light and the right one makes a cool blue light.',rect(0,0,1200,750,D),truss(30,M),
   boards(560,S,D),beam('M296 128L70 660H590L372 128Z',Y,.92),beam('M828 128L610 660H1130L904 128Z',P,.8),pool(330,656,262,42,R,.9),pool(870,656,262,42,W,.9),lamp(334,70,0,Y),lamp(866,70,0,W),
   calm({x:330,y:656,s:.92,look:[.7,-.1],lid:.34}),bear({x:868,y:660,size:'cartoon',turn:-1,look:[.3,-.9],right:'think',mouth:'hmm',brow:'curious'}),
   tag(330,712,'Warm',Y,K),tag(870,712,'Cool',P,S)),
  'White light isn’t always white. Some is warm, and some is cool.'],
 [scene('A window lets cool daylight in on the left. A stage light shines warm light from the right.',rect(0,0,1200,750,F),rect(0,0,600,600,B,0,'opacity=".6"'),rect(600,0,600,600,Y,0,'opacity=".55"'),boards(596,M,S),
   rect(150,70,300,330,W,10),rect(170,90,122,136,M),rect(308,90,122,136,M),rect(170,242,122,138,M),rect(308,242,122,138,M),dot(372,152,34,W),
   beam('M170 400L330 700H760L430 400Z',W,.55),beam('M960 372L520 700H900L1008 440Z',R,.8),spot(1024,690,1.05,-1,Y),
   calm({x:430,y:690,s:.84,look:[.5,-.05],lid:.42}),bear({x:752,y:696,size:'cartoon',look:[.8,-.6],right:'think',mouth:'hmm',brow:'curious'}),
   bubble(690,92,390,'Which is right?',[748,348])),
  'Stage light is often warm. Daylight from a window looks cooler.'],
 [scene('Under the warm stage light, the microphone and the bear look perfectly normal to each other.',rect(0,0,1200,750,Y),dot(600,330,430,R),truss(34,S),boards(560,O,A),pool(600,654,460,64,R,.9),beam('M540 120L160 670H840L620 120Z',R,.6),beam('M920 120L480 670H1110L1000 120Z',R,.6),lamp(580,76,0,Y),lamp(960,76,0,Y),
   calm({x:360,y:656,s:.94,look:[.6,.05],lid:.34,mouth:'smile'}),bear({x:800,y:662,size:'cartoon',turn:-1,look:[.8,-.1],left:'hip',mouth:'grin',brow:'up'}),
   bubble(790,160,430,'You look great!',[790,300]),bubble(296,84,330,'So do you.',[352,204])),
  'Your eyes get used to it, so everyone looks fine to you.'],
 [scene('A camera points at them. On its big screen, the microphone and the bear are both bright orange.',rect(0,0,1200,750,B),dot(520,330,460,P),boards(560,M,S),
   view(600,54,470,294,'0 0 1200 750',orange(portrait)),camera(994,700,.84,-1),
   calm({x:204,y:680,s:.86,look:[.85,-.4],lid:.2,mouth:'o'}),bear({x:466,y:694,size:'cartoon',look:[.8,-.8],right:'point',mouth:'oh',brow:'worry',k:'hop'}),
   bubble(330,84,410,'We’re orange!',[466,356])),
  'The camera sees it differently. On screen, everyone turns orange.'],
 [scene('The bear holds up a plain white card. On the screen, the card changes from orange to white.',rect(0,0,1200,750,B),dot(520,330,460,P),boards(560,M,S),
   view(628,54,440,275,'0 0 440 275',rect(0,0,220,275,Y),rect(220,0,220,275,PALE),rect(110,40,110,196,O),rect(220,40,110,196,W),line('M220 0V275',K,7)),camera(994,700,.84,-1),
   calm({x:204,y:680,s:.86,look:[.75,.1],lid:.36}),bear({x:492,y:694,size:'cartoon',look:[.9,-.2],mouth:'smile',brow:'up',k:'still'}),rect(394,572,196,132,PALE,12),rect(398,572,188,126,W,10),dot(396,640,20,FUR),dot(588,640,20,FUR),
   bubble(330,84,380,'This is white.',[222,254])),
  'Show the camera something white. Setting that is called white balance.'],
 [scene('Now every light matches. On the screen, the microphone is blue and the bear is brown again.',rect(0,0,1200,750,D),truss(34,M),boards(560,S,D),dot(360,360,360,S),
   beam('M196 124L60 680H480L250 124Z',R,.34),beam('M464 124L280 680H720L520 124Z',R,.34),lamp(222,76,0,Y),lamp(492,76,0,Y),
   view(620,60,450,281,'0 0 1200 750',portrait),camera(994,700,.84,-1),
   calm({x:200,y:690,s:.82,look:[.8,-.35],lid:.34,mouth:'smile'}),bear({x:466,y:694,size:'cartoon',light:true,look:[.8,-.7],left:'cheer',right:'cheer',mouth:'grin',brow:'up',k:'hop'}),
   bubble(340,166,310,'That’s us!',[466,350])),
  'Match the lights, set the white balance, and everyone looks right.']
]

const gear=(on=1)=>cord('M392 676C430 730 470 716 520 700')+cord('M566 706C600 740 640 700 672 660')+cord('M1000 566C1010 700 820 726 690 700')+spot(392,680,.98,1,on?Y:SLATE)+table(1000,690,210,128)+laptop(1000,560,.86,on?S:K)+strip(604,706)
const coffee=[
 [scene('A loudspeaker, a stage light, and a laptop all plug into one power strip.',day(110),beam('M456 420L560 660H980L506 356Z',Y,.4),
   gear(),bear({x:212,y:680,size:'cartoon',look:[.9,.2],left:'hip',mouth:'smile',brow:'up'}),box({x:752,y:672,s:.88}),
   tag(604,122,'1,580 watts',Y,K,54)),
  'The speakers, lights, and laptop share one circuit. They use 1,580 watts.'],
 [scene('A bar shows 1,580 watts in use. A mark shows the limit of the circuit at 2,400 watts.',day(0),
   meter(190,150,820,1580),
   calm({x:256,y:700,s:.84,look:[.6,-.5],lid:.4}),bear({x:900,y:706,size:'cartoon',turn:-1,look:[.3,-.8],left:'hip',mouth:'grin',brow:'up'}),bubble(588,316,350,'Plenty left!',[786,452])),
  'This circuit has a limit: 2,400 watts.'],
 [scene('Someone plugs in a big silver coffee urn. The bear is thrilled.',day(110),
   cord('M900 690C860 730 760 724 700 704'),strip(604,706),cord('M400 690C450 726 480 716 520 700'),
   urn(936,690,1.12),calm({x:206,y:676,s:.86,look:[.85,.05],lid:.1,mouth:'o'}),bear({x:470,y:684,size:'cartoon',look:[1,-.3],left:'cheer',right:'cheer',mouth:'grin',brow:'up',k:'hop'}),
   bubble(470,92,300,'Coffee!',[470,308]),tag(712,236,'+ 1,500',Y,K,50)),
  'Then the coffee urn plugs in. It uses 1,500 watts all by itself.'],
 [scene('The bar runs far past the limit, and the breaker switch snaps to off.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M600 520L${n(600+q*Math.cos(a))} ${n(520+q*Math.sin(a))}L${n(600+q*Math.cos(b))} ${n(520+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   meter(190,128,820,1580,1500),breaker(600,520,1.24,false),act('shout',word(0,0,92,W,'CLICK!',`transform="translate(884 356) rotate(6)"`)),
   calm({x:250,y:716,s:.88,look:[.8,-.1],lid:0,mouth:'o',tilt:-8,bend:-20,k:'shake'}),bear({x:930,y:728,size:'cartoon',turn:-1,look:[.8,-.4],left:'cheer',right:'cheer',mouth:'oh',brow:'worry',k:'shake'})),
  'That’s too much, so the breaker switches off to protect the wires.'],
 [scene('The room goes completely dark. Only four worried eyes show.',rect(0,0,1200,750,K),boards(590,'#0f1b36',SLATE),
   `<g opacity=".13">`,calm({x:380,y:680,s:1.06,lid:0,k:'still'}),bear({x:800,y:686,size:'cartoon',turn:-1,light:true,k:'still'}),`</g>`,
   put('translate(380 680) scale(1.06)',put('translate(0 -262)',eye(-30,-124,33,[.7,.1],0,K),eye(44,-124,33,[.7,.1],0,K),`<circle cx="-30" cy="-124" r="37" fill="none" stroke="${EDGE}" stroke-width="7"/><circle cx="44" cy="-124" r="37" fill="none" stroke="${EDGE}" stroke-width="7"/>`)),
   put('translate(800 686) scale(-1.06 1.06)',eye(-50,-241,26,[.7,0],0,K),eye(50,-241,26,[.7,0],0,K)),
   bubble(740,96,290,'Hello?',[752,300])),
  'Everything on that circuit goes dark and quiet at once.'],
 [scene('The show gear plugs into one circuit and the coffee urn into another. Everything works.',rect(0,0,1200,750,B),rect(780,0,420,750,P),boards(560,M,S),rect(768,0,14,750,S),
   beam('M196 370L290 676H700L244 306Z',Y,.45),spot(130,690,.98,1,Y),
   bear({x:320,y:680,size:'cartoon',look:[.8,.1],left:'cheer',mouth:'grin',brow:'up'}),cord('M130 690C190 742 330 740 420 712'),cord('M500 712C540 736 570 712 566 676'),rect(404,690,116,42,K,12),dot(440,711,11,SLATE),dot(484,711,11,SLATE),
   box({x:596,y:676,s:.92}),act('shout',word(0,0,92,S,'LA!',`transform="translate(640 276) rotate(-8)"`)),
   urn(1010,690,.92),cord('M940 690C900 730 870 716 850 700'),rect(796,676,86,44,K,12),dot(838,698,12,SLATE),
   tag(420,76,'Circuit 1',W,S,42),tag(944,76,'Circuit 2',W,S,42)),
  'Give the coffee its own circuit, and the show goes on.']
]

const mixer=(x,y,s,up=3)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,210,12,K,'opacity=".18"'),fill('M-190 0L-160 -150H160L190 0Z',K),fill('M-172 -14L-148 -138H148L172 -14Z',SLATE),...[-3,-2,-1,0,1,2,3].map(i=>{const h=[-66,-52,-80,-96,-58,-72,-46][i+3],lit=i+3===up;return line(`M${i*38} -30L${i*36} -108`,K,7)+rect(i*37-13,(lit?-108:h),26,18,lit?Y:W,5)+dot(i*35.5,-124,6,lit?G:B)}))
const voice=[
 [scene('The bear says hello into the microphone. A tiny wave comes out of the bottom of the microphone.',day(0,false),trail(0),
   bear({x:300,y:660,size:'cartoon',look:[1,-.1],left:'wave',mouth:'grin',brow:'up'}),bubble(310,140,290,'Hello!',[322,296]),wave(424,540,66,1,W,14,2),
   cord('M694 656C740 712 800 700 1210 690'),line('M694 656C740 712 800 700 1210 690',Y,5,'class="pulse"'),calm({x:676,y:650,s:1,turn:-1,look:[.7,.05],lid:.36}),
   rect(812,400,276,166,W,30),sine(842,486,216,13,5,S,8),word(950,448,0,S,''),word(950,546,32,K,'tiny signal'),line('M930 566L900 676',W,9)),
  'The mic turns your voice into a tiny electrical signal.'],
 [scene('The bear rides a long cable like a slide, all the way down to the mixer.',rect(0,0,1200,750,B),dot(560,360,470,P),dot(560,360,320,F),trail(1),
   line('M-20 214C240 236 420 620 900 640',K,46),line('M-20 214C240 236 420 620 900 640',S,30),line('M-20 214C240 236 420 620 900 640',Y,9,'class="pulse"'),
   boards(690,M,S),table(962,744,330,104),mixer(962,644,.86,1),
   put('rotate(33 470 500)',bear({x:474,y:478,size:'cartoon',left:'cheer',right:'cheer',mouth:'grin',eyes:'happy',brow:'up',k:'hop'})),act('shout',line('M330 250L290 222M384 218L354 178M286 292L238 274',W,12)),
   bubble(890,150,300,'Wheee!',[728,318])),
  'A cable carries that signal to the mixer.'],
 [scene('A mixer fills the desk. One slider is pushed up, and lines lead out to the room and to the recording.',day(0,false),trail(1),
   calm({x:300,y:640,s:.92,look:[.7,.35],lid:.4}),bear({x:560,y:640,size:'cartoon',look:[.6,.8],right:'think',mouth:'hmm',brow:'curious'}),
   line('M826 560C900 500 830 300 930 262',Y,11,'class="pulse"'),line('M880 580C960 540 880 460 960 424',M,11),tag(968,254,'Room',Y,K,42),tag(968,404,'Recording',W,S,36),
   fill('M120 740L190 520H1010L1080 740Z',K),fill('M146 750L206 536H994L1054 750Z',SLATE),
   ...[0,1,2,3,4,5,6,7,8].map(i=>{const x=270+i*83,h=[676,648,690,572,664,684,640,672,656][i],l=i===3;return line(`M${x-(4-i)*3} 726L${x} 566`,K,12)+rect(x-27,h-14,54,34,l?Y:W,9)+line(`M${x-14} ${h+3}H${x+14}`,l?K:EDGE,5)})),
  'The mixer sets how loud it is and picks where it goes.'],
 [scene('A small wave goes into the amplifier and a huge wave comes out the other side.',day(0,false),trail(2),
   cord('M-20 520H380'),line('M-20 520H380',Y,4),sine(110,440,240,12,6,S,9),
   rect(372,372,360,218,K,20),rect(390,390,324,182,SLATE,12),dot(462,482,46,K),line('M462 482L484 450',Y,9),dot(588,482,46,K),line('M588 482L616 456',Y,9),dot(674,430,11,G),dot(674,462,11,G),dot(674,494,11,Y),word(552,556,0,W,''),
   act('shout',sine(752,420,440,84,3,Y,20)),calm({x:480,y:374,s:.52,look:[.7,.2],lid:.38}),
   rect(360,590,384,20,S,6),table(552,744,430,136),bear({x:948,y:764,size:'cartoon',turn:-1,look:[.2,-.9],left:'cheer',right:'cheer',mouth:'oh',brow:'up',k:'shake'}),
   bubble(940,132,250,'Whoa!',[940,274])),
  'An amplifier makes the tiny signal strong enough to move a speaker.'],
 [scene('A loudspeaker plays the hello out loud, and it reaches every row of seats.',rect(0,0,1200,750,D),dot(440,360,430,S),boards(560,S,D),trail(3),curtain(0,90,620,S,D,1),
   cord('M250 664C180 736 60 716 -20 706',EDGE),box({x:330,y:672,s:1.06}),
   wave(500,540,80,1,W,15,3),act('shout',word(0,0,116,Y,'HELLO!',`transform="translate(720 262) rotate(-5)"`)),
   chair(806,640,.78,B,P),chair(934,640,.78,B,P),chair(1062,640,.78,B,P),chair(846,714,.92,B,P),chair(992,714,.92,B,P),chair(1138,714,.92,B,P)),
  'The speaker turns it back into sound, and the whole room hears you.'],
 [scene('The path from the mic to the speaker. The cable between the mixer and the amplifier has come unplugged.',day(0,false),
   rect(110,90,980,190,W,34),line('M250 185H350',O,13),line('M510 185H556',O,13),line('M584 154L640 216M640 154L584 216',C,15),line('M790 185H850',P,13),
   tag(204,185,'Mic',Y,K,42),tag(430,185,'Mixer',Y,K,42),tag(740,185,'Amp',P,SLATE,42),tag(948,185,'Speaker',P,SLATE,42),
   cord('M420 700C500 716 520 690 560 684'),rect(556,662,74,44,EDGE,10),rect(628,672,18,8,K),rect(628,688,18,8,K),cord('M1010 700C920 716 860 700 800 690'),rect(726,664,76,48,SLATE,10),dot(746,688,13,K),
   calm({x:300,y:690,s:.82,look:[.8,-.1],lid:.4,mouth:'smile'}),bear({x:968,y:694,size:'cartoon',turn:-1,look:[.7,.6],right:'point',mouth:'grin',brow:'up',k:'hop'}),
   bubble(650,340,310,'Found it!',[838,476])),
  'No sound? Follow the path until you find where it stops.']
]

const clock=(x,y,r)=>dot(x,y,r+16,S)+dot(x,y,r,W)+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return line(`M${n(x+Math.cos(a)*r*.82)} ${n(y+Math.sin(a)*r*.82)}L${n(x+Math.cos(a)*r*.91)} ${n(y+Math.sin(a)*r*.91)}`,K,7)}).join('')+line(`M${x} ${y}V${n(y-r*.46)}M${x} ${y}L${n(x+r*.34)} ${n(y-r*.2)}`,K,12)+line(`M${x} ${n(y+r*.16)}V${n(y-r*.7)}`,C,6)+dot(x,y,10,K)
const cue=(x,y,on,c)=>put(`translate(${x} ${y})`,rect(-70,-24,140,48,K,14),dot(0,-26,46,K),dot(0,-32,40,on?c:EDGE),oval(-10,-48,16,8,W,'opacity=".5"'))
const picture=(x,y,w,h,on)=>rect(x-12,y-12,w+24,h+24,K,8)+rect(x,y,w,h,on?M:SLATE)+(on?line(`M${x+w*.1} ${y+h*.6}Q${x+w*.3} ${y+h*.2} ${x+w*.5} ${y+h*.55}T${x+w*.9} ${y+h*.45}`,W,12):'')
const caller=k=>calm({wear:headsetCalm,...k})
const showCall=[
 [scene('A clock hangs over the stage. A light, a screen, and a loudspeaker are all waiting for the same second.',day(0),clock(600,232,124),
   spot(238,656,1.14,1,Y),table(960,696,250,150),picture(836,340,248,160,1),rect(948,510,24,40,K),
   calm({x:424,y:664,s:.72,look:[.6,-.6],lid:.34}),box({x:660,y:660,s:.84,k:'still'}),
   tag(238,704,'Lights',W,S,38),tag(664,704,'Sound',W,S,38),tag(960,632,'Video',W,S,38)),
  'The lights, sound, and video need to change at the same second.'],
 [scene('The microphone sits at a desk wearing a headset, with the cue list in front. The bear wears a headset too.',rect(0,0,1200,750,D),dot(420,340,390,S),boards(580,S,D),
   caller({x:400,y:650,s:.94,look:[.6,.1],lid:.4,mouth:'smile'}),bear({x:858,y:692,size:'cartoon',turn:-1,light:true,look:[.9,-.2],left:'hip',mouth:'smile',brow:'up'}),
   table(400,744,470,164),put('translate(400 584) rotate(-3)',rect(-86,-22,172,22,F,4),line('M-60 -11H50',M,6)),
   bubble(660,60,340,'I’ll call it.',[486,206])),
  'So one person gives the timing. That’s the show caller.'],
 [scene('The microphone says standby. Three buttons glow yellow, and the bear stands still, ready.',rect(0,0,1200,750,D),dot(600,340,420,S),boards(580,S,D),
   caller({x:290,y:690,s:.98,look:[.7,.05],lid:.36}),bear({x:900,y:560,size:'cartoon',turn:-1,light:true,look:[.9,0],mouth:'hmm',brow:'up',k:'still'}),
   table(846,744,500,186),cue(676,552,1,Y),cue(846,552,1,Y),cue(1016,552,1,Y),
   bubble(430,56,360,'Standby.',[340,190])),
  '“Standby” means get ready and stay quiet.'],
 [scene('The microphone says lights, go. The stage lights come on at once.',rect(0,0,1200,750,D),truss(34,M),
   beam('M654 126L520 580H880L706 126Z',R,.5),beam('M834 126L660 580H1030L886 126Z',R,.5),beam('M1014 126L840 580H1200L1066 126Z',R,.5),boards(580,S,D),lamp(680,76,0,Y),lamp(860,76,0,Y),lamp(1040,76,0,Y),
   caller({x:290,y:690,s:.98,look:[.7,-.1],lid:.3,mouth:'o'}),bear({x:900,y:560,size:'cartoon',turn:-1,light:true,look:[.4,.8],right:'cheer',left:'cheer',mouth:'grin',brow:'up',k:'hop'}),
   table(846,744,500,186),cue(676,552,1,G),cue(846,552,1,G),cue(1016,552,1,G),
   bubble(330,54,440,'Lights . . . go!',[320,186])),
  '“Go” means do it now. It always comes last.'],
 [scene('The bear says let’s go eat on the headset. Every light and screen fires by mistake, and the microphone is alarmed.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M600 420L${n(600+q*Math.cos(a))} ${n(420+q*Math.sin(a))}L${n(600+q*Math.cos(b))} ${n(420+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   truss(34,A),lamp(520,76,-34,Y),lamp(640,76,30,P),beam('M520 128L620 700H840L560 104Z',Y,.4),fill('M0 660Q600 620 1200 660V750H0Z',A),
   caller({x:330,y:700,s:1,look:[.75,0],lid:0,mouth:'o',tilt:-8,bend:-24,specs:9,k:'shake'}),bear({x:850,y:716,size:'cartoon',turn:-1,look:[.6,-.5],left:'wave',mouth:'grin',brow:'soft'}),
   bubble(850,136,390,'Let’s go eat!',[850,284])),
  'That’s why nobody says “go” on the headset for any other reason.'],
 [scene('The microphone says go. The lights come on, the screen lights up, and the bear sings, all together.',rect(0,0,1200,750,D),dot(700,340,470,S),truss(34,M),
   beam('M446 126L420 640H800L502 126Z',R,.4),beam('M1034 126L720 640H1100L1090 126Z',R,.4),picture(560,116,420,210,1),boards(590,S,D),pool(770,668,300,44,R,.6),lamp(474,76,0,Y),lamp(1062,76,0,Y),
   caller({x:250,y:700,s:.96,look:[.6,-.1],lid:.42,mouth:'smile'}),bear({x:740,y:684,size:'cartoon',light:true,look:[.6,-.2],left:'cheer',mouth:'grin',brow:'up'}),wave(868,580,60,1,W,13,2),act('shout',word(0,0,96,Y,'LA!',`transform="translate(960 452) rotate(8)"`)),
   bubble(270,70,210,'Go.',[270,204])),
  'One word, and everything happens together.']
]

// ---- Pictures for the games that use the bear and the microphone. art/story-cards.mjs turns them into files.
// The switcher game: what each camera or computer shows.
const lectern=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,120,12,K,'opacity=".18"'),fill('M-78 0L-92 -190H92L78 0Z',S),fill('M-78 0L-92 -190H-58L-50 0Z',D),rect(-104,-214,208,30,K,8))
const chart=pop=>rect(0,0,1200,750,W)+rect(0,0,1200,22,S)+word(600,124,78,K,'How Loud Am I?')+[['Whisper',90,P],['Talking',190,B],['Me',430,Y]].map(([t,h,c],i)=>rect(210+i*280,576-h*.9,220,h*.9,c,14)+word(320+i*280,640,46,K,t)).join('')+line('M170 576H1030',EDGE,6)+(pop?rect(0,0,1200,750,K,0,'opacity=".45"')+rect(250,220,700,320,W,30)+rect(250,220,700,70,PALE,30)+rect(250,260,700,30,PALE)+dot(296,255,13,C)+word(600,382,54,K,'Update now?')+rect(330,430,250,76,S,38)+word(455,482,38,W,'Restart')+rect(620,430,250,76,P,38)+word(745,482,38,S,'Later'):'')
export const gameArt={
 wide:rect(0,0,1200,750,D)+dot(600,340,450,S)+truss(28,M)+lamp(330,70,-12,Y)+lamp(870,70,12,Y)+beam('M300 120L330 600H700L352 128Z',R,.3)+beam('M900 120L870 600H500L848 128Z',R,.3)+rect(640,150,430,262,K,10)+rect(654,164,402,234,S)+word(855,300,50,W,'Big News')+boards(540,S,D)+pool(470,566,260,30,R,.7)+bear({x:466,y:560,size:'cartoon',light:true,look:[.2,.1],right:'point',mouth:'grin',brow:'up',k:'still'})+[0,1,2,3,4,5].map(i=>rect(20+i*200,612,160,120,K,34)+rect(36+i*200,626,128,100,'#4a5a75',26)).join(''),
 close:rect(0,0,1200,750,B)+dot(600,330,520,P)+bear({x:600,y:850,size:'close',look:[.2,.05],right:'wave',mouth:'grin',brow:'up',k:'still'}),
 slides:chart(false),
 popup:chart(true),
 film:rect(0,0,1200,750,A)+dot(600,500,430,C)+dot(600,500,330,O)+dot(600,500,220,Y)+fill('M0 540Q260 480 520 540T1200 510V750H0Z',K)+calm({x:600,y:560,s:.86,look:[.6,-.1],lid:.5,k:'still',wear:fill('M-128 -196Q-60 -178 0 -186T132 -204Q96 -228 74 -224L56 -306Q4 -276 -48 -300L-70 -214Q-104 -214 -128 -196Z',K)+line('M-68 -224Q0 -206 72 -232',A,14)})+rect(0,0,1200,86,'#000000')+rect(0,589,1200,86,'#000000'),
 soon:rect(0,0,1200,750,S)+dot(600,337,430,D)+dot(600,337,400,S)+word(600,370,104,W,'Starting Soon'),
 night:rect(0,0,1200,750,D)+dot(600,337,470,S)+word(600,372,112,W,'Good Night!')+[[180,150],[320,560],[930,130],[1040,520],[720,90],[90,430]].map(([x,y],i)=>dot(x,y,i%2?9:14,Y)).join('')
}
// Drawings without words can stay as SVG files, so games can use them at any size.
const cast=(box,k)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${k}</svg>`
export const castArt={
 'cast-bear':cast('-210 -400 400 420',bear({x:0,y:0,look:[-.6,-.5],mouth:'smile',brow:'up',k:'still'})),
 'cast-oops':cast('-210 -400 400 420',bear({x:0,y:0,left:'cheer',right:'cheer',mouth:'oh',brow:'worry',eyes:'squint',k:'still'})),
 // The microphone tool draws his other arm, because it moves with the mic.
 'cast-talk':cast('-210 -400 400 420',bear({x:0,y:0,look:[.6,.3],right:'none',boom:false,mouth:'grin',brow:'up',k:'still'})),
 'cast-unheard':cast('-210 -400 400 420',bear({x:0,y:0,look:[.6,.3],right:'none',boom:false,mouth:'oh',brow:'worry',k:'still'})),
 // Waiting to go on stage. The game adds the things that need fixing.
 'cast-stage':cast('-210 -400 400 420',bear({x:0,y:0,look:[.2,.1],mouth:'smile',brow:'up',boom:false,k:'still'})),
 // For the video wall on the homepage. They float past now and then, and wink.
 'cast-head':cast('0 14 200 168',bearHead({look:[0,0],mouth:'smile',brow:'soft'})),
 'cast-wink':cast('0 14 200 168',bearHead({look:[0,0],mouth:'grin',brow:'up',eyes:'wink'})),
 'cast-host':cast('-110 -500 220 236',calm({x:0,y:0,look:[.6,.1],lid:.34,mouth:'smile',k:'still'}))
}

// ---- One picture for each tool, all drawn the same way: a pale blue wall, a white circle, a blue floor. art/story-cards.mjs turns them into files.
const tile=(...k)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img">${rect(0,0,1200,675,P)+dot(600,330,300,F)+rect(0,560,1200,115,M)+k.join('')}</svg>`
const tv=(x,y,w,h,...k)=>oval(x+w/2,612,w*.36,12,K,'opacity=".18"')+rect(x+w/2-16,y+h,32,606-y-h,K)+rect(x+w/2-90,596,180,16,K,8)+rect(x-14,y-14,w+28,h+28,K,20)+rect(x,y,w,h,S,8)+k.join('')
const wavy=(x,y,w,h)=>line(`M${x+w*.08} ${y+h*.62}Q${x+w*.28} ${y+h*.2} ${x+w*.5} ${y+h*.55}T${x+w*.92} ${y+h*.4}`,B,12)
const spk=(x,y,s)=>box({x,y,s,k:'still'})
const chairs=(x,y,num,gap=130,s=.95)=>Array.from({length:num},(_,i)=>put(`translate(${x+i*gap} ${y}) scale(${s})`,rect(-38,-92,76,60,S,16)+rect(-48,-40,96,22,D,10)+rect(-38,-20,10,30,K)+rect(28,-20,10,30,K))).join('')
const sheet=(x,y,w,h,...k)=>rect(x+10,y+12,w,h,K,16,'opacity=".14"')+rect(x,y,w,h,W,16)+k.join('')
const rows=(x,y,w,num,gap=44)=>Array.from({length:num},(_,i)=>line(`M${x} ${y+i*gap}H${x+w*(i%3==1?.72:1)}`,P,14)).join('')
const ticks=(x,y,num,gap=64,done=num)=>Array.from({length:num},(_,i)=>rect(x,y+i*gap,38,38,i<done?S:P,10)+(i<done?line(`M${x+10} ${y+20+i*gap}l7 8l13 -16`,W,6):'')+line(`M${x+62} ${y+19+i*gap}h${[150,110,170,130][i%4]}`,P,14)).join('')
const podium=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,110,12,K,'opacity=".18"'),rect(-84,-16,168,18,K,8),fill('M-52 -16L-60 -176H60L52 -16Z',S),fill('M-52 -16L-60 -176H-34L-30 -16Z',D),fill('M-112 -172L-92 -232H92L112 -172Z',K),fill('M-70 -186L-60 -218H60L70 -186Z',W),line('M52 -228C60 -270 40 -286 18 -290',SLATE,7),rect(-10,-302,34,22,K,11))
const headset=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,line('M-110 60C-110 -130 110 -130 110 60',K,18)+rect(-136,20,50,92,S,20)+rect(86,20,50,92,S,20)+line('M-110 100C-100 170 -40 176 0 160',K,10)+oval(12,156,28,18,SLATE))
const light=(x,y,a,g)=>put(`translate(${x} ${y}) scale(1.25)`,rect(-6,-26,12,30,K),put(`rotate(${a})`,rect(-27,-4,54,64,K,16),rect(-33,52,66,17,K,6),rect(-25,66,50,8,g,4)))
const rail=rect(0,64,1200,14,K)
const mic=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,fill('M-34 -190H34L22 0Q0 12 -22 0Z',K),rect(-40,-206,80,26,EDGE,8),dot(0,-262,66,EDGE),dot(0,-262,52,PALE),line('M-44 -282H44M-50 -256H50M-40 -230H40M-24 -304V-218M0 -312V-212M24 -304V-218',EDGE,5),rect(-11,-150,22,40,M,8))
export const toolArt={
 'how-to-mix-sound':tile(rect(150,130,900,440,K,30)+[['Host',.3,.72],['Guest',.52,.5],['Film',.78,.16]].map(([w,f,m],i)=>{const x=300+i*300;return rect(x-110,166,220,368,SLATE,18)+rect(x-74,200,26,240,K,8)+Array.from({length:9},(_,j)=>rect(x-70,410-j*25,18,18,j<m*10?(j>7?O:G):EDGE,3)).join('')+line(`M${x+34} 210V430`,K,12)+rect(x-10,200+f*200,88,40,i===1?Y:W,9)+word(x,506,44,W,w)}).join('')),
 'wireless-microphones':tile(put('translate(330 600) rotate(-8)',mic(0,0,1.35))+[0,1,2].map(i=>line(`M${500+i*56} ${300-i*34}Q${548+i*60} 350 ${500+i*56} ${400+i*34}`,S,16)).join('')+line('M800 430L752 190M1040 430L1088 190',K,12)+dot(752,190,12,K)+dot(1088,190,12,K)+rect(730,420,380,150,K,20)+[0,1].map(i=>rect(756+i*172,448,156,60,D,8)+[0,1,2,3].map(j=>rect(772+i*172+j*32,462,22,32,j<3||i?G:EDGE,5)).join('')).join('')+rect(756,528,328,14,SLATE,7)),
 'first-day-on-a-crew':tile(oval(500,560,330,30,K,'opacity=".18"')+[0,1,2,3].map(i=>`<ellipse cx="${500+i*7}" cy="${430-i*44}" rx="${300-i*6}" ry="104" fill="none" stroke="${W}" stroke-width="46"/><ellipse cx="${500+i*7}" cy="${430-i*44}" rx="${300-i*6}" ry="104" fill="none" stroke="${i%2?K:S}" stroke-width="34"/>`).join('')+rect(196,272,64,214,Y,18)+line('M812 330C900 360 880 470 950 480',S,30)+put('translate(950 480) rotate(8)',rect(-14,-34,130,68,EDGE,16)+rect(20,-34,14,68,S)+rect(108,-24,40,48,K,8))),
 'load-in-and-load-out':tile(rect(130,110,560,400,S,20)+rect(150,130,440,360,K,8)+rect(166,150,408,340,SLATE,4)+rect(610,240,190,270,D,24)+rect(650,270,120,100,B,12)+rect(300,330,190,160,B,12)+rect(300,330,190,26,PALE,8)+rect(190,380,96,110,Y,10)+dot(260,540,62,K)+dot(260,540,26,EDGE)+dot(700,540,62,K)+dot(700,540,26,EDGE)+oval(980,612,150,14,K,'opacity=".18"')+rect(850,400,260,180,M,14)+rect(850,400,260,30,PALE,12)+rect(850,550,260,30,PALE,12)+rect(936,470,88,44,K,10)+dot(890,594,18,K)+dot(1070,594,18,K)+rect(890,290,180,110,Y,12)+rect(890,290,180,22,O,10)),
 'event-wifi':tile(dot(600,330,26,S)+line('M526 262A104 104 0 0 1 674 262',S,26)+line('M462 198A196 196 0 0 1 738 198',M,26)+laptop(260,580,1.5)+[720,850,980].map((x,i)=>rect(x,420-i%2*24,96,172,K,18)+rect(x+10,436-i%2*24,76,130,[B,Y,M][i],8)).join('')+cord('M400 580C480 640 540 640 600 580V500',S)+rect(570,450,60,60,PALE,8)+[0,1,2,3].map(i=>rect(578+i*13,458,6,20,O)).join('')),
 'presenting-on-stage':tile(rect(0,64,1200,14,K)+light(760,104,20,Y)+beam('M730 160L460 612H820L790 150Z',Y,.45)+bear({x:640,y:640,size:'cartoon',look:[-.5,.1],right:'wave',mouth:'grin',brow:'up',boom:false,k:'still'})+put('translate(250 470) rotate(-14)',rect(-62,-190,124,330,K,56)+dot(0,-96,40,S)+line('M-9 -114L10 -96L-9 -78',W,11)+dot(0,10,30,SLATE)+dot(0,-162,8,G))+put('translate(980 420) rotate(7)',rect(-130,-100,260,190,W,14)+rect(-130,-100,260,46,S,14)+rect(-130,-70,260,16,S)+rows(-96,-10,190,3,34))),
 'what-is-av':tile(tv(420,170,360,220,wavy(420,170,360,220)),spk(210,610,1.05),spot(990,612,1.15,-1,Y)),
 'signal-flow':tile(line('M330 480H560M640 480H880',S,14,'stroke-dasharray="2 30"'),laptop(250,570,1.55),rect(490,430,220,130,K,18)+[0,1,2,3].map(i=>rect(516+i*44,462,32,28,i==1?C:i==2?G:M,7)).join('')+rect(516,512,164,14,SLATE,7),tv(850,240,270,180,wavy(850,240,270,180))),
 'no-signal':tile(tv(440,130,520,310,word(700,300,72,W,'No Signal')+word(700,362,40,B,'HDMI 2')),laptop(230,570,1.4),cord('M350 556C410 660 560 650 560 462')+rect(542,440,36,40,K,8)),
 'av-cables':tile(
  cord('M330 -20V190',K)+rect(268,180,124,170,K,24)+rect(290,340,80,96,Y,6)+rect(290,340,80,20,O,6),
  cord('M600 -20V190',K)+rect(552,170,96,60,K,16)+rect(540,220,120,220,EDGE,18)+rect(540,262,120,16,S)+dot(600,470,60,EDGE)+dot(600,470,46,K)+dot(578,460,9,Y)+dot(622,460,9,Y)+dot(600,494,9,Y),
  cord('M870 -20V190',S)+rect(832,170,76,70,EDGE,14)+rect(806,230,128,120,PALE,16)+[0,1,2,3].map(i=>rect(806,246+i*26,128,10,EDGE)).join('')+rect(822,350,96,80,EDGE,10)+rect(800,374,24,24,K,6)+rect(916,374,24,24,K,6)+rect(862,430,16,28,Y,6)),
 'hdmi-vs-sdi':tile(cord('M-20 340H190',K)+rect(180,276,170,128,K,24)+rect(340,298,110,84,Y,6)+rect(340,298,110,22,O,6)+dot(600,340,64,S)+word(600,356,46,W,'or?')+cord('M1220 340H1010',S)+rect(960,302,70,76,EDGE,14)+rect(840,276,128,128,PALE,16)+[0,1,2,3].map(i=>rect(856+i*27,276,11,128,EDGE)).join('')+rect(764,292,82,96,EDGE,10)+rect(792,270,24,24,K,6)+rect(740,332,28,16,Y,6)),
 'av-glossary':tile(rect(300,130,600,440,K,26)+fill('M320 146H600V552H320Z',W)+fill('M600 146H880V552H600Z',F)+line('M600 150V550',PALE,8)+word(460,300,130,S,'A')+line('M370 372H550M370 414H550M370 456H490',P,16)+word(740,300,130,S,'V')+line('M650 372H830M650 414H830M650 456H770',P,16)+fill('M800 130H850V250L825 226L800 250Z',C)),
 'pa-system':tile(beam('M300 330L1130 180V560H420Z',W,.7)+[0,1,2].map(i=>line(`M${430+i*62} ${300-i*30}Q${480+i*70} 400 ${430+i*62} ${490+i*16}`,S,12)).join('')+spk(230,612,1.12)+chairs(560,600,5)),
 'how-to-use-a-microphone':tile(rect(0,64,1200,14,K)+light(300,104,-24,Y)+light(900,104,24,Y)+bear({x:560,y:640,size:'close',look:[.6,.3],right:'none',boom:false,mouth:'grin',brow:'up',k:'still'})+line('M664 424Q742 566 838 470',D,78)+line('M664 424Q742 566 838 470',S,70)+put('translate(742 398) rotate(-62) scale(1.05)',put('translate(0 262)',mic(0,0,1)))+dot(838,450,40,'#865331')+dot(838,454,19,'#b57f55')),
 'microphone-choice':tile(mic(330,600,1.35)+calm({x:640,y:618,s:.95,lid:.34,mouth:'smile',k:'still'})+headset(930,440,1)),
 feedback:tile(spk(870,612,1.25)+[0,1,2].map(i=>line(`M${700-i*62} ${330-i*34}Q${660-i*62} 440 ${700-i*62} ${550+i*14}`,C,16)).join('')+calm({x:330,y:618,s:1.12,look:[.8,0],mouth:'oh',lid:.1,k:'still'})),
 'video-switchers':tile(tv(330,70,540,250,`<svg x="330" y="70" width="540" height="250" viewBox="0 60 1200 555">${gameArt.wide}</svg>`),rect(230,450,740,170,K,26)+[0,1,2,3,4,5].map(i=>rect(266+i*114,480,98,50,i==1?C:SLATE,12)+rect(266+i*114,546,98,50,i==3?G:SLATE,12)).join('')),
 'projection-screen-size':tile(rect(0,0,1200,64,S)+rect(300,84,520,330,C,8)+rect(312,96,496,306,W)+`<svg x="312" y="96" width="496" height="306" viewBox="0 0 1200 740">${chart(false)}</svg>`+dot(820,84,30,S)+line('M808 96L832 72M818 72H832V86M808 82V96H822',W,6)+bear({x:980,y:636,size:'cartoon',left:'cheer',right:'cheer',mouth:'oh',brow:'worry',k:'still'})),
 'audio-mixers':tile(mixer(600,590,2.15,3)),
 'di-box':tile(cord('M-20 400H170',S),rect(160,372,90,56,K,14),rect(244,386,96,28,PALE,8),rect(330,392,30,16,EDGE,6),fill('M400 270H800L840 330V530H360V330Z',S),fill('M400 270H800L840 330H360Z',M),word(600,470,130,W,'DI'),dot(410,430,30,K),dot(410,430,14,EDGE),dot(790,430,34,K),dot(780,420,6,Y),dot(800,420,6,Y),dot(790,442,6,Y),cord('M850 430H1220')),
 'led-vs-projection':tile(rect(700,90,400,300,K,14)+rect(716,106,368,268,W,4)+beam('M250 440L716 106V374L250 476Z',Y,.6)+fill('M790 374V262H830L850 236H920L936 262H980V374Z',EDGE)+rect(120,420,150,86,W,18)+rect(120,420,150,24,PALE,18)+dot(252,464,20,K)+dot(252,464,10,Y)+rect(182,506,26,100,K)+rect(130,596,130,16,K,8)+camera(560,612,.62)),
 'slide-size':tile(tv(260,120,680,370,rect(260,120,680,370,K)+rect(353,120,494,370,W)+wavy(353,200,494,220)+line('M286 168V146H308M914 168V146H892M286 442V464H308M914 442V464H892',Y,12))),
 'led-pixel-pitch':tile(rect(230,90,740,450,K,22)+Array.from({length:7},(_,j)=>Array.from({length:12},(_,i)=>dot(280+i*58,140+j*58,18,(i+j)%5==0?Y:(i*2+j)%3?M:S)).join('')).join('')+dot(820,430,136,K)+dot(820,430,114,F)+dot(780,405,44,C)+dot(866,405,44,G)+dot(823,474,44,M)+line('M920 528L1010 616',K,40)),
 'confidence-monitor':tile(rect(380,70,440,250,K,18)+rect(396,86,408,218,S,6)+wavy(396,86,408,218)+podium(330,610,1.25)+put('translate(800 612)',fill('M-190 0L-130 -190H190L230 0Z',K)+fill('M-158 -22L-112 -168H172L202 -22Z',W)+line('M-84 -128H60M-94 -90H130M-104 -54H90',M,14)+oval(20,4,230,12,K,'opacity=".18"'))),
 imag:tile(rect(610,70,470,320,K,18)+`<svg x="626" y="86" width="438" height="288" viewBox="0 0 438 288">${rect(0,0,438,288,D)+dot(219,150,130,S)+calm({x:219,y:480,s:1,lid:.34,mouth:'smile',k:'still'})}</svg>`+rect(700,390,20,216,K)+rect(970,390,20,216,K)+camera(320,612,1.2,1)),
 'live-streaming':tile(laptop(600,590,2.7,S)+rect(384,280,432,254,S,8)+dot(600,405,78,W)+fill('M576 360L648 405L576 450Z',S)+rect(408,300,104,44,C,12)+word(460,332,30,W,'LIVE')+line('M600 210V96M556 140L600 94L644 140',S,20)+line('M470 180A190 190 0 0 1 500 130M730 180A190 190 0 0 0 700 130',M,16)),
 'stage-lighting':tile(rail+beam('M300 160L470 540H730L330 150Z',Y,.55)+beam('M900 160L730 540H470L870 150Z',Y,.55)+light(310,104,-24,Y)+light(890,104,24,Y)+light(600,104,0,B)+podium(600,612,1.3)),
 'color-temperature':tile(dot(370,300,190,O)+dot(370,300,140,Y)+dot(830,300,190,M)+dot(830,300,140,B)+spot(370,612,1.15,-1,Y)+spot(830,612,1.15,1,B)+word(600,330,70,S,'or?')),
 uplighting:tile(rect(0,0,1200,560,D)+[180,460,740,1020].map((x,i)=>beam(`M${x-34} 560L${x-130} 40H${x+130}L${x+34} 560Z`,[B,Y,B,Y][i],.55)+beam(`M${x-20} 560L${x-64} 60H${x+64}L${x+20} 560Z`,W,.45)+put(`translate(${x} 604)`,rect(-56,-50,112,50,K,14)+rect(-42,-58,84,14,[B,Y,B,Y][i],6))).join('')),
  'types-of-stage-lights':tile(rail+[[230,Y,58,70],[600,W,150,190],[970,B,96,150]].map(([x,c,a],i)=>beam(`M${x-26} 200L${x-a} 560H${x+a}L${x+26} 200Z`,c,.6)+oval(x,560,a,20,c,'opacity=".8"')).join('')
  +rect(224,20,12,60,K)+rect(202,70,56,58,K,14)+rect(186,118,88,16,EDGE,5)+rect(208,130,44,72,K,6)+rect(200,192,60,14,O,4)
  +rect(594,20,12,60,K)+rect(546,72,108,104,K,14)+rect(558,168,84,16,EDGE,5)+line('M550 184L516 226M650 184L684 226',K,12)
  +rect(964,20,12,60,K)+rect(924,74,92,116,K,30)+rect(914,176,112,18,EDGE,6)),
 'how-to-focus-stage-lights':tile(rail+tv(760,150,330,206,wavy(760,150,330,206))+beam('M330 190L250 560H690V300Z',Y,.6)+oval(470,560,220,22,Y,'opacity=".8"')+rect(420,360,100,200,K,10)+rect(400,340,140,26,SLATE,8)+rect(436,400,68,90,S,8)+light(330,104,-16,Y)+line('M718 150V560',C,10,'stroke-dasharray="6 26"')),
 'small-stage-lighting':tile(rail+[[180,420],[520,420],[680,780],[1020,780]].map(([x,t])=>beam(`M${x-24} 186L${t-96} 520H${t+96}L${x+24} 186Z`,Y,.38)+light(x,104,(x-t)/12,Y)).join('')+rect(170,500,860,70,D,10)+rect(170,500,860,14,B,6)+[420,780].map(x=>rect(x-7,300,14,200,K,6)+oval(x,502,46,9,K)+put(`translate(${x} 306) rotate(-24)`,rect(-14,-10,28,66,K,10)+dot(0,-22,30,EDGE)+dot(0,-22,22,PALE))).join('')),
 'connect-laptop-to-projector':tile(tv(600,70,480,280,rect(600,70,480,280,W)+rect(600,70,480,78,S)+word(840,126,50,W,'Our Plan')+line('M650 200H920M650 250H980M650 300H860',EDGE,18)),put('translate(290 520) scale(2)',rect(-92,-126,184,116,K,10),rect(-80,-115,160,94,W,4),rect(-80,-115,160,26,S),line('M-62 -70H14M-62 -52H36',EDGE,8),fill('M-104 -10H104L122 6H-122Z',EDGE)),cord('M560 520C700 600 860 580 840 366',K)+rect(498,500,96,44,S,12)+rect(816,350,48,46,K,8)),
 'projector-setup':tile(rect(640,70,440,262,K,10)+rect(654,84,412,234,W,4)+rect(654,84,412,62,S)+line('M690 190H880M690 230H920M690 270H850',EDGE,16)+rect(960,176,76,104,O,8)+line('M700 332V600M1020 332V600',SLATE,16)+beam('M330 404L654 84V318L330 424Z',B,.55)+rect(120,360,214,108,W,24)+rect(120,360,214,30,PALE,20)+line('M150 420H220M150 442H220',EDGE,10)+dot(306,414,30,K)+dot(306,414,15,B)+rect(218,468,20,130,K)+rect(150,590,156,18,K,9)),
 'sound-check':tile(rect(560,90,500,420,K,34)+[640,760,880,1000].map((x,i)=>rect(x-30,130,60,270,SLATE,10)+(i===1?rect(x-22,226,44,166,G,6)+rect(x-22,190,44,40,O,6):rect(x-22,372,44,20,EDGE,5))+rect(x-46,424,92,46,i===1?Y:W,8)+word(x,458,30,K,['Host','Guest','Band','Spare'][i])).join('')+bear({x:290,y:606,size:'cartoon',look:[.5,.1],right:'wave',mouth:'grin',brow:'up',boom:false,k:'still'})),
 'follow-spot':tile(beam('M370 250L820 130L860 530L380 330Z',Y,.5)+dot(860,330,204,Y)+bear({x:860,y:600,size:'cartoon',look:[-.4,.1],right:'wave',mouth:'grin',brow:'up',boom:false,k:'still'})+line('M240 330V560M240 440L150 600M240 440L330 600',K,18)+put('translate(250 290) rotate(4)',rect(-160,-58,200,116,K,24)+rect(30,-46,90,92,SLATE,8)+rect(112,-56,22,112,O,6)+[0,1,2,3].map(i=>rect(-130+i*36,-40,14,80,SLATE,5)).join('')+line('M-160 0H-210M-210 -34V34',K,14))),
 'dmx-lighting':tile(rail+[[240,Y,'1'],[480,C,'13'],[720,G,'25'],[960,W,'37']].map(([x,c,v])=>beam(`M${x-28} 190L${x-104} 470H${x+104}L${x+28} 190Z`,c,.65)+light(x,104,0,c)+rect(x-56,486,112,60,W,16)+word(x,530,42,S,v)).join('')),
 'stage-plot':tile(sheet(250,60,700,520,rect(300,110,600,300,F,12)+line('M300 110H900V410H300Z',S,8)+rect(480,136,240,24,K,8)+[430,600,770].map(x=>dot(x,300,32,B)+dot(x,300,14,S)).join('')+rect(330,350,70,40,K,8)+rect(800,350,70,40,K,8)+word(600,490,46,S,'Audience')+line('M440 474H360M760 474H840',P,12))),
 'show-calling':tile(clock(380,330,170)+headset(820,330,1.5)+cue(600,600,1,G)),
 'run-of-show':tile(sheet(220,70,520,520,rect(220,70,520,84,S,16)+rect(220,120,520,34,S)+word(480,128,46,W,'Run of Show')+['9:00','9:15','9:40','10:10'].map((v,i)=>word(310,234+i*92,40,S,v)+line(`M400 ${220+i*92}H${[680,620,690,600][i]}`,i==1?Y:P,18)).join(''))+clock(910,400,120)),
 'av-technician':tile(rect(180,330,460,270,K,24)+rect(196,346,428,110,SLATE,14)+rect(196,470,428,114,SLATE,14)+rect(360,430,100,50,EDGE,10)+line('M330 330V286H490V330',K,20)+sheet(700,110,330,450,ticks(746,180,4,88,3))+rect(800,90,130,44,K,14)),
 'event-power':tile(breaker(330,330,1.5,1)+cord('M330 520C330 640 560 640 560 560C560 500 640 520 680 520')+put('translate(760 520) scale(1.5)',strip(0,0))+urn(960,480,.8,1)),
 'breakout-rooms':tile([150,460,770].map((x,i)=>rect(x,130,280,430,W,14)+rect(x+30,170,220,130,K,10)+rect(x+40,180,200,110,[S,M,D][i],4)+wavy(x+40,170,200,120)+chairs(x+84,560,2,112,.8)+rect(x+90,84,100,68,S,16)+word(x+140,134,48,W,'ABC'[i])).join('')),
 'conference-av':tile(rect(380,70,440,240,K,18)+rect(396,86,408,208,S,6)+wavy(396,86,408,208)+spk(210,420,.8)+spk(980,420,.8)+rect(120,410,960,44,D,12)+chairs(240,560,7,120,.8)+chairs(180,650,8,120,.95)),
 'conference-av-equipment-checklist':tile(sheet(200,70,380,510,ticks(250,150,5,82,4))+rect(320,46,140,50,K,16)+mic(730,596,1.15)+oval(940,612,120,24,K)+oval(940,606,84,14,M)+cord('M820 612C800 640 760 640 740 596')),
 'venue-walkthrough':tile(sheet(210,70,780,510,line('M250 110H950V540H250Z',S,10)+line('M560 110V300M560 390V540M560 300H700M800 300H950',S,10)+line('M330 540V430H620V240H860V200',C,12,'stroke-dasharray="4 26"'))+fill('M860 230C800 150 806 70 860 70S920 150 860 230Z',C)+dot(860,122,22,W)+dot(330,520,20,G)),
 'event-av-cost':tile(sheet(230,70,430,510,word(445,150,48,S,'Estimate')+[250,170,300,120].map((w,i)=>rect(280,196+i*62,w,34,[S,M,B,Y][i],10)).join('')+line('M280 470H610',PALE,8)+rect(470,496,140,40,S,10))+rect(740,170,260,400,K,28)+rect(768,200,204,82,P,12)+word(912,258,50,S,'250')+[0,1,2,3].map(j=>[0,1,2].map(i=>rect(768+i*72,308+j*62,60,48,i==2&&j==3?Y:SLATE,10)).join('')).join('')),
 'compare-av-quotes':tile([200,680].map((x,k)=>sheet(x,90,320,470,rect(x,90,320,80,k?M:S,16)+rect(x,130,320,40,k?M:S)+word(x+160,150,54,W,'AB'[k])+rows(x+40,226,240,4,54)+rect(x+150,466,130,50,k?M:S,12))).join('')+dot(600,330,58,Y)+word(600,348,50,K,'vs')),
 'av-rfp':tile(sheet(380,60,440,430,word(600,150,54,S,'Request')+rows(430,210,340,5,48))+fill('M280 330L600 520L920 330V600H280Z',S)+fill('M280 600L540 440L600 480L660 440L920 600Z',D)),
 'in-house-av':tile(rect(360,90,480,480,S,18)+rect(480,60,240,70,K,14)+word(600,110,46,W,'VENUE')+[0,1,2].map(j=>[0,1,2,3].map(i=>rect(404+i*104,160+j*92,78,58,(i+j)%3?B:Y,8)).join('')).join('')+rect(530,450,140,120,K,10)+line('M600 456V570',EDGE,6)+spk(230,612,.85)+put('translate(990 612)',oval(0,2,120,12,K,'opacity=".18"')+rect(-110,-150,220,130,K,18)+rect(-96,-136,192,46,SLATE,8)+rect(-96,-80,192,46,SLATE,8)+dot(-74,-8,16,K)+dot(74,-8,16,K))),
 captions:tile(tv(270,70,660,400,`<svg x="270" y="70" width="660" height="400" viewBox="0 0 660 400">${dot(330,190,170,M)+calm({x:330,y:540,s:1.05,lid:.34,mouth:'smile',k:'still'})}</svg>`,rect(330,380,540,70,K,14)+word(600,429,44,W,'Welcome, everyone'))),
 'live-captions-setup':tile(laptop(300,590,2,S)+put('translate(300 0)',rect(-160,360,320,188,D,8),word(0,440,34,Y,'Good morning,')+word(0,486,34,Y,'and wel')),line('M560 330H640',S,16,'stroke-dasharray="2 34"'),rect(690,120,380,260,K,20)+rect(706,136,348,228,D,8)+rect(846,380,68,200,K)+rect(780,560,200,20,K,8),dot(880,250,74,Y)+word(880,280,90,K,'?')),
 'choose-captions':tile(sheet(180,70,460,510,rect(180,70,460,92,S,16)+rect(180,130,460,32,S)+word(410,134,50,W,'Questions')+[0,1,2,3].map(i=>dot(236,222+i*88,26,i<2?S:P)+word(236,234+i*88,34,W,'?')+line(`M290 ${222+i*88}H${[570,520,590,500][i]}`,P,16)).join('')),rect(720,210,320,190,K,26)+word(880,290,44,Y,'Any')+word(880,346,44,Y,'questions?')+fill('M780 396H860L800 460Z',K)),
 'captioners-and-interpreters':tile(rect(130,90,940,380,D,20)+rect(130,430,940,60,'#e2bd8d',10)+rect(640,130,360,170,K,12)+word(820,206,40,Y,'Good morning,')+word(820,256,40,Y,'and welcome.')+oval(470,450,120,20,Y)+beam('M440 90L350 450H590L500 90Z',Y,.42)+podium(270,450,.95)+rect(366,300,208,66,Y,33)+word(470,345,36,K,'Interpreter'),chairs(230,612,7,124,.8)),
 'accessible-events':tile(rect(90,360,430,190,D,12)+rect(90,350,430,26,'#e2bd8d',8)+podium(300,356,.95)+fill('M520 362L1090 550H520Z',S)+line('M540 270L1080 450',K,16)+line('M560 280V374M740 340V432M920 400V492M1066 446V538',K,14)+put('translate(840 200)',dot(0,0,104,W)+dot(-8,-58,17,S)+line('M-8 -34V14H38L58 54',S,18)+line('M-8 -12H28',S,14)+`<path d="M-26 -2A44 44 0 1 0 34 52" fill="none" stroke="${S}" stroke-width="14" stroke-linecap="round"/>`)),
 'hybrid-events':tile(tv(130,170,400,250,wavy(130,170,400,250)),chairs(170,610,3,150,.9),laptop(900,580,2,D),`<svg x="740" y="350" width="320" height="188" viewBox="0 0 320 188">${rect(0,0,320,188,D,8)+dot(160,120,96,S)+bear({x:160,y:300,size:'cartoon',look:[-.6,0],mouth:'smile',k:'still'})}</svg>`,line('M580 230C660 170 760 170 840 230M806 226H844V188M840 280',C,14)),
 'cameras-for-live-events':tile(rail+light(980,104,20,Y)+`<svg x="430" y="70" width="600" height="440" viewBox="0 0 600 440">${rect(0,0,600,440,D)+dot(300,250,220,S)+bear({x:300,y:560,size:'close',look:[-.3,.1],right:'none',mouth:'smile',brow:'up',k:'still'})}</svg>`+line('M430 150V70H530M930 70H1030V150M1030 430V510H930M530 510H430V430',Y,16)+dot(474,116,14,C)+camera(210,612,1.25,1)),
 'live-stream-sound':tile(mixer(330,600,1.4,3)+[0,1,2].map(i=>line(`M${560+i*52} ${372-i*30}Q${596+i*56} 420 ${560+i*52} ${468+i*30}`,C,15)).join('')+put('translate(920 350) scale(1.5)',line('M-110 60C-110 -130 110 -130 110 60',K,18)+rect(-136,20,50,92,S,20)+rect(86,20,50,92,S,20))),
 'remote-speakers':tile(rect(860,90,230,280,W,14)+rect(876,106,198,248,Y,6)+line('M975 106V354M876 230H1074',W,12)+rect(180,560,840,24,D,12)+[[430,340,M],[410,380,W],[440,320,O]].map(([x,w,c],i)=>rect(x,532-i*32,w,30,c,6)).join('')+laptop(600,470,2.6,D)+`<svg x="412" y="184" width="376" height="224" viewBox="0 0 376 224">${rect(0,0,376,224,P)+dot(188,130,120,M)+bear({x:188,y:372,size:'cartoon',look:[0,0],right:'wave',mouth:'grin',brow:'up',k:'still'})}</svg>`),
 'wedding-sound':tile(line('M430 560V330A170 170 0 0 1 770 330V560',W,20)+[0,1,2,3,4,5,6,7,8].map(i=>{const a=Math.PI*(i/8);return dot(600-170*Math.cos(a),330-170*Math.sin(a),i%2?30:38,[Y,C,W,B][i%4])}).join('')+[250,950].map(x=>rect(x-7,330,14,240,K,6)+oval(x,572,60,11,K)+rect(x-56,170,112,170,K,16)+dot(x,276,36,SLATE)+dot(x,210,14,SLATE)).join('')+chairs(380,640,4,146,.95)+put('translate(600 560)',rect(-6,-200,12,200,K,5)+oval(0,0,48,9,K)+dot(0,-216,26,EDGE)+rect(-13,-200,26,40,K,8))),
 'video-call-room':tile(rect(300,110,600,300,K,22)+[0,1].map(i=>rect(326+i*280,136,268,200,[S,D][i],14)+dot(460+i*280,214,46,W)+word(460+i*280,232,50,[S,D][i],'AB'[i])).join('')+[0,1,2].map(i=>dot(540+i*60,372,20,[G,G,C][i])).join('')+rect(500,424,200,34,K,14)+dot(600,441,10,B)+rect(190,520,820,40,W,18)+rect(240,560,720,70,PALE,8)+rect(530,494,140,28,K,14)+rect(560,490,80,8,G,4)+laptop(340,524,.8)),
 'outdoor-events':tile(dot(980,150,56,Y)+rect(250,240,20,330,K)+rect(730,240,20,330,K)+fill('M210 250L500 130L790 250Z',S)+rect(320,290,360,200,K,10)+rect(334,304,332,172,M,4)+wavy(334,304,332,172)+rect(230,500,540,70,K,8)+[290,710].map(x=>rect(x-34,400,68,100,SLATE,8)+dot(x,464,20,K)).join('')+dot(890,232,54,W)+dot(964,196,76,W)+dot(1040,236,56,W)+rect(836,232,260,54,W,27)+[0,1,2,3].map(i=>line(`M${890+i*48} 296l-16 60`,S,12)).join('')+line('M960 600V440',K,12)+fill('M840 450Q960 320 1080 450Z',D)),
 'stages-truss-drape':tile(rect(200,150,800,390,D)+Array.from({length:16},(_,i)=>rect(212+i*50,150,14,390,S)).join('')+[170,1000].map(x=>rect(x-4,130,8,440,K)+rect(x+26,130,8,440,K)+line('M'+Array.from({length:12},(_,i)=>`${x+(i%2?30:0)} ${140+i*38}`).join('L'),K,6)+rect(x-34,560,98,16,K,4)).join('')+rect(166,120,868,8,K)+rect(166,158,868,8,K)+line('M'+Array.from({length:24},(_,i)=>`${170+i*37.4} ${i%2?162:124}`).join('L'),K,6)+[360,600,840].map(x=>light(x,190,0,Y)).join('')+rect(290,450,620,26,W,4)+[310,450,600,750,890].map(x=>rect(x-6,476,12,96,K)).join('')+[0,1,2].map(i=>rect(910,486+i*30,40+i*34,14,K,3)).join('')),
 'concert-crew':tile(rect(200,120,800,40,K,8)+[320,600,880].map(x=>light(x,140,x===600?0:x<600?-16:16,[Y,B,Y][[320,600,880].indexOf(x)])).join('')+rect(180,500,840,60,D,10)+rect(520,330,160,170,K,14)+dot(600,430,52,EDGE)+dot(600,362,22,EDGE)+headset(330,400,1.05)+put('translate(870 380)',rect(-70,-90,140,190,W,14)+rect(-34,-108,68,34,K,10)+ticks(-50,-56,3,50,2))),
 'types-of-concerts':tile([[90,180,120,4,0],[318,240,210,6,1],[710,320,320,9,2]].map(([x,w,h,n,k])=>(k?rect(x,560-h,w,h,K,8)+rect(x-18,540-h,w+36,28,D,8)+[.2,.5,.8].map((a,i)=>fill(`M${x+w*a} ${568-h}l${[-26,-34,-26][i]} ${h-56}h${[52,68,52][i]}Z`,i===1?Y:B,'opacity=".55"')).join(''):'')+rect(x-10,508,w+20,52,S,6)+[x+(k?20:16),x+w-(k?20:16)].map(a=>k?[0,1,2,3].slice(0,k+2).map(i=>rect(a-16,580-h+i*30,32,26,SLATE,4)).join(''):rect(a-3,440,6,70,EDGE)+rect(a-18,400,36,56,K,6)).join('')+(k===2?[x-86,x+w+16].map(a=>rect(a,330,70,96,K,6)+rect(a+6,336,58,84,M,3)).join(''):'')+rect(x+w/2-2,460,4,48,k?W:EDGE)+dot(x+w/2,456,9,k?W:EDGE)+Array.from({length:n},(_,i)=>dot(x+(w-(n-1)*36)/2+i*36,592,14,K)).join('')).join('')),
 'artist-riders':tile(sheet(330,70,460,520,rect(330,70,460,88,S,16)+rect(330,120,460,38,S)+word(560,132,50,W,'Rider')+ticks(380,196,5,72,4))+dot(830,470,76,Y)+word(830,498,88,K,'!')),
 'concert-speakers':tile(rail+rect(370,78,12,70,EDGE)+[0,1,2,3,4,5,6].map(i=>put('translate('+(300+[0,0,1,5,13,27,48][i])+' '+(148+i*56)+') rotate('+[0,1,3,6,11,18,27][i]+')',rect(0,0,170,52,K,8)+rect(148,8,12,36,B,4)+rect(16,14,118,24,SLATE,6))).join('')+[0,1,2].map(i=>line(`M${560+i*70} ${200+i*4}Q${620+i*84} 330 ${540+i*66} ${470+i*24}`,C,15)).join('')+chairs(800,560,3,120,.95)),
 'stage-monitors':tile(fill('M250 560L390 330H700L830 560Z',K)+fill('M300 536L410 350H680L782 536Z',SLATE)+dot(530,460,62,K)+dot(530,460,26,EDGE)+dot(650,400,24,K)+[0,1,2].map(i=>line(`M${440-i*36} ${290-i*50}Q540 ${220-i*66} ${640+i*36} ${290-i*50}`,C,14)).join('')+put('translate(930 300)',line('M-40 -110C-90 -40 -90 60 0 150M40 -110C90 -40 90 60 0 150',K,9)+rect(-64,-150,48,56,S,20)+rect(16,-150,48,56,S,20)+rect(-46,140,92,70,K,14)+dot(-20,176,9,G))),
 'concert-lighting':tile(rect(150,90,900,470,K,20)+[260,430,770,940].map((x,i)=>fill(`M${x} 110L${x+[150,60,-60,-150][i]-70} 520H${x+[150,60,-60,-150][i]+70}Z`,[O,S,S,O][i],'opacity=".6"')).join('')+fill('M600 110L500 520H700Z',Y,'opacity=".8"')+rect(150,500,900,60,D)+[260,430,600,770,940].map(x=>rect(x-26,90,52,40,EDGE,8)).join('')+rect(594,330,12,170,W)+dot(600,318,24,W)+rect(560,494,80,10,W,4)),
 'stage-effects':tile(rect(180,500,840,60,D,10)+[330,870].map(x=>rect(x-34,460,68,44,K,8)+fill(`M${x-18} 460L${x-70} 200Q${x} 90 ${x+70} 200L${x+18} 460Z`,W,'opacity=".95"')+dot(x-44,190,44,W)+dot(x+4,150,54,W)+dot(x+50,192,42,W)).join('')+Array.from({length:26},(_,i)=>put(`translate(${430+(i*97)%350} ${100+(i*61)%330}) rotate(${(i*47)%180})`,rect(-14,-7,28,14,[Y,C,S,G,O][i%5],2))).join('')+dot(600,440,64,G)+line('M570 442l22 22l40 -46',W,14)),
 'projection-mapping':tile(fill('M330 260L600 90L870 260V560H330Z',W)+fill('M330 260L600 90L870 260V560H330Z',S,'opacity=".9"')+[0,1,2].map(i=>[0,1].map(k=>rect(390+i*150,290+k*130,90,90,[Y,B,C,B,C,Y][i+k*3],10)).join('')).join('')+line('M330 260L600 90L870 260V560H330Z',Y,8,'stroke-dasharray="4 18"')+[[330,260],[600,90],[870,260],[870,560],[330,560]].map(([x,y])=>dot(x,y,24,K)+dot(x,y,12,B)).join('')),
 'media-servers':tile(rect(110,170,980,270,K,16)+rect(128,188,944,234,S,8)+wavy(128,188,944,234)+[406,732].map(x=>rect(x,188,62,234,W,0,'opacity=".32"')).join('')+[240,600,960].map(x=>rect(x-66,520,132,62,K,14)+dot(x,551,20,B)).join('')+line('M437 130V160M763 130V160',S,12)),
 'teleprompters':tile(put('translate(600 300)',rect(-250,-190,500,330,K,20)+rect(-228,-168,456,286,D,10)+rect(-228,-52,456,70,S)+[-120,-36,48].map((y,i)=>rect(-[150,180,120][i],y,[300,360,240][i],34,W,12)).join('')+fill('M-262 -34L-226 -17L-262 0Z',Y))+rect(588,440,24,130,EDGE,6)+rect(510,564,180,24,K,10)),
 'live-interpretation':tile([[330,S,'Hello'],[870,D,'Hola']].map(([x,c,t])=>rect(x-190,150,380,190,c,40)+fill(`M${x-60} 334H${x+40}L${x-40} 402Z`,c)+word(x,272,84,W,t)).join('')+line('M470 500A130 130 0 0 1 730 500',K,24)+rect(438,486,64,104,K,26)+rect(698,486,64,104,K,26)+rect(452,508,18,60,B,8)+rect(730,508,18,60,B,8)),
 'stages-in-the-round':tile(oval(600,390,330,120,K)+oval(600,370,330,120,'#e2bd8d')+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8+.2;return rect(600+440*Math.cos(a)-24,385+190*Math.sin(a)-18,48,36,i%2?S:D,12)}).join('')+rect(500,130,200,120,K,10)+rect(512,142,176,96,S,6)+fill('M500 130L440 150V262L500 250Z',D)+fill('M700 130L760 150V262L700 250Z',D)+line('M600 340V396M570 400H630',EDGE,10)+oval(600,338,46,12,W)),
 'big-show-power':tile([[330,'A',.72],[600,'B',.7],[870,'C',.74]].map(([x,t,v],i)=>rect(x-88,130,176,390,K,20)+rect(x-64,152,128,346,SLATE,10)+rect(x-64,498-346*v,128,346*v,[S,M,B][i],10)+line(`M${x-76} 221H${x+76}`,Y,8)+word(x,600,64,D,t)).join('')),
 'wireless-frequency-plan':tile(rect(130,120,940,400,K,26)+rect(560,200,240,260,SLATE,10)+word(680,345,70,W,'TV')+[210,300,470,890,990].map((x,i)=>fill(`M${x-26} 460L${x-10} 210H${x+10}L${x+26} 460Z`,M)+dot(x,190,30,i<2?S:G)).join('')+[[390,120],[840,110]].map(([x,h])=>line(`M${x} 456V${456-h}`,O,12)).join('')+rect(160,460,880,8,EDGE,4)),
 'rigging-plan':tile(put('rotate(-3 600 330)',rect(200,90,800,480,W,14)+rect(200,90,800,70,S,14)+word(390,140,42,W,'Rigging Plan')+[[250,270],[340,420]].map(([x,y],k)=>rect(x,y-20,1200-2*x,40,F,4,`stroke="${S}" stroke-width="7"`)).join('')+line('M600 180V540',C,6,'stroke-dasharray="20 14"')+[[330,270,'950 lb'],[600,270,'? lb'],[870,270,'950 lb'],[420,420,'700 lb'],[780,420,'700 lb']].map(([x,y,t])=>dot(x,y,32,t[0]==='?'?C:Y,`stroke="${K}" stroke-width="7"`)+rect(x-62,y+42,124,46,K,10)+word(x,y+76,32,W,t)).join(''))),
 'av-networks':tile(rect(200,210,800,170,K,24)+rect(200,210,800,20,SLATE,10)+[0,1,2,3,4,5].map(i=>rect(262+i*118,270,84,76,SLATE,8)+rect(280+i*118,292,48,46,K,4)+dot(278+i*118,252,9,G)+dot(330+i*118,252,9,i===4?O:G)).join('')+[[0,-90,S],[1,-40,S],[2,-10,D],[3,20,S],[5,90,Y]].map(([i,d,c])=>rect(282+i*118,318,44,60,W,6)+cord(`M${304+i*118} 378C${304+i*118} 470 ${304+i*118+d} 480 ${304+i*118+d} 600`,c)).join('')),
 'av-troubleshooting':tile(line('M130 330H1070',S,16)+[0,1,2,3,4,5,6].map(i=>rect(136+i*142,270,76,120,i===4?C:i<4?S:SLATE,16)+(i<4?line(`M${156+i*142} 332l14 16l26 -34`,W,9):i===4?line('M724 312l36 36M760 312l-36 36',W,9):'')).join('')+dot(742,330,120,'none',`stroke="${K}" stroke-width="24"`)+line('M828 416L930 530',K,40)),
 'lighting-for-cameras':tile(rect(0,0,1200,560,'#0a1a40')+fill('M300 40L150 560H520L370 40Z',Y,'opacity=".55"')+put('translate(335 545) scale(.92)',podium(0,0,1.25))+put('translate(335 545)',bear({x:0,y:0,size:'cartoon',light:true,look:[.5,0],mouth:'smile',brow:'soft'}))+rect(610,150,470,310,K,20)+rect(630,170,430,270,D,8)+rect(630,360,430,80,M,0)+put('translate(845 432) scale(.62)',bear({x:0,y:0,size:'cartoon',light:true,look:[.4,0],mouth:'smile',brow:'soft'}))+rect(820,460,50,60,EDGE)+rect(740,515,210,22,K,10)+dot(1032,192,10,C)),
 'black-backdrop':tile(rect(0,0,1200,560,'#0a1a40')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>rect(20+i*100,0,46,560,K,0,'opacity=".55"')).join('')+rect(0,560,1200,115,D)+put('translate(600 560) scale(1.35)',bear({x:0,y:0,size:'cartoon',light:true,look:[0,0],mouth:'oh',brow:'up'}))+rect(360,356,480,212,'#0a1a40')+dot(476,470,34,'#865331')+dot(724,470,34,'#865331')),
 'camera-focus-and-exposure':tile(rect(150,110,620,410,K,26)+rect(174,134,572,362,D,10)+rect(174,400,572,96,M)+put('translate(460 486) scale(.95)',bear({x:0,y:0,size:'cartoon',light:true,look:[.2,0],mouth:'smile',brow:'soft'}))+line('M210 200V168H242M710 200V168H678M210 432V464H242M710 432V464H678',W,9)+dot(930,330,150,K)+dot(930,330,122,SLATE)+dot(930,330,96,K)+[0,1,2,3,4,5].map(i=>put('translate(930 330) rotate('+i*60+')',fill('M0 -92L52 -44L10 -30Z',EDGE))).join('')+dot(930,330,40,B)+dot(916,316,12,W)),
 'projecting-from-a-balcony':tile(rect(0,0,1200,560,'#0a1a40')+fill('M250 250L1010 90V340Z',Y,'opacity=".5"')+rect(1010,80,34,270,W,4)+rect(1044,60,16,500,EDGE)+rect(0,330,300,40,D)+rect(0,300,20,40,EDGE)+rect(284,262,16,100,EDGE)+rect(110,196,150,84,K,14)+dot(256,240,30,SLATE)+dot(256,240,18,B)+rect(130,280,20,52,EDGE)+rect(220,280,20,52,EDGE)+[420,510,600,690,780,870].map((x,i)=>dot(x,500+i%2*8,30,i%2?M:S)+rect(x-38,532+i%2*8,76,70,i%2?M:S,24)).join('')),
 'air-walls':tile(rect(120,90,960,480,W,18)+rect(120,90,960,480,SLATE,18,'opacity=".12"')+rect(140,110,920,440,W,10)+line('M600 110V550',EDGE,10,'stroke-dasharray="4 22"')+[0,1,2].map(i=>rect(582,116+i*78,36,70,S,8)+rect(590,124+i*78,20,54,B,5)).join('')+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>rect(200+c*62,230+r*66,42,42,M,10)+rect(740+c*62,230+r*66,42,42,M,10)).join('')).join('')+rect(230,130,220,44,K,8)+rect(750,130,220,44,K,8)+line('M600 356V430M576 408L600 434L624 408',O,14)),
 'who-runs-the-show':tile([['Caller',S],['Stage',D],['Director',O],['Tech',M]].map(([t,c],i)=>{const x=190+i*274;return rect(x-104,150,208,330,W,26)+rect(x-104,150,208,86,c,26)+rect(x-104,200,208,36,c)+word(x,212,38,c===O?K:W,t)+(i===0?headset(x,360,.72):i===1?line('M'+(x-52)+' 360H'+(x+44)+'M'+(x+8)+' 318L'+(x+52)+' 360L'+(x+8)+' 402',S,20):i===2?fill('M'+x+' 278l24 52 56 6-42 38 12 56-50-29-50 29 12-56-42-38 56-6z',O):rect(x-72,300,144,110,S,14)+line('M'+(x-72)+' 340H'+(x+72)+'M'+(x-30)+' 300V410M'+(x+30)+' 300V410',B,9)+line('M'+(x-26)+' 296V276H'+(x+26)+'V296',K,12))}).join('')),
 'crew-headsets':tile(headset(420,330,1.35)+line('M560 470C600 560 700 560 740 480',K,16)+rect(700,170,330,320,K,30)+rect(728,198,274,70,D,14)+word(865,248,44,W,'Channel A')+dot(782,350,42,S)+word(782,362,30,W,'Talk')+dot(948,350,42,O)+word(948,362,30,K,'Call')+rect(740,420,250,34,SLATE,17)+dot(880,437,24,B)),
 'cue-to-cue':tile(rect(120,250,960,150,W,20)+[0,1,2,3,4].map(i=>rect(150+i*184,280,150,90,i%2?PALE:S,12)+(i%2?line('M'+(172+i*184)+' 312h106M'+(172+i*184)+' 340h70',EDGE,9):word(225+i*184,340,46,W,'Q'+(i/2+1)))).join('')+[0,1].map(i=>line('M'+(225+i*368)+' 236C'+(265+i*368)+' 130 '+(553+i*368)+' 130 '+(590+i*368)+' 226',O,14)+line('M'+(562+i*368)+' 206L'+(592+i*368)+' 230L'+(610+i*368)+' 196',O,14)).join('')),
 'ways-to-call-a-show':tile(sheet(130,150,250,340,word(255,250,60,S,'Script'),line('M172 300h166M172 340h166M172 380h110',EDGE,12),rect(172,410,90,44,O,8),word(217,444,34,K,'Go'))+rect(440,200,320,200,K,22)+word(600,322,62,Y,'01:24:08')+rect(500,420,200,20,SLATE,10)+rect(820,150,260,340,D,22)+[0,1,2,3].map(i=>rect(846+i%2*110,178+Math.floor(i/2)*84,98,70,i===1?C:B,8)).join('')+word(950,424,52,W,'Take 2')),
 'event-floor-plan':tile(rect(130,150,940,420,W,16)+line('M170 190H1030V460H960M880 460H170V190',K,12)+line('M880 460V540A80 80 0 0 0 960 460',S,8)+rect(460,215,280,70,S,8)+word(600,264,38,W,'Stage')+[0,1,2].map(r=>[0,1,2,3,4,5,6,7,8].map(c=>rect(400+c*46,316+r*30,26,18,B,4)).join('')).join('')+rect(520,416,160,32,K,8)+word(918,436,32,D,'Exit')+dot(270,300,34,EDGE)+[0,1,2,3,4,5].map(i=>dot(270+50*Math.cos(i*Math.PI/3),300+50*Math.sin(i*Math.PI/3),9,B)).join('')),
 'room-layouts':tile([0,1,2].map(k=>rect(120+k*330,150,300,350,W,20)+rect(190+k*330,176,160,34,S,8)).join('')+[0,1,2,3,4].map(r=>[0,1,2,3,4,5].map(c=>rect(156+c*40,240+r*48,26,22,C,5)).join('')).join('')+[0,1,2].map(r=>rect(490,250+r*80,220,24,EDGE,6)+[0,1,2,3,4].map(c=>rect(498+c*44,282+r*80,26,20,C,5)).join('')).join('')+[[850,290],[960,290],[850,410],[960,410]].map(([x,y])=>dot(x,y,34,EDGE)+[0,1,2,3,4].map(i=>dot(x+48*Math.cos(i*Math.PI/4),y+48*Math.sin(i*Math.PI/4),9,C)).join('')).join('')),
 'support-presenters':tile(rect(180,150,560,330,K,24)+rect(204,174,512,282,D,12)+word(460,300,64,W,'Hi Maya!')+word(460,366,38,B,'We’re ready')+rect(820,170,120,250,K,44)+dot(880,240,28,S)+dot(880,320,18,EDGE)+dot(880,372,18,EDGE)+line('M1010 420V300',SLATE,12)+dot(1010,280,26,K)+line('M994 280h32',EDGE,6)),
 'crew-schedule':tile(rect(130,150,940,350,W,20)+['7','9','11','1','3'].map((t,i)=>word(230+i*150,204,34,SLATE,t)+line('M'+(230+i*150)+' 222V476',PALE,5)).join('')+rect(230,238,230,46,S,12)+rect(380,296,300,46,C,12)+rect(530,354,300,46,B,12)+rect(760,412,150,46,O,12)+line('M980 222V476',C,12)+word(980,204,34,A,'Doors')),
 'tech-table':tile(rect(130,400,940,60,D,14)+rect(170,300,220,96,K,16)+[0,1,2,3,4].map(i=>line('M'+(200+i*40)+' 316v64',SLATE,8)+rect(190+i*40,[330,346,324,352,336][i],20,18,i===2?C:W,4)).join('')+rect(430,250,190,146,K,14)+rect(444,264,162,104,S,8)+rect(660,310,190,86,K,14)+[0,1,2,3].map(i=>rect(676+i*42,334,32,38,i===1?C:EDGE,6)).join('')+rect(890,230,150,166,K,14)+[0,1,2,3].map(i=>rect(902+i%2*66,242+Math.floor(i/2)*66,58,56,[S,O,B,C][i],6)).join('')),
 'trade-show-av':tile(rect(260,160,680,300,W,12)+rect(260,160,680,46,D,12)+rect(330,236,300,170,K,12)+rect(342,248,276,146,S,8)+fill('M458 290l60 32-60 32z',W)+rect(700,330,190,130,C,10)+rect(700,330,190,22,O,8)+dot(400,160,16,Y)+dot(800,160,16,Y)+line('M200 470H1000',EDGE,14)),
 'booth-sound':tile(rect(130,170,430,310,W,16)+rect(640,170,430,310,W,16)+word(345,226,40,S,'You')+word(855,226,40,SLATE,'Next door')+rect(490,290,48,90,K,12)+dot(514,350,14,B)+[0,1,2].map(i=>line('M'+(462-i*44)+' '+(300-i*14)+'q-26 '+(35+i*14)+' 0 '+(70+i*28),S,12)).join('')+dot(820,350,14,K)+dot(890,350,14,K)+line('M816 396q39 34 78 0',K,12)),
 'booth-power':tile(rect(180,190,320,260,K,26)+[0,1].map(i=>rect(216+i*136,240,110,150,W,18)+rect(246+i*136,276,12,36,K,4)+rect(284+i*136,276,12,36,K,4)+dot(271+i*136,350,12,K)).join('')+line('M560 320H700',O,22)+rect(760,190,260,260,W,26)+rect(830,250,120,110,S,14)+[0,1,2,3,4].map(i=>rect(842+i*20,250,10,40,Y,3)).join('')+rect(866,340,48,34,S,8)),
 'trade-show-move-in':tile([['1',S],['2',C],['3',O],['4',B]].map(([n,c],i)=>rect(150+i*232,230,190,190,c,20)+line('M'+(150+i*232)+' 290h190',W,6)+dot(245+i*232,350,44,W)+word(245+i*232,370,56,D,n)).join('')+line('M150 460H1050',EDGE,12)),
 'show-floor-stage':tile([0,1,2].map(i=>line('M'+(190+i*340)+' 380v-50a90 90 0 0 1 180 0v50',K,18)+rect(166+i*340,340,48,100,[S,O,C][i],20)+rect(346+i*340,340,48,100,[S,O,C][i],20)).join('')),
 'digital-signs':tile(rect(430,130,250,370,K,20)+rect(446,146,218,338,D,10)+word(555,226,46,W,'Keynote')+word(555,290,60,Y,'9:00')+line('M500 400H606M566 356L610 400L566 444',W,18)+rect(760,220,260,180,W,16)+[0,1,2,3,4].map(i=>line('M784 '+(250+i*30)+'h'+[212,190,212,160,200][i],EDGE,8)).join('')+line('M770 412L1010 208',C,16)+rect(180,470,170,14,SLATE,7)+line('M265 470V330',SLATE,12)+rect(200,240,130,90,S,12)+word(265,300,40,W,'A →')),
 'panel-microphones':tile([0,1,2].map(i=>rect(170+i*310,250,240,230,[M,S,M][i],44)+rect(140+i*310,390,60,130,[S,D,S][i],24)+rect(380+i*310,390,60,130,[S,D,S][i],24)+rect(190+i*310,440,200,80,[S,D,S][i],22)+line(`M${210+i*310} 520V570M${370+i*310} 520V570`,K,14)).join('')+mic(290,400,.8)+mic(600,400,.8)+mic(910,400,.8)),
 'edid-explained':tile(laptop(250,570,1.55)+cord('M480 520H640',K)+rect(690,170,420,290,K,22)+rect(710,190,380,250,'#0a1a40',8)+word(900,335,54,Y,'Unsupported')+rect(880,460,40,44,EDGE)+rect(800,500,200,20,EDGE,10)),
 'gain-structure':tile(rect(150,110,900,440,K,30)+[310,600,890].map((x,i)=>dot(x,200,56,[O,W,B][i])+line(`M${x} 200L${x+[-26,0,24][i]} ${[166,158,166][i]}`,K,12)+Array.from({length:9},(_,k)=>rect(x-60,488-k*24,120,16,k<6?G:SLATE,4)).join('')).join('')+line('M400 200H500M690 200H790',M,14)),
 'gear-testing':tile(rect(250,250,420,270,O,36)+rect(280,280,360,210,K,18)+[0,1,2,3,4,5].map(i=>dot(320+i*56,326,15,G)).join('')+[370,520].map(x=>dot(x,424,46,EDGE)+dot(x,424,36,K)+[[0,-14],[-13,9],[13,9]].map(([a,b])=>dot(x+a,424+b,6,Y)).join('')).join('')+put('translate(850 330) rotate(10)',rect(-120,-150,240,320,C,22)+dot(0,-114,16,P)+word(0,-28,50,W,'Don’t')+word(0,28,50,W,'use')+rect(-90,60,180,14,W,6)+rect(-90,94,130,14,W,6))),
 'festival-changeovers':tile(rect(120,470,960,26,K,8)+[330,870].map((x,k)=>rect(x-170,430,340,34,SLATE,8)+[-130,130].map(a=>dot(x+a,482,22,K)+dot(x+a,482,8,EDGE)).join('')+dot(x,350,82,W)+dot(x,350,66,k?S:O)+[-112,112].map(a=>rect(x+a-44,270,88,74,k?S:O,14)+rect(x+a-44,270,88,16,W,7)).join('')+[-150,150].map(a=>rect(x+a-4,200,8,230,EDGE)+oval(x+a,200,64,12,Y)).join('')).join('')+line('M500 150H700M650 110L700 150L650 190',S,18)),
 'lighting-cues':tile(rect(190,190,820,370,K,30)+rect(230,226,440,200,D,14)+['10','20','30'].map((n,i)=>rect(246,242+i*60,408,50,i===1?Y:SLATE,10)+word(290,280+i*60,34,i===1?K:W,n)+rect(340,258+i*60,[180,240,130][i],18,i===1?K:EDGE,9)).join('')+[0,1,2,3,4].map(i=>rect(286+i*82,452,8,84,EDGE,4)+rect(268+i*82,[462,480,500,470,490][i],44,24,W,6)).join('')+rect(712,226,260,310,SLATE,18)+dot(842,382,104,'#1f9e67')+dot(842,370,100,G)+word(842,394,78,K,'GO')),
 'gobos-and-haze':tile(fill('M330 344L720 130V560L330 396Z',Y,'opacity=".45"')+dot(800,330,206,D)+[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]].map(([i])=>put(`translate(800 330) rotate(${i*60+14})`,fill('M0 -34C46 -80 44 -140 0 -180C-44 -140 -46 -80 0 -34Z',Y)+line('M0 -48V-150',D,6))).join('')+put('translate(236 370) rotate(0)',rect(-86,-52,110,104,K,26)+rect(24,-66,18,132,Y,4)+rect(42,-40,70,80,SLATE,8)+rect(108,-48,14,96,B,4)+rect(-8,46,14,150,K)+rect(-60,190,116,14,K,6))),
 'record-an-event':tile(rect(250,170,700,300,K,30)+rect(286,206,390,228,S,10)+wavy(286,206,390,228)+dot(760,262,34,C)+word(860,280,52,W,'REC')+rect(724,330,190,26,SLATE,8)+rect(724,330,120,26,G,8)+rect(724,380,190,26,SLATE,8)+rect(724,380,120,26,G,8)+cord('M420 470V530',K)+cord('M780 470V530',K)+[420,780].map((x,i)=>rect(x-90,520,180,84,i?M:S,16)+rect(x-60,546,90,12,W,6,'opacity=".7"')+dot(x+58,562,9,G)).join(''))
}

// ---- Six more cartoons. They use the drawings above.
const held=(x,y,s=.3,a=-24)=>put(`translate(${x} ${y}) rotate(${a})`,mic(0,0,s))
// A wireless receiver: two aerials and a row of lights that shows how much signal arrives.
const receiver=(x,y,s,bars,c=G)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,170,12,K,'opacity=".18"'),line('M-110 -90L-140 -220M110 -90L140 -220',K,12),dot(-140,-222,10,K),dot(140,-222,10,K),rect(-150,-100,300,100,K,14),rect(-134,-84,268,68,SLATE,8),...[0,1,2,3,4].map(i=>rect(-112+i*32,-34-i*8,22,10+i*8,i<bars?c:K,3)),dot(104,-50,14,bars>1?G:C))
const calmHall=(...k)=>[hall(),...k].join('')
const cutOut=[
 [scene('The bear talks into a wireless microphone on stage, and his voice suddenly stops.',day(),
   bear({x:640,y:676,size:'cartoon',right:'think',look:[-.3,0],mouth:'oh',brow:'worry'}),held(672,568),box({x:996,y:676,s:.72,turn:-1,k:'still'}),
   bubble(320,196,380,'Welcome, ev—',[540,470])),
  'The bear was doing fine. Then his voice vanished.'],
 [scene('A handheld microphone sends radio waves to a small receiver with two aerials.',calmHall(
   mic(250,640,1.05),wave(330,370,80,1,S,16),receiver(900,640,1.15,5),bubble(740,60,520,'It’s a tiny radio.',[900,420]))),
  'A wireless mic sends your voice by radio. A receiver by the mixer picks it up.'],
 [scene('The bear stands between the microphone and the receiver, and only one signal light stays on.',calmHall(
   mic(190,640,.9),wave(262,410,64,1,S,14,2),bear({x:560,y:690,size:'cartoon',turn:-1,look:[.8,-.2],mouth:'smile',brow:'soft'}),`<g opacity=".4">${wave(740,460,40,1,S,8,1)}</g>`,receiver(980,650,.95,1,C))),
  'Anybody standing in the way soaks up some of that radio. Distance weakens it, too.'],
 [scene('Two microphones send to the same receiver at once, and their waves collide.',rect(0,0,1200,750,D),dot(600,350,470,S),boards(600,S,D),
   mic(180,690,.85),mic(1020,690,.85),wave(250,470,54,1,Y,14),wave(950,470,54,-1,C,14),receiver(600,690,1.05,0),
   act('burst',fill('M600 244L632 318L706 286L678 360L752 392L678 418L700 490L632 458L600 530L568 458L500 490L522 418L448 392L522 360L494 286L568 318Z',W)),word(600,414,64,A,'?!'),tag(180,360,'Same channel',W,S,34),tag(1020,360,'Same channel',W,S,34)),
  'Two mics on one channel is worse. They fight, and nobody gets heard.'],
 [scene('The receiver stands up high with a clear view of two microphones, each on its own channel.',calmHall(
   mic(170,690,.72),mic(390,690,.72),tag(170,400,'Channel 1',Y,K,34),tag(390,400,'Channel 2',W,S,34),
   calm({x:640,y:700,s:.9,look:[.8,-.5],lid:.3,mouth:'smile'}),line('M960 690V330M960 690L890 710M960 690L1030 710',K,14),receiver(960,330,.95,5))),
  'So put the receiver up high, where it can see the stage. Give each mic its own channel.'],
 [scene('The bear sings into a working microphone, and the loudspeaker carries his voice.',day(),
   bear({x:430,y:680,size:'cartoon',right:'think',left:'cheer',look:[.3,-.2],mouth:'grin',brow:'up',k:'hop'}),held(462,572),box({x:900,y:680,s:.92,turn:-1}),wave(780,470,60,-1,W,13,2),act('shout',word(0,0,100,Y,'LA!',`transform="translate(690 270) rotate(-8)"`))),
  'Fresh batteries. Then walk the whole stage before the show, talking all the way.']
]
// A small moving light with its address on the front.
const fixture=(x,y,num,c,s=1)=>put(`translate(${x} ${y}) scale(${s})`,rect(-12,-60,24,40,K),rect(-78,-26,156,56,K,12),rect(-52,-16,104,36,SLATE,6),word(0,12,30,Y,num),rect(-62,40,16,70,K),rect(46,40,16,70,K),rect(-46,44,92,106,K,24),rect(-34,142,68,20,c,8))
const ray=(x,y,c,w=130,h=360)=>beam(`M${x-32} ${y+162}L${x-w} ${y+162+h}H${x+w}L${x+32} ${y+162}Z`,c,.92)
const desk=(x,y,s,ups)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,210,12,K,'opacity=".18"'),fill('M-190 0L-160 -150H160L190 0Z',K),fill('M-172 -14L-148 -138H148L172 -14Z',SLATE),...ups.map((v,i)=>{const q=(i-(ups.length-1)/2)*62;return line(`M${q*1.04} -30L${q} -122`,K,9)+rect(q-18,-46-v*76,36,20,v>.5?Y:W,6)}))
const booth=(...k)=>rect(0,0,1200,750,D)+dot(600,300,520,S)+truss(34,M)+boards(590,S,D)+k.join('')
const copyCat=[
 [scene('The bear moves one slider on a lighting desk, and two lights turn yellow.',booth(
   fixture(640,136,'?',Y),fixture(980,136,'?',Y),ray(640,136,Y),ray(980,136,Y),
   bear({x:250,y:690,size:'cartoon',light:true,look:[.8,-.7],mouth:'oh',brow:'up'}),desk(470,712,.9,[.2,1,.2,.2]),bubble(330,96,400,'I moved one!',[290,350]))),
  'The bear moves one slider. Two lights change.'],
 [scene('One long cable carries a row of numbered boxes, from 1 up to 512.',calmHall(
   line('M-20 330H1220',K,96),line('M-20 330H1220',SLATE,72),...['1','2','3','4','5','6'].map((t,i)=>rect(70+i*122,290,104,80,i%2?W:Y,12)+word(122+i*122,348,48,K,t)),word(866,348,60,W,'. . .'),rect(960,290,170,80,Y,12)+word(1045,348,48,K,'512'),
   calm({x:300,y:880,s:1,look:[.4,-.7],lid:.3}),bubble(760,500,560,'512 little numbers.',[404,452]))),
  'The desk sends one long list of numbers down the cable, over and over.'],
 [scene('A light shows the address 001 and takes the first ten numbers on the list.',calmHall(
   fixture(870,150,'001',Y,1.7),...Array.from({length:10},(_,i)=>rect(76+(i%5)*104,250+Math.floor(i/5)*104,90,90,Y,12)+word(121+(i%5)*104,312+Math.floor(i/5)*104,46,K,String(i+1))),tag(336,190,'Its ten numbers',W,S,38),
   line('M610 340H700',S,14),line('M676 312L704 340L676 368',S,14),bear({x:330,y:760,size:'cartoon',look:[.6,-.8],mouth:'smile',brow:'curious'}))),
  'Each light reads only its own part. Its address says where to start.'],
 [scene('Two lights both show the address 001 and both turn yellow.',booth(
   fixture(350,150,'001',Y,1.25),fixture(850,150,'001',Y,1.25),beam('M310 350L170 640H530L390 350Z',Y,.92),beam('M810 350L670 640H1030L890 350Z',Y,.92),
   act('say',dot(600,264,66,C)),word(600,286,64,W,'='),calm({x:600,y:716,s:.74,look:[.1,-.7],lid:.3}))),
  'These two have the same address. So they read the same numbers.'],
 [scene('The bear changes the second light to 011. Numbers 1 to 10 belong to the first light, and 11 to 20 to the second.',calmHall(
   ...[0,1].map(k=>fixture(260+k*560,120,k?'011':'001',k?M:Y,1.25)+rect(120+k*560,366,280,86,k?S:Y,16)+word(260+k*560,426,46,k?W:K,k?'11 to 20':'1 to 10')),
   bear({x:540,y:744,size:'cartoon',turn:-1,left:'wave',look:[-.7,-.8],mouth:'grin',brow:'up'}))),
  'Ten numbers for the first light. The next one starts at 11.'],
 [scene('One light shines yellow and the other shines blue, and the bear cheers between them.',booth(
   fixture(300,136,'001',Y,1.2),fixture(900,136,'011',B,1.2),beam('M262 330L120 640H480L338 330Z',Y,.92),beam('M862 330L720 640H1080L938 330Z',B,.92),
   bear({x:600,y:690,size:'cartoon',light:true,look:[0,-.4],left:'cheer',right:'cheer',mouth:'grin',brow:'up',k:'hop'}))),
  'Now each light does its own thing.']
]
// A guest on a video call, shown on a big screen.
const guest=(x,y,w,h,face={})=>rect(x-14,y-14,w+28,h+28,K,18)+`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice">${rect(0,0,480,300,S)+dot(240,190,170,M)+bear({x:240,y:404,size:'cartoon',boom:false,k:'still',mouth:'smile',...face})}</svg>`
const arrow=(d,tip,c,w=16)=>line(d,c,w)+line(tip,c,w)
const echo=[
 [scene('A bear on a video call says hello, and hears his own hello come back again and again.',day(),
   guest(210,160,470,330,{mouth:'oh',brow:'worry',look:[.6,-.2]}),rect(425,504,40,130,K),rect(345,626,200,20,K,8),
   act('say',word(856,250,86,S,'Hello?')),word(866,350,64,M,'Hello?'),word(876,430,46,B,'Hello?')),
  'The guest says hello. A moment later, they hear themselves say it again.'],
 [scene('The guest’s voice goes from the screen into a mixer, and from the mixer to a loudspeaker.',calmHall(
   guest(60,160,330,220),mixer(600,640,1),box({x:1010,y:650,s:.92,turn:-1}),arrow('M226 420V560H380','M350 526L388 560L350 594',S),arrow('M790 560H862','M834 526L872 560L834 594',S),wave(890,440,50,-1,S,12,2),tag(226,112,'The guest',W,S,34))),
  'The guest’s voice goes into the mixer, so the room can hear it.'],
 [scene('A second arrow carries the whole mix from the mixer back to the guest.',calmHall(
   guest(60,160,330,220,{mouth:'hmm',brow:'curious'}),mixer(600,640,1),box({x:1010,y:650,s:.92,turn:-1,k:'still'}),arrow('M600 474V270H440','M470 236L430 270L470 304',C),tag(890,300,'Everything goes back',C,K,36),arrow('M226 420V560H380','M350 526L388 560L350 594',S),arrow('M790 560H862','M834 526L872 560L834 594',S))),
  'But the mixer also sends the whole mix back up the call. Their own voice is still in it.'],
 [scene('The microphone character points out a clock while the guest waits for the late sound.',calmHall(
   clock(900,240,130),guest(70,130,390,250,{mouth:'oh',brow:'worry'}),calm({x:612,y:710,s:.98,look:[.8,-.6],lid:.32}),bubble(920,500,430,'It took a trip.',[718,420]))),
  'The trip up and back takes a moment. That’s why it sounds like an echo.'],
 [scene('The mixer sends the room’s mics and the music back to the guest, but not the guest’s own voice.',calmHall(
   guest(60,160,330,220,{mouth:'smile'}),arrow('M560 270H440','M470 236L430 270L470 304',G),sheet(590,120,520,340,...[['Room mics',1],['Music',1],['The guest',0]].map(([t,on],i)=>dot(660,196+i*94,30,on?G:C)+(on?line(`M646 ${196+i*94}l10 12l20 -24`,W,8):line(`M649 ${185+i*94}l22 22m0 -22l-22 22`,W,8))+`<text x="718" y="${212+i*94}" font-size="48" fill="${K}">${t}</text>`)),mixer(850,680,.95))),
  'The fix: send them everything except themselves. Crews call that a mix-minus.'],
 [scene('The guest smiles on the big screen and the bear in the room gives a cheer.',day(),
   guest(480,130,520,320,{mouth:'grin',brow:'up'}),rect(720,464,40,170,K),rect(640,626,200,20,K,8),bear({x:300,y:680,size:'cartoon',left:'cheer',look:[.8,-.5],mouth:'grin',brow:'up',k:'hop'}),bubble(330,64,330,'Much better!',[520,250],W,K,44)),
  'Mute any mic nobody’s using, too. It can hear the guest through the speakers.']
]
// Plugs, seen from the side. The BNC has a collar that turns.
const hdmi=(x,y,s,way=1)=>put(`translate(${x} ${y}) scale(${s*way} ${s})`,rect(-130,-46,130,92,K,16),fill('M0 -34H62V20L46 34H0Z',EDGE),fill('M0 -34H62V-22H0Z',PALE))
const bnc=(x,y,s,way=1)=>put(`translate(${x} ${y}) scale(${s*way} ${s})`,rect(-150,-24,90,48,K,14),rect(-64,-32,40,64,SLATE,8),rect(-26,-48,84,96,EDGE,12),...[-30,-12,6,24].map(q=>rect(-18,q,68,8,PALE,4)),rect(58,-26,22,52,PALE,6),rect(80,-6,26,12,Y,3))
const small=(x,y,t)=>rect(x-86,y-56,172,112,K,18)+rect(x-72,y-42,144,84,S,10)+word(x,y+11,30,W,t)
const wall=(x,y,w,h,on)=>rect(x+w/2-14,y+h,28,640-y-h,K)+rect(x+w/2-90,630,180,18,K,8)+picture(x,y,w,h,on)
const longRun=[
 [scene('A laptop sits at one end of a big room. The bear drags a long cable toward a dark screen at the other end.',calmHall(
   table(150,690,210,128),laptop(150,560,.86),wall(850,170,300,190,0),cord('M230 552C300 760 420 720 560 640'),bear({x:600,y:710,size:'cartoon',left:'point',look:[.9,-.3],mouth:'grin',brow:'up'}),bubble(440,96,470,'I’ll just use a|longer cable!',[590,344]))),
  'The laptop’s here. The screen’s way over there.'],
 [scene('The long cable is plugged in, but the screen only shows sparkles.',calmHall(
   table(150,690,210,128),laptop(150,560,.86),cord('M236 552C330 750 860 750 950 380'),rect(946,350,28,290,K),rect(870,630,180,18,K,8),rect(748,108,424,264,K,8),rect(760,120,400,240,SLATE),...Array.from({length:46},(_,i)=>rect(770+(i*83)%376,126+(i*53)%224,10,10,[W,B,Y,C][i%4])),
   bear({x:540,y:710,size:'cartoon',right:'think',look:[.8,-.7],mouth:'hmm',brow:'curious'}))),
  'HDMI is made for short runs. On a long one, the picture can sparkle or drop out.'],
 [scene('The microphone character shows a round SDI cable beside a flat HDMI plug.',calmHall(
   tag(330,130,'HDMI',W,S,46),line('M-20 270H220',K,34),hdmi(340,270,1.5),tag(860,130,'SDI',Y,K,46),line('M560 270H700',K,26),bnc(850,270,1.35),
   calm({x:330,y:810,s:.9,look:[.8,-.6],lid:.36}),bubble(780,470,540,'This one goes far.',[850,350]))),
  'Crews use a second kind of cable, called SDI. It was built for distance.'],
 [scene('Close up of a round plug with a collar that twists to lock.',calmHall(
   line('M-20 390H300',K,60),bnc(600,390,3),line('M520 170A150 60 0 0 1 720 178',S,18),line('M690 142L728 182L676 196',S,18),tag(620,86,'Twist to lock',Y,K,46))),
  'The plug twists and locks. A stray foot won’t pull it loose.'],
 [scene('A laptop connects to a small box, then a long cable, then a second small box, then the screen.',calmHall(
   table(150,690,210,128),laptop(150,560,.86),cord('M250 548H330'),small(410,548,'Converter'),cord('M496 548C560 680 640 680 704 548',S),small(790,548,'Converter'),cord('M876 548H1000V384'),picture(850,170,300,200,1),
   tag(290,440,'HDMI',W,S,34),tag(600,440,'SDI',Y,K,34),tag(920,460,'HDMI',W,S,34))),
  'Laptops don’t speak SDI. So a small converter at each end translates.'],
 [scene('The big screen shows a clear picture, and the bear cheers.',day(),wall(560,130,460,290,1),bear({x:320,y:680,size:'cartoon',left:'cheer',right:'cheer',look:[.8,-.5],mouth:'grin',brow:'up',k:'hop'})),
  'Short run, HDMI. Long run, SDI. Same picture.']
]
const door=(x,y,t,c=S,open=0)=>rect(x-96,y-300,192,300,D,10)+rect(x-82,y-286,164,286,open?R:c,6)+(open?'':dot(x+58,y-134,11,Y))+rect(x-52,y-378,104,62,W,14)+word(x,y-332,46,S,t)
const corridor=(...k)=>rect(0,0,1200,750,P)+rect(0,0,1200,40,B)+rect(0,560,1200,190,M)+rect(0,560,1200,12,D,0,'opacity=".5"')+k.join('')
const plan=(x,y,at)=>sheet(x,y,1000,380,...['A','B','C'].map((t,i)=>word(x+56,y+122+i*104,52,S,t)+rect(x+110,y+70+i*104,850,68,F,14)+rect(x+118+at[i]*200,y+78+i*104,250,52,[S,O,G][i],12)+word(x+243+at[i]*200,y+116+i*104,34,i?K:W,['10:00','10:20','10:40'][at[i]]))) 
const threeRooms=[
 [scene('The bear looks at three doors marked A, B, and C, feeling sure of himself.',corridor(
   ...['A','B','C'].map((t,i)=>door(560+i*230,560,t)),bear({x:250,y:700,size:'cartoon',left:'hip',right:'hip',look:[.8,-.2],mouth:'grin',brow:'up'}),bubble(290,72,480,'Three rooms? Easy.',[270,344]))),
  'Three small rooms. One bear. How hard can it be?'],
 [scene('It’s ten o’clock and a shout for help comes from every door at once.',corridor(
   ...['A','B','C'].map((t,i)=>door(240+i*360,600,t,C)+act('say',tag(240+i*360,150,['No sound!','No slides!','Hello?'][i],W,A,44))),bear({x:600,y:736,size:'cartoon',left:'cheer',right:'cheer',look:[0,-.6],mouth:'oh',brow:'worry',eyes:'squint',k:'shake'}))),
  'At 10:00, all three rooms start. All three need him.'],
 [scene('The bear hurries down a long hallway toward room C.',corridor(
   door(130,560,'A'),door(1070,560,'C',C),bear({x:560,y:706,size:'cartoon',left:'point',look:[.9,0],mouth:'oh',brow:'worry',k:'hop'}),line('M250 640H380M220 690H350',W,12),tag(600,110,'5 minutes away',Y,K,46))),
  'Room C is five minutes away. The talk won’t wait for him.'],
 [scene('A plan shows three bars, one for each room, all starting at 10:00.',calmHall(plan(100,60,[0,0,0]),calm({x:330,y:850,s:.94,look:[.4,-.8],lid:.36}),bubble(790,520,560,'Count the starts.',[430,476]))),
  'Don’t count the rooms. Count how many start at once.'],
 [scene('The same plan with the starts spread out: 10:00, 10:20, and 10:40.',calmHall(plan(100,60,[0,1,2]),bear({x:600,y:830,size:'cartoon',left:'cheer',right:'point',look:[0,-.8],mouth:'grin',brow:'up'}))),
  'Spread the starts out, and one person can reach them all.'],
 [scene('The bear stands by room A and the microphone character stays by room C, both calm.',corridor(
   door(400,560,'A',S,1),door(600,560,'B',S,1),door(800,560,'C',S,1),bear({x:210,y:700,size:'cartoon',left:'wave',look:[.7,0],mouth:'grin',brow:'up'}),calm({x:1000,y:710,s:1,turn:-1,look:[.6,0],lid:.4,mouth:'smile',wear:headsetCalm}))),
  'Can’t move them? Bring a second person, and leave them where the live call is.']
]
const art43=(w,h)=>rect(0,0,w,h,W)+dot(w*.5,h*.42,h*.26,O)+rect(w*.2,h*.76,w*.6,h*.08,S,h*.04)
const slide=(x,y,w,h,sx=1)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 400 300" preserveAspectRatio="none">${art43(400,300)}</svg>`
const wide=(x,y,w,h,...k)=>rect(x-14,y-14,w+28,h+28,EDGE,12)+rect(x,y,w,h,'#000000',2)+k.join('')
const bars=[
 [scene('A wide screen shows a slide in the middle, with a black bar on each side.',rect(0,0,1200,750,B)+dot(600,300,520,P)+boards(600,M,S),
   wide(400,110,704,396,slide(488,110,528,396)),bear({x:230,y:710,size:'cartoon',right:'think',look:[.9,-.6],mouth:'hmm',brow:'curious'}),bubble(236,60,340,'Who took|the sides?',[250,366],W,K,46)),
  'The slides are up. So are two black bars.'],
 [scene('Two slides side by side: one almost square and marked 4 by 3, one wide and marked 16 by 9.',calmHall(
   rect(96,146,408,308,D,8),slide(100,150,400,300),rect(596,146,541,308,D,8),`<svg x="600" y="150" width="533" height="300" viewBox="0 0 533 300">${art43(533,300)}</svg>`,tag(300,90,'4:3',Y,K,44),tag(866,90,'16:9',Y,K,44),calm({x:600,y:810,s:.82,look:[-.5,-.8],lid:.3}))),
  'Slides come in two main shapes. Older ones are almost square. Newer ones are wide.'],
 [scene('An almost square slide sits inside a wide screen. Arrows point to the empty space on each side.',calmHall(
   wide(200,90,800,450,slide(300,90,600,450)),line('M70 315H176M1130 315H1024',C,16),line('M148 285L180 315L148 345M1052 285L1020 315L1052 345',C,16),tag(600,640,'Nothing to show here',W,A,42))),
  'Put the squarer one on a wide screen, and there’s nothing to fill the sides.'],
 [scene('The bear’s picture is stretched sideways to fill the screen, and he looks very wide.',calmHall(
   wide(240,70,720,405,`<svg x="240" y="70" width="720" height="405" viewBox="0 0 300 300" preserveAspectRatio="none">${rect(0,0,300,300,M)+put('translate(38 60) scale(1.12)',bearHead({look:[0,.2],mouth:'oh',brow:'worry'}))}</svg>`),bear({x:210,y:740,size:'cartoon',look:[.8,-.7],mouth:'oh',brow:'up'}),bubble(560,560,400,'Is that me?',[330,510]))),
  'You could stretch it. But then everything gets wider, including you.'],
 [scene('The microphone character points to a settings sheet with the wide shape chosen.',calmHall(
   sheet(470,90,620,440,word(780,170,52,S,'Slide size'),rect(540,220,480,110,F,20),dot(596,275,20,W),dot(596,275,20,'none',`stroke="${EDGE}" stroke-width="7"`),word(800,292,48,EDGE,'Standard 4:3'),rect(540,360,480,110,P,20),dot(596,415,22,S),dot(596,415,9,W),word(800,432,48,K,'Wide 16:9')),
   calm({x:250,y:700,s:1.08,look:[.8,-.2],lid:.34,mouth:'smile'}))),
  'Ask what shape the screen is. Set that before you make your first slide.'],
 [scene('The slide fills the whole wide screen, and the bear cheers.',rect(0,0,1200,750,B)+dot(600,300,520,P)+boards(600,M,S),
   rect(386,96,732,424,EDGE,12),`<svg x="400" y="110" width="704" height="396" viewBox="0 0 533 300">${art43(533,300)}</svg>`,bear({x:220,y:710,size:'cartoon',left:'cheer',look:[.8,-.5],mouth:'grin',brow:'up',k:'hop'})),
  'A perfect fit, all the way to the edges.']
]

// ---- Two cartoons about streaming.
const phone=(x,y,h,...k)=>rect(x,y,h*.52,h,K,h*.07)+`<svg x="${x+h*.03}" y="${y+h*.05}" width="${h*.46}" height="${h*.9}" viewBox="0 0 230 450" preserveAspectRatio="xMidYMid slice">${rect(0,0,230,450,D)+k.join('')}</svg>`
const cloud=(x,y,s,c=W)=>put(`translate(${x} ${y}) scale(${s})`,dot(-70,0,58,c),dot(0,-40,82,c),dot(78,-4,62,c),rect(-128,0,268,58,c,29))
const bits=(x,y,num,c,w=34,gap=44)=>Array.from({length:num},(_,i)=>rect(x+i*gap,y,w,w,c,8)).join('')
const lateStream=[
 [scene('The bear waves on stage, but on a phone next to him he is still standing with his arms down.',day(),
   bear({x:470,y:690,size:'cartoon',right:'wave',look:[.8,.1],mouth:'grin',brow:'up',k:'still'}),phone(740,150,470,dot(115,240,130,S),put('translate(115 440) scale(.72)',bear({x:0,y:0,size:'cartoon',look:[0,0],mouth:'smile',k:'still'}))),rect(764,186,92,40,C,10)+word(810,217,28,W,'LIVE')),
  'The bear waves hello. On the phone, he hasn’t waved yet.'],
 [scene('A camera sends a picture into a laptop, which breaks it into small blue pieces.',calmHall(
   camera(220,650,1.4,1),arrow('M390 330H500','M472 296L508 330L472 364',S),laptop(690,520,1.75,S),bits(900,300,5,S)+bits(900,350,4,M)+bits(900,400,5,B),tag(1000,240,'Small pieces',W,S,38))),
  'First, the video is squeezed into small pieces, so it can travel.'],
 [scene('A cloud receives the pieces and sends copies to three phones.',calmHall(
   bits(50,210,5,S),cloud(500,240,1.5),word(504,250,54,S,'Copy'),line('M690 250H800M640 330L790 430M560 345L620 440',S,12,'stroke-dasharray="2 26"'),phone(860,120,250,dot(115,220,90,M)),phone(820,410,250,dot(115,220,90,M)),phone(570,440,250,dot(115,220,90,M)))),
  'Then the streaming site makes copies, one for every viewer.'],
 [scene('The microphone character points at a phone that is saving up pieces of video before it plays.',calmHall(
   calm({x:260,y:700,s:1.05,look:[.8,-.2],lid:.34,mouth:'smile'}),phone(500,100,540,dot(115,190,84,M),fill('M92 146L160 190L92 234Z',W),rect(24,330,182,34,SLATE,17),rect(24,330,110,34,G,17)),bits(840,430,4,S)+bits(840,480,3,M),line('M826 456H790',S,12),bubble(930,130,400,'Saving some|for later',[770,420],W,K,44))),
  'Your phone saves a few seconds before it plays, in case the internet hiccups.'],
 [scene('A clock with a slice marked shows how far home is behind the room.',calmHall(
   clock(600,290,190),fill('M600 290V110A180 180 0 0 1 756 380Z',O,'opacity=".75"'),dot(600,290,16,K),tag(270,250,'The room',W,S,42),tag(930,250,'Home',W,S,42),tag(600,600,'Often 5 to 30 seconds',S,W,46))),
  'Add up all those little waits, and home is a few seconds behind.'],
 [scene('The host waits with a clock while the bear reads questions from a laptop.',day(),
   calm({x:370,y:690,s:1.1,look:[.7,.1],lid:.34,mouth:'smile'}),bear({x:800,y:700,size:'cartoon',look:[-.5,.2],right:'none',mouth:'smile',brow:'up'}),laptop(960,690,.95),bubble(740,70,480,'Take your time!',[478,300],W,K,50)),
  'So ask viewers a question, then wait a bit. Their answers are on the way.']
]
const drum=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,200,16,K,'opacity=".18"'),line('M-190 0L-150 -250M190 0L150 -250',EDGE,8),oval(-160,-256,78,14,O),oval(160,-256,78,14,O),rect(-118,-196,104,70,S,14),oval(-66,-196,52,14,W),rect(14,-196,104,70,S,14),oval(66,-196,52,14,W),dot(0,-84,88,K),dot(0,-84,76,W),dot(0,-84,30,S))
const boom=(x,y,s,c=C)=>word(x,y,s,c,'Boom!',`transform="rotate(-8 ${x} ${y})"`)
const levels=(x,y,name,vals)=>sheet(x,y,380,400,word(x+190,y+72,52,S,name),...vals.map(([t,v],i)=>rect(x+44+i*104,y+110,84,210,PALE,12)+rect(x+44+i*104,y+320-210*v,84,210*v,v>.35?S:O,12)+word(x+86+i*104,y+366,32,K,t)))
const thinStream=[
 [scene('A drum kit on a stage is so loud that the sound reaches every seat.',day(),
   drum(600,640,1.25),boom(330,250,84),boom(880,220,96),wave(420,470,60,-1,O,12,2),wave(780,470,60,1,O,12,2)),
  'The drums are loud. The whole room hears them without any help.'],
 [scene('A mixer beside a level sheet that shows the voice turned up and the drums turned almost all the way down.',calmHall(
   mixer(330,650,1.35),levels(660,120,'In the room',[['Voice',.85],['Film',.7],['Drums',.12]]))),
  'So at the mixer, the drums are turned almost all the way down.'],
 [scene('The bear sits at home with a laptop and looks puzzled.',rect(0,0,1200,750,P)+rect(0,560,1200,190,B)+rect(120,90,230,250,W,12)+rect(136,106,198,218,Y,6)+line('M235 106V324M136 214H334',W,10)+
   bear({x:480,y:690,size:'cartoon',right:'think',look:[.8,.2],mouth:'hmm',brow:'curious'}),table(860,690,420,170),laptop(860,522,1.5),bubble(720,50,520,'Where are the|drums?',[520,370],W,K,48)),
  'But there’s no room at home. All you hear is what the mixer sends.'],
 [scene('Two level sheets side by side. The room has quiet drums, and the stream has louder ones.',calmHall(
   levels(120,110,'Room',[['Voice',.85],['Film',.7],['Drums',.12]]),levels(700,110,'Stream',[['Voice',.85],['Film',.65],['Drums',.6]]),dot(600,310,54,Y),word(600,326,46,K,'and'),tag(600,630,'Same mics, two mixes',W,S,42))),
  'The fix is a second mix, just for the stream. Same mics, different levels.'],
 [scene('A microphone at the edge of the stage points at rows of chairs, away from the loudspeaker.',calmHall(
   box({x:180,y:560,s:.95,turn:1,k:'still'}),put('translate(470 560) rotate(48)',mic(0,-20,.62)),line('M470 560V640M420 646H520',K,14),chairs(720,600,4,128,1),chairs(660,710,5,128,1.1),[0,1,2].map(i=>word(760+i*150,360-i%2*70,50,S,'Ha!')).join(''))),
  'Point a mic at the crowd, too. Without it, every joke ends in silence.'],
 [scene('The bear cheers while listening to the stream on his headphones.',day(),
   bear({x:430,y:690,size:'cartoon',left:'cheer',right:'cheer',look:[.6,.1],mouth:'grin',brow:'up',k:'hop'}),table(850,690,400,170),laptop(850,522,1.5),boom(860,250,70,S)),
  'Then listen to the stream on headphones, so you hear what home hears.']
]

// Keyed by guide. The page adds the player; without scripts every picture shows in order.
export const stories={feedback:['Why Does the Mic Squeal?',squeal,'Now stop one yourself'],'led-pixel-pitch':['Why Can I See Dots on the LED Wall?',ledWall,'Now try three front rows'],
 'color-temperature':['Why Does Everyone Look Orange on Camera?',whiteBalance,'Now match the lights yourself'],
 'event-power':['Why Did the Coffee Urn Kill the Sound?',coffee,'Now load a circuit'],
 'signal-flow':['Where Does My Voice Go After the Mic?',voice,'Now trace a signal'],
 'show-calling':['Who Says “Go”?',showCall,'Now call a cue'],
 'wireless-microphones':['Why Did the Mic Cut Out?',cutOut,'Now find a clear channel'],
 'hybrid-events':['Why Does the Guest Hear an Echo?',echo,'Now fix the call'],
 'slide-size':['Why Are There Black Bars?',bars,'Now fit the slides'],
 'dmx-lighting':['Why Do Two Lights Copy Each Other?',copyCat,'Now set an address'],
 'hdmi-vs-sdi':['Why Not Just Use a Longer Cable?',longRun,'Now connect the screen'],
 'breakout-rooms':['Why Can’t One Person Cover Three Rooms?',threeRooms,'Now cover every room'],
 'live-streaming':['Why Is the Live Stream Behind the Room?',lateStream,'Now make the stream fit'],
 'live-stream-sound':['Why Does the Stream Sound Different?',thinStream,'Now fix what they hear']}
export const storyHtml=slug=>{
 const s=stories[slug]
 if(!s)return''
 return `<figure class="story" id="story" data-next="${s[2]}"><div class="story-top"><p>${s[0]}</p></div><ol>${s[1].map(([pic,words])=>`<li>${pic}<p>${words}</p></li>`).join('')}</ol></figure>`
}
