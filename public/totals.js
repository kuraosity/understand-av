// The four numbers on My Profile and in the profile panel.
import {keep} from './keep.js'
import {crew,TOTAL} from './play-kit.js'
import {standing} from './learn.js'
import {medalLevel,pathLevel} from './levels.js'
export function totals({topics,paths}){
 let best={};try{best=JSON.parse(localStorage.getItem('uav.quiz.v1'))||{}}catch{}
 const done=new Set(keep.list('d')),read=t=>t.guides.filter(s=>done.has(s)).length,scores=Object.values(best).filter(Number.isInteger)
 return {guides:topics.reduce((n,t)=>n+read(t),0),allGuides:topics.reduce((n,t)=>n+t.guides.length,0),tools:crew.list().length,allTools:TOTAL,
  badges:topics.filter(t=>medalLevel(read(t),t.guides.length,best[t.key])).length+paths.filter(p=>pathLevel(standing(p))).length,allBadges:topics.length+paths.length,quiz:Math.max(0,...scores),tried:scores.length>0}
}
