// See how the numbers work: four drawings on the Tools page that change as you move the sliders.
// answer() gives the headline, what it means, the math, the drawing, and a description of the drawing.
import {S,D,B,M,W,P,K,Y,O,T,E,C,G,N,rect,dot,line,fill,word} from './play-art.js'
const say=(n,d=0)=>n.toLocaleString('en-US',{maximumFractionDigits:d})
const draw=k=>'<svg viewBox="0 0 800 300" aria-hidden="true">'+rect(0,0,800,300,N)+k+'</svg>'
const speaker=(x,y,c=K)=>rect(x-20,y-70,40,70,c,6,'stroke="'+E+'" stroke-width="3"')+dot(x,y-50,8,E)+dot(x,y-22,13,E)+dot(x,y-22,5,c)
export function answer(id,v){
 const n=k=>+v[k]
 if(id==='power-load'){
  const w=n('watts'),b=n('amps'),a=w/120,share=a/b,trip=share>1,near=share>.8,x=230,wide=500,to=Math.min(1.12,share)*wide/1.12,at=s=>x+s*wide/1.12
  return [trip?'The breaker trips':near?'It runs, but with no room to spare':w?'It fits, with room to spare':'Nothing is plugged in',
   say(a,1)+' amps on a '+b+'-amp breaker. '+(trip?'That’s its job: it cuts the power before the wires get too hot.':near?'Crews plan for 80%, because gear that runs for hours heats everything up.':'Each thing you add takes another share.'),
   say(w)+' watts ÷ 120 volts = '+say(a,1)+' amps',
   draw(rect(50,60,120,180,T,16)+rect(70,80,80,140,K,10)+(trip?rect(88,156,44,50,C,8)+word(110,132,'OFF',C,28):rect(88,94,44,50,G,8)+word(110,190,'ON',G,28))
    +line('M170 150H228',trip?T:Y,12)+rect(x,100,wide,100,K,14)+(to>1?rect(x,100,to,100,trip?C:near?O:M,14):'')
    +line('M'+at(.8)+' 84V216',Y,5,'stroke-dasharray="10 12"')+line('M'+at(1)+' 78V222',C,6)+word(at(.8)-44,252,'Plan for 80%',Y,24)+word(at(1)+30,68,'Trips here',C,24)
    +(share>.12?word(x+to/2,161,Math.round(share*100)+'%',near&&!trip?K:W,34):'')),
   'A circuit that is '+Math.round(share*100)+' percent full, with marks at 80 percent and 100 percent.']}
 if(id==='speaker-delay'){
  const d=n('dist'),t=n('temp'),speed=(331.3+.606*(t-32)*5/9)*3.28084,ms=d/speed*1000,x=170+d/300*540
  return ['Wait '+say(ms)+' milliseconds','The sound from the stage needs that long to reach the back speaker. If both play at once, people there hear every word twice. Warmer air carries sound a little faster.',
   say(d)+' feet ÷ '+say(speed)+' feet a second = '+say(ms,1)+' milliseconds',
   draw(rect(0,220,800,80,T)+rect(20,190,120,30,E,4)+rect(30,120,64,70,S,6)+speaker(118,190)
    +[1,2,3,4,5,6].map(i=>i/6).map(k=>{const X=140+(x-160)*k;return line('M'+X+' '+(150-34*k-18)+'Q'+(X+16+18*k)+' 150 '+X+' '+(150+34*k+18),B,6,'opacity="'+(1.05-.7*k).toFixed(2)+'"')}).join('')
    +line('M'+(x+22)+' 220V120',E,6)+speaker(x+22,130)+'<g transform="translate('+(x+60>780?x-50:x+44)+' 220)">'+rect(0,-48,8,34,Y,4)+rect(0,-22,32,8,Y,4)+line('M5 -16V0M28 -16V0',E,4)+'</g>'
    +line('M118 262H'+(x+22)+'M118 250V274M'+(x+22)+' 250V274',W,4)+rect((140+x)/2-64,244,128,36,T)+word((140+x)/2,272,say(d)+' feet',W,26)
    +word(400,46,'Leaves the stage now, arrives '+say(ms)+' ms later',P,28)),
   'A stage on the left and a second speaker '+say(d)+' feet away. The sound takes '+say(ms)+' milliseconds to get there.']}
 if(id==='projector-lens'){
  const d=n('dist'),w=n('wide'),r=d/w,k=Math.min(10.5,204/w),x0=690-d*k,h=w*k/2
  return ['A '+r.toFixed(1)+' to 1 lens',(r<1?'That’s a short-throw lens. The light spreads fast, so the projector can sit close.':r>3?'That’s a long-throw lens. The light stays narrow, so it can reach from the back of the room.':'That’s an ordinary lens. The projector sits a comfortable distance away.')+' Move the projector back with the same lens, and the picture grows.',
   say(d)+' feet away ÷ '+say(w)+' feet wide = '+r.toFixed(2),
   draw(fill('M'+x0+' 150L690 '+(150-h)+'V'+(150+h)+'Z','#7ccaff40')+line('M'+x0+' 150L690 '+(150-h)+'M'+x0+' 150L690 '+(150+h),B,4)+rect(690,150-h,14,2*h,W,3)
    +rect(x0-50,122,54,56,T,8)+dot(x0,150,12,Y)+word(745,160,say(w)+' ft',W,26)+line('M'+x0+' 270H690M'+x0+' 260V280M690 260V280',W,3)+rect((x0+690)/2-52,250,104,34,N)+word((x0+690)/2,278,say(d)+' ft',W,26)+word(126,44,'Seen from above',P,20)),
   'A projector '+say(d)+' feet from a screen '+say(w)+' feet wide, seen from above.']}
 const c=n('count'),lap=Math.round(1920*n('lap')/100),wide=c*1920-(c-1)*lap,k=Math.min(700/wide,.165),pw=1920*k,lw=lap*k,x0=400-wide*k/2,h=1080*k,y=165-h/2
 return [say(wide)+' pixels wide',c<2?'One projector has no seam. Add another to make the picture wider.':lap?'The gold bands are where two projectors overlap. They fade into each other, so you see one picture. A bigger overlap hides the seam better, but the picture gets narrower.':'With no overlap, there’s nothing to fade, so you’d see a line at every join.',
  c<2?'1 × 1,920 = 1,920':c+' × 1,920 − '+(c-1)+' × '+say(lap)+' = '+say(wide),
  draw(Array.from({length:c},(_,i)=>rect((x0+i*(pw-lw)).toFixed(1),y.toFixed(1),pw.toFixed(1),h.toFixed(1),i%2?M:S)).join('')+Array.from({length:c-1},(_,i)=>lap?rect((x0+(i+1)*(pw-lw)).toFixed(1),y.toFixed(1),lw.toFixed(1),h.toFixed(1),Y):line('M'+(x0+(i+1)*pw)+' '+y+'v'+h,W,5)).join('')
   +Array.from({length:c},(_,i)=>word((x0+i*(pw-lw)+pw/2).toFixed(1),178,i+1,W,38)).join('')+line('M'+x0+' '+(y-24)+'H'+(x0+wide*k)+'M'+x0+' '+(y-34)+'v20M'+(x0+wide*k)+' '+(y-34)+'v20',W,4)+word(400,Math.max(30,y-42),say(wide)+' pixels',W,28)),
  c+(c>1?' projectors side by side':' projector')+', making a picture '+say(wide)+' pixels wide.']
}
if(typeof document!=='undefined')for(const f of document.querySelectorAll('[data-calc]')){
 const put=q=>f.querySelector(q)
 const run=()=>{const v=Object.fromEntries(new FormData(f)),[big,why,math,pic,alt]=answer(f.dataset.calc,v);put('.calc-pic').innerHTML=pic;put('.calc-pic').setAttribute('aria-label',alt);put('strong').textContent=big;put('.why').textContent=why;put('.math').textContent=math
  for(const i of f.querySelectorAll('input')){const b=i.parentNode.querySelector('b');b.textContent=say(+i.value)+b.dataset.unit;i.setAttribute('aria-valuetext',b.textContent)}}
 f.addEventListener('input',run);f.addEventListener('submit',e=>e.preventDefault())
 // The browser may bring back old settings after a visit to another page.
 run()
}
