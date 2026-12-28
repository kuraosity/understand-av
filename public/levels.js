// Badge levels. To add one above Gold later, put its name here, its rule below, and its two colors in src/styles/brand.css.
export const LEVELS=['','Bronze','Silver','Gold']
const more=(n,had)=>n+(had?' more':'')+' guide'+(n===1?'':'s')
// A learning path: finish it, then run its show with no wrong turns, then beat the tough show.
export const pathLevel=s=>!s.earned?0:!s.clean?1:!s.gold?2:3
export const pathHint=(s,level=pathLevel(s))=>[s.n<s.steps.length?(s.n?s.steps.length-s.n+' more step'+(s.steps.length-s.n===1?'':'s'):s.steps.length+' steps')+' for Bronze':'Final show for Bronze','No wrong turns for Silver','Tough show for Gold',''][level]
// A topic medal: three guides, then every guide and the quiz, then a quiz score of 9 or more.
export const FIRST=3
export const medalLevel=(n,total,score)=>n<total||!Number.isInteger(score)?(n<FIRST?0:1):score<9?2:3
export const medalHint=(n,total,score,level=medalLevel(n,total,score))=>[more(FIRST-n,n)+' for Bronze',n<total?more(total-n,n)+' for Silver':'Take the quiz for Silver','Score 9 on the quiz for Gold',''][level]
// One piece of the ring for each finished guide, and one for the quiz
export function paintMedal(svg,got,need,level){
 svg.dataset.level=level;svg.classList.toggle('lit',level>0)
 const ring=svg.querySelector('.got');svg.querySelector('.track').style.strokeDasharray='.8 .2';ring.style.strokeDasharray='.8 .2 '.repeat(got)+'0 '+need;ring.style.display=got?'':'none'
}
