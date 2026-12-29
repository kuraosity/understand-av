// Quick rounds for planning an event: count the mics, write the request, read two quotes, and check the room.
import {rounds} from './play-rounds.js'
const I='#0f1b36',S='#0b5ae8',D='#0843b3',B='#7ccaff',P='#c2e0ff',W='#ffffff',M='#f1f7ff',G='#7488a6',O='#ffbe50',K='#4a5a75',L='#dae5f3'
const r=(x,y,w,h,f,q=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+q+'" fill="'+f+'" '+k+'/>',c=(x,y,q,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+q+'" fill="'+f+'"/>',l=(d,s,w)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>',t=(x,y,s,f,m,a='start',w=700)=>'<text x="'+x+'" y="'+y+'" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="'+w+'" fill="'+f+'" text-anchor="'+a+'">'+m+'</text>'

// ---- The stage. Every spot where someone will talk is a chair, a lectern, or an aisle mark.
const chair=(x,y=226)=>r(x-24,y-62,48,44,S,9)+r(x-30,y-22,60,16,D,6)+l('M'+(x-22)+' '+(y-6)+'v24M'+(x+22)+' '+(y-6)+'v24',I,6)
const lectern=x=>r(x-9,168,18,70,D)+r(x-28,232,56,14,D,5)+'<path d="M'+(x-42)+' 144l84 16v17l-84-7z" fill="'+S+'"/>'
const tv=(x,k)=>r(x-78,44,156,96,I,8)+r(x-70,52,140,80,k==='call'?B:D,4)+(k==='call'?c(x,86,17,W)+'<path d="M'+(x-32)+' 132c2-20 14-28 32-28s30 8 32 28z" fill="'+W+'"/>':'<path d="M'+(x-14)+' 72l34 20-34 20z" fill="'+W+'"/>')
const aisle=x=>c(x,306,30,W)+t(x,318,34,S,'?','middle',800)
const desks=[0,1,2,3,4,5].map(i=>r(300+i*78,296,56,12,G,4)).join('')
// A mic pops up above each voice once they have answered.
const mic=(x,y)=>'<g class="pop"><circle cx="'+x+'" cy="'+y+'" r="24" fill="'+O+'"/><rect x="'+(x-7)+'" y="'+(y-15)+'" width="14" height="20" rx="7" fill="'+I+'"/>'+l('M'+(x-12)+' '+(y-3)+'c0 16 24 16 24 0M'+x+' '+(y+9)+'v6',I,3.5)+'</g>'
const spots={chair:[chair,126],lectern:[lectern,112],aisle:[aisle,252]}
const stage=(set,on)=>r(0,0,1000,360,P)+r(0,252,1000,108,B)+r(60,244,880,18,I,6)+set.map(([k,x])=>k==='call'||k==='clip'?tv(x,k):k==='desks'?desks:spots[k][0](x)).join('')+(on?set.filter(([k])=>spots[k]).map(([k,x])=>mic(x,k==='aisle'?250:spots[k][1])).join(''):'')

// ---- Two quotes side by side. A line can carry a small note in place of the detail.
const sheet=(x,name,lines)=>r(x,16,440,318,W,16)+'<path d="M'+x+' 72V32a16 16 0 0 1 16-16h408a16 16 0 0 1 16 16v40z" fill="'+S+'"/>'+t(x+28,54,27,W,'Company '+name)+lines.map(([a,b],i)=>{const y=118+i*52;return (a?r(x+28,y-21,26,26,b==='no'?W:S,6,b==='no'?'stroke="'+G+'" stroke-width="3"':'')+(b==='no'?'':l('M'+(x+34)+' '+(y-8)+'l5 6 9-11',W,3.5))+t(x+70,y,24,I,a,'start',600):'')+(i<3?r(x+28,y+16,384,2,L):'')}).join('')
const quotes=(a,b)=>r(0,0,1000,350,P)+sheet(40,'A',a)+sheet(520,'B',b)

const BIG='.picks button{font-size:20px}'
const board=h=>'<svg class="art" viewBox="0 0 1000 '+h+'" role="img"></svg>',artCss='.board.card{padding:0}.board .ask{padding:20px 20px 20px}.art{display:block;width:100%;height:auto}.pop{animation:pop .45s cubic-bezier(.2,1.8,.4,1) both;transform-box:fill-box;transform-origin:center}@keyframes pop{from{scale:0}}@media(max-width:600px){.board .ask{padding:16px 14px}}'
const SETS={
 'conference-av':{title:'Count the Mics',intro:'Everyone who talks to the room gets their own. Leave out the spares.',win:'Every voice will be heard.',plain:true,scene:board(360),style:artCss+BIG,
  draw:({$},x,on)=>{const s=$('.art');s.innerHTML=stage(x[4],on);s.setAttribute('aria-label',x[5])},rounds:[
  ['Four guests and a host. How many mics?','5',['1','4'],'The host talks too. People often forget to count them.',[['chair',220],['chair',350],['chair',480],['chair',610],['lectern',800]],'A stage with four chairs and a lectern'],
  ['Same panel, but now the crowd can ask questions.','6',['5','8'],'One more for the aisle. Someone carries it from person to person.',[['chair',180],['chair',300],['chair',420],['chair',540],['lectern',720],['aisle',880]],'A stage with four chairs, a lectern, and a spot for questions in the aisle'],
  ['The host interviews a guest on a video call. How many on stage?','1',['2','3'],'The guest has a mic at home. The room only needs one for the host.',[['call',640],['lectern',340]],'A stage with a lectern and a guest on a big screen'],
  ['Two hosts, and a video with sound.','2',['3','1'],'The video plugs straight into the mixer, so it doesn’t need a mic.',[['chair',240],['chair',400],['clip',700]],'A stage with two chairs and a video on the screen'],
  ['A workshop. One teacher, 100 people, and lots of questions.','2',['1','10'],'One for the teacher, and one that travels around the room.',[['lectern',200],['desks',0],['aisle',860]],'A lectern, rows of tables, and a spot for questions'],
  ['Three guests, one host, and no questions.','4',['3','5'],'Four voices, four mics.',[['chair',260],['chair',400],['chair',540],['lectern',760]],'A stage with three chairs and a lectern']]},
 'av-rfp':{title:'Say What You Mean',intro:'You wrote a vague line. Pick the one a company could plan from.',win:'Nobody has to guess now.',style:'.picks{grid-template-columns:1fr}.picks button{min-height:58px;text-align:left;font-weight:550;font-size:18px}.q{min-height:0}',rounds:[
  ['“We need good sound.”','“All 250 guests must hear one person talking.”',['“We need very good sound.”','“Please bring big speakers.”'],'Now they know how many people, and what for.'],
  ['“Get us a big screen.”','“The last row is 80 feet back and must read the slides.”',['“Get us the biggest screen you have.”','“The same screen as last year.”'],'Give the distance, and they can work out the size.'],
  ['“Bring some microphones.”','“Five people talk at once. Two of them walk around.”',['“Bring plenty of microphones.”','“Bring the good microphones.”'],'That tells them how many, and which kind.'],
  ['“We want tech support.”','“One technician stays in each room, from 8 to 5.”',['“Someone should be around.”','“Please support us well.”'],'Rooms and hours. No surprises on the day.'],
  ['“Please record it.”','“One video per talk, with slides and voice, by Friday.”',['“Please record everything.”','“Make it look nice.”'],'Say what you want to end up with, and when.'],
  ['“Setup is early.”','“You can get in at 7:00. Rehearsal is at 8:00.”',['“Setup is very early.”','“Come whenever you can.”'],'An hour might not be enough, so they’ll tell you now.'],
  ['“A guest is calling in.”','“At 11:15, a guest on video must see and hear the crowd.”',['“We’ll need a video call.”','“Bring a laptop for a call.”'],'Describe the moment, and they’ll bring what it needs.']]},
 'compare-av-quotes':{title:'Read the Small Print',intro:'Two companies, one event. Find what’s different.',win:'Now you’re comparing the same event.',scene:board(350),style:artCss,plain:true,
  draw:({$},x)=>{const s=$('.art');s.innerHTML=quotes(...x[4]);s.setAttribute('aria-label','Company A: '+x[4][0].filter(y=>y[0]).map(y=>y[0]).join(', ')+'. Company B: '+x[4][1].filter(y=>y[0]).map(y=>y[0]).join(', '))},rounds:[
  ['What did Company B leave out?','A rehearsal',['The screen','A technician'],'Ask B about it before you look at any totals.',[[['Four microphones'],['Screen and projector'],['One technician'],['Rehearsal, day before']],[['Four microphones'],['Screen and projector'],['One technician'],['']]]],
  ['Both list a technician. What do you ask Company B?','“From when to when?”',['“What’s their name?”','“Are they friendly?”'],'A covers the whole day. B might mean one hour.',[[['Technician, 8 to 5'],['Two screens'],['Five microphones'],['Setup and pack-up']],[['Technician'],['Two screens'],['Five microphones'],['Setup and pack-up']]]],
  ['Company B says internet isn’t included. A doesn’t mention it.','Ask A the same thing',['Assume A includes it','Cross B off the list'],'“Not mentioned” isn’t a yes.',[[['Live stream'],['Two cameras'],['One operator'],['']],[['Live stream'],['Two cameras'],['One operator'],['Internet not included','no']]]],
  ['What does Company A have that B doesn’t?','A spare microphone',['More speakers','A bigger screen'],'A small line that can save a show. Ask B if they carry one.',[[['Five microphones'],['One spare microphone'],['Two speakers'],['One screen']],[['Five microphones'],['Two speakers'],['One screen'],['']]]],
  ['Three rooms start at 10:00. Which plan needs a question?','Company A’s',['Company B’s','Neither one'],'Two people, three rooms. Who starts the third one?',[[['Three rooms'],['Two technicians'],['Three screens'],['Six microphones']],[['Three rooms'],['Three technicians'],['Three screens'],['Six microphones']]]],
  ['Both will record. What do you ask Company B?','“When do we get the video?”',['“Which camera is it?”','“Can we watch you film?”'],'A gives a date. B leaves you guessing.',[[['Record every talk'],['Slides and voice'],['Video by Friday'],['One operator']],[['Record every talk'],['Slides and voice'],['One operator'],['']]]]]},
 'conference-av-equipment-checklist':{title:'Ready, or Not Yet?',intro:'Doors open soon. Your crew is calling in. Can you check it off?',win:'Open the doors.',same:['Ready','Not yet'],plain:true,total:6,
  icons:['<svg viewBox="0 0 120 66" aria-hidden="true">'+c(60,33,26,S)+l('M48 34l9 9 16-18',W,6)+'</svg>','<svg viewBox="0 0 120 66" aria-hidden="true">'+c(60,33,26,O)+l('M60 20v14l9 7',I,6)+'</svg>'],
  style:'.picks.pics{grid-template-columns:1fr 1fr}.picks.pics button{font-size:19px}',rounds:[
  ['“The mic is on its stand, and the light is green.”',1,'The light says it’s on. Now go and listen from the last row.'],
  ['“I sat in the back row and heard every word.”',0,'Someone heard it from a guest’s seat. That counts.'],
  ['“The clicker has brand-new batteries.”',1,'Good start. Try it from the far end of the stage.'],
  ['“The video played on the big screen, with sound.”',0,'Picture and sound, in the right room. Check.'],
  ['“The captions are booked.”',1,'Booked isn’t working. See the words on the screen first.'],
  ['“The recorder’s red light is on.”',1,'It could be recording silence. Play the file back.'],
  ['“I read the smallest words from the far corner.”',0,'If that seat works, they all do.'],
  ['“I played the recording back and heard both mics.”',0,'That’s the only way to be sure.']]}
}
export const mount=(host,box,slug)=>rounds(host,()=>SETS[slug])
