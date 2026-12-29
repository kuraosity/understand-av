// The flat diagrams inside the guides. Run: node art/diagrams.mjs   It writes one SVG file each into public.
import fs from 'fs'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',N='#0a1a40',G='#4a5a75',E='#7488a6',Y='#ffd27a',O='#ffbe50',A='#b4401f'
const t=(x,y,s,size=30,f=K,k='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="700" letter-spacing="-.6" fill="${f}" ${k}>${s}</text>`
const r=(x,y,w,h,f,rx=0,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${k}/>`
const c=(x,y,q,f,k='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${k}/>`
const e=(x,y,a,b,f,k='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${k}/>`
const p=(d,f='none',k='')=>`<path d="${d}" fill="${f}" ${k}/>`
const line=(d,s,w=6,k='')=>p(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${k}`)
const defs=`<defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${Y}" stop-opacity=".85"/><stop offset="1" stop-color="${Y}" stop-opacity=".28"/></linearGradient><linearGradient id="u" x1="0" y1="1" x2="0" y2="0"><stop stop-color="${B}"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></linearGradient><filter id="s" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"/></filter><filter id="ss" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter></defs>`
const file=(name,w,h,body)=>fs.writeFileSync('public/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${defs}${r(0,0,w,h,F,18)}${body}</svg>`)
// Every drawing also gets a copy for phones, so nothing is cut off. The parts are the same drawing cut into boxes [x, y, width, height] and set in rows. An odd last one goes in the middle.
const out=(name,w,h,body,parts,cols=2)=>{
 file(name,w,h,body)
 const [,,a,b]=parts[0],g=10,rows=Math.ceil(parts.length/cols)
 file(name+'-phone',a*cols+g*2,b*rows+g*2,`<defs><g id="all">${body}</g></defs>`+parts.map(([x,y],i)=>{const row=i/cols|0,left=Math.min(cols,parts.length-row*cols);return `<svg x="${g+i%cols*a+(cols-left)*a/2}" y="${g+row*b}" width="${a}" height="${b}" viewBox="${x} ${y} ${a} ${b}"><use href="#all"/></svg>`}).join(''))
}
const three=(h,x=23,step=391,w=372)=>[0,1,2].map(i=>[x+i*step,10,w,h])
const four=h=>[0,1,2,3].map(i=>[18+i*294,14,282,h])
const at=(x,y,s,k='')=>`<g transform="translate(${x} ${y}) ${k}">${s}</g>`
// A hanging light, pointing straight down before it's turned
const lamp=(x,y,a,len=54,fat=17,col=P)=>at(x,y,line('M0 -26V0',E,7)+at(0,0,r(-fat,-10,fat*2,len,col,7)+r(-fat-3,len-16,fat*2+6,9,O,3),`rotate(${a})`))
const cell=(x,y,w,h,s,name)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${r(0,0,w,h,N,16)}${s}</svg>`+(name?t(x+w/2,y+h+42,name):'')
const bear=(x,y,h,k='')=>`<svg x="${x}" y="${y}" width="${h*400/420}" height="${h}" viewBox="-210 -400 400 420" ${k}>${fs.readFileSync('public/cast-stage.svg','utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`

// Six kinds of stage light, and the shape each one makes
{
 const w=364,h=250,floor=r(0,206,w,44,D),bar=r(0,12,w,8,E),C=w/2
 const cone=(x,a,b,y=222,k='')=>p(`M${x-13} 74L${a} ${y}H${b}L${x+13} 74Z`,'url(#b)',k)
 const cells=[
  ['1. Spotlight',bar+floor+cone(C,C-58,C+58)+e(C,222,58,13,Y)+lamp(C,38,0,48,14)],
  ['2. Fresnel',bar+floor+cone(C,C-88,C+88,222,'filter="url(#s)"')+e(C,222,84,14,Y,'filter="url(#s)"')+lamp(C,38,0,38,21)],
  ['3. PAR',bar+floor+[-78,0,78].map((x,i)=>p(`M${C+x-15} 74L${C+x-56} 222H${C+x+56}L${C+x+15} 74Z`,[B,Y,'#ff5a50'][i],'opacity=".55" filter="url(#ss)"')+lamp(C+x,38,0,36,19)).join('')],
  ['4. Moving light',bar+floor+p('M96 78L34 222H128L120 84Z',B,'opacity=".6"')+p('M244 84L236 222H330L268 78Z',Y,'opacity=".6"')+[108,256].map((x,i)=>r(x-24,20,48,16,G,5)+line(`M${x-22} 36V60M${x+22} 36V60`,E,7)+at(x,56,r(-15,-14,30,40,P,9),`rotate(${i?-14:14})`)).join('')],
  ['5. LED bar',r(0,0,w,206,D)+floor+p('M44 214L20 20H344L320 214Z','url(#u)')+r(44,206,276,18,K,6)+Array.from({length:9},(_,i)=>c(64+i*29.5,212,7,B)).join('')],
  ['6. Follow spot',floor+p('M118 96L262 150L236 224L112 116Z','url(#b)','opacity=".9"')+e(262,196,44,40,Y,'opacity=".95"')+line('M84 122V214M84 150L52 216M84 150L116 216',E,8)+at(92,104,r(-52,-20,86,40,P,10)+r(28,-24,14,48,O,4),'rotate(20)')+c(262,176,13,K)+p('M242 220q0 -28 20 -28t20 28z',K)]]
 out('light-kinds',1200,680,cells.map(([n,s],i)=>cell(27+i%3*391,26+(i/3|0)*326,w,h,s,n)).join(''),[0,1,2,3,4,5].map(i=>[23+i%3*391,14+(i/3|0)*326,372,322]))
}
// Focusing one spotlight, in the order a crew does it
{
 const w=270,h=290,lect=x=>r(x-24,160,48,72,E,5)+r(x-32,150,64,14,P,4),floor=r(0,232,w,58,D)
 const beam=(x0,a,b,y=232,k='',f='url(#b)')=>p(`M${x0-9} 50L${a} ${y}H${b}L${x0+9} 50Z`,f,k)
 const cells=[
  ['1. Aim',floor+p('M66 52L142 238H238L84 46Z','url(#b)','opacity=".35"')+line('M206 196Q184 220 156 208',O,6)+p('M150 206l14 -10v20z',O)+beam(74,62,158)+e(110,234,50,11,Y)+lect(112)+lamp(74,26,-12,34,12)],
  ['2. Size',floor+beam(135,28,242,232,'opacity=".28"')+beam(135,80,190)+e(135,234,56,12,Y)+line('M44 262H72M226 262H198',O,6)+p('M80 262l-14 -9v18zM190 262l14 -9v18z',O)+lect(135)+lamp(135,26,0,34,12)],
  ['3. Edge',floor+beam(135,72,198,232,'filter="url(#s)" opacity=".8"')+`<clipPath id="h"><path d="M135 0H270V290H135Z"/></clipPath>`+beam(135,76,194,232,'clip-path="url(#h)"','#ffd27a')+e(135,236,60,13,Y,'clip-path="url(#h)"')+lect(135)+lamp(135,26,0,34,12)],
  ['4. Trim',floor+r(178,84,80,60,F,3)+r(184,90,68,48,S,2)+p('M100 50L42 232H158V50Z','url(#b)')+p('M42 232H158A58 12 0 0 1 42 232Z',Y)+line('M166 44V236',O,6,'stroke-dasharray="4 14"')+lect(100)+lamp(110,26,0,34,12)]]
 out('focus-steps',1200,380,cells.map(([n,s],i)=>cell(24+i*294,24,w,h,s,n)).join(''),four(360))
}
// Three sizes of follow spot
{
 const w=364,h=330,C=w/2
 const one=(q,cy,k)=>{const id='v'+k;return r(0,284,w,46,D)+`<g opacity=".3">${bear(C-130,48,264)}</g><clipPath id="${id}">${c(C,cy,q,W)}</clipPath>`+c(C,cy,q,Y,'opacity=".9"')+`<g clip-path="url(#${id})">${bear(C-130,48,264)}</g>`}
 out('spot-sizes',1200,420,[['Head',one(76,118,1)],['Waist up',one(104,148,2)],['Full body',one(150,174,3)]].map(([n,s],i)=>cell(27+i*391,24,w,h,s,n)).join(''),three(400))
}
// A small stage from above: two areas, two front lights each, and a back light for each
{
 const area=(x,n)=>c(x,214,122,Y,'opacity=".55"')+c(x,214,122,'none',`stroke="${O}" stroke-width="4"`)+t(x,226,n,34)
 const L=(x,y,a,f=S)=>at(x,y,r(-17,-24,34,44,f,8)+r(-20,-32,40,10,O,4),`rotate(${a})`)
 const go=(x,y,X,Y1)=>line(`M${x} ${y}L${X} ${Y1}`,S,4,'stroke-dasharray="3 12"')
 out('small-stage',1200,620,r(200,74,800,280,W,10,`stroke="${E}" stroke-width="4"`)+area(505,'Area 1')+area(695,'Area 2')
  +go(290,478,430,290)+go(720,478,578,290)+go(480,478,622,290)+go(910,478,770,290)+go(505,66,505,100)+go(695,66,695,100)
  +L(278,496,37)+L(732,496,-37)+L(468,496,37)+L(922,496,-37)+L(505,40,180,K)+L(695,40,180,K)
  +t(600,46,'Back lights',28,K)+t(600,506,'Front lights',28,K)+t(600,584,'Audience',30,G)+[...Array(3)].map((_,i)=>c(400+i*40,576,11,E)+c(720+i*40,576,11,E)).join(''),[[186,0,828,610]],1)
}
// The warmth of white light
{
 const g=`<linearGradient id="k"><stop stop-color="#ff9d3d"/><stop offset=".3" stop-color="#ffd27a"/><stop offset=".58" stop-color="#ffffff"/><stop offset="1" stop-color="#9fd0ff"/></linearGradient>`,x=k=>60+(k-1800)/(7500-1800)*1080
 file('kelvin',1200,330,`<defs>${g}</defs>`+r(60,96,1080,84,'url(#k)',42,`stroke="${E}" stroke-width="3"`)+[[2000,'Candle','2000 K'],[3200,'Warm stage light','3200 K'],[5600,'Daylight','5600 K'],[7000,'Shade','7000 K']].map(([k,a,b])=>line(`M${x(k)} 180V206`,K,5)+t(x(k),242,a)+t(x(k),282,b,28,G)).join('')+t(118,64,'Warm',28,A)+t(1088,64,'Cool',28,D))
 const left=(x,y,s,size,f)=>`<text x="${x}" y="${y}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="700" letter-spacing="-.6" fill="${f}">${s}</text>`
 file('kelvin-phone',600,470,`<defs>${g.replace('id="k"','id="k" x1="0" y1="0" x2="0" y2="1"')}</defs>`+r(50,30,96,410,'url(#k)',48,`stroke="${E}" stroke-width="3"`)+[['Candle','2000 K, very warm'],['Warm stage light','3200 K'],['Daylight','5600 K'],['Shade','7000 K, very cool']].map(([a,b],i)=>line(`M146 ${[70,150,310,396][i]}h34`,K,5)+left(204,[70,150,310,396][i]-2,a,30,K)+left(204,[70,150,310,396][i]+32,b,26,G)).join(''))
}
// A square slide on a wide screen
{
 const w=352,h=198,slide=(x,y,a,b)=>`<svg x="${x}" y="${y}" width="${a}" height="${b}" viewBox="0 0 400 300" preserveAspectRatio="none">${r(0,0,400,300,W)}${r(0,0,400,46,S)}${t(200,33,'Our Plan',26,W)}${c(200,152,64,B)}${c(200,152,64,'none',`stroke="${S}" stroke-width="9"`)}${r(60,248,280,24,O,5)}</svg>`
 const scr=(x,s)=>`<svg x="${x}" y="30" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${r(0,0,w,h,K)}${s}</svg>`+r(x,30,w,h,'none',8,`stroke="${G}" stroke-width="8"`)
 out('slide-fit',1200,350,[['Fit',slide(44,0,264,198),'All of it, with bars'],['Fill',slide(0,-33,352,264),'Top and bottom cut'],['Stretch',slide(0,0,352,198),'The circle is squashed']].map(([n,s,m],i)=>{const x=36+i*388;return scr(x,s)+t(x+w/2,278,n,34)+t(x+w/2,318,m,27,G)}).join(''),three(330,26,388))
}
// How far the last row is, and how tall the picture should be
{
 const row=[0,1,2,3,4,5,6].map(i=>{const x=420+i*112;return at(x,322,c(0,-62,15,i===6?S:E)+p('M-18 0V-28q0-16 18-16t18 16V0z',i===6?S:E))}).join('')
 file('screen-rule',1200,430,line('M60 324H1150',E,6)+r(116,150,20,115,S,4)+line('M126 265V322',G,8)+p(`M138 150L1078 258L138 265Z`,B,'opacity=".28"')+row
  +line('M82 152V263M70 152H94M70 263H94',K,5)+t(150,64,'Picture height',30)+t(150,104,'10 ft',38,S)+line('M130 362H1090M130 350V374M1090 350V374',K,5)+t(610,408,'60 ft to the last row',32)+t(760,120,'60 ÷ 6 = 10',52,S)+t(760,168,'For normal slides',28,G))
 file('screen-rule-phone',700,500,line('M30 384H670',E,6)+r(96,200,18,126,S,4)+line('M105 326V382',G,8)+p('M116 200L590 316L116 326Z',B,'opacity=".28"')+[0,1,2,3].map(i=>at(290+i*100,382,c(0,-62,15,i===3?S:E)+p('M-18 0V-28q0-16 18-16t18 16V0z',i===3?S:E))).join('')+line('M62 202V324M50 202H74M50 324H74',K,5)+t(140,110,'Picture height',30)+t(140,156,'10 ft',38,S)+line('M108 420H590M108 408V432M590 408V432',K,5)+t(350,470,'60 ft to the last row',30)+t(490,120,'60 ÷ 6 = 10',50,S)+t(490,162,'For normal slides',27,G))
}
// Same wall, two pixel pitches
{
 const face=(x,step,q)=>{let s='';for(let i=0;(i+1)*step<=331;i++)for(let j=0;(j+1)*step<=232;j++){const u=x+step/2+i*step,v=30+step/2+j*step,d=Math.hypot(u-x-165,v-145),on=d<72&&d>44||d<16;s+=c(u.toFixed(1),v.toFixed(1),q,on?Y:S)}return r(x-8,22,346,246,K,10)+s}
 out('pixel-pitch',1200,360,face(150,8.25,3.3)+face(700,27.5,10)+t(315,312,'Fine pitch, such as 2.5 mm',30)+t(315,346,'Good for a close front row',25,G)+t(865,312,'Coarse pitch, such as 8 mm',30)+t(865,346,'Good from far away',25,G),[[104,8,422,346],[654,8,422,346]])
}
// Uplights along a wall, seen from the front
{
 const w=352,wall=(xs,wide,blur)=>r(0,0,w,214,D)+r(0,214,w,26,K)+xs.map(x=>p(`M${x-12} 212L${x-wide} 14H${x+wide}L${x+12} 212Z`,'url(#u)',`filter="url(#${blur})"`)+r(x-15,206,30,18,E,5)).join('')
 out('uplight-gaps',1200,350,[['Too far apart',wall([52,300],36,'ss'),'Dark gaps'],['Closer together',wall([44,132,220,308],50,'ss'),'The gaps fill in'],['Farther from the wall',wall([44,132,220,308],82,'s'),'Wide and soft']].map(([n,s,m],i)=>{const x=36+i*388;return cell(x,24,w,240,s)+t(x+w/2,300,n,32)+t(x+w/2,336,m,26,G)}).join(''),three(336,26,388))
}
// Three lights sharing one DMX line
{
 const q=22,x0=60
 out('dmx-strip',1200,330,[[1,Y,'Light 1','Starts at 1'],[13,B,'Light 2','Starts at 13'],[25,P,'Light 3','Starts at 25']].map(([a,f,n,m],i)=>{const x=x0+(a-1)*q*1.2;return Array.from({length:12},(_,j)=>r(x+j*q*1.2,142,q*1.2-4,64,f,5,`stroke="${j?'none':K}" stroke-width="5"`)).join('')+at(x+158,96,p('M-24 -38H24L34 6H-34Z',K)+r(-36,6,72,9,O,3))+t(x+158,250,n,30)+t(x+158,288,m,26,G)}).join('')+r(x0+36*q*1.2,142,1140-(x0+36*q*1.2),64,W,6,`stroke="${E}" stroke-width="3" stroke-dasharray="8 8"`)+t(1078,184,'to 512',30,G)+t(1078,250,'Free',30),[55,371.8,688.6,1005.4].map(x=>[x,44,318,262]))
}
// A handheld microphone. The origin is the middle of its round grille, and it hangs straight down from there.
const hand=(x,y,a,s=1)=>at(x,y,p('M-13 14H13L9 112Q0 118 -9 112Z',K,`stroke="${E}" stroke-width="3"`)+r(-15,8,30,12,E,3)+c(0,-8,23,E)+c(0,-8,18,'#dae5f3')+line('M-16 -14H16M-18 -4H18M-8 -24V8M4 -25V9',E,2.5),`rotate(${a}) scale(${s})`)
// The bear with a microphone in his raised paw. low drops it to his chest, and top puts his paw over the grille.
const talker=(x,y,h,k='')=>{
 const [gx,gy,a,px,py]=k==='low'?[34,-70,-14,46,-22]:[30,-146,-30,56,-98],paw=k==='top'?[gx+4,gy-6]:[px,py]
 return bear(x,y,h).replaceAll(fs.readFileSync('public/cast-stage.svg','utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,''),fs.readFileSync('public/cast-talk.svg','utf8').replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')+line(`M62 -118C112 ${k==='low'?-70:-84} 104 ${k==='low'?-26:-66} ${paw[0]+8} ${paw[1]+6}`,S,44)+(k==='top'?hand(gx,gy,a,1.05)+c(...paw,31,'#865331')+line(`M${paw[0]-16} ${paw[1]-10}Q${paw[0]} ${paw[1]-17} ${paw[0]+16} ${paw[1]-10}M${paw[0]-17} ${paw[1]+4}Q${paw[0]} ${paw[1]-3} ${paw[0]+17} ${paw[1]+4}`,K,3,'opacity=".45"'):hand(gx,gy,a,1.05)+c(...paw,22,'#865331')))
}
const tick=(x,y,ok)=>c(x,y,24,ok?S:A)+line(ok?`M${x-10} ${y}L${x-2} ${y+9}L${x+11} ${y-9}`:`M${x-8} ${y-8}L${x+8} ${y+8}M${x+8} ${y-8}L${x-8} ${y+8}`,W,6)
{
 // Three microphones, and where each one goes
 const w=364,h=320,one=(s,k)=>r(0,274,w,46,D)+c(w/2,150,120,B,'opacity=".3"')+(k===undefined?bear(w/2-138,18,290):talker(w/2-138,18,290,k))+s
 out('mic-wear',1200,440,[['Handheld',one('',''),'At the mouth'],['Lavalier',one(r(169,212,16,26,K,5,`stroke="${W}" stroke-width="3"`)+c(177,208,10,K,`stroke="${W}" stroke-width="3"`)),'On the chest'],['Headset',one(line('M112 172Q118 208 150 206',W,9)+line('M112 172Q118 208 150 206',K,5)+c(154,205,9,K,`stroke="${W}" stroke-width="3"`)),'Beside the mouth']].map(([n,s,m],i)=>{const x=27+i*391;return cell(x,20,w,h,s)+t(x+w/2,378,n,32)+t(x+w/2,416,m,26,G)}).join(''),three(424))
 out('mic-hold',1200,440,[['Close and pointed',one('',''),1,'Two to six inches away'],['Too low',one('','low'),0,'It hears the room instead'],['Hand on the top',one('','top'),0,'Muffled, and it may squeal']].map(([n,s,ok,m],i)=>{const x=27+i*391;return cell(x,20,w,h,s+tick(326,38,ok))+t(x+w/2,378,n,32)+t(x+w/2,416,m,26,G)}).join(''),three(424))
}
{
 // One channel of a mixer, with the three controls that matter
 const y=[92,214,392],lab=(i,n,m)=>line(`M470 ${y[i]}H560`,S,5,'stroke-dasharray="2 12"')+`<text x="590" y="${y[i]-2}" font-family="Inter,Arial,sans-serif" font-size="40" font-weight="700" letter-spacing="-1" fill="${K}">${n}</text><text x="590" y="${y[i]+36}" font-family="Inter,Arial,sans-serif" font-size="27" font-weight="600" letter-spacing="-.5" fill="${G}">${m}</text>`
 out('mixer-channel',1200,560,r(250,26,220,508,K,22)+c(360,92,42,G)+c(360,92,31,E)+line('M360 92L384 70',W,8)+r(314,186,92,56,A,12)+t(360,223,'Mute',26,W)+r(300,274,20,212,G,10)+[...Array(5)].map((_,i)=>line(`M336 ${290+i*46}H352M390 ${290+i*46}H406`,E,4)).join('')+r(364,280,14,210,N,7,`stroke="${G}" stroke-width="3"`)+r(340,362,62,40,W,8)+line('M344 382H398',S,6)+[...Array(9)].map((_,i)=>r(301,464-i*22,18,16,i<6?B:i<7?O:G,3)).join('')
  +lab(0,'1. Gain','How strong it comes in. Set it once.')+lab(1,'2. Mute','Off when nobody’s using it.')+lab(2,'3. Fader','How loud it is in the room.'),[[236,8,804,544]],1)
}
{
 // Three ways online, sorted by what happens if one drops
 const w=364,h=250,lap=(x,y)=>r(x-46,y-60,92,58,W,6)+r(x-39,y-53,78,44,S,3)+p(`M${x-58} ${y-2}H${x+58}L${x+66} ${y+8}H${x-66}Z`,E),wave=(x,y,f)=>[14,30,46].map(q=>line(`M${x-q*.8} ${y-q*.6}A${q} ${q} 0 0 1 ${x+q*.8} ${y-q*.6}`,f,8)).join('')+c(x,y+4,7,f),ph=(x,y,f)=>r(x-15,y-50,30,52,W,6)+r(x-11,y-44,22,38,f,2)
 out('wifi-three',1200,380,[['Its own cable',lap(92,170)+line('M158 166C210 166 190 120 262 120',Y,9)+r(258,96,60,48,P,8)+r(272,108,32,24,K,3)+line('M282 108V118M288 108V118M294 108V118',O,3),'The stream and the slides'],['Staff Wi-Fi',wave(182,104,B)+lap(100,200)+r(218,142,74,58,W,7)+r(225,149,60,42,B,3),'Check-in and the crew'],['Guest Wi-Fi',wave(182,92,Y)+[52,104,156,208,260,312].map((x,i)=>ph(x,i%2?206:186,[S,B,Y][i%3])).join(''),'Everyone’s phones']].map(([n,s,m],i)=>{const x=27+i*391;return cell(x,20,w,h,s)+t(x+w/2,314,n,32)+t(x+w/2,352,m,26,G)}).join(''),three(358))
}
{
 // Where the receiver goes
 const w=555,h=280,rx=(x,y)=>line(`M${x-26} ${y}L${x-46} ${y-64}M${x+26} ${y}L${x+46} ${y-64}`,W,7)+r(x-50,y-4,100,38,P,7)+r(x-38,y+8,26,14,S,3)+c(x+8,y+15,5,Y)+c(x+26,y+15,5,B)
 const base=r(0,236,w,44,D),sing=talker(330,42,204)
 out('mic-sight',1200,410,cell(30,20,w,h,base+sing+line('M394 164L204 128',Y,6,'stroke-dasharray="3 14"')+r(96,166,110,70,G,6)+rx(150,132)+tick(508,40,1))+t(307,346,'It can see the stage',32)+t(307,384,'Up high, antennas in a V',26,G)+cell(615,20,w,h,base+sing+line('M394 184L268 200',Y,6,'stroke-dasharray="3 14"')+r(214,40,44,196,E)+line('M214 80H258M214 120H258M214 160H258M214 200H258M236 40V80M236 120V160',G,3)+rx(110,202)+tick(508,40,0))+t(892,346,'Behind a wall, on the floor',32)+t(892,384,'It drops out as people move',26,G),[[22,8,571,392],[607,8,571,392]],1)
}
{
 // What goes in first
 const w=270,h=240,f=r(0,196,w,44,D),truss=line('M20 34H250M20 54H250M20 34L40 54L60 34L80 54L100 34L120 54L140 34L160 54L180 34L200 54L220 34L240 54',E,4),L=[70,135,200].map(x=>r(x-11,58,22,28,P,5)+r(x-13,84,26,6,O,2)).join(''),st=r(40,168,190,30,G,4),sc=r(88,98,94,58,W,3)+r(93,103,84,48,S,2)+line('M135 156V168',E,5),sp=r(28,120,28,48,E,4)+c(42,150,9,K)+r(214,120,28,48,E,4)+c(228,150,9,K),cb=line('M42 168C42 216 120 214 134 214H262',Y,6),ch=[60,110,160,210].map(x=>r(x-15,204,30,22,B,5)).join('')
 out('build-order',1200,340,[['1. Hang',f+truss+L],['2. Stage and gear',f+truss+L+st+sc+sp],['3. Cables',f+truss+L+st+sc+sp+cb],['4. Chairs',f+truss+L+st+sc+sp+cb+ch]].map(([n,s],i)=>cell(24+i*294,24,w,h,s,n)).join(''),four(312))
}
// The four ways a laptop can use a second screen
{
 const w=270,h=270,slide=(x,y,k)=>`<svg x="${x}" y="${y}" width="${k}" height="${k*.6}" viewBox="0 0 200 120">${r(0,0,200,120,W)}${r(0,0,200,36,S)}${line('M24 60H136M24 86H164',E,10)}</svg>`,notes=(x,y,k)=>`<svg x="${x}" y="${y}" width="${k}" height="${k*.6}" viewBox="0 0 200 120">${r(0,0,200,120,G)}${line('M20 30H170M20 58H150M20 86H164',O,11)}</svg>`,dark=(x,y,k)=>r(x,y,k,k*.6,'#1b2b4d')
 const pair=(l,b)=>r(66,22,138,88,E,6)+b(72,28,126)+r(126,110,18,14,E)+r(96,122,78,8,E,4)+r(80,160,110,72,E,6)+l(85,165,100)+p('M66 232H204L216 246H54Z',P)
 const cells=[['PC screen only',pair(slide,dark)],['Duplicate',pair(slide,slide)],['Extend',pair(notes,slide)],['Second screen only',pair(dark,slide)]]
 out('display-modes',1200,400,cells.map(([n,s],i)=>cell(24+i*294,36,w,h,s,'').concat(t(24+i*294+w/2,352,n,28))).join(''),four(372))
}
// How far back a projector goes, from above
{
 const y=214,x0=190,x1=920
 const body=r(x0-18,y-130,18,260,S,4)+p(`M${x1} ${y-16}L${x0} ${y-126}V${y+126}L${x1} ${y+16}Z`,Y,'opacity=".6"')+r(x1,y-42,96,84,G,14)+c(x1+4,y,17,K)+c(x1+4,y,8,W)+line(`M${x0-52} ${y-124}V${y+124}M${x0-66} ${y-124}h28M${x0-66} ${y+124}h28`,K,5)+line(`M${x0} 382H${x1}M${x0} 368v28M${x1} 368v28`,K,5)
 file('throw-rule',1200,430,body+t(70,y-8,'10 ft',32)+t(70,y+26,'wide',26,G)+r(430,y-44,270,88,W,44)+t(565,y+11,'10 × 1.5 = 15',34,S)+r(490,360,170,44,F)+t(575,393,'15 ft',34)+t(x1+50,y-62,'Projector',28))
 const s=(x,yy,q,z,f)=>t(x,yy,q,z,f)
 file('throw-rule-phone',600,560,r(110,46,380,18,S,4)+p('M284 400L114 64H486L316 400Z',Y,'opacity=".6"')+r(258,400,84,92,G,14)+c(300,404,17,K)+c(300,404,8,W)+line('M112 26H488M112 14v24M488 14v24',K,5)+r(228,8,144,38,F)+s(300,38,'10 ft wide',28)+line('M548 64V400M534 64h28M534 400h28',K,5)+r(176,150,248,80,W,40)+s(300,201,'10 × 1.5 = 15',32,S)+r(502,206,92,44,F)+s(548,239,'15 ft',30)+s(300,532,'Projector',30))
}
// Why a picture comes out slanted
{
 const w=364,h=300,sc=r(62,40,240,150,'#1b2b4d')+r(62,40,240,150,'none',0,`stroke="${E}" stroke-width="5"`),pr=(x,k='')=>at(x,262,r(-34,-20,68,34,P,8)+r(-13,-28,26,10,E,4),k),pic=d=>p(d,W)
 const cells=[['Straight on',sc+pic('M62 40H302V190H62Z')+r(62,40,240,36,S)+pr(182)],
  ['Tilted up',sc+pic('M34 22H330L300 190H64Z')+p('M34 22H330L323 60H41Z',S)+pr(182,'')+line('M236 268V236M224 246l12 -12l12 12',O,6)],
  ['Off to the left',sc+pic('M66 56L312 22V208L66 174Z')+p('M66 56L312 22V66L66 86Z',S)+pr(76,'rotate(16)')+line('M126 262H172M160 250l12 12l-12 12',O,6)]]
 out('keystone-shapes',1200,392,cells.map(([n,s],i)=>cell(27+i*391,24,w,h,s,n)).join(''),three(374))
}
// The four parts of a sound check, in order
{
 const w=270,h=270,mic=(x,y,a)=>at(x,y,r(-9,-4,18,62,E,7)+c(0,-14,20,P),`rotate(${a})`)
 const mt=(x,k,n=0)=>r(x,54,34,150,'#22345c',6)+(k?r(x+5,200-k,24,k,'#3cd296',3)+(n?r(x+5,200-k-n,24,n,O,3):''):'')
 const cells=[['1. Lines',mic(62,84,-28)+line('M80 138C96 226 150 224 160 206',B,7)+[142,184,226].map((x,i)=>mt(x-12,i===0?84:0)).join('')],
  ['2. Levels',mt(64,98,26)+mt(118,84,18)+mt(172,104,30)+line('M52 76H218',Y,5,'stroke-dasharray="4 12"')],
  ['3. Stage',bear(20,70,150)+r(0,222,w,48,D)+p('M176 222L262 222L262 172L214 160Z',G)+c(222,196,15,K)+line('M170 178Q156 164 158 144M152 194Q130 172 134 138',O,6)],
  ['4. Room',r(0,222,w,48,D)+r(24,66,40,92,G,7)+c(44,128,13,K)+c(44,92,7,K)+r(39,158,10,64,E)+line('M84 86Q100 112 84 138M108 70Q134 112 108 154M132 54Q168 112 132 170',O,6)+[166,222].map(x=>r(x,150,14,72,P,6)+r(x,182,40,12,P,5)+r(x+28,190,9,32,P,3)).join('')]]
 out('check-order',1200,400,cells.map(([n,s],i)=>cell(24+i*294,36,w,h,s,'').concat(t(24+i*294+w/2,352,n,30))).join(''),four(372))
}

// The four camera shots
{
 const w=270,h=270,wall=r(0,0,w,h,D)+c(135,120,120,S)+r(0,212,w,58,N)+r(0,208,w,6,B),x=[24,318,612,906]
 const frame=line('M14 40V14H40M230 14H256V40M256 230V256H230M40 256H14V230',Y,5)
 const cells=[
  ['Wide',r(0,0,w,h,D)+r(62,44,146,84,K,6)+r(68,50,134,72,S,3)+r(0,186,w,84,N)+r(0,182,w,5,B)+bear(108,140,62)],
  ['Medium',wall+bear(28,56,232)],
  ['Close-Up',wall+bear(-22,44,330)],
  ['Lead Room',wall+bear(6,70,190)+line('M186 128H238M222 110L240 128L222 146',O,8)]]
 out('camera-shots',1200,380,cells.map(([n,s],i)=>cell(x[i],24,w,h,s+frame,'')+t(x[i]+w/2,340,n,30)).join(''),four(352))
}
// Four things a video guest can set up
{
 const w=270,h=270,x=[24,318,612,906],sky=r(0,0,w,h,P)+r(0,214,w,56,B)
 const lap=(a,b,k,q=D)=>at(a,b,r(-62*k,-84*k,124*k,80*k,K,7)+r(-55*k,-77*k,110*k,66*k,q,3)+r(-78*k,-6*k,156*k,11*k,G,5))
 const cells=[
  ['1. Light in Front',sky+r(14,40,84,130,W,8)+r(22,48,68,114,Y,3)+line('M56 48V162M22 105H90',W,6)+line('M108 80L132 92M108 118H136',O,7)+bear(112,62,166)],
  ['2. Eye Level',sky+r(0,196,w,10,D,3)+[[52,W],[42,S],[58,O]].map(([a,q],i)=>r(a,178-i*18,86,16,q,3)).join('')+lap(84,138,.66)+line('M130 104H152',A,5,'stroke-dasharray="2 13"')+bear(150,72,122)],
  ['3. Earbuds',sky+c(135,120,92,W)+line('M92 78C70 130 92 176 135 206C178 176 200 130 178 78',E,7)+line('M135 206V236',E,7)+[[92,78],[178,78]].map(([a,b])=>c(a,b,24,S)+c(a,b,10,B)).join('')],
  ['4. A Cable',sky+lap(104,176,.95)+line('M160 168C186 222 240 214 219 106',S,9)+r(178,56,82,50,K,9)+[196,212,228].map(a=>c(a,82,4.5,'#3cd296')).join('')+line('M192 56V30M246 56V30',K,6)]]
 out('guest-setup',1200,380,cells.map(([n,s],i)=>cell(x[i],24,w,h,s,'')+t(x[i]+w/2,340,n,28)).join(''),four(352))
}
