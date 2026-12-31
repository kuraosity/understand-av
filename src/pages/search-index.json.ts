import {careers} from '../lib/careers'
import {workshops,questions} from '../lib/workshops'
import {posts} from '../lib/content'
import {topics} from '../lib/topics'
import {shelves} from '../lib/downloads'
import {terms} from '../lib/glossary'
import {words} from '../lib/words'
import {paths} from '../lib/paths'
import {polls} from '../lib/polls'
// Everything site search can find. Data is fetched only when visitors open search. No query goes to a server.
// k is the kind: guide, tool, file, term, or page. "also" holds words people may type that the page itself doesn't use.
const plain=(s:string)=>s.replace(/\]\([^)]+\)/g,']').replace(/<[^>]*>/g,' ').replace(/[\[\]*#|]+/g,' ').replace(/\s+/g,' ')
export function GET(){
 const pages:[string,string,string,string][]=[
  ['/articles/','All Guides','Every guide on the site, grouped by topic.','articles list browse library'],
  ['/tools/','AV Tools and Calculators','Every hands-on tool, 3D room, and calculator.','tool games game play interactive simulator calculator calculators 3d watts amps breaker speaker delay milliseconds throw ratio lens blend overlap pixels'],
  ['/learn/','Learning Paths','Pick a goal and learn it step by step.','learn learning path paths course courses class classes training lesson lessons beginner start study teach badge'],
  ['/start/','Find Your Starting Point','Three quick questions, then a path and guides that fit you.','start begin beginner new here goal goals questions questionnaire survey recommend suggestion where which path help me choose'],
  ...paths.map(p=>['/learn/'+p.slug+'/',p.title,p.steps.length+' quick games, then a show of your own.','learn learning path course training lesson beginner badge '+(p.slug==='light-a-stage'?'lights lighting theater theatre school talent show spotlight designer operator':p.slug==='run-the-screens'?'video screens slides powerpoint projector switcher no signal presentation meeting operator':p.slug==='plan-an-event'?'planner planning conference meeting organizer coordinator venue quote rfp checklist breakout':p.slug==='stream-an-event'?'live stream streaming livestream webcast broadcast camera church youtube virtual hybrid recording':p.slug==='run-sound'?'sound audio volunteer church wedding dj engineer mixer':'crew stagehand technician job career roadie become first gig')] as [string,string,string,string]),
  ['/quiz/','The AV Quiz','Ten quick questions on sound, video, and lighting.','test trivia questions game score'],
  ['/polls/','Polls','Vote, then see what everyone else said.','poll polls vote voting votes survey opinion question questions results favorite fun bear '+polls.map(p=>p.q+' '+p.answers.join(' ')).join(' ')],
  ['/games/','Games','Mini Golf, Gaff Roll, Rug Roll, Truck Pack, Room Flip, and quick AV games.','game games play fun arcade free browser break'],
  ['/mini-golf/','AV Mini Golf','72 holes on four courses, free to play.','game games golf putt putt putting play fun minigolf 3d bear patch bay dry run white balance wavelength desert snow island'],
  ['/gaff-roll/','Gaff Roll','Launch a runaway roll of tape and smash through a 3D load-in.','game games gaff gaffer tape roll rolling smash play fun arcade 3d load in'],
  ['/truck-pack/','Truck Pack','Pack it, drive it, and sling it on stage. Twelve levels.','game games truck pack packing blocks drive driving load in slingshot play fun arcade bear'],
  ['/room-flip/','Room Flip','Flip every room before your rivals do. 60 levels.','game games room flip strategy conquer takeover crew venue play fun 3d eyes'],
  ['/rug-roll/','Rug Roll','Roll up a tiny town before your rivals do. Five modes.','game games rug roll rolling carpet play fun arcade 3d eyes io 2v2 4v4'],
  ['/downloads/','Free AV Downloads','Templates and checklists you can type in and print.','download template templates pdf excel word spreadsheet printable form forms checklist file files free'],
  ['/badges/','Badge Case','Every badge, what it means, and how to earn it.','badge badges medal medals rank ranks trophy trophies trophy case award awards bronze silver gold platinum achievement achievements level levels tier tiers earn'],
  ['/profile/','My Profile','Your saved guides, finished guides, scores, and games.','account login sign in saved save read later bookmark bookmarks progress finished member'],
  ['/contact/','Contact Us','Ask a question or report a problem.','email message help support question correction'],
  ['/image-use/','Using Our Pictures','What you can do with our drawings and 3D pictures, and how to ask.','image images picture pictures license permission copyright use reuse illustration'],
  ['/credits/','Credits','The fonts and software we use, and their licenses.','credit license licenses copyright open source font fonts attribution'],
  ['/careers/','Careers in AV','Jobs, first steps, training, and meeting people.','career careers job jobs work hire hiring employment start in av'],
  ...careers.map(c=>['/careers/'+c.slug+'/',c.title,c.card,'career careers job jobs work pay salary training certificate cts network networking volunteer apprentice freelance resume'] as [string,string,string,string]),
  ['/about/','About Understand AV','Who publishes this site and why.','who author company'],
  ...topics.map(t=>['/'+t.key+'/',t.label.replace('Concerts','Concert')+' Guides',t.intro,t.search] as [string,string,string,string])]
 const records=[
  ...posts.map(p=>({k:'guide',href:p.href,title:p.title,desc:p.desc,label:p.label,also:words[p.slug],body:plain(p.body)})),
  ...posts.map(p=>({k:'tool',href:p.href+'#workshop',title:workshops[p.slug][0],desc:questions[p.slug],label:p.label,also:words[p.slug]})),
  ...shelves.flatMap(s=>s[2]).map(f=>({k:'file',href:'/'+f.file,title:f.title,desc:f.note,label:f.format,also:'download template free '+f.format+' '+words[f.slug]})),
  ...terms.map(t=>({k:'term',href:'/guides/av-glossary/#'+t.id,title:t.name,desc:t.text,label:t.team})),
  ...pages.map(([href,title,desc,also])=>({k:'page',href,title,desc,label:'Page',also}))]
 for(const p of posts)if(!words[p.slug])throw Error('Missing search words '+p.slug)
 return new Response(JSON.stringify(records),{headers:{'Content-Type':'application/json; charset=utf-8'}})
}
