// Line Up the Projector: distance, center, height, and focus, in the order a crew does it.
import {game,steps} from './play-kit.js'
const STEP=[
 ['Set the distance','Slide it back until the picture fills the screen. Leave the blur for now, because focus comes last.','Distance from the screen',5,25,1,8,' ft'],
 ['Center it','One side is taller. Slide the projector to the middle of the screen.','Left to right',-6,6,.5,-5,''],
 ['Raise it','It’s tilted up, so the top is too wide. Lift it until it can point straight.','Height of the stand',1,5,.25,1.5,' ft'],
 ['Focus','Everything is in the right place. Now make the words sharp.','Focus ring',0,100,2,14,'']]
export function mount(host){
 const ui=game(host,{title:'Line Up the Projector',intro:'Too small, crooked, and fuzzy. Fix it in four moves, one at a time.',
  style:`.scene svg{display:block;width:100%;height:auto}.set{margin-top:14px;min-height:72px}`,
  html:'<div class="steps"></div><div class="board night"><div class="scene"></div></div><div class="set"><label><span></span><b></b><input type="range"></label></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,say}=ui,range=$('input');let at=0,v
 const L=275,T=54,W=400,H=225
 const paint=()=>{
  const k=v[0]/15,side=v[1]/6,tilt=(3-v[2])/2,blur=Math.abs(v[3]-62)/(at<3?15:7),w=W*k/2,h=H*k/2,X=L+W/2+(at<2?side*46:0),Y=T+H/2-tilt*26
  const edge=(sx,sy)=>[X+sx*w*(1-sy*tilt*.2)*(1-Math.abs(side)*.04),Y+sy*h*(1-sx*side*.2)]
  const [a,b,c,d]=[edge(-1,-1),edge(1,-1),edge(1,1),edge(-1,1)]
  const at2=(u,t)=>{const m=(p,q,z)=>p+(q-p)*z,x1=m(a[0],b[0],u),y1=m(a[1],b[1],u),x2=m(d[0],c[0],u),y2=m(d[1],c[1],u);return m(x1,x2,t).toFixed(1)+' '+m(y1,y2,t).toFixed(1)}
  const box=(u,t,p,q,f)=>'<path d="M'+at2(u,t)+'L'+at2(p,t)+'L'+at2(p,q)+'L'+at2(u,q)+'Z" fill="'+f+'"/>'
  const px=475+v[1]*52,size=.62+v[0]/42,py=452-(v[2]-1)*13
  $('.scene').dataset.k=k.toFixed(2)
  $('.scene').innerHTML='<svg viewBox="0 0 950 500" role="img" aria-label="'+['The picture is '+(k<.94?'smaller than':k>1.06?'bigger than':'the same size as')+' the screen.','The picture is '+(Math.abs(v[1])<=.5?'even on both sides.':'taller on the '+(v[1]<0?'right':'left')+' side.'),'The picture is '+(Math.abs(tilt)<=.13?'square.':tilt>0?'wider at the top.':'wider at the bottom.'),'The picture is '+(blur<.8?'sharp.':'fuzzy.')][Math.min(at,3)]+'"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="'+(blur*.55).toFixed(2)+'"/></filter></defs><rect width="950" height="500" fill="#0f1b36"/><rect y="398" width="950" height="102" fill="#0a1a40"/><path d="M'+(L+30)+' 290V412M'+(L+W-30)+' 290V412" stroke="#4a5a75" stroke-width="10" stroke-linecap="round"/><rect x="'+(L-8)+'" y="'+(T-8)+'" width="'+(W+16)+'" height="'+(H+16)+'" fill="#4a5a75"/><rect x="'+L+'" y="'+T+'" width="'+W+'" height="'+H+'" fill="#c2e0ff" opacity=".45"/>'+
   '<path d="M'+px+' '+(py-26*size)+'L'+a.join(' ')+'L'+b.join(' ')+'Z" fill="#7ccaff" opacity=".13"/><path d="M'+px+' '+(py-26*size)+'L'+d.join(' ')+'L'+c.join(' ')+'Z" fill="#7ccaff" opacity=".2"/>'+
   '<g filter="url(#f)">'+box(0,0,1,1,'#ffffff')+box(0,0,1,.24,'#0b5ae8')+box(.08,.08,.5,.16,'#ffffff')+box(.08,.36,.62,.43,'#4a5a75')+box(.08,.52,.7,.59,'#4a5a75')+box(.08,.68,.5,.75,'#4a5a75')+box(.76,.36,.92,.75,'#ffbe50')+'</g>'+
   '<path d="M'+px+' '+py+'V500" stroke="#4a5a75" stroke-width="14"/><g transform="translate('+px+' '+py+') scale('+size.toFixed(2)+')"><rect x="-70" y="-32" width="140" height="54" rx="12" fill="#c2e0ff"/><rect x="-54" y="-18" width="50" height="8" rx="4" fill="#7488a6"/><rect x="-54" y="-2" width="50" height="8" rx="4" fill="#7488a6"/><circle cx="38" cy="-6" r="8" fill="#0b5ae8"/><rect x="-22" y="-42" width="44" height="12" rx="5" fill="#7488a6"/></g></svg>'
  const [,,name,,,,,unit]=STEP[Math.min(at,3)],n=v[Math.min(at,3)];$('.set span').textContent=name;$('.set b').textContent=unit?n+unit:'';range.setAttribute('aria-valuetext',unit?n+' feet':at===1?(n?Math.abs(n)+' feet to the '+(n<0?'left':'right'):'centered'):blur<.8?'sharp':'fuzzy')
  steps($('.steps'),Array(at).fill('ok'),4)
 }
 const setup=(why='')=>{const [head,text,,min,max,step]=STEP[at];range.min=min;range.max=max;range.step=step;range.value=v[at];$('.set').hidden=false;paint();say(head,(why?why+' ':'')+text)}
 const go=(fix,why)=>{v[at]=fix;at++;if(at<4)return setup(why);$('.set').hidden=true;paint();say('Sharp',why);$('.next').hidden=false;ui.win('That’s a clean picture.','Distance, center, height, focus. Do them in that order, and you’ll only do them once.');$('.next').focus({preventScroll:true})}
 range.oninput=()=>{v[at]=+range.value;paint()}
 range.onchange=()=>{
  const n=+range.value,no=t=>say(STEP[at][0],t,true)
  if(at===0)return Math.abs(n-15)<=.5?go(15,'The screen is 10 feet wide, and this lens has a throw ratio of 1.5. That’s 15 feet.'):no(n<15?'Too close. The picture doesn’t fill the screen yet.':'Too far. The picture spills off the edges.')
  if(at===1)return Math.abs(n)<=.5?go(0,'Both sides match now.'):no(n<0?'Still too far left. The right side has farther to travel, so it grows.':'Too far right. Now the left side is growing.')
  if(at===2)return Math.abs(n-3)<=.25?go(3,'No tilt, no slant.'):no(n<3?'A bit higher. The top is still wider.':'Too high. Now it has to tilt down, and the bottom is wider.')
  return Math.abs(n-62)<=5?go(62,'You can read it from the back row.'):no('Still fuzzy. Turn it until the edges of the words are clean.')
 }
 const begin=()=>{at=0;v=[8,-5,1.5,14];$('.next').hidden=true;ui.unwin();setup()}
 $('.next').onclick=()=>{begin();range.focus({preventScroll:true})}
 begin()
}
