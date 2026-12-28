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
  ['The film',[['show-calling','“Someone’s still on stage!”'],['led-vs-projection','Stage light on the screen'],['run-of-show','Tomorrow’s cue list']],'In the dark, they could walk off the edge.','The stage is dark, and they’re near the edge.',['Bring up the “Safe” look','Start the film','Call their name'],'One button lights the whole stage.']]},
 'run-the-screens':{title:'Meeting Day',rule:['Something private is showing','The crowd is missing something','It can wait'],finish:'Nobody noticed the screens. That’s a perfect show.',scenes:[
  ['Doors open',[['confidence-monitor','Private notes on the big screen'],['no-signal','A side screen says “No Signal”'],['hdmi-vs-sdi','A spare cable to label']],'Hide those notes. The side screen is next.','Everyone can read the notes.',['Switch to the event logo','Ask people not to look','Unplug the screen'],'Logo up. Now you can fix the laptop.'],
  ['The big talk',[['video-switchers','An email popped up on the big screen'],['slide-size','The bottom of a chart is cut off'],['projection-screen-size','A question about next month’s screen']],'That email isn’t for this crowd. The chart is next.','How do you stop the next pop-up?',['Turn on Do Not Disturb','Close the laptop','Dim the screen'],'Quiet from here on.'],
  ['The video call',[['signal-flow','Backstage chat is on the big screen'],['live-streaming','The guest’s picture froze'],['run-of-show','Next week’s schedule']],'They don’t know they’re on screen. The guest is next.','Get backstage off the screen!',['Cut to the stage camera','Send them a text','Wait until they finish'],'Safe. Now call the guest back.']]}}
// The tough show, for Gold. Put the first two jobs in order, then fix the first one. There's less patience to go around.
const TOUGH={
 'run-sound':{finish:'Sold out, and every word was clear.',scenes:[
  ['The band',[['feedback','The singer’s mic is ringing'],['wireless-microphones','A low battery light on the guitar'],['stage-plot','A stand to move after this song']],'Stop the ring, then save the guitar.','The singer cupped a hand around the mic.',['Turn that mic down a little','Turn up the main speakers','Swap its cable'],'Then ask them to hold it by the handle.'],
  ['The video call',[['hybrid-events','The guest’s voice echoes in the call'],['no-signal','The call laptop is at 5%'],['conference-av-equipment-checklist','A label peeling off']],'Fix the echo, then find a charger.','The guest hears their own voice come back.',['Stop sending their voice back to them','Turn the guest up','Mute the host'],'Crews call that a mix-minus: everything but their own voice.'],
  ['The last speaker',[['how-to-use-a-microphone','A clip-on mic rubs on a jacket'],['di-box','A laptop cable is halfway out'],['av-cables','Cables to coil later']],'That noise is in every speaker. The cable is next.','Every move sounds like thunder.',['Hand them a handheld mic','Turn the mic up','Add more bass'],'Clear again. Move the clip at the break.']]},
 'join-a-crew':{finish:'“You’re on my crew any day.”',scenes:[
  ['6 a.m.',[['load-in-and-load-out','A tall case is tipping on the ramp'],['event-power','The stage has no power yet'],['first-day-on-a-crew','Cases with no labels']],'People first. Then power, or nobody can start.','It’s heavy, and it’s going over.',['Step back and shout “Clear!”','Try to catch it','Push it upright'],'Never catch a falling case.'],
  ['The changeover',[['av-cables','A cut in a power cord’s cover'],['show-calling','Your headset went silent'],['run-of-show','A lunch order to send']],'The cord can shock someone. Then get your headset back.','You can see copper inside.',['Cut its power and tag it','Wrap it in gaff tape','Hide it under the stage'],'Tagged, so nobody uses it again.'],
  ['Two minutes to go',[['stage-plot','A gap opened between two risers'],['video-switchers','The opening video isn’t loaded'],['venue-walkthrough','A closet to lock later']],'Someone could fall in. The video is next.','The choir is about to walk on.',['Hold the choir and call the stage manager','Cover the gap with a cloth','Tell them to step over it'],'They wait until it’s closed.']]},
 'light-a-stage':{finish:'Opening night, and nobody saw you sweat.',scenes:[
  ['The rehearsal',[['stage-lighting','A wrench left on a pipe overhead'],['uplighting','A light in the front row’s eyes'],['color-temperature','A color sheet to put away']],'That wrench could fall. The front row is next.','It’s right above the singers.',['Clear the stage, then get it down','Tell them to watch out','Leave it until after'],'Tools go up on a tether, so they can’t drop.'],
  ['The dance',[['dmx-lighting','A strobe nobody warned the crowd about'],['led-vs-projection','A shadow on the dancer’s face'],['run-of-show','A typo on the cue list']],'Skip the strobe, then fix the shadow.','Flashing lights can cause seizures in some people.',['Skip that cue','Make it flash faster','Make it a little dimmer'],'Use it on a night with a warning at the door.'],
  ['The finale',[['event-power','A power strip feels hot'],['imag','One light points at the wrong singer'],['av-technician','Gloves to return']],'Heat means trouble. Then find your singer.','Too many lights are on that strip.',['Turn those lights off','Cover the strip','Point a fan at it'],'Now spread them across other circuits.']]},
 'run-the-screens':{finish:'Three rooms, one stream, zero surprises.',scenes:[
  ['The break',[['live-streaming','The stream is showing a private chat'],['captions','The captions stopped'],['hdmi-vs-sdi','A cable to label']],'Protect the chat, then bring the captions back.','People at home can see and hear it.',['Cut to a holding slide, and mute the sound','Ask them to whisper','Turn the camera away'],'Picture and sound. Both have to go.'],
  ['The demo',[['video-switchers','A phone number shows in the demo'],['imag','The back rows can’t see the demo'],['slide-size','A chart to resize tonight']],'Hide the number, then help the back rows.','It’s on every screen.',['Cut to the stage camera','Zoom in','Wait for the next slide'],'Now the presenter can hide it.'],
  ['The award',[['confidence-monitor','The winner’s name is up too early'],['no-signal','The left screen went black'],['led-pixel-pitch','A scuff on a spare panel']],'Save the surprise, then the screen.','The envelope is still closed.',['Go back one slide','Leave it up','Make it smaller'],'Quick hands. Most people missed it.']]}}
// passed saves the result and says what to show. tough says whether the tough show is open.
export function mount(host,which,passed,tough){
 let hard,show,total,part,FULL
 const ui=game(host,{title:SHOWS[which].title,intro:'Tap what needs you first.',kick:'Final challenge',
  style:`.rule{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0;list-style:none;counter-reset:n}.rule li{display:flex;gap:8px;align-items:center;padding:5px 15px 5px 6px;border-radius:100px;background:var(--mist);font-size:15px;font-weight:600;counter-increment:n}.rule li::before{content:counter(n);display:grid;place-items:center;width:25px;height:25px;border-radius:50%;background:var(--signal);color:var(--white);font-size:14px}
.top{display:flex;gap:8px 24px;align-items:center;justify-content:space-between;margin:0 0 12px}.top h4{margin:0;font-size:22px;letter-spacing:-.03em;line-height:1.25;outline:0}.calm{display:flex;gap:9px;align-items:center;font-size:15px;font-weight:600;color:var(--slate)}.calm i{display:inline-block;width:18px;height:12px;margin-right:3px;border-radius:4px;background:var(--line)}.calm i.on{background:var(--signal)}.calm.low i.on{background:#b4401f}
.needs,.fixes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.needs button{padding:0;overflow:hidden}.needs button,.fixes button{border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:18px;color:var(--ink);font-size:18px;line-height:1.3}.needs img{display:block;width:100%;height:auto;aspect-ratio:16/9.5;object-fit:cover}.needs span{display:block;padding:12px 10px 13px}
.fixes button{min-height:76px;padding:12px}.nope:disabled{background:var(--blush);border-color:#b4401f;color:#b4401f}.needs .nope img{opacity:.4}.main{margin-top:0}
@media(max-width:680px){.needs{gap:8px}.needs button{font-size:15px;border-radius:14px;display:flex;flex-direction:column}.needs img{aspect-ratio:1.1}.needs span{padding:9px 5px}.fixes{grid-template-columns:1fr;gap:9px}.fixes button{min-height:58px}}`,
  html:'<div class="steps"></div><ol class="rule">'+SHOWS[which].rule.map(r=>'<li>'+r+'</li>').join('')+'</ol><div class="top"><h4 aria-level="3" tabindex="-1"></h4><div class="calm" role="img"><span>Patience</span><div></div></div></div><div class="picks"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next'),picks=$('.picks')
 let at=0,calm=0,slips=0
 const begin=()=>{hard=tough();show=(hard?TOUGH:SHOWS)[which];part=hard?3:2;total=show.scenes.length*part;FULL=hard?3:5;at=slips=0;calm=FULL;$('.head p').textContent=hard?'The tough show. Take the first two jobs in order, then fix the first.':'Tap what needs you first.';ask()}
 const mood=()=>{const c=$('.calm');c.classList.toggle('low',calm<3);$('.calm div').innerHTML=Array.from({length:FULL},(_,i)=>'<i class="'+(i<calm?'on':'')+'"></i>').join('');c.setAttribute('aria-label','The room’s patience: '+calm+' of '+FULL)}
 const offer=(text,go)=>{next.textContent=text;next.hidden=false;next.onclick=()=>{next.hidden=true;$('.prize').hidden=true;go();$('h4').focus({preventScroll:true})};next.focus({preventScroll:true})}
 // why holds the reason for the last answer, shown together with the next question.
 function ask(why=''){
  const [name,jobs,first,then,fixes,done]=show.scenes[Math.floor(at/part)],fix=at%part===part-1,list=fix?fixes:jobs.slice(at%part)
  $('h4').textContent=name;picks.className='picks '+(fix?'fixes':'needs');mood();steps($('.steps'),Array(at).fill('ok'),total)
  say(fix?then:at%part?'And then?':'What needs you first?',why)
  picks.replaceChildren(...shuffle(list).map(x=>{const b=document.createElement('button');b.type='button'
   if(fix)b.textContent=x;else{b.innerHTML='<img src="/tool-'+x[0]+'.webp" width="800" height="450" alt=""><span></span>';b.lastChild.textContent=x[1]}
   b.onclick=()=>{
    if(x!==list[0]){
     b.disabled=true;b.className='nope';calm--;slips++;mood()
     if(calm)return say(fix?'Not that one':'Something’s more urgent',fix?'Try another.':'Look at the order above.',true)
     $$('.picks button').forEach(x=>{x.disabled=true});say('The room is getting restless','Take a breath, and try this part again.',true);return offer('Try again',()=>{calm=FULL;at-=at%part;ask()})
    }
    at++;const reason=fix?done:hard&&at%part<part-1?'':first
    if(at<total){ask(reason);return $('h4').focus({preventScroll:true})}
    mood();steps($('.steps'),Array(total).fill('ok'),total);picks.replaceChildren();say(show.finish,reason);const [words,again]=passed(slips,hard);banner($('.prize'),slips||hard?'You did it!':'You did it! No wrong turns.',words);offer(again,begin)
   };return b}))
 }
 begin()
}
