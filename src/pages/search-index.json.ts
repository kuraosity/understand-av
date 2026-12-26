import {workshops,questions} from '../lib/workshops'
import {posts} from '../lib/content'
import {topics} from '../lib/topics'
import {shelves} from '../lib/downloads'
import {terms} from '../lib/glossary'
import {words} from '../lib/words'
// Everything site search can find. Data is fetched only when visitors open search. No query goes to a server.
// k is the kind: guide, tool, file, term, or page. "also" holds words people may type that the page itself doesn't use.
const plain=(s:string)=>s.replace(/\]\([^)]+\)/g,']').replace(/<[^>]*>/g,' ').replace(/[\[\]*#|]+/g,' ').replace(/\s+/g,' ')
export function GET(){
 const pages:[string,string,string,string][]=[
  ['/articles/','All Guides','Every guide on the site, grouped by topic.','articles list browse library'],
  ['/tools/','AV Tools and Calculators','Every hands-on tool, 3D room, and calculator.','tool games game play interactive simulator calculator calculators 3d'],
  ['/quiz/','The AV Quiz','Ten quick questions on sound, video, and lighting.','test trivia questions game score'],
  ['/mini-golf/','AV Mini Golf','54 holes on three courses, free to play.','game games golf putt putt putting play fun minigolf 3d bear patch bay dry run white balance desert snow'],
  ['/gaff-roll/','Gaff Roll','Launch a runaway roll of tape and smash through a 3D load-in.','game games gaff gaffer tape roll rolling smash play fun arcade 3d load in'],
  ['/downloads/','Free AV Downloads','Templates and checklists you can type in and print.','download template templates pdf excel word spreadsheet printable form forms checklist file files free'],
  ['/contact/','Contact Us','Ask a question or report a problem.','email message help support question correction'],
  ['/about/','About Understand AV','Who publishes this site and why.','who author company kuraosity'],
  ...topics.map(t=>['/'+t.key+'/',t.label+' Guides',t.intro,t.search] as [string,string,string,string])]
 const records=[
  ...posts.map(p=>({k:'guide',href:p.href,title:p.title,desc:p.desc,label:p.label,also:words[p.slug],body:plain(p.body)})),
  ...posts.map(p=>({k:'tool',href:p.href+'#workshop',title:workshops[p.slug][0],desc:questions[p.slug],label:p.label,also:words[p.slug]})),
  ...shelves.flatMap(s=>s[2]).map(f=>({k:'file',href:'/'+f.file,title:f.title,desc:f.note,label:f.format,also:'download template free '+f.format+' '+words[f.slug]})),
  ...terms.map(t=>({k:'term',href:'/guides/av-glossary/#'+t.id,title:t.name,desc:t.text,label:t.team})),
  ...pages.map(([href,title,desc,also])=>({k:'page',href,title,desc,label:'Page',also}))]
 for(const p of posts)if(!words[p.slug])throw Error('Missing search words '+p.slug)
 return new Response(JSON.stringify(records),{headers:{'Content-Type':'application/json; charset=utf-8'}})
}
