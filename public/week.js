// This week's challenge. The date picks it, so it changes every Monday by itself. Nothing is saved or sent.
const card=document.querySelector('.hp-week'),list=JSON.parse(document.querySelector('#week-data').textContent),MONDAY=Date.UTC(2026,11,28)
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{}}
export const week=(d=new Date())=>{const n=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-MONDAY)/6048e5);return (n%list.length+list.length)%list.length}
function show(){
 const [id,title,task]=list[week()],topic=id.startsWith('quiz:')&&id.slice(5),done=topic?read('uav.quiz.v1')?.[topic]>=8:[].concat(read('uav.crew.v1')||[]).includes(id)
 const pic=topic?'/'+topic+'-thumb.webp':'/tool-'+id+'.webp',img=card.querySelector('img')
 card.href=topic?'/quiz/?topic='+topic:'/guides/'+id+'/#workshop';if(img.getAttribute('src')!==pic)img.src=pic
 card.querySelector('h3').textContent=title;card.querySelector('p').textContent=task
 card.classList.toggle('done',done);card.querySelector('small').textContent=done?'This week’s challenge: solved':'This week’s challenge'
}
show();addEventListener('pageshow',show);document.addEventListener('visibilitychange',()=>{if(!document.hidden)show()})
