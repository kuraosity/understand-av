// Draws the connector pictures in the cable guide and its game: node art/plugs.mjs
// Each picture shows the plug from the side and its face, as you'd see it looking straight at the end.
import fs from 'node:fs'
const K='#0f1b36',S='#0b5ae8',D='#0843b3',M='#3f9dff',P='#c2e0ff',G='#7488a6',L='#dae5f3',W='#ffffff',Y='#ffbe50',T='#4a5a75'
const r=(x,y,w,h,c,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`,o=(x,y,q,c)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/>`,f=(d,c)=>`<path d="${d}" fill="${c}"/>`
const lead=(c=K)=>r(0,93,58,14,c)
const face=k=>o(248,100,62,W)+k
const pins=(n,q,s=6,c=Y)=>n.map(a=>o(+(248+q*Math.cos(a*Math.PI/180)).toFixed(1),+(100+q*Math.sin(a*Math.PI/180)).toFixed(1),s,c)).join('')
const barrel=c=>lead()+f('M44 88L74 80V120L44 112Z',K)+r(72,70,84,60,G,8)+r(72,70,84,18,L,8)+r(88,70,9,60,c)
const jack=(x,rings,s=1)=>lead()+f('M40 90L58 84V116L40 110Z',K)+r(56,100-26*s,58,52*s,K,7)+r(114,100-13*s,x,26*s,L)+r(114,100-13*s,x,8*s,W)+rings.map(i=>r(i,100-13*s,5,26*s,K)).join('')+f(`M${114+x} ${100-13*s}h6l${14*s} ${7*s}q${6*s} ${6*s} 0 ${12*s}l${-14*s} ${7*s}h-6z`,L)
const art={
 hdmi:lead()+r(50,70,68,60,K,9)+r(60,80,48,7,T,3)+f('M118 82H162V118H118Z',Y)+r(118,82,44,9,'#ffd27a')+face(f('M206 82H290V104L278 120H218L206 104Z',G)+f('M213 88H283V102L274 113H222L213 102Z',K)+r(226,97,44,7,Y,2)),
 'usb-c':lead()+r(50,76,70,48,K,10)+r(60,84,50,6,T,3)+r(120,86,38,28,L,8)+r(120,86,38,9,W,6)+face(r(208,86,80,28,G,14)+r(214,92,68,16,K,8)+r(226,97,44,6,Y,3)),
 displayport:lead()+r(50,68,68,64,K,9)+r(66,62,34,10,T,4)+f('M118 80H162V120H118Z',L)+r(118,80,44,10,W)+face(f('M206 80H290V120H220L206 108Z',G)+f('M213 87H283V113H224L213 104Z',K)+r(224,97,50,7,Y,2)),
 bnc:lead(S)+r(50,82,36,36,G,5)+r(84,66,50,68,L,7)+[72,84,96,108,120].map(y=>r(84,y,50,5,G)).join('')+r(134,76,24,48,G,4)+r(140,68,11,12,K,3)+face(o(248,100,44,L)+r(196,92,12,16,G,3)+r(288,92,12,16,G,3)+o(248,100,31,K)+o(248,100,12,W)+o(248,100,5,Y)),
 xlr:barrel(S)+face(o(248,100,46,G)+o(248,100,38,K)+pins([210,330,90],19,7)),
 'xlr5':barrel('#b4401f')+face(o(248,100,46,G)+o(248,100,38,K)+pins([330,30,90,150,210],22,5.5)),
 jack:jack(40,[132])+face(o(248,100,26,K)+o(248,100,14,L)+o(248,100,7,W)),
 trs:jack(40,[126,142])+face(o(248,100,26,K)+o(248,100,14,L)+o(248,100,7,W)),
 mini:jack(40,[128,142],.62)+face(o(248,100,17,K)+o(248,100,8,L)+o(248,100,4,W)),
 rca:lead(S)+r(50,76,58,48,'#ff5a50',8)+r(60,84,38,7,W,3)+r(108,80,26,40,L,3)+r(134,94,22,12,Y,5)+face(o(248,100,32,'#ff5a50')+o(248,100,24,L)+o(248,100,15,K)+o(248,100,6,Y)),
 speakon:lead()+f('M36 86L56 78V122L36 114Z',K)+r(54,66,46,68,S,8)+r(54,66,46,16,M,8)+r(100,74,58,52,K,6)+r(108,82,42,7,T,3)+r(116,62,24,12,P,4)+face(o(248,100,45,S)+o(248,100,34,K)+o(248,100,19,T)+o(248,100,9,K)+r(243,60,10,14,P,2)),
 ethernet:lead(S)+f('M44 84H70V116H44Z',S)+r(68,72,76,56,P,5)+[80,88,96,104,112].map(y=>r(118,y,26,4,Y)).join('')+f('M74 72L128 56L132 64L96 72Z',M)+face(r(206,72,84,60,P,5)+r(214,86,68,38,K,3)+[218,226,234,242,250,258,266,274].map(x=>r(x,86,4,17,Y)).join('')+r(234,64,28,12,M,3))
}
export const plugs=Object.keys(art)
for(const [k,v] of Object.entries(art))fs.writeFileSync(new URL('../public/plug-'+k+'.svg',import.meta.url),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" rx="16" fill="#f1f7ff"/>${v}</svg>\n`)
