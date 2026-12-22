// Original editorial illustrations. Regenerate with Node and sharp, only when editing the artwork.
import sharp from 'sharp'
import fs from 'node:fs'
const n='#061b39',d='#123c74',b='#1162ef',a='#65ccff',w='#edfaff',y='#ffbf66',l='#a4deff'
const rect=(x,t,u,v,f=n,r=5)=>`<rect x="${x}" y="${t}" width="${u}" height="${v}" rx="${r}" fill="${f}"/>`
const dot=(x,t,r,f)=>`<circle cx="${x}" cy="${t}" r="${r}" fill="${f}"/>`
const line=(p,f=w,v=4)=>`<path d="${p}" fill="none" stroke="${f}" stroke-width="${v}" stroke-linecap="round" stroke-linejoin="round"/>`
const poly=(p,f)=>`<path d="${p}" fill="${f}"/>`
const g=(x,t,s,z,r=0)=>`<g transform="translate(${x} ${t}) rotate(${r}) scale(${s})">${z}</g>`
const rep=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('')
const cone=dot(0,0,45,n)+dot(0,0,39,d)+dot(0,0,29,n)+dot(0,0,13,b)+dot(-3,-4,6,a)
const sp=rect(-55,-92,110,184,n,10)+rect(-50,-87,100,174,d,8)+g(0,30,1,cone)+g(0,-52,.52,cone)+dot(36,-70,3,y)
const mic=poly('M-22 0H22L14 140H-14Z',n)+rect(-17,18,34,7,a)+rect(-7,132,14,17,d)+dot(0,-22,32,n)+dot(0,-24,28,d)+rep(5,i=>line('M-19 '+(-39+i*7)+'h38',a,2))+rect(-25,0,50,7,n)
const person=dot(0,-30,17,w)+rect(-27,-10,54,62,w,22)
const screen=rect(-140,-80,280,160,n)+rect(-134,-74,268,148,b)+rep(12,i=>line('M-132 '+(12+i*4)+'C-45 -110 35 160 132 '+(-60+i*5),i===4?w:a,1.6))
const paper=rect(6,8,150,196,d)+rect(0,0,150,196,w)+rect(15,18,65,11,b)+rep(5,i=>rect(16,50+i*21,78,5,l)+rect(106,50+i*21,28,5,d))+rect(15,166,119,12,a)
const pin=poly('M-23 0A23 23 0 1 1 23 0Q23 12 0 40Q-23 12 -23 0',y)+dot(0,0,9,n)
const desk=rect(-140,-78,280,156,n,12)+rep(9,i=>g(-116+i*29,0,1,dot(0,-52,8,i%3?a:b)+rect(-2,-30,4,86,d)+rect(-10,-20+i*29%64,20,14,i===6?y:w,2)))
const lamp=rect(-22,-37,44,54,n)+rect(-28,10,56,14,d)+rect(-20,21,40,5,w)
const beam=poly('M-18 22H18L112 260H-112Z','url(#beam)')+lamp
const seating=rep(3,j=>rep(11,i=>rect(37+i*52+j*3,284+j*29,43,44,j%2?n:d,10)))
const plan=rect(0,0,210,132,w)+rect(6,6,198,120,d)+rect(68,12,74,10,a)+rep(3,j=>rep(6,i=>rect(24+i*26+(i>2?18:0),42+j*24,15,12,l,3)))
const scenes={
'event-av-cost':[d,g(101,65,1.22,paper,-7)+g(321,43,1,rect(0,0,208,268,n,16)+rect(18,19,172,59,a)+rep(3,j=>rep(4,i=>rect(19+i*44,96+j*54,38,43,i===3?y:w)))+line('M164 109v18m-9 -9h18',n,4),7)+rep(5,i=>rect(233,286-i*11,109,10,y))],
'av-rfp':[b,poly('M124 152L320 22L516 152V314H124Z',n)+g(212,57,1.42,paper)+poly('M124 152L320 254L516 152V314H124Z',a)+poly('M124 314L320 213L516 314',l)+dot(320,232,29,y)+line('M307 232l9 9 17 -20',n,6)],
'in-house-av':[l,rect(88,98,193,200,n)+rep(4,j=>rep(3,i=>rect(106+i*56,117+38*j,42,23,a)))+rect(160,262,51,36,b)+rect(328,151,155,119,b)+rect(482,184,78,86,d)+rect(497,195,50,40,w)+rep(2,i=>dot(380+133*i,274,25,n)+dot(380+133*i,274,11,w))+line('M343 78H509l-18 -18M509 78l-18 18',n,7)],
'conference-av-equipment-checklist':[a,g(148,44,1.24,rect(0,0,164,218,d)+rect(10,10,144,198,w)+rect(42,-8,80,30,n)+rep(4,i=>g(24,41+i*41,1,rect(0,0,22,22,b)+line('M5 10l5 6 9 -10',w,3)+rect(36,6,78,9,d))),-5)+g(470,115,1.24,mic,21)],
'audio-mixers':[n,g(194,160,1.16,desk,-14)+g(459,216,1,rect(-111,-99,222,198,d,12)+rep(4,j=>rep(6,i=>dot(-84+i*34,-72+j*35,10,j===1?y:a)))+rep(6,i=>rect(-95+i*34,60,22,20,w)),9)],
'di-box':[b,line('M0 85H61Q110 85 110 183H206M437 197H531V277Q531 310 640 310',n,12)+rect(174,93,292,185,n,17)+rect(179,78,282,164,d,17)+rep(2,i=>dot(257+i*123,163,45,l)+dot(257+i*123,163,39,n))+dot(257,163,17,y)+rep(3,i=>dot(380+Math.sin(i*2.094)*20,163+Math.cos(i*2.094)*20,6,w))+rect(265,96,110,8,a)],
'projection-screen-size':[d,g(321,168,1.38,screen)+line('M122 304H520M122 294V314M520 294V314M89 58V278M79 58H99M79 278H99',y,5)+rep(15,i=>rect(145+i*25,300,2,10,w))],
'led-pixel-pitch':[n,rep(6,j=>rep(11,i=>dot(45+55*i,41+55*j,19,(i+j)%4?a:b)))+dot(320,180,146,w)+dot(320,180,137,d)+dot(266,180,40,a)+dot(374,180,40,a)+line('M266 180V111M374 180V111M266 121H374',y,5)],
'confidence-monitor':[d,g(319,94,1.4,person)+rect(0,166,640,194,n)+poly('M210 184H430L499 325H141Z',l)+poly('M217 193H423L481 316H159Z',b)+rep(3,i=>rect(226-i*8,217+i*25,132+i*11,8,w))+dot(403,268,25,y)+line('M403 252V268L417 274',n,5)],
'dmx-lighting':[n,rep(3,i=>g(117+200*i,77,.73,beam))+line('M117 40H517V76M117 40V76M317 40V76M517 40H579V298H425',y,4)+g(320,285,.72,desk)],
'stage-plot':[b,rect(78,39,484,267,w)+rect(87,48,466,249,d)+rep(5,i=>rect(175+i*63,105,42,43,a,14)+dot(196+i*63,126,9,n))+rect(111,184,65,70,n)+rect(258,244,123,28,n)+line('M143 195V75H512V189H445',y,5)+dot(445,189,10,y)+rep(10,i=>rect(91+i*47,321,34,40,n,12))],
'hdmi-vs-sdi':[a,line('M0 180H152M488 180H640',d,42)+rect(115,130,125,100,n)+rect(240,146,58,68,w)+rep(6,i=>rect(282,153+i*9,16,5,y))+rect(411,131,111,98,n)+rect(357,140,76,80,w)+rect(346,152,21,56,d)+rect(330,174,20,12,y)+rep(5,i=>rect(383+9*i,144,4,72,l))],
'conference-av':[d,g(320,144,1.4,screen)+g(72,195,.68,sp)+g(568,195,.68,sp)+rect(24,255,592,20,n)+g(234,210,.74,person)+rect(199,213,70,44,n)+rep(5,i=>g(100+i*110,6,.5,lamp))+seating],
'venue-walkthrough':[b,g(78,99,1.17,plan,-9)+g(352,56,1.1,plan,8)+line('M65 304H414V240H523V167',y,6)+g(523,125,1.1,pin)+dot(65,304,10,w)],
'breakout-rooms':[n,g(41,36,1,plan)+g(389,36,1,plan)+g(41,195,1,plan)+g(389,195,1,plan)+line('M252 113H320V259H388',y,5)+g(320,141,1,pin)],
'compare-av-quotes':[a,g(120,65,1.25,paper,-7)+g(351,39,1.24,paper,8)+line('M406 209l72 78',n,23)+dot(365,170,72,n)+dot(365,170,62,y)+line('M334 170l22 20 39 -45',n,10)],
'pa-system':[l,g(172,179,1.53,sp,-7)+g(453,175,2.6,cone)+rep(5,i=>dot(313,105+36*i,3,b))],
'feedback':[a,g(460,181,1.3,sp)+g(181,156,1,mic,-50)+line('M359 98Q221 0 113 77M115 49L110 80L143 82M302 265Q343 292 377 255M350 255H379V284',b,10)+rep(3,i=>line('M'+(350-26*i)+' 141q-23 36 0 72',w,6))],
'microphone-choice':[l,g(133,97,1.35,mic,10)+line('M305 188V300Q305 327 350 328',n,5)+rect(289,121,32,71,n,15)+rect(271,162,68,14,d)+line('M443 154C431 18 608 61 554 211Q542 246 475 246',d,10)+rect(446,235,47,23,n,10)+rect(424,139,35,66,b,17)],
'led-vs-projection':[n,poly('M0 0H365L262 360H0Z',d)+rep(14,j=>rep(10,i=>dot(18+i*27,6+j*27,9,[a,b,w,b,b][(i+j)%5])))+poly('M474 246L338 33H617L537 246Z','url(#beam)')+rect(408,218,178,78,w,13)+dot(528,256,43,d)+dot(528,256,31,b)+dot(520,249,16,a)+rep(5,i=>rect(424+i*9,239,4,35,n))],
'slide-size':[d,rect(80,45,480,270,n,0)+rect(140,45,360,270,b,0)+dot(320,180,96,w)+dot(320,180,89,b)+line('M155 76V60H171M469 60H485V76M155 284V300H171M469 300H485V284',y,5)],
'imag':[b,rect(256,44,334,192,n)+rect(263,51,320,178,d)+g(425,146,1.58,person)+g(308,285,.63,person)+poly('M45 355L117 228L190 355H170L117 262L67 355Z',n)+rect(38,147,158,99,n)+poly('M185 167L242 144V242L185 217Z',n)+dot(61,168,6,y)+rect(68,123,93,15,n)],
'stage-lighting':[n,g(120,24,1.2,beam,-22)+g(520,24,1.2,beam,22)+g(320,7,.93,beam)+g(320,232,1.26,person)+rect(41,298,558,18,b)],
'uplighting':[d,rep(5,i=>g(72+124*i,302,1.08,beam,180))+rect(0,329,640,31,n)],
'color-temperature':[n,dot(210,180,135,y)+dot(430,180,135,a)+poly('M320 101A135 135 0 0 0 320 259A135 135 0 0 0 320 101',w)+g(202,174,1.4,lamp,-24)+g(438,174,1.4,lamp,24)],
'run-of-show':[d,rep(25,i=>rect(31+i*24,48,2,i%4?10:22,w))+rep(4,i=>rect(32,93+i*57,572,40,n)+rect(34+i*110,93+i*57,132+i*32,40,[a,b,l,w][i]))+line('M309 40V327',y,5)+poly('M294 32H324L309 53Z',y)],
'av-technician':[b,g(313,171,1.64,desk,-9)+line('M457 98C534 -18 664 135 578 218',n,17)+g(457,101,1,rect(-22,-32,44,76,w,14),32)+g(574,213,1,rect(-22,-32,44,76,w,14),42)],
'signal-flow':[d,line('M140 198H194V175H402V96H522M402 175V274H522',a,7)+dot(402,175,10,y)+g(109,149,.78,mic,-16)+g(286,175,.67,desk)+g(519,96,.76,screen)+g(522,260,.73,sp)],
'av-glossary':[l,rep(3,i=>g(111+140*i,47+12*i,1,rect(3,6,192,227,d)+rect(0,0,192,227,[w,b,n][i])+rect(14,15,64,8,y)+[g(64,86,.78,mic),g(78,122,.59,cone),g(95,119,.55,screen)][i],i*8-8))],
'what-is-av':[n,g(390,168,1.38,screen)+g(130,202,1.23,sp)+g(313,282,.69,desk)+g(537,232,.66,mic,38)]
}
for(const [slug,[bg,scene]] of Object.entries(scenes)){
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 640 360"><defs><linearGradient id="beam" x2="0" y2="1"><stop stop-color="#edfaff" stop-opacity=".94"/><stop offset="1" stop-color="#65ccff" stop-opacity=".02"/></linearGradient></defs>${rect(0,0,640,360,bg,0)}${scene}</svg>`
await sharp(Buffer.from(svg)).webp({quality:90}).toFile('public/'+slug+'-cover.webp')
}
for(const category of ['event-planning','lighting','production','audio','video','fundamentals']){
 await sharp('public/'+category+'.webp').resize(160,90).webp({quality:82}).toFile('public/'+category+'-thumb.webp')
}
