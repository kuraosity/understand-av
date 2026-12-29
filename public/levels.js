// The rule book: ranks, badge levels, and what each one takes. Change a rule here, and the whole site follows.
// The numbers are fixed on purpose. A new guide gives people more to try, and never moves the goal.

// How many finished things each rank takes. Every finished guide, passed topic quiz, and finished learning path counts once. To add a rank, put it at the end and draw its emblem in rank-art.js.
export const RANKS=[[0,'First Day'],[2,'Stagehand'],[6,'Technician'],[12,'Operator'],[20,'Show Caller'],[32,'Crew Chief'],[48,'Technical Director']]
// Badge levels. The site shows the last one only to people who have the one before it. To add a level, put its name here, its rule below, and its colors in src/styles/brand.css.
export const LEVELS=['','Bronze','Silver','Gold','Platinum','Iridium']
export const TOP=LEVELS.length-1
// The last level opens this long after the one before it, and asks for one more perfect run. It shows that someone still knows it.
export const REST=7*864e5
// The score out of ten that passes a topic quiz
export const PASS=7
// A topic medal: how many guides from the topic each level takes, and the quiz score. A topic with fewer guides asks for all of them.
export const MEDAL=[[3,0],[5,PASS],[7,9],[7,10]]
// The ring: a piece for each guide up to the highest level, and one for the quiz
export const PIECES=MEDAL.at(-1)[0]+1
const met=(at,n,total,score)=>n>=Math.min(MEDAL[at][0],total)&&(score??0)>=MEDAL[at][1]
export const medalLevel=(n,total,score)=>{let l=0;while(l<MEDAL.length&&met(l,n,total,score))l++;return total?l:0}
export const medalPieces=(n,score)=>Math.min(n,PIECES-1)+((score??0)>=PASS?1:0)
export const medalHint=(n,total,score,level)=>{
 if(level>=MEDAL.length)return ''
 const [need,pass]=MEDAL[level],left=Math.max(0,Math.min(need,total)-n),quiz=(score??0)<pass
 return [left?left+(n?' more':'')+' guide'+(left===1?'':'s'):'',quiz?(pass>PASS||score!=null?(left?'a quiz score of ':'Score ')+pass+(left?'':' on the quiz'):(left?'the quiz':'Pass the quiz')):''].filter(Boolean).join(' and ')+' for '+LEVELS[level+1]
}
// A learning path: finish it, then run its show with no wrong turns, then beat the tough show, then beat that with no wrong turns.
export const pathLevel=s=>!s.done?0:!s.clean?1:!s.gold?2:!s.flawless?3:4
export const pathHint=(s,level)=>[s.n<s.steps.length?s.steps.length-s.n+(s.n?' more':'')+' step'+(s.steps.length-s.n===1?'':'s')+' for Bronze':'Final show for Bronze','No wrong turns for Silver','Tough show for Gold','Perfect tough show for Platinum'][level]||''

// The two levels above Gold get more than a color: a burst of rays behind the badge, and a glint in front.
const rays=(cy,n,from,to,fill)=>{let d='';for(let i=0;i<n;i++){const a=i/n*2*Math.PI-Math.PI/2,far=i%2?to*.94:to,h=2.14/n,at=(r,t)=>(50+r*Math.cos(t)).toFixed(1)+' '+(cy+r*Math.sin(t)).toFixed(1);d+='M'+at(from,a-h)+'L'+at(far,a)+'L'+at(from,a+h)+'Z'}return '<path d="'+d+'" fill="'+fill+'"/>'}
const glint=(x,y,r)=>'<path fill="#ffffff" d="M'+x+' '+(y-r)+'q'+r*.14+' '+r*.86+' '+r+' '+r+'q'+-r*.86+' '+r*.14+' '+-r+' '+r+'q'+-r*.14+' '+-r*.86+' '+-r+' '+-r+'q'+r*.86+' '+-r*.14+' '+r+' '+-r+'z"/>'
const sheen=(id,colors,lay)=>'<linearGradient id="'+id+'" '+lay+'>'+colors.map((c,i)=>'<stop offset="'+(i/(colors.length-1)).toFixed(2)+'" style="stop-color:'+c+'"/>').join('')+'</linearGradient>'
const SLANT='gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="92" y2="92"',RAINBOW=[1,2,3,4,5,6].map(n=>'var(--last-'+n+')')
export const extras=(level,medal,id)=>{
 if(level<4)return null
 const cy=medal?45:47,top=level===TOP,metal=id+'m',band=id+'b'
 return {style:'--metal:url(#'+metal+');--band:url(#'+band+')',
  back:'<g class="extra"><defs>'+(top?sheen(metal,RAINBOW,SLANT)+sheen(band,RAINBOW.map(c=>'color-mix(in srgb,'+c+',#ffffff 50%)'),''):sheen(metal,['#ffffff','var(--platinum-deep)','#ffffff','var(--platinum-low)'],SLANT)+sheen(band,['var(--platinum-deep)','var(--platinum)','var(--platinum-deep)'],''))+'</defs>'+rays(cy,top?40:32,40,top?55:53.5,'url(#'+metal+')')+'<circle cx="50" cy="'+cy+'" r="'+(top?47.5:46.6)+'" fill="#0a1a40"/></g>',
  front:'<g class="extra">'+(top?glint(80,13,8)+glint(18,24,4.5)+glint(88,58,3.4):glint(78,14,6))+'</g>'}
}
let made=0
// Puts a level on a badge that's on the page
export function dress(svg,level){
 if(svg.dataset.level===String(level)&&!!svg.querySelector('.extra')===level>3)return
 svg.dataset.level=level;svg.classList.toggle('lit',level>0);svg.querySelectorAll('.extra').forEach(x=>x.remove())
 const x=extras(level,svg.classList.contains('medal'),'lv'+(++made));for(const k of ['--metal','--band'])svg.style.removeProperty(k)
 if(!x)return
 svg.insertAdjacentHTML('afterbegin',x.back);svg.insertAdjacentHTML('beforeend',x.front)
 svg.style.cssText+=';'+x.style
}
export function paintMedal(svg,got,level){
 dress(svg,level)
 const ring=svg.querySelector('.got');svg.querySelector('.track').style.strokeDasharray='.8 .2';ring.style.strokeDasharray='.8 .2 '.repeat(got)+'0 '+PIECES;ring.style.display=got?'':'none'
}
