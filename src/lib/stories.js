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
// ---- the loud one. Faces right; mouth is its speaker cone, tail is its power cord.
function loud({x,y,s=1,turn=1,look=[.6,0],lid=.12,brow=[0,0],open=1,shut=false,k='bob'}){
 const mouth=`<g class="cone" style="transform-origin:42px -112px">`+oval(42,-112,74*open,78*open,W)+oval(42,-112,61*open,65*open,K)+`<g>`+oval(42,-112+34*open,40*open,28*open,C)+`</g>`+oval(42,-112,61*open,65*open,'none',`stroke="${K}" stroke-width="${n(9*open)}"`)+oval(30,-112-38*open,20*open,8*open,W,'opacity=".16"')+`</g>`
 const eyes=shut?[[4,-296],[88,-304]].map(([a,b],i)=>dot(a,b,41,Y)+line(i?`M${a+18} ${b-14}L${a-16} ${b+2}L${a+18} ${b+18}`:`M${a-18} ${b-14}L${a+16} ${b+2}L${a-18} ${b+18}`,K,11)).join(''):eye(4,-296,41,look,lid,O)+eye(88,-304,41,look,lid,O)
 const brows=line(`M-22 ${-356+brow[0]}Q4 ${-372+(brow[0]+brow[1])/2} 30 ${-358+brow[1]}`,K,10)+line(`M66 ${-366+brow[1]}Q92 ${-380+(brow[0]+brow[1])/2} 116 ${-364+brow[0]}`,K,10)
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(10,4,150,17,K,'opacity=".18"'),
  act(k,`<g class="tail" style="transform-origin:-100px -46px">`+line('M-96 -40C-160 -20 -176 -70 -150 -104S-150 -170 -186 -166',K,11)+put('translate(-190 -166) rotate(-8)',rect(-34,-19,40,38,K,10),rect(-52,-13,22,7,P,2),rect(-52,6,22,7,P,2))+`</g>`,
   rect(-72,-20,46,30,K,9),rect(72,-20,46,30,K,9),
   fill('M-108 -262Q-108 -292 -78 -292L60 -300L60 -6L-84 -8Q-108 -10 -108 -34Z',O),
   ...[0,1,2,3].map(i=>line(`M-92 ${-206+i*24}L-66 ${-207+i*24}`,A,7,'opacity=".55"')),
   fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -30Q138 -4 112 -4L-22 -6Q-48 -7 -48 -32Z',Y),
   fill('M-48 -270Q-48 -293 -24 -294L112 -302Q138 -303 138 -276L138 -262Q138 -286 112 -285L-24 -277Q-48 -276 -48 -254Z',R),
   dot(118,-222,6.5,G),mouth,eyes,brows))}
// ---- the calm one, on a round base. Never raises its voice.
function calm({x,y,s=1,turn=1,look=[.5,.1],lid=.42,bend=0,tilt=0,specs=0,mouth='flat',k='sway'}){
 const tip=bend*1.0,head=put(`translate(${tip} -262) rotate(${tilt})`,
  rect(-17,-12,34,46,K,8),
  rect(-86,-214,172,216,S,78),fill('M-8 -214A78 78 0 0 0 -86 -136V-76A78 78 0 0 0 -8 2C-52 -14 -58 -40 -58 -106S-52 -198 -8 -214Z',D),
  rect(-70,-198,140,184,P,64),fill('M-2 -198A64 64 0 0 0 -70 -134V-78A64 64 0 0 0 -2 -14C-40 -30 -46 -54 -46 -106S-40 -182 -2 -198Z',M),
  ...[-44,-22,0,22,44].map((a,i)=>rect(a-5,-190+[18,6,2,6,18][i],10,[26,34,38,34,26][i],S,5)),
  ...[-44,-22,0,22,44].map((a,i)=>rect(a-5,-58,10,[24,34,38,34,24][i],S,5)),
  rect(-86,-84,172,22,W,6),rect(-86,-84,34,22,P,6),
  mouth==='flat'?line('M-6 -73H26',K,7):mouth==='smile'?line('M-8 -76Q10 -62 30 -77',K,7):oval(12,-73,9,8,K),
  put(`translate(0 ${specs}) rotate(${specs/2.4})`,eye(-30,-124,33,look,lid,M),eye(44,-124,33,look,lid,M),`<circle cx="-30" cy="-124" r="37" fill="none" stroke="${K}" stroke-width="9"/><circle cx="44" cy="-124" r="37" fill="none" stroke="${K}" stroke-width="9"/>`,line('M-67 -130L-84 -138M81 -130L88 -134',K,8)))
 return put(`translate(${x} ${y}) scale(${n(s*turn)} ${s})`,oval(0,4,104,14,K,'opacity=".18"'),act(k,line(`M0 -14C0 -110 ${n(tip*.25)} -170 ${tip} -252`,K,15),line(`M-4 -18C-4 -110 ${n(tip*.25-4)} -170 ${tip-4} -246`,'#4f5d6d',4),head),fill('M-76 0Q-76 -22 -46 -24H46Q76 -22 76 0Q0 12 -76 0Z',K),fill('M-46 -24H46Q60 -23 68 -17Q0 -8 -68 -17Q-60 -23 -46 -24Z','#4f5d6d'))}
const chair=(x,y,s,c,d)=>put(`translate(${x} ${y}) scale(${s})`,oval(0,2,74,9,K,'opacity=".18"'),line('M-46 -2L-34 -66M44 -2L34 -66',K,9),rect(-62,-92,118,34,c,16),put('rotate(9 44 -84)',rect(26,-212,34,140,d,17),rect(20,-206,24,120,c,12)))
const curtain=(x,w,h,c,d,way)=>{let o='';const m=5,q=w/m;for(let i=0;i<m;i++){const a=way>0?x+i*q:x+w-(i+1)*q,b=h-i*i*7;o+=fill(`M${n(a)} -10V${n(b-14)}Q${n(a+q/2)} ${n(b+18)} ${n(a+q)} ${n(b-14)}V-10Z`,i%2?d:c)}return o}
const boards=(y,c,d)=>rect(0,y,1200,750-y,c)+[-9,-6.4,-4.2,-2.4,-.8,.8,2.4,4.2,6.4,9].map(i=>line(`M${600+i*62} ${y}L${600+i*150} 760`,d,3,'opacity=".5"')).join('')+rect(0,y,1200,8,d,0,'opacity=".6"')
const truss=(y,c)=>line(`M-10 ${y}H1210M-10 ${y+42}H1210`,c,8)+line('M'+Array.from({length:31},(_,i)=>`${i*42-20} ${y+(i%2?42:0)}`).join('L'),c,5)
const lamp=(x,y,a,g)=>put(`translate(${x} ${y})`,rect(-6,-22,12,26,K),put(`rotate(${a})`,rect(-27,-4,54,64,K,16),rect(-33,52,66,17,K,6),rect(-25,66,50,8,g,4)))
const bubble=(x,y,w,t,[a,b],c=W,ink=K,s=48)=>{const L=t.split('|'),h=40+L.length*56,m=Math.max(x-w/2+46,Math.min(x+w/2-46,x+(a-x)*.35)),e=b>y?y+h-4:y+4;return act('say',fill(`M${n(m-24)} ${e}L${a} ${b}L${n(m+26)} ${e}Z`,c),rect(x-w/2,y,w,h,c,34),...L.map((q,i)=>word(x,y+68+i*56,s,ink,q)))}
const wave=(x,y,r,way,c,w=14,num=3)=>Array.from({length:num},(_,i)=>{const q=r+i*r*.62;return `<g class="wave w${i}">`+line(`M${n(x+way*q*.72)} ${n(y-q*.72)}A${n(q)} ${n(q)} 0 0 ${way>0?1:0} ${n(x+way*q*.72)} ${n(y+q*.72)}`,c,w)+'</g>'}).join('')
const pool=(x,y,a,b,c,o)=>oval(x,y,a,b,c,`opacity="${o}"`)
const day=(w=190)=>rect(0,0,1200,750,B)+dot(600,330,430,P)+dot(600,330,300,F,'opacity=".75"')+truss(34,S)+boards(548,M,S)+pool(600,650,520,70,B,.7)+curtain(0,w,600,S,D,1)+curtain(1200-w,w,600,S,D,-1)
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

// Keyed by guide. The page adds the player; without scripts every picture shows in order.
export const stories={feedback:['Why Does the Mic Squeal?',squeal,'Now stop one yourself']}
export const storyHtml=slug=>{
 const s=stories[slug]
 if(!s)return''
 return `<figure class="story" data-next="${s[2]}"><div class="story-top"><p>${s[0]}</p></div><ol>${s[1].map(([pic,words])=>`<li>${pic}<p>${words}</p></li>`).join('')}</ol></figure>`
}
