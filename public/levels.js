// The rule book: ranks, badge levels, and what each one takes. Change a rule here, and the whole site follows.
// The numbers are fixed on purpose. A new guide gives people more to try, and never moves the goal.

// How many finished things each rank takes. Every finished guide, passed topic quiz, and finished learning path counts once. To add a rank, put it at the end and draw its emblem in rank-art.js.
export const RANKS=[[0,'First Day'],[2,'Stagehand'],[6,'Technician'],[12,'Operator'],[20,'Show Caller'],[32,'Crew Chief'],[48,'Technical Director']]
// Badge levels. To add one above Gold, put its name here, its rule below, and its two colors in src/styles/brand.css.
export const LEVELS=['','Bronze','Silver','Gold']
// The score out of ten that passes a topic quiz
export const PASS=7
// A topic medal: how many guides from the topic each level takes, and the quiz score. A topic with fewer guides asks for all of them.
export const MEDAL=[[3,0],[5,PASS],[7,9]]
// The medal's ring: a piece for each guide up to Gold, and one for the quiz
export const PIECES=MEDAL.at(-1)[0]+1
const met=(at,n,total,score)=>n>=Math.min(MEDAL[at][0],total)&&(score??0)>=MEDAL[at][1]
export const medalLevel=(n,total,score)=>{let l=0;while(l<MEDAL.length&&met(l,n,total,score))l++;return total?l:0}
export const medalPieces=(n,score)=>Math.min(n,PIECES-1)+((score??0)>=PASS?1:0)
export const medalHint=(n,total,score,level)=>{
 if(level>=MEDAL.length)return ''
 const [need,pass]=MEDAL[level],left=Math.max(0,Math.min(need,total)-n),quiz=(score??0)<pass
 return [left?left+(n?' more':'')+' guide'+(left===1?'':'s'):'',quiz?(pass>PASS||score!=null?(left?'a quiz score of ':'Score ')+pass+(left?'':' on the quiz'):(left?'the quiz':'Pass the quiz')):''].filter(Boolean).join(' and ')+' for '+LEVELS[level+1]
}
// A learning path: finish it, then run its show with no wrong turns, then beat the tough show.
export const pathLevel=s=>!s.done?0:!s.clean?1:!s.gold?2:3
export const pathHint=(s,level)=>[s.n<s.steps.length?s.steps.length-s.n+(s.n?' more':'')+' step'+(s.steps.length-s.n===1?'':'s')+' for Bronze':'Final show for Bronze','No wrong turns for Silver','Tough show for Gold',''][level]
export function paintMedal(svg,got,level){
 svg.dataset.level=level;svg.classList.toggle('lit',level>0)
 const ring=svg.querySelector('.got');svg.querySelector('.track').style.strokeDasharray='.8 .2';ring.style.strokeDasharray='.8 .2 '.repeat(got)+'0 '+PIECES;ring.style.display=got?'':'none'
}
