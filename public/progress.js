// What someone has finished and earned. Every page asks this file, so the header, the guides, and the Badge Case always agree.
// A guide is finished when its tool is solved, on the guide or as a step on a learning path. Nobody can mark one by hand.
import {mine} from './start-plan.js'
import {LEVELS,PASS,RANKS,REST,TOP,medalHint,medalLevel,pathHint,pathLevel} from './levels.js'
const CREW='uav.crew.v1',LEARN='uav.learn.v1',QUIZ='uav.quiz.v1',GUIDES='uav.guides.v1',BADGES='uav.badges.v1'
const read=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:{}}catch{return {}}}
const names=(k,ok)=>{const v=read(k);return Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&ok.test(x)))]:[]}
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const tell=(name,detail)=>dispatchEvent(detail?new CustomEvent(name,{detail}):new Event(name))

// Finished guides, oldest first. Earlier versions of the site had a Mark as Finished button, and those guides still count.
export const finished=()=>new Set([...Object.entries(read(GUIDES)).filter(([,x])=>x?.d>0).sort((a,b)=>a[1].d-b[1].d).map(([k])=>k),...solved()])
const solved=()=>[...crew.list(),...learn.list().map(x=>x.split('/')).filter(([,s])=>!/^(final|clean|gold|flawless)$/.test(s)).map(([,s])=>s)]
// Adds something, and says so when it also finishes a guide. A finished guide leaves the Read Later list.
function finish(slug,add){
 const was=finished().has(slug);add();if(was||!finished().has(slug))return
 const g=read(GUIDES);if(g[slug]?.s>0){g[slug].s=-Date.now();write(GUIDES,g)}
 tell('uav-done','guide/'+slug)
}

// Solved tools
export const crew={
 list:()=>names(CREW,/^[a-z0-9-]{1,60}$/),
 add(slug){const v=this.list();if(v.includes(slug))return false;finish(slug,()=>{write(CREW,[...v,slug]);tell('uav-done','tool/'+slug)});tell('uav-progress');return true}
}
// Learning path steps and final challenges, such as "run-sound/feedback" and "run-sound/final". "clean" is a final show with no wrong turns, "gold" is the tough show, and "flawless" is the tough show with no wrong turns.
export const learn={
 list:()=>names(LEARN,/^[a-z0-9-]{1,40}\/[a-z0-9-]{1,60}$/),
 has(id){return this.list().includes(id)},
 add(id){const v=this.list();if(v.includes(id))return;finish(id.split('/')[1],()=>{write(LEARN,[...v,id]);tell('uav-done','step/'+id)});tell('uav-progress')}
}
export const score=topic=>{const n=read(QUIZ)[topic];return Number.isInteger(n)?n:null}

// Badges already won, with their level and the day. A badge or rank never goes down, even when the site grows or a rule changes.
const won=()=>{const v=read(BADGES);return Object.fromEntries(Object.entries(v).filter(([,x])=>Array.isArray(x)&&x[0]>0))}
export const wonOn=id=>won()[id]?.[1]||0
const best=(id,now)=>Math.max(now,Math.min(won()[id]?.[0]||0,id==='rank'?RANKS.length-1:LEVELS.length-1))

// The last level. It opens a while after the one before it, and crown() gives it for one more perfect run.
const news=[],day=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'})
function last(id,level,how){
 if(level!==TOP-1)return {}
 const w=won()[id],at=w?.[0]===level&&w[1]?w[1]+REST:0
 return at&&Date.now()>=at?{open:true,hint:LEVELS[TOP]+' is open. '+how}:{wait:true,hint:LEVELS[TOP]+' opens '+(at?day(at):'in a week')}
}
export function crown(id){
 const v=won();if(!last(id,v[id]?.[0]).open)return false
 v[id]=[TOP,Date.now()];if(!write(BADGES,v))return false
 news.push(id);tell('uav-progress');return true
}

// One learning path at a glance
export function standing(p){
 const v=new Set(learn.list()),at=s=>v.has(p.slug+'/'+s),steps=p.steps.map(at),n=steps.filter(Boolean).length,s={steps,n,final:at('final'),clean:at('clean'),gold:at('gold'),flawless:at('flawless')}
 s.done=s.final&&n===steps.length;s.started=n>0||s.final;s.level=best('path/'+p.slug,pathLevel(s));s.earned=s.level>0;s.hint=pathHint(s,s.level);return Object.assign(s,last('path/'+p.slug,s.level,'Play the encore'))
}
// One topic medal at a glance
export function medal(t){
 const done=finished(),n=t.guides.filter(s=>done.has(s)).length,q=score(t.key),level=best('medal/'+t.key,medalLevel(n,t.guides.length,q))
 return {n,total:t.guides.length,score:q,level,hint:medalHint(n,t.guides.length,q,level),...last('medal/'+t.key,level,'Score another 10')}
}
const count=()=>finished().size+Object.entries(read(QUIZ)).filter(([k,n])=>k!=='all'&&n>=PASS).length+learn.list().filter(x=>x.endsWith('/final')).length
export function career(){
 const n=count(),at=best('rank',RANKS.findLastIndex(r=>n>=r[0])),next=RANKS[at+1]
 return {n,at,name:RANKS[at][1],next:next&&next[1],into:Math.max(0,n-RANKS[at][0]),need:next?next[0]-RANKS[at][0]:0,left:next?next[0]-n:0}
}

// Every topic and path, from the same lists the pages are built from
let info
export const lists=()=>info||=fetch('/me.json').then(r=>r.ok?r.json():Promise.reject(Error(r.status))).catch(e=>{info=null;throw e})
// Under the first rules, each solved tool, finished guide, quiz, and step counted toward a rank, and Silver took every guide. Those badges stay.
function before({topics,paths}){
 const old={},g=read(GUIDES),q=read(QUIZ),steps=learn.list().filter(x=>!/\/(clean|gold|flawless)$/.test(x)),d=s=>g[s]?.d>0
 const n=steps.length+crew.list().filter(s=>!steps.some(x=>x.endsWith('/'+s))).length+Object.keys(g).filter(d).length+topics.filter(t=>Number.isInteger(q[t.key])).length
 old.rank=[0,4,10,18,27,38,60].findLastIndex(x=>n>=x)
 for(const t of topics){const k=t.guides.filter(d).length;old['medal/'+t.key]=k<3?0:k<t.guides.length||!Number.isInteger(q[t.key])?1:q[t.key]<9?2:3}
 for(const p of paths)old['path/'+p.slug]=pathLevel(standing(p))
 return old
}
// Writes down anything new, and returns it. Pages call this after a win, and whenever they show badges.
export async function settle(){
 const all=await lists(),had=won(),first=localStorage.getItem(BADGES)===null,old=first?before(all):{},now={rank:career().at},fresh=[]
 for(const t of all.topics)now['medal/'+t.key]=medal(t).level
 for(const p of all.paths)now['path/'+p.slug]=standing(p).level
 for(const id in now){const l=Math.max(now[id],old[id]||0);if(l>(had[id]?.[0]||0)){had[id]=[l,(old[id]||0)<l?Date.now():0];fresh.push(id)}}
 if(fresh.length)write(BADGES,had)
 return [...news.splice(0),...fresh]
}
// The four numbers on My Profile and in the profile panel
export function totals({topics,paths}){
 const m=topics.map(medal),p=paths.map(standing)
 return {guides:[m.reduce((n,x)=>n+x.n,0),m.reduce((n,x)=>n+x.total,0)],quizzes:[m.filter(x=>x.score>=PASS).length,m.length],paths:[p.filter(x=>x.earned).length,p.length],badges:[[...m,...p].filter(x=>x.level).length,m.length+p.length]}
}
// The badge that takes the least to reach next, and where to go for it. Someone partway to a badge hears about that one first.
export function closest({topics,paths}){
 const done=finished(),all=[
  ...topics.map(t=>{const x=medal(t),open=t.guides.find(s=>!done.has(s)),guide=/guide/.test(x.hint);return {id:'medal/'+t.key,name:t.label+' badge',x,left:+(x.hint.match(/^\d+/)||[1])[0]+(/ and /.test(x.hint)?1:0),begun:x.n>0||x.score>=PASS,href:guide&&open?'/guides/'+open+'/#workshop':'/quiz/?topic='+t.key,guide:guide&&open}}),
  ...paths.map(p=>{const x=standing(p),i=x.steps.indexOf(false);return {id:'path/'+p.slug,name:p.badge+' badge',x,left:x.level?2:p.steps.length-x.n+1,begun:x.started,href:'/learn/'+p.slug+'/#'+(i<0?'final':'step-'+(i+1))}})
 ].filter(b=>b.x.hint&&!b.x.wait)
 // Before that, the badge on the path from their starting point
 const first='path/'+mine.plan()?.path
 return all.sort((a,b)=>b.begun-a.begun||!b.begun&&(b.id===first)-(a.id===first)||a.left-b.left||a.x.level-b.x.level)[0]||null
}
// Start Over on My Profile. Read Later, the picture and name, and the games stay.
export function clear(){
 const g=read(GUIDES),now=Date.now();for(const s in g)if(g[s].d>0)g[s].d=-now
 try{for(const k of [CREW,LEARN,QUIZ,BADGES])localStorage.removeItem(k);if(Object.keys(g).length)localStorage.setItem(GUIDES,JSON.stringify(g))}catch{}
 tell('uav-progress')
}
