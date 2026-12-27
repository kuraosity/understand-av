// The last step of each learning path. Three moments, two taps each: what comes first, then what to do about it.
// Nothing runs on a clock. The next question arrives with the reason for the last one, so nobody has to press Next.
import {game,steps,shuffle,banner} from './play-kit.js'
// Each moment: its name, three pictures with the most urgent first, why, then a question with its answer first, and why.
const SHOWS={
 'run-sound':{title:'Show Night',rule:['People hear it now','It’s about to fail','It can wait'],finish:'The room heard every word.',scenes:[
  ['Doors open',[['di-box','A loud hum'],['wireless-microphones','A low mic battery'],['conference-av-equipment-checklist','A mic with no label']],'The whole room hears that hum. The battery is next.','It’s coming from a laptop.',['Mute the laptop','Turn up the music','Switch it all off'],'Quiet again. Now you can fix it.'],
  ['The panel',[['feedback','A ringing mic'],['presenting-on-stage','The next speaker has no mic'],['event-wifi','A Wi-Fi question']],'The ring can’t wait. The next speaker is second.','Stop that ring!',['Pull down that fader','Mute everyone','Turn up the others'],'One fader, and the panel keeps talking.'],
  ['The film',[['how-to-mix-sound','A silent film'],['how-to-use-a-microphone','A mic cutting out backstage'],['audio-mixers','Settings to save']],'Everyone’s watching a silent film. Get the spare mic next.','No sound from the film.',['Unmute its channel','Turn up the master','Start it again'],'And there it is.']]},
 'join-a-crew':{title:'Show Day',rule:['Someone could get hurt','It stops the show','It can wait'],finish:'“Are you free next week?”',scenes:[
  ['7:30 a.m.',[['stage-lighting','A light with no safety cable'],['stage-plot','A riser in the wrong spot'],['load-in-and-load-out','Empty cases to move']],'It could fall on someone.','People are walking under it.',['Call “Stop!”','Keep an eye on it','Mention it at lunch'],'Anyone can call a stop, even on day one.'],
  ['Noon',[['av-cables','A loose cable in the walkway'],['no-signal','A dark screen'],['first-day-on-a-crew','A cable to coil']],'Someone could trip. The screen is next.','How do you make it safe?',['Tape it down flat','Put a chair over it','Warn people'],'Flat, from one side to the other.'],
  ['Showtime',[['venue-walkthrough','A guest lost backstage in the dark'],['show-calling','A standby on headset'],['run-of-show','Tomorrow’s schedule']],'Walk them out safely. Now the headset.','“Stand by, lights.” That’s you.',['“Lights standing by”','Press the button','Nod'],'Then wait for “go.”']]},
 'light-a-stage':{title:'Curtain Up',rule:['Someone could get hurt','The audience will see it','It can wait'],finish:'They’re still clapping.',scenes:[
  ['Doors open',[['stage-lighting','A hot light touching the curtain'],['dmx-lighting','One light won’t come on'],['av-technician','A case to put away']],'A hot light can start a fire. The dark one is next.','It’s hot, and the cloth is right there.',['Turn it off','Aim it higher','Keep an eye on it'],'Off first. Move it once it cools.'],
  ['The host',[['venue-walkthrough','The aisle lights went off'],['presenting-on-stage','The host’s face is dark'],['uplighting','One wall looks a little pale']],'People are still finding their seats. The host is next.','Your cue turned off the aisle lights.',['Bring them back up','Wait for the break','Turn up the stage'],'Those stay on for the whole show.'],
  ['The film',[['show-calling','“Someone’s still on stage!”'],['led-vs-projection','Stage light on the screen'],['run-of-show','Tomorrow’s cue list']],'In the dark, they could walk off the edge.','The stage is dark, and they’re near the edge.',['Bring up the “Safe” look','Start the film','Call their name'],'One button lights the whole stage.']]}}
const FULL=5
export function mount(host,which,passed){
 const show=SHOWS[which],total=show.scenes.length*2
 const ui=game(host,{title:show.title,intro:'Tap what needs you first.',kick:'Final challenge',
  style:`.rule{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0;list-style:none;counter-reset:n}.rule li{display:flex;gap:8px;align-items:center;padding:5px 15px 5px 6px;border-radius:100px;background:var(--mist);font-size:15px;font-weight:600;counter-increment:n}.rule li::before{content:counter(n);display:grid;place-items:center;width:25px;height:25px;border-radius:50%;background:var(--signal);color:var(--white);font-size:14px}
.top{display:flex;gap:8px 24px;align-items:center;justify-content:space-between;margin:0 0 12px}.top h4{margin:0;font-size:22px;letter-spacing:-.03em;line-height:1.25;outline:0}.calm{display:flex;gap:9px;align-items:center;font-size:15px;font-weight:600;color:var(--slate)}.calm i{display:inline-block;width:18px;height:12px;margin-right:3px;border-radius:4px;background:var(--line)}.calm i.on{background:var(--signal)}.calm.low i.on{background:#b4401f}
.needs,.fixes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.needs button{padding:0;overflow:hidden}.needs button,.fixes button{border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:18px;color:var(--ink);font-size:18px;line-height:1.3}.needs img{display:block;width:100%;height:auto;aspect-ratio:16/9.5;object-fit:cover}.needs span{display:block;padding:12px 10px 13px}
.fixes button{min-height:76px;padding:12px}.nope:disabled{background:var(--blush);border-color:#b4401f;color:#b4401f}.needs .nope img{opacity:.4}.main{margin-top:0}
@media(max-width:680px){.needs{gap:8px}.needs button{font-size:15px;border-radius:14px;display:flex;flex-direction:column}.needs img{aspect-ratio:1.1}.needs span{padding:9px 5px}.fixes{grid-template-columns:1fr;gap:9px}.fixes button{min-height:58px}}`,
  html:'<div class="steps"></div><ol class="rule">'+show.rule.map(r=>'<li>'+r+'</li>').join('')+'</ol><div class="top"><h4 aria-level="3" tabindex="-1"></h4><div class="calm" role="img"><span>Patience</span><div></div></div></div><div class="picks"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next'),picks=$('.picks')
 let at=0,calm=FULL,slips=0
 const mood=()=>{const c=$('.calm');c.classList.toggle('low',calm<3);$('.calm div').innerHTML=Array.from({length:FULL},(_,i)=>'<i class="'+(i<calm?'on':'')+'"></i>').join('');c.setAttribute('aria-label','The room’s patience: '+calm+' of '+FULL)}
 const offer=(text,go)=>{next.textContent=text;next.hidden=false;next.onclick=()=>{next.hidden=true;$('.prize').hidden=true;go();$('h4').focus({preventScroll:true})};next.focus({preventScroll:true})}
 // why holds the reason for the last answer, shown together with the next question.
 function ask(why=''){
  const [name,jobs,first,then,fixes,done]=show.scenes[at>>1],fix=at%2,list=fix?fixes:jobs
  $('h4').textContent=name;picks.className='picks '+(fix?'fixes':'needs');mood();steps($('.steps'),Array(at).fill('ok'),total)
  say(fix?then:'What needs you first?',why)
  picks.replaceChildren(...shuffle(list).map(x=>{const b=document.createElement('button');b.type='button'
   if(fix)b.textContent=x;else{b.innerHTML='<img src="/tool-'+x[0]+'.webp" width="800" height="450" alt=""><span></span>';b.lastChild.textContent=x[1]}
   b.onclick=()=>{
    if(x!==list[0]){
     b.disabled=true;b.className='nope';calm--;slips++;mood()
     if(calm)return say(fix?'Not that one':'Something’s more urgent',fix?'Try another.':'Look at the order above.',true)
     $$('.picks button').forEach(x=>{x.disabled=true});say('The room is getting restless','Take a breath, and try this part again.',true);return offer('Try again',()=>{calm=FULL;at-=at%2;ask()})
    }
    at++;const reason=fix?done:first
    if(at<total){ask(reason);return $('h4').focus({preventScroll:true})}
    mood();steps($('.steps'),Array(total).fill('ok'),total);picks.replaceChildren();say(show.finish,reason);banner($('.prize'),slips?'You did it!':'You did it! No wrong turns.',passed());offer('Play again',()=>{at=0;calm=FULL;slips=0;ask()})
   };return b}))
 }
 ask()
}
