// A badge as a picture someone can keep or send: the badge, its level, and what it stands for. It is drawn here in the browser and goes nowhere until they save or share it.
const SIZE=1080
const color=n=>getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim()
// The badge on the page gets its colors from the stylesheet, so write them onto a copy.
function art(svg){
 const copy=svg.cloneNode(true),from=[svg,...svg.querySelectorAll('*')],to=[copy,...copy.querySelectorAll('*')]
 from.forEach((e,i)=>{const s=getComputedStyle(e);for(const k of ['fill','stroke','stop-color','stroke-width','stroke-linecap','stroke-linejoin','opacity','display'])to[i].style.setProperty(k,s.getPropertyValue(k));to[i].style.animation=to[i].style.transition='none'})
 copy.setAttribute('xmlns','http://www.w3.org/2000/svg');copy.setAttribute('width',1000);copy.setAttribute('height',1000);copy.style.margin=0
 if(copy.querySelector('.extra'))copy.setAttribute('viewBox','-7 -10 114 114')
 return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(copy))})
}
export async function draw(svg,{badge,level,can,name,lead='I practiced how to'}){
 const [pic]=await Promise.all([art(svg),document.fonts.load('700 60px Inter'),document.fonts.load('500 34px Inter')])
 const c=document.createElement('canvas');c.width=c.height=SIZE;const g=c.getContext('2d'),mid=SIZE/2
 const sky=g.createRadialGradient(mid,330,60,mid,330,760);sky.addColorStop(0,color('deep'));sky.addColorStop(1,color('night'));g.fillStyle=sky;g.fillRect(0,0,SIZE,SIZE)
 g.drawImage(pic,mid-220,64,440,440)
 g.textAlign='center'
 const line=(t,y,font,fill)=>{let n=+font.match(/(\d+)px/)[1];do g.font=font.replace(/\d+px/,n+'px')+' Inter,Arial,sans-serif';while(g.measureText(t).width>SIZE-120&&(n-=2)>18);g.fillStyle=fill;g.fillText(t,mid,y)}
 line(badge,590,'700 72px',color('white'))
 line(level+(name?' · Earned by '+name:''),644,'600 34px',color('beam'))
 line(lead,728,'500 30px',color('beam'))
 can.forEach((t,i)=>line(t,782+i*50,'500 34px',color('white')))
 line('understandav.com  ·  For learning and fun',1026,'500 26px',color('beam'))
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('No picture')),'image/png'))
}
// A phone opens its own share sheet, where Save Image is one of the choices. A computer downloads the file.
export async function save(svg,info){
 const blob=await draw(svg,info),file=new File([blob],info.badge.toLowerCase().replaceAll(' ','-')+'-badge.png',{type:'image/png'})
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return 'saved'
}
