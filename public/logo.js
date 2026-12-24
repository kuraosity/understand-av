// The Understand AV logo. Its shape is written down here and nowhere else.
// To change it: edit this file, run "npm run logo", then build. LOGO.md lists every place it shows.
export const arcs=['M8.5 8v24.5a23.5 23.5 0 0 0 47 0V15','M20 20v12.5a12 12 0 0 0 24 0V25']
export const dot=[32,32.5,4.5],weight=7
export const blue='#1255a8',white='#ffffff'
// Two looks only: blue on a light page, or white on a blue tile. On the tile it shrinks to leave a margin.
export const inset=.8,corner=14
export const shape=color=>'<path d="'+arcs.join('')+'" fill="none" stroke="'+color+'" stroke-width="'+weight+'" stroke-linecap="round"/><circle cx="'+dot[0]+'" cy="'+dot[1]+'" r="'+dot[2]+'" fill="'+color+'"/>'
const svg=inner=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+inner+'</svg>'
export const mark=color=>svg(shape(color))
export const tile=(round=corner)=>svg('<rect width="64" height="64" rx="'+round+'" fill="'+blue+'"/><g transform="translate('+[1,1].map(()=>+(32-32*inset).toFixed(2)).join(' ')+') scale('+inset+')">'+shape(white)+'</g>')
// Draws it on a canvas, for signs and slides in the 3D rooms.
export function draw(g,x,y,size,ground=true){
 const k=size/64,z=ground?inset:1
 g.save();g.translate(x,y);g.scale(k,k)
 if(ground){g.fillStyle=blue;g.fillRect(0,0,64,64);g.translate(32-32*z,32-32*z);g.scale(z,z)}
 g.strokeStyle=g.fillStyle=white;g.lineWidth=weight;g.lineCap='round'
 for(const d of arcs)g.stroke(new Path2D(d))
 g.beginPath();g.arc(...dot,0,7);g.fill();g.restore()
}
// One line of the logo as a path to follow, for the raised version in the lighting room.
export function follow(d){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d)
 const length=p.getTotalLength(),at=t=>p.getPointAtLength(t)
 return {length,at(t){
  const c=Math.max(0,Math.min(length,t)),o=at(c),a=at(Math.max(0,c-.05)),b=at(Math.min(length,c+.05)),n=Math.hypot(b.x-a.x,b.y-a.y),dx=(b.x-a.x)/n,dy=(b.y-a.y)/n
  return {x:o.x+dx*(t-c),y:o.y+dy*(t-c),dx,dy}
 }}
}
