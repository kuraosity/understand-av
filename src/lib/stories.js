// The picture stories: a loud little speaker who asks, and an old microphone who has heard it all.
const S='#1255a8',D='#0d4488',B='#8fd0ff',M='#56a9e8',W='#ffffff',F='#eff7ff',P='#b9dcf8',K='#1b2430',Y='#ffd27a',O='#ffbe50',C='#ff5a50',A='#b4401f',G='#3cd296',R='#fff4dc'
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
// ---- the loud one. Faces right; mouth is its speaker cone, tail is its power cord. On a dark background, give the cord and brows a lighter color.
function loud({x,y,s=1,turn=1,look=[.6,0],lid=.12,brow=[0,0],open=1,shut=false,k='bob',cord=K,wear='',tail=true}){
 const mouth=`<g class="cone" style="transform-origin:42px -112px">`+oval(42,-112,74*open,78*open,W)+oval(42,-112,61*open,65*open,K)+`<g>`+oval(42,-112+34*open,40*open,28*open,C)+`</g>`+oval(42,-112,61*open,65*open,'none',`stroke="${K}" stroke-width="${n(9*open)}"`)+oval(30,-112-38*open,20*open,8*open,W,'opacity=".16"')+`</g>`
 const eyes=shut?[[4,-296],[88,-304]].map(([a,b],i)=>dot(a,b,41,Y)+line(i?`M${a+18} ${b-14}L${a-16} ${b+2}L${a+18} ${b+18}`:`M${a-18} ${b-14}L${a+16} ${b+2}L${a-18} ${b+18}`,K,11)).join(''):eye(4,-296,41,look,lid,O)+eye(88,-304,41,look,lid,O)
 const brows=line(`M-22 ${-356+brow[0]}Q4 ${-372+(brow[0]+brow[1])/2} 30 ${-358+brow[1]}`,cord,10)+line(`M66 ${-366+brow[1]}Q92 ${-380+(brow[0]+brow[1])/2} 116 ${-364+brow[0]}`,cord,10)
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(10,4,150,17,K,'opacity=".18"'),
  act(k,!tail?'':`<g class="tail" style="transform-origin:-100px -46px">`+line('M-96 -40C-160 -20 -176 -70 -150 -104S-150 -170 -186 -166',cord,11)+put('translate(-190 -166) rotate(-8)',rect(-34,-19,40,38,cord,10),rect(-52,-13,22,7,P,2),rect(-52,6,22,7,P,2))+`</g>`,
   rect(-72,-20,46,30,K,9),rect(72,-20,46,30,K,9),
   fill('M-108 -262Q-108 -292 -78 -292L60 -300L60 -6L-84 -8Q-108 -10 -108 -34Z',O),
   ...[0,1,2,3].map(i=>line(`M-92 ${-206+i*24}L-66 ${-207+i*24}`,A,7,'opacity=".55"')),
   fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -30Q138 -4 112 -4L-22 -6Q-48 -7 -48 -32Z',Y),
   fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -262Q138 -286 112 -285L-24 -277Q-48 -276 -48 -254Z',R),
   dot(118,-222,6.5,G),mouth,eyes,brows,wear))}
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
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,4,104,14,K,'opacity=".18"'),act(k,line(`M0 -14C0 -110 ${n(tip*.25)} -170 ${tip} -252`,K,15),line(`M-4 -18C-4 -110 ${n(tip*.25-4)} -170 ${tip-4} -246`,'#4f5d6d',4),head),fill('M-76 0Q-76 -22 -46 -24H46Q76 -22 76 0Q0 12 -76 0Z',K),fill('M-46 -24H46Q60 -23 68 -17Q0 -8 -68 -17Q-60 -23 -46 -24Z','#4f5d6d'))}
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
 [scene('A small yellow speaker with big eyes hurries up to an old microphone wearing round glasses.',day(),
   lamp(232,76,16,Y),lamp(960,76,-16,Y),
   calm({x:812,y:640,s:1.02,turn:-1,look:[.75,.12],lid:.44}),loud({x:440,y:650,s:1,look:[.85,-.35],lid:0,brow:[-8,-12],open:.92,k:'hop'}),
   bubble(498,104,420,'Say something!',[486,262])),
  'The mic does the listening. The speaker does the talking.'],
 [scene('The microphone hears a small sound. A cable carries it to the speaker, which plays it much bigger.',day(120),
   line('M402 650C470 724 580 712 650 664',K,13),line('M402 650C470 724 580 712 650 664',Y,7,'class="pulse"'),
   word(226,392,58,K,'la',`transform="rotate(-8 226 392)"`),
   calm({x:400,y:640,s:1.02,turn:-1,look:[.8,.1],lid:.3}),
   loud({x:720,y:650,s:.98,look:[.7,-.5],lid:0,brow:[-10,-14],open:1.18,k:'pump'}),
   wave(842,540,76,1,W,15,2),act('shout',word(966,296,128,S,'LA!',`transform="rotate(7 966 296)"`))),
  'The mic hears a small sound. The speaker plays it much bigger.'],
 [scene('The speaker turns around and faces the microphone. Its sound goes straight back into the mic.',day(),
   line('M400 652C480 730 720 730 800 664',K,13),line('M400 652C480 730 720 730 800 664',Y,7,'class="pulse"'),
   calm({x:396,y:640,s:1.1,look:[.2,.05],lid:0,tilt:-9,bend:-26,specs:9,mouth:'o',k:'sway'}),
   loud({x:822,y:648,s:1.06,turn:-1,look:[.75,-.05],lid:0,brow:[-6,-12],open:1.05,k:'pump'}),
   wave(676,522,70,-1,W,15,2),
   bubble(790,96,420,'How was that?',[806,262]),act('shout',word(574,404,92,S,'LA!',`transform="rotate(-7 574 404)"`))),
  'Then the speaker turns around. Now the mic hears the speaker too.'],
 [scene('Between them, the same sound goes around and around, getting bigger on every lap.',rect(0,0,1200,750,M),dot(600,375,560,B),dot(600,375,440,M),dot(600,375,330,B),dot(600,375,168,S),
   act('spin',lap(-84,-20,30,Y),lap(4,62,46,Y),lap(92,146,62,O),lap(180,232,82,C)),
   word(600,322,50,W,'la'),word(600,392,78,W,'la'),word(600,486,108,W,'LA!'),
   calm({x:212,y:690,s:.96,look:[.6,-.15],lid:0,tilt:-6,mouth:'o'}),loud({x:988,y:694,s:.88,turn:-1,look:[.6,-.2],lid:0,brow:[8,-14],open:.86})),
  'The same sound goes around again and again. Each lap is louder.'],
 [scene('The speaker squeals with its eyes squeezed shut, and the blast bends the microphone backward.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M760 470L${n(760+q*Math.cos(a))} ${n(470+q*Math.sin(a))}L${n(760+q*Math.cos(b))} ${n(470+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   fill('M0 640Q600 590 1200 640V750H0Z',A),
   calm({x:330,y:700,s:1.02,look:[.1,0],lid:0,bend:-84,tilt:-27,specs:14,mouth:'o',k:'shake'}),
   loud({x:850,y:720,s:1.42,turn:-1,shut:true,brow:[14,-6],open:1.16,k:'shake'}),
   act('shout',E(612,292,92,14,W),E(540,256,114,10,W),E(452,224,140,6,Y),E(344,200,170,2,W),E(214,190,200,-3,Y))),
  'That’s the squeal. It’s called feedback.'],
 [scene('The speaker now stands in front, pointed at the seats. The microphone stands behind it, relaxed.',rect(0,0,1200,750,D),dot(520,330,440,S),truss(34,M),
   dot(350,360,250,M,'opacity=".55"'),fill('M452 116L130 660H600L520 130Z',R,'opacity=".3"'),fill('M956 122L560 660H1040L1026 146Z',Y,'opacity=".26"'),lamp(492,76,28,R),lamp(1000,76,30,Y),
   boards(560,S,D),pool(350,652,290,38,Y,.3),pool(790,655,280,38,R,.3),curtain(0,120,620,S,D,1),
   line('M392 652C470 716 600 716 690 668',K,13),
   calm({x:350,y:640,s:.94,look:[.6,.1],lid:.42,mouth:'smile'}),loud({x:712,y:654,s:.96,look:[-.8,-.15],lid:0,brow:[-4,-8],open:.9}),
   wave(834,544,56,1,W,13,2),chair(1006,668,.86,B,P),chair(1120,690,.94,B,P),
   bubble(740,124,310,'Like this?',[748,316]),bubble(286,56,270,'Perfect.',[340,196])),
  'Point the speaker at the seats and keep the mic behind it. Much better.']
]

// ---- LED wall. The picture on the wall is the loud one, drawn as lights. A dark spot is a light that's off.
const face=(u,v)=>{
 const el=(x,y,a,b)=>((u-x)/a)**2+((v-y)/b)**2<1
 for(const x of [4,88]){const y=x<9?-296:-304;if(el(x,y,41,41))return el(x+12,y-4,20,20)?'':W}
 if(el(42,-112,61,65))return el(42,-80,42,30)?C:''
 if(el(42,-112,76,80))return W
 if(u>-48&&u<138&&v>-303&&v<-4)return v<-278?R:Y
 if(u>-108&&u<=-48&&v>-292&&v<-8)return O
 return el(20,-165,235,235)?M:S
}
// Lights on a grid, one path for each color. at(x,y) turns a spot on the wall into a spot on the face.
const lights=(x,y,cols,rows,gap,size,at,k='')=>{
 const by={}
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=n(x+(i+.5)*gap),b=n(y+(j+.5)*gap),c=face(...at(a,b));if(c)by[c]=(by[c]||'')+`M${a} ${b}h0`}
 return `<g ${k}>`+Object.entries(by).map(([c,d])=>line(d,c,size)).join('')+'</g>'
}
const frame=(x,y,w,h)=>rect(x-14,y-14,w+28,h+28,D,10)+rect(x,y,w,h,K,3)
const smooth=(x,y,w,h,u,v,tall)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${n(u-tall*w/h/2)} ${n(v-tall/2)} ${n(tall*w/h)} ${tall}">`+rect(-600,-600,1400,1000,S)+dot(20,-165,235,M)+loud({x:0,y:0,look:[.6,-.2],lid:0,brow:[-6,-10],open:1,k:'still'})+'</svg>'
const hall=(y=560)=>rect(0,0,1200,750,B)+dot(700,300,520,P)+boards(y,M,S)+pool(560,y+110,520,60,B,.7)
const tag=(x,y,t,c=W,ink=S,s=40)=>{const w=t.length*s*.58+s*1.3;return rect(x-w/2,y-s*.86,w,s*1.62,c,s*.81)+word(x,y+s*.32,s,ink,t)}
// One light up close: three tiny lamps, red, green, and blue.
const pixel=(x,y,r)=>dot(x,y,r,'#4f5d6d')+dot(x,y,r*.86,K)+dot(x,y-r*.36,r*.27,C)+dot(x-r*.35,y+r*.26,r*.27,G)+dot(x+r*.35,y+r*.26,r*.27,M)
const ledWall=[
 [scene('The yellow speaker stands right at a giant wall of colored lights and sees nothing but dots.',rect(0,0,1200,750,K),
   lights(-10,-20,20,13,62,50,(a,b)=>[(a-1030)*.24+4,(b-250)*.24-296]),
   loud({x:352,y:742,s:1.12,look:[.9,-.7],lid:0,brow:[-14,-10],open:.8,k:'bob',cord:'#7c8ea1'}),
   bubble(470,86,430,'It’s all dots!',[470,354])),
  'Up close, an LED wall is a grid of tiny lights.'],
 [scene('Two lights up close, each made of a red, a green, and a blue lamp. A ruler runs from the middle of one to the middle of the next.',rect(0,0,1200,750,D),
   ...[-1,0,1,2].flatMap(i=>[-1,0,1].map(j=>pixel(400+i*400,310+j*400,150))),
   line('M400 310H800',Y,14),line('M400 266V354M800 266V354',Y,14),tag(600,310,'2.5 mm',Y,K,46),
   calm({x:1004,y:812,s:.94,turn:-1,look:[.8,-.7],lid:.2}),loud({x:266,y:806,s:.86,look:[.75,-.75],lid:0,brow:[-12,-12],open:.62,k:'bob',cord:'#7c8ea1'})),
  'Pixel pitch is the distance from the middle of one light to the next.'],
 [scene('The speaker hops backward, away from the wall. The dots look smaller and start to form a picture.',hall(),
   frame(560,70,576,432),lights(560,70,32,24,18,15.5,(a,b)=>[(a-848)*.86+22,(b-286)*.86-166]),
   calm({x:186,y:672,s:.86,look:[.7,-.05],lid:.42}),
   act('shout',line('M640 640H560M650 672H540M640 704H570',W,10)),
   loud({x:430,y:700,s:.92,look:[.9,-.55],lid:0,brow:[-6,-10],open:.7,k:'hop'}),
   bubble(282,70,330,'Keep going.',[196,246])),
  'Step back, and the dots start to blend together.'],
 [scene('From farther back, the wall shows one smooth picture. It is a portrait of the yellow speaker.',hall(520),
   frame(566,64,500,384),smooth(566,64,500,384,22,-166,372),
   calm({x:186,y:700,s:.86,look:[.75,-.3],lid:.3,mouth:'smile'}),
   loud({x:410,y:722,s:.88,look:[.9,-.75],lid:0,brow:[-16,-18],open:1.1,k:'hop'}),
   bubble(330,70,330,'That’s me!',[420,376])),
  'Far enough back, your eyes see one smooth picture.'],
 [scene('Two walls. The one with a 2.5 millimeter pitch looks smooth from 25 feet. The one with a 5 millimeter pitch looks smooth from 50 feet.',rect(0,0,1200,750,B),rect(0,375,1200,375,M),
   ...[[0,2.5,25,634,16],[375,5,50,924,8]].map(([y,p,ft,x,c],i)=>rect(0,y+306,1200,69,i?D:S)
     +frame(126,y+70,208,208)+lights(126,y+70,c,c,208/c,176/c,(a,b)=>[(a-230)*1.72+22,(b-y-174)*1.72-166])
     +tag(230,y+341,p+' mm',W,S,36)
     +line(`M344 ${y+341}H${x}M344 ${y+325}V${y+357}M${x} ${y+325}V${y+357}`,Y,9)+tag((344+x)/2,y+341,ft+' feet',Y,K,34)),
   calm({x:634,y:308,s:.55,turn:-1,look:[.8,-.1],lid:.42,mouth:'smile'}),loud({x:924,y:684,s:.68,turn:-1,look:[.85,-.15],lid:0,brow:[-6,-10],open:.8,k:'bob'}),
   word(910,190,70,S,'pitch × 10')),
  'Pitch times 10 is about how many feet back the wall looks smooth.'],
 [scene('The speaker has run back to its own portrait, right in front of the giant mouth, and sees only dots again.',rect(0,0,1200,750,K),
   lights(430,-20,13,13,62,50,(a,b)=>[(a-824)*.21+42,(b-440)*.21-112]),fill('M0 0H438V750H0Z',B),fill('M0 610H438V750H0Z',M),rect(428,0,16,750,D),
   calm({x:262,y:706,s:.96,look:[.8,-.1],lid:.5}),
   loud({x:812,y:744,s:.98,look:[.5,-.9],lid:0,brow:[2,-16],open:.66,k:'bob',cord:'#7c8ea1'}),
   bubble(826,212,392,'Where’d I go?',[838,374]),bubble(264,70,306,'Step back.',[264,236])),
  'Get too close and the dots come back. Give the wall some room.']
]

// ---- Props shared by the stories below. x and y are where each one stands on the floor.
const EDGE='#7c8ea1',SLATE='#4f5d6d',PALE='#d8e3ee'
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
const headsetLoud=line('M-118 -236V-292A133 133 0 0 1 148 -292V-236',K,17)+rect(-140,-268,42,78,K,16)+rect(128,-268,42,78,K,16)+line('M150 -196C152 -150 128 -40 84 -36',K,9)+dot(82,-38,13,K)
// The same drawing under a warm light, the way a camera sees it before anyone sets the white balance.
const ORANGE={[W]:Y,[F]:Y,[P]:Y,[B]:O,[M]:O,[S]:A,[D]:A,[Y]:O,[O]:C,[R]:Y}
const orange=t=>t.replace(/#[0-9a-f]{6}/g,c=>ORANGE[c]||c)
const beam=(d,c,o)=>fill(d,c,`opacity="${o}"`)

const portrait=rect(0,0,1200,750,B)+dot(600,330,430,P)+boards(560,M,S)+calm({x:380,y:690,s:1.16,look:[.4,.05],lid:.34,mouth:'smile',k:'still'})+loud({x:790,y:694,s:1.16,turn:-1,look:[.5,-.05],lid:0,brow:[-8,-10],open:1,k:'still'})
const whiteBalance=[
 [scene('Two stage lights. The left one makes a warm yellow light and the right one makes a cool blue light.',rect(0,0,1200,750,D),truss(30,M),
   boards(560,S,D),beam('M296 128L70 660H590L372 128Z',Y,.92),beam('M828 128L610 660H1130L904 128Z',P,.8),pool(330,656,262,42,R,.9),pool(870,656,262,42,W,.9),lamp(334,70,0,Y),lamp(866,70,0,W),
   calm({x:330,y:656,s:.92,look:[.7,-.1],lid:.34}),loud({x:868,y:660,s:.92,turn:-1,look:[.3,-.9],lid:0,brow:[-12,-14],open:.72}),
   tag(330,712,'Warm',Y,K),tag(870,712,'Cool',P,S)),
  'White light isn’t always white. Some is warm, and some is cool.'],
 [scene('A window lets cool daylight in on the left. A stage light shines warm light from the right.',rect(0,0,1200,750,F),rect(0,0,600,600,B,0,'opacity=".6"'),rect(600,0,600,600,Y,0,'opacity=".55"'),boards(596,M,S),
   rect(150,70,300,330,W,10),rect(170,90,122,136,M),rect(308,90,122,136,M),rect(170,242,122,138,M),rect(308,242,122,138,M),dot(372,152,34,W),
   beam('M170 400L330 700H760L430 400Z',W,.55),beam('M960 372L520 700H900L1008 440Z',R,.8),spot(1024,690,1.05,-1,Y),
   calm({x:430,y:690,s:.84,look:[.5,-.05],lid:.42}),loud({x:752,y:696,s:.86,look:[.85,-.5],lid:0,brow:[-10,-12],open:.74}),
   bubble(690,92,390,'Which is right?',[748,348])),
  'Stage light is often warm. Daylight from a window looks cooler.'],
 [scene('Under the warm stage light, the microphone and the speaker look perfectly normal to each other.',rect(0,0,1200,750,Y),dot(600,330,430,R),truss(34,S),boards(560,O,A),pool(600,654,460,64,R,.9),beam('M540 120L160 670H840L620 120Z',R,.6),beam('M920 120L480 670H1110L1000 120Z',R,.6),lamp(580,76,0,Y),lamp(960,76,0,Y),
   calm({x:360,y:656,s:.94,look:[.6,.05],lid:.34,mouth:'smile'}),loud({x:800,y:662,s:.96,turn:-1,look:[.6,-.2],lid:0,brow:[-8,-12],open:.95}),
   bubble(790,160,430,'You look great!',[790,300]),bubble(296,84,330,'So do you.',[352,204])),
  'Your eyes get used to it, so everyone looks fine to you.'],
 [scene('A camera points at them. On its big screen, the microphone and the speaker are both bright orange.',rect(0,0,1200,750,B),dot(520,330,460,P),boards(560,M,S),
   view(600,54,470,294,'0 0 1200 750',orange(portrait)),camera(994,700,.84,-1),
   calm({x:204,y:680,s:.86,look:[.85,-.4],lid:.2,mouth:'o'}),loud({x:466,y:694,s:.86,look:[.75,-.85],lid:0,brow:[-18,-16],open:1.14,k:'hop'}),
   bubble(330,84,410,'We’re orange!',[466,356])),
  'The camera sees it differently. On screen, everyone turns orange.'],
 [scene('The speaker holds up a plain white card. On the screen, the card changes from orange to white.',rect(0,0,1200,750,B),dot(520,330,460,P),boards(560,M,S),
   view(628,54,440,275,'0 0 440 275',rect(0,0,220,275,Y),rect(220,0,220,275,PALE),rect(110,40,110,196,O),rect(220,40,110,196,W),line('M220 0V275',K,7)),camera(994,700,.84,-1),
   calm({x:204,y:680,s:.86,look:[.75,.1],lid:.36}),loud({x:466,y:694,s:.86,look:[.9,-.1],lid:0,brow:[-14,-16],open:.7}),rect(396,470,196,214,PALE,12),rect(400,470,188,208,W,10),
   bubble(330,84,380,'This is white.',[222,254])),
  'Show the camera something white. Setting that is called white balance.'],
 [scene('Now every light matches. On the screen, the microphone is blue and the speaker is yellow again.',rect(0,0,1200,750,D),truss(34,M),boards(560,S,D),dot(360,360,360,S),
   beam('M196 124L60 680H480L250 124Z',R,.34),beam('M464 124L280 680H720L520 124Z',R,.34),lamp(222,76,0,Y),lamp(492,76,0,Y),
   view(620,60,450,281,'0 0 1200 750',portrait),camera(994,700,.84,-1),
   calm({x:200,y:690,s:.82,look:[.8,-.35],lid:.34,mouth:'smile'}),loud({x:466,y:694,s:.86,look:[.75,-.8],lid:0,brow:[-14,-16],open:1.05,k:'hop',cord:EDGE}),
   bubble(340,166,310,'That’s us!',[466,350])),
  'Match the lights, set the white balance, and everyone looks right.']
]

const gear=(on=1)=>cord('M392 676C430 730 470 716 520 700')+cord('M566 706C600 740 640 700 672 660')+cord('M1000 566C1010 700 820 726 690 700')+spot(392,680,.98,1,on?Y:SLATE)+table(1000,690,210,128)+laptop(1000,560,.86,on?S:K)+strip(604,706)
const coffee=[
 [scene('The speaker, a stage light, and a laptop all plug into one power strip.',day(110),beam('M456 420L560 660H980L506 356Z',Y,.4),
   gear(),calm({x:212,y:676,s:.86,look:[.8,.2],lid:.38}),loud({x:752,y:672,s:.88,look:[.4,-.3],lid:0,brow:[-8,-12],open:1.05,k:'pump',tail:false}),
   tag(604,122,'1,580 watts',Y,K,54)),
  'The speakers, lights, and laptop share one circuit. They use 1,580 watts.'],
 [scene('A bar shows 1,580 watts in use. A mark shows the limit of the circuit at 2,400 watts.',day(0),
   meter(190,150,820,1580),
   calm({x:256,y:700,s:.84,look:[.6,-.5],lid:.4}),loud({x:900,y:706,s:.9,turn:-1,look:[.3,-.9],lid:0,brow:[-12,-14],open:.9}),bubble(588,316,350,'Plenty left!',[786,452])),
  'This circuit has a limit: 2,400 watts.'],
 [scene('Someone plugs in a big silver coffee urn. The speaker is thrilled.',day(110),
   cord('M900 690C860 730 760 724 700 704'),strip(604,706),cord('M400 690C450 726 480 716 520 700'),
   urn(936,690,1.12),calm({x:206,y:676,s:.86,look:[.85,.05],lid:.1,mouth:'o'}),loud({x:470,y:684,s:.94,look:[.9,-.3],lid:0,brow:[-18,-18],open:1.12,k:'hop',tail:false}),
   bubble(470,92,300,'Coffee!',[470,308]),tag(712,236,'+ 1,500',Y,K,50)),
  'Then the coffee urn plugs in. It uses 1,500 watts all by itself.'],
 [scene('The bar runs far past the limit, and the breaker switch snaps to off.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M600 520L${n(600+q*Math.cos(a))} ${n(520+q*Math.sin(a))}L${n(600+q*Math.cos(b))} ${n(520+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   meter(190,128,820,1580,1500),breaker(600,520,1.24,false),act('shout',word(0,0,92,W,'CLICK!',`transform="translate(884 356) rotate(6)"`)),
   calm({x:250,y:716,s:.88,look:[.8,-.1],lid:0,mouth:'o',tilt:-8,bend:-20,k:'shake'}),loud({x:930,y:728,s:.78,turn:-1,look:[.8,-.1],lid:0,brow:[10,-14],open:.7,k:'shake'})),
  'That’s too much, so the breaker switches off to protect the wires.'],
 [scene('The room goes completely dark. Only four worried eyes show.',rect(0,0,1200,750,K),boards(590,'#1b2430',SLATE),
   `<g opacity=".13">`,calm({x:380,y:680,s:1.06,lid:0,k:'still'}),loud({x:800,y:686,s:1.06,turn:-1,lid:0,k:'still'}),`</g>`,
   put('translate(380 680) scale(1.06)',put('translate(0 -262)',eye(-30,-124,33,[.7,.1],0,K),eye(44,-124,33,[.7,.1],0,K),`<circle cx="-30" cy="-124" r="37" fill="none" stroke="${EDGE}" stroke-width="7"/><circle cx="44" cy="-124" r="37" fill="none" stroke="${EDGE}" stroke-width="7"/>`)),
   put('translate(800 686) scale(-1.06 1.06)',eye(4,-296,41,[.7,0],0,K),eye(88,-304,41,[.7,0],0,K)),
   bubble(740,96,290,'Hello?',[752,300])),
  'Everything on that circuit goes dark and quiet at once.'],
 [scene('The show gear plugs into one circuit and the coffee urn into another. Everything works.',rect(0,0,1200,750,B),rect(780,0,420,750,P),boards(560,M,S),rect(768,0,14,750,S),
   beam('M196 370L290 676H700L244 306Z',Y,.45),spot(130,690,.98,1,Y),
   calm({x:316,y:676,s:.82,look:[.7,.05],lid:.42,mouth:'smile'}),cord('M130 690C190 742 330 740 420 712'),cord('M500 712C540 736 570 712 566 676'),rect(404,690,116,42,K,12),dot(440,711,11,SLATE),dot(484,711,11,SLATE),
   loud({x:596,y:676,s:.92,look:[.7,-.3],lid:0,brow:[-10,-12],open:1.12,k:'pump',tail:false}),act('shout',word(0,0,92,S,'LA!',`transform="translate(640 276) rotate(-8)"`)),
   urn(1010,690,.92),cord('M940 690C900 730 870 716 850 700'),rect(796,676,86,44,K,12),dot(838,698,12,SLATE),
   tag(420,76,'Circuit 1',W,S,42),tag(944,76,'Circuit 2',W,S,42)),
  'Give the coffee its own circuit, and the show goes on.']
]

const mixer=(x,y,s,up=3)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,210,12,K,'opacity=".18"'),fill('M-190 0L-160 -150H160L190 0Z',K),fill('M-172 -14L-148 -138H148L172 -14Z',SLATE),...[-3,-2,-1,0,1,2,3].map(i=>{const h=[-66,-52,-80,-96,-58,-72,-46][i+3],lit=i+3===up;return line(`M${i*38} -30L${i*36} -108`,K,7)+rect(i*37-13,(lit?-108:h),26,18,lit?Y:W,5)+dot(i*35.5,-124,6,lit?G:B)}))
const voice=[
 [scene('The yellow speaker says hello into the microphone. A tiny wave comes out of the bottom of the microphone.',day(0,false),trail(0),
   loud({x:300,y:660,s:.96,look:[.9,-.2],lid:0,brow:[-8,-12],open:1.1,k:'pump'}),bubble(310,140,290,'Hello!',[322,296]),wave(424,540,66,1,W,14,2),
   cord('M694 656C740 712 800 700 1210 690'),line('M694 656C740 712 800 700 1210 690',Y,5,'class="pulse"'),calm({x:676,y:650,s:1,turn:-1,look:[.7,.05],lid:.36}),
   rect(812,400,276,166,W,30),sine(842,486,216,13,5,S,8),word(950,448,0,S,''),word(950,546,32,K,'tiny signal'),line('M930 566L900 676',W,9)),
  'The mic turns your voice into a tiny electrical signal.'],
 [scene('The speaker rides a long cable like a slide, all the way down to the mixer.',rect(0,0,1200,750,B),dot(560,360,470,P),dot(560,360,320,F),trail(1),
   line('M-20 214C240 236 420 620 900 640',K,46),line('M-20 214C240 236 420 620 900 640',S,30),line('M-20 214C240 236 420 620 900 640',Y,9,'class="pulse"'),
   boards(690,M,S),table(962,744,330,104),mixer(962,644,.86,1),
   put('rotate(33 470 500)',loud({x:474,y:478,s:.86,look:[.9,.2],lid:0,brow:[-18,-20],open:1.16,k:'hop'})),act('shout',line('M330 250L290 222M384 218L354 178M286 292L238 274',W,12)),
   bubble(890,150,300,'Wheee!',[728,318])),
  'A cable carries that signal to the mixer.'],
 [scene('A mixer fills the desk. One slider is pushed up, and lines lead out to the room and to the recording.',day(0,false),trail(1),
   calm({x:300,y:640,s:.92,look:[.7,.35],lid:.4}),loud({x:560,y:640,s:.9,look:[.7,.5],lid:0,brow:[-12,-12],open:.74}),
   line('M826 560C900 500 830 300 930 262',Y,11,'class="pulse"'),line('M880 580C960 540 880 460 960 424',M,11),tag(968,254,'Room',Y,K,42),tag(968,404,'Recording',W,S,36),
   fill('M120 740L190 520H1010L1080 740Z',K),fill('M146 750L206 536H994L1054 750Z',SLATE),
   ...[0,1,2,3,4,5,6,7,8].map(i=>{const x=270+i*83,h=[676,648,690,572,664,684,640,672,656][i],l=i===3;return line(`M${x-(4-i)*3} 726L${x} 566`,K,12)+rect(x-27,h-14,54,34,l?Y:W,9)+line(`M${x-14} ${h+3}H${x+14}`,l?K:EDGE,5)})),
  'The mixer sets how loud it is and picks where it goes.'],
 [scene('A small wave goes into the amplifier and a huge wave comes out the other side.',day(0,false),trail(2),
   cord('M-20 520H380'),line('M-20 520H380',Y,4),sine(110,440,240,12,6,S,9),
   rect(372,372,360,218,K,20),rect(390,390,324,182,SLATE,12),dot(462,482,46,K),line('M462 482L484 450',Y,9),dot(588,482,46,K),line('M588 482L616 456',Y,9),dot(674,430,11,G),dot(674,462,11,G),dot(674,494,11,Y),word(552,556,0,W,''),
   act('shout',sine(752,420,440,84,3,Y,20)),calm({x:480,y:374,s:.52,look:[.7,.2],lid:.38}),
   rect(360,590,384,20,S,6),table(552,744,430,136),loud({x:948,y:764,s:.68,turn:-1,look:[.2,-.95],lid:0,brow:[-16,-18],open:1.1,k:'shake'}),
   bubble(940,132,250,'Whoa!',[940,274])),
  'An amplifier makes the tiny signal strong enough to move a speaker.'],
 [scene('The yellow speaker plays the hello out loud, and it reaches every row of seats.',rect(0,0,1200,750,D),dot(440,360,430,S),boards(560,S,D),trail(3),curtain(0,90,620,S,D,1),
   cord('M250 664C180 736 60 716 -20 706',EDGE),loud({x:330,y:672,s:1.06,look:[.7,-.1],lid:0,brow:[-10,-14],open:1.2,k:'pump',cord:EDGE,tail:false}),
   wave(500,540,80,1,W,15,3),act('shout',word(0,0,116,Y,'HELLO!',`transform="translate(720 262) rotate(-5)"`)),
   chair(806,640,.78,B,P),chair(934,640,.78,B,P),chair(1062,640,.78,B,P),chair(846,714,.92,B,P),chair(992,714,.92,B,P),chair(1138,714,.92,B,P)),
  'The speaker turns it back into sound, and the whole room hears you.'],
 [scene('The path from the mic to the speaker. The cable between the mixer and the amplifier has come unplugged.',day(0,false),
   rect(110,90,980,190,W,34),line('M250 185H350',O,13),line('M510 185H556',O,13),line('M584 154L640 216M640 154L584 216',C,15),line('M790 185H850',P,13),
   tag(204,185,'Mic',Y,K,42),tag(430,185,'Mixer',Y,K,42),tag(740,185,'Amp',P,SLATE,42),tag(948,185,'Speaker',P,SLATE,42),
   cord('M420 700C500 716 520 690 560 684'),rect(556,662,74,44,EDGE,10),rect(628,672,18,8,K),rect(628,688,18,8,K),cord('M1010 700C920 716 860 700 800 690'),rect(726,664,76,48,SLATE,10),dot(746,688,13,K),
   calm({x:300,y:690,s:.82,look:[.8,-.1],lid:.4,mouth:'smile'}),loud({x:968,y:694,s:.86,turn:-1,look:[.7,.45],lid:0,brow:[-16,-16],open:.96,k:'hop'}),
   bubble(650,340,310,'Found it!',[838,476])),
  'No sound? Follow the path until you find where it stops.']
]

const clock=(x,y,r)=>dot(x,y,r+16,S)+dot(x,y,r,W)+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return line(`M${n(x+Math.cos(a)*r*.82)} ${n(y+Math.sin(a)*r*.82)}L${n(x+Math.cos(a)*r*.91)} ${n(y+Math.sin(a)*r*.91)}`,K,7)}).join('')+line(`M${x} ${y}V${n(y-r*.46)}M${x} ${y}L${n(x+r*.34)} ${n(y-r*.2)}`,K,12)+line(`M${x} ${n(y+r*.16)}V${n(y-r*.7)}`,C,6)+dot(x,y,10,K)
const cue=(x,y,on,c)=>put(`translate(${x} ${y})`,rect(-70,-24,140,48,K,14),dot(0,-26,46,K),dot(0,-32,40,on?c:EDGE),oval(-10,-48,16,8,W,'opacity=".5"'))
const picture=(x,y,w,h,on)=>rect(x-12,y-12,w+24,h+24,K,8)+rect(x,y,w,h,on?M:SLATE)+(on?line(`M${x+w*.1} ${y+h*.6}Q${x+w*.3} ${y+h*.2} ${x+w*.5} ${y+h*.55}T${x+w*.9} ${y+h*.45}`,W,12):'')
const caller=k=>calm({wear:headsetCalm,...k})
const showCall=[
 [scene('A clock hangs over the stage. A light, a screen, and the speaker are all waiting for the same second.',day(0),clock(600,232,124),
   spot(238,656,1.14,1,Y),table(960,696,250,150),picture(836,340,248,160,1),rect(948,510,24,40,K),
   calm({x:424,y:664,s:.72,look:[.6,-.6],lid:.34}),loud({x:660,y:660,s:.84,look:[.1,-.95],lid:0,brow:[-12,-12],open:.8}),
   tag(238,704,'Lights',W,S,38),tag(664,704,'Sound',W,S,38),tag(960,632,'Video',W,S,38)),
  'The lights, sound, and video need to change at the same second.'],
 [scene('The microphone sits at a desk wearing a headset, with the cue list in front. The speaker wears a headset too.',rect(0,0,1200,750,D),dot(420,340,390,S),boards(580,S,D),
   caller({x:400,y:650,s:.94,look:[.6,.1],lid:.4,mouth:'smile'}),loud({x:858,y:692,s:.94,turn:-1,look:[.7,-.2],lid:0,brow:[-12,-12],open:.84,wear:headsetLoud,cord:EDGE}),
   table(400,744,470,164),put('translate(400 584) rotate(-3)',rect(-86,-22,172,22,F,4),line('M-60 -11H50',M,6)),
   bubble(660,60,340,'I’ll call it.',[486,206])),
  'So one person gives the timing. That’s the show caller.'],
 [scene('The microphone says standby. Three buttons glow yellow, and the speaker freezes with its eyes wide open.',rect(0,0,1200,750,D),dot(600,340,420,S),boards(580,S,D),
   caller({x:290,y:690,s:.98,look:[.7,.05],lid:.36}),loud({x:900,y:560,s:.86,turn:-1,look:[.7,-.05],lid:0,brow:[-20,-20],open:.42,k:'still',wear:headsetLoud,cord:EDGE}),
   table(846,744,500,186),cue(676,552,1,Y),cue(846,552,1,Y),cue(1016,552,1,Y),
   bubble(430,56,360,'Standby.',[340,190])),
  '“Standby” means get ready and stay quiet.'],
 [scene('The microphone says lights, go. The stage lights come on at once.',rect(0,0,1200,750,D),truss(34,M),
   beam('M654 126L520 580H880L706 126Z',R,.5),beam('M834 126L660 580H1030L886 126Z',R,.5),beam('M1014 126L840 580H1200L1066 126Z',R,.5),boards(580,S,D),lamp(680,76,0,Y),lamp(860,76,0,Y),lamp(1040,76,0,Y),
   caller({x:290,y:690,s:.98,look:[.7,-.1],lid:.3,mouth:'o'}),loud({x:900,y:560,s:.86,turn:-1,look:[.4,.75],lid:0,brow:[-8,-16],open:1.05,k:'hop',wear:headsetLoud}),
   table(846,744,500,186),cue(676,552,1,G),cue(846,552,1,G),cue(1016,552,1,G),
   bubble(330,54,440,'Lights . . . go!',[320,186])),
  '“Go” means do it now. It always comes last.'],
 [scene('The speaker says let’s go eat on the headset. Every light and screen fires by mistake, and the microphone is alarmed.',rect(0,0,1200,750,C),
   act('burst',...Array.from({length:18},(_,i)=>{const a=(i*20+6)*Math.PI/180,b=a+.17,q=1300;return fill(`M600 420L${n(600+q*Math.cos(a))} ${n(420+q*Math.sin(a))}L${n(600+q*Math.cos(b))} ${n(420+q*Math.sin(b))}Z`,W,'opacity=".17"')})),
   truss(34,A),lamp(520,76,-34,Y),lamp(640,76,30,P),beam('M520 128L620 700H840L560 104Z',Y,.4),fill('M0 660Q600 620 1200 660V750H0Z',A),
   caller({x:330,y:700,s:1,look:[.75,0],lid:0,mouth:'o',tilt:-8,bend:-24,specs:9,k:'shake'}),loud({x:850,y:716,s:1.02,turn:-1,look:[.6,-.5],lid:0,brow:[-10,-10],open:1.05,wear:headsetLoud}),
   bubble(850,136,390,'Let’s go eat!',[850,284])),
  'That’s why nobody says “go” on the headset for any other reason.'],
 [scene('The microphone says go. The lights come on, the screen lights up, and the speaker sings, all together.',rect(0,0,1200,750,D),dot(700,340,470,S),truss(34,M),
   beam('M446 126L420 640H800L502 126Z',R,.4),beam('M1034 126L720 640H1100L1090 126Z',R,.4),picture(560,116,420,210,1),boards(590,S,D),pool(770,668,300,44,R,.6),lamp(474,76,0,Y),lamp(1062,76,0,Y),
   caller({x:250,y:700,s:.96,look:[.6,-.1],lid:.42,mouth:'smile'}),loud({x:740,y:684,s:.9,look:[.5,-.2],lid:0,brow:[-10,-14],open:1.18,k:'pump'}),wave(868,580,60,1,W,13,2),act('shout',word(0,0,96,Y,'LA!',`transform="translate(960 452) rotate(8)"`)),
   bubble(270,70,210,'Go.',[270,204])),
  'One word, and everything happens together.']
]

// ---- Pictures for the games that use the same two characters. art/story-cards.mjs turns them into files.
// The switcher game: what each camera or computer shows.
const lectern=(x,y,s)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,4,120,12,K,'opacity=".18"'),fill('M-78 0L-92 -190H92L78 0Z',S),fill('M-78 0L-92 -190H-58L-50 0Z',D),rect(-104,-214,208,30,K,8))
const chart=pop=>rect(0,0,1200,750,W)+rect(0,0,1200,22,S)+word(600,124,78,K,'How Loud Am I?')+[['Whisper',90,P],['Talking',190,B],['Me',430,Y]].map(([t,h,c],i)=>rect(210+i*280,576-h*.9,220,h*.9,c,14)+word(320+i*280,640,46,K,t)).join('')+line('M170 576H1030',EDGE,6)+(pop?rect(0,0,1200,750,K,0,'opacity=".45"')+rect(250,220,700,320,W,30)+rect(250,220,700,70,PALE,30)+rect(250,260,700,30,PALE)+dot(296,255,13,C)+word(600,382,54,K,'Update now?')+rect(330,430,250,76,S,38)+word(455,482,38,W,'Restart')+rect(620,430,250,76,P,38)+word(745,482,38,S,'Later'):'')
export const gameArt={
 wide:rect(0,0,1200,750,D)+dot(600,340,450,S)+truss(28,M)+lamp(330,70,-12,Y)+lamp(870,70,12,Y)+beam('M300 120L330 600H700L352 128Z',R,.3)+beam('M900 120L870 600H500L848 128Z',R,.3)+rect(640,150,430,262,K,10)+rect(654,164,402,234,S)+word(855,300,50,W,'Big News')+boards(540,S,D)+pool(470,566,260,30,R,.7)+loud({x:466,y:560,s:.86,look:[.1,.15],lid:0,brow:[-10,-14],open:1.05,k:'still'})+[0,1,2,3,4,5].map(i=>rect(20+i*200,612,160,120,K,34)+rect(36+i*200,626,128,100,'#4f5d6d',26)).join(''),
 close:rect(0,0,1200,750,B)+dot(600,330,520,P)+loud({x:560,y:812,s:1.86,look:[.1,.1],lid:0,brow:[-10,-16],open:1.1,k:'still',tail:false}),
 slides:chart(false),
 popup:chart(true),
 film:rect(0,0,1200,750,A)+dot(600,500,430,C)+dot(600,500,330,O)+dot(600,500,220,Y)+fill('M0 540Q260 480 520 540T1200 510V750H0Z',K)+calm({x:600,y:560,s:.86,look:[.6,-.1],lid:.5,k:'still',wear:fill('M-128 -196Q-60 -178 0 -186T132 -204Q96 -228 74 -224L56 -306Q4 -276 -48 -300L-70 -214Q-104 -214 -128 -196Z',K)+line('M-68 -224Q0 -206 72 -232',A,14)})+rect(0,0,1200,86,'#000000')+rect(0,589,1200,86,'#000000'),
 soon:rect(0,0,1200,750,S)+dot(600,337,430,D)+dot(600,337,400,S)+word(600,370,104,W,'Starting Soon'),
 night:rect(0,0,1200,750,D)+dot(600,337,470,S)+word(600,372,112,W,'Good Night!')+[[180,150],[320,560],[930,130],[1040,520],[720,90],[90,430]].map(([x,y],i)=>dot(x,y,i%2?9:14,Y)).join('')
}
// Drawings without words can stay as SVG files, so games can use them at any size.
const cast=(box,k)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${k}</svg>`
export const castArt={
 'cast-loud':cast('-210 -400 400 420',loud({x:0,y:0,look:[.5,-.4],lid:0,brow:[-10,-14],open:1,k:'still'})),
 'cast-ouch':cast('-210 -400 400 420',loud({x:0,y:0,shut:true,brow:[14,14],open:1.1,k:'still'})),
 'cast-host':cast('-110 -500 220 236',calm({x:0,y:0,look:[.6,.1],lid:.34,mouth:'smile',k:'still'}))
}

// Keyed by guide. The page adds the player; without scripts every picture shows in order.
export const stories={feedback:['Why Does the Mic Squeal?',squeal,'Now stop one yourself'],'led-pixel-pitch':['Why Can I See Dots on the LED Wall?',ledWall,'Now try three front rows'],
 'color-temperature':['Why Does Everyone Look Orange on Camera?',whiteBalance,'Now match the lights yourself'],
 'event-power':['Why Did the Coffee Urn Kill the Sound?',coffee,'Now load a circuit'],
 'signal-flow':['Where Does My Voice Go After the Mic?',voice,'Now trace a signal'],
 'show-calling':['Who Says “Go”?',showCall,'Now call a cue']}
export const storyHtml=slug=>{
 const s=stories[slug]
 if(!s)return''
 return `<figure class="story" id="story" data-next="${s[2]}"><div class="story-top"><p>${s[0]}</p></div><ol>${s[1].map(([pic,words])=>`<li>${pic}<p>${words}</p></li>`).join('')}</ol></figure>`
}
