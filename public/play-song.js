// Light the Song: choose a look for each part, then watch it run. Nothing flashes. Every change is a fade.
import {game,steps,calm} from './play-kit.js'
const S='#0b5ae8',B='#7ccaff',W='#ffffff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6',O='#f0509e'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>',dot=(x,y,r,f,k='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+k+'/>'
// name, how big it is out of 5, and the groups of lights it uses
const LOOKS=[['Almost dark',1,['dim']],['One color',2,['back']],['Just the singer',2,['spot','dim']],['Open up',4,['spot','back','fan']],['Everything',5,['spot','back','fan','floor','crowd']]]
const PARTS=[
 ['Intro','The band starts quietly. The singer hasn’t come in yet.',i=>i===2?'There’s nobody at the mic yet. That light has no one in it.':i>2?'That’s a big look for a quiet start. Leave yourself somewhere to go.':'','A little mystery. Good.'],
 ['Verse','She starts to sing. People want to see her face.',i=>i<2?'We can hear her, but we can’t see her.':i>2?'Too much, too soon. The chorus needs to feel bigger than this.':'','All eyes on her.'],
 ['Chorus','The whole band comes in, and the crowd sings along.',i=>i<3?'The music got bigger, and the lights didn’t.':i>3?'It looks amazing. But there’s one more chorus, and you’d have nothing left.':'','It opens up, and you still have something saved.'],
 ['Bridge','Everything drops away. One held note.',i=>i>2?'The band got quiet. Pull back, so the ending can hit.':'','Now it feels like something is coming.'],
 ['Last chorus','This is it. The biggest moment of the song.',i=>i<4?'This is what you were saving for. Go bigger.':'','There it is!']]
const beam=(x,a,c,w=1,o=.55)=>'<path transform="translate('+x+' 62) rotate('+a+')" d="M-6 0H6L'+(46*w)+' 430H'+(-46*w)+'Z" fill="url(#'+c+')" opacity="'+o+'"/>'
const grad=(id,c)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient>'
const art='<defs>'+grad('gb',B)+grad('gs',M())+grad('gp',O)+grad('gy',Y)+'<linearGradient id="gu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="'+O+'"/><stop offset="1" stop-color="'+O+'" stop-opacity="0"/></linearGradient>'+'</defs>'+rect(0,0,1000,500,'#0a1a40')
 +'<g data-g="back">'+[180,340,500,660,820].map(x=>beam(x,0,'gs',1.5,.8)).join('')+rect(60,330,880,90,S,0,'opacity=".35"')+'</g>'
 +'<g data-g="fan"><g class="sway">'+[[180,34],[180,14],[340,20],[340,-6],[660,-20],[660,6],[820,-34],[820,-14]].map(([x,a],i)=>beam(x,a,i%2?'gb':'gp',.7,.8)).join('')+'</g></g>'
 // the band's gear: drums, amps, and one microphone
 +rect(410,300,180,18,T,4)+dot(500,262,38,'#4a5a75')+dot(500,262,30,E)+[[448,238],[552,238]].map(([x,y])=>rect(x-20,y-14,40,30,E,6)).join('')+[[418,206],[582,206]].map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="32" ry="6" fill="'+Y+'"/>'+rect(x-2,y,4,96,E)).join('')+[[270,1],[700,1]].map(([x])=>rect(x,250,70,72,'#4a5a75',6)+rect(x+7,264,56,50,T,4)).join('')
 +'<g data-g="floor">'+[110,240,760,890].map((x,i)=>'<path transform="translate('+x+' 330) rotate('+[-12,-6,6,12][i]+')" d="M-8 0H8L44 -330H-44Z" fill="url(#gu)" opacity=".8"/>').join('')+'</g>'
 +rect(60,318,880,104,'#0f1b36')+rect(60,318,880,6,E)+rect(497,214,6,150,W)+rect(472,360,56,7,E,3)+dot(500,206,12,W)
 +'<g data-g="dim">'+rect(60,318,880,104,S,0,'opacity=".18"')+'</g><g data-g="spot"><path d="M494 62H506L570 372H430Z" fill="url(#gy)"/><ellipse cx="500" cy="368" rx="76" ry="13" fill="'+Y+'" opacity=".8"/></g>'
 +rect(60,44,880,12,E)+[180,340,500,660,820].map(x=>rect(x-13,50,26,22,T,5)).join('')
 +'<g data-g="crowd">'+rect(0,400,1000,100,Y,0,'opacity=".3"')+'</g>'
 +Array.from({length:26},(_,i)=>dot(20+i*39,462+(i%3)*9,23,'#0f1b36')).join('')+Array.from({length:27},(_,i)=>dot(i*39,496+(i%2)*6,25,'#02040b')).join('')
function M(){return '#3f9dff'}
export function mount(host){
 const ui=game(host,{title:'Light the Song',intro:'One song, five parts. Give each part a look, and save something for the end.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}[data-g]{opacity:0;transition:opacity .9s ease}${['dim','back','spot','fan','floor','crowd'].map(g=>'.g-'+g+' [data-g='+g+']').join(',')}{opacity:1}
.song{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:12px 0 0;padding:0;list-style:none}.song li{display:flex;flex-direction:column;justify-content:flex-end;height:104px;padding:0 0 6px;border-bottom:4px solid var(--line);text-align:center;font-size:15px;font-weight:600;line-height:1.2;color:var(--slate)}.song li{background:linear-gradient(var(--mist),var(--mist)) 0 0/100% 70px no-repeat;border-radius:10px 10px 0 0}.song i{display:block;height:calc(var(--h)*13px);margin:0 6px 8px;border-radius:8px 8px 2px 2px;background:var(--mid);transition:height .35s}.song .now{border-color:var(--signal);color:var(--signal)}.song .ok{color:var(--ink)}
.looks{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin-top:14px}.looks button{min-height:60px;padding:8px;border-width:2px;border-radius:14px;line-height:1.2}@media(max-width:680px){.looks{grid-template-columns:repeat(6,1fr)}.looks button{grid-column:span 2;font-size:15px}.looks button:nth-child(n+4){grid-column:span 3}.song{gap:4px}.song li{height:92px;font-size:14px;letter-spacing:-.03em}.song i{margin:0 3px 5px}}
@media(prefers-reduced-motion:no-preference){.sway{animation:sway 7s ease-in-out infinite alternate;transform-origin:500px 60px}@keyframes sway{from{transform:skewX(-5deg)}to{transform:skewX(5deg)}}}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 500" role="img">'+art+'</svg></div><ol class="song">'+PARTS.map(p=>'<li><i style="--h:0"></i>'+p[0]+'</li>').join('')+'</ol><div class="looks"></div><button type="button" class="main next" hidden>Play the song</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));const svg=$('svg');let at=0,picks=[],run
 const light=i=>{svg.setAttribute('class',i==null?'':LOOKS[i][2].map(g=>'g-'+g).join(' '));svg.setAttribute('aria-label','A concert stage with drums, two amps, and a microphone. '+(i==null?'The lights are off.':'The look is: '+LOOKS[i][0]+'.'))}
 const bars=now=>$$('.song li').forEach((x,i)=>{x.className=(i===now?'now ':'')+(picks[i]!=null?'ok':'');x.firstChild.style.setProperty('--h',picks[i]!=null?LOOKS[picks[i]][1]:0)})
 const ask=(before='')=>{steps($('.steps'),Array(at).fill('ok'),PARTS.length);bars(at);say(PARTS[at][0],(before?before+' ':'')+PARTS[at][1])}
 const show=()=>{const n=$('.next');n.hidden=true;let i=0;const go=()=>{bars(i);light(picks[i]);say(PARTS[i][0],LOOKS[picks[i]][0]);i++;run=setTimeout(i<PARTS.length?go:end,calm.matches?1400:i===PARTS.length?2800:2100)}
  const end=()=>{bars(-1);say('That’s a song','Look at the bars. The lights went up and down with the music.');n.textContent='Play again';n.hidden=false;n.onclick=begin;ui.win('You lit the whole song.','The quiet parts made the big parts feel big.')};go()}
 const choose=(i,b)=>{light(i);const no=PARTS[at][2](i);if(no)return say('Try another look',no,true)
  picks[at]=i;const good=PARTS[at][3];at++
  if(at<PARTS.length)return ask(good)
  steps($('.steps'),Array(at).fill('ok'),PARTS.length);bars(-1);$('.looks').hidden=true;say(good,'All five parts are ready.');const n=$('.next');n.textContent='Play the song';n.hidden=false;n.onclick=show;n.focus({preventScroll:true})}
 $('.looks').append(...LOOKS.map(([name],i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>choose(i,b);return b}))
 const begin=()=>{clearTimeout(run);at=0;picks=[];$('.next').hidden=true;$('.looks').hidden=false;ui.unwin();light(null);ask()}
 begin()
}
