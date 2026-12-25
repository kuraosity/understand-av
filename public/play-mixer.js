// Which Control? One mixer channel, nine controls, and a problem in the room.
import {rounds} from './play-rounds.js'
const NAMES=['48V power','Gain','High EQ','Low EQ','Monitor send','Stream send','Pan','Mute','Fader']
// The last number in each round is how the control moves once you know the answer: degrees for a knob, pixels for the fader.
const ROUNDS=[
 ['The host sounds weak and hissy, even with the fader all the way up.',1,'Gain sets how strong the signal is when it enters the mixer. Set it first, at show level.',70],
 ['The voice is distorted, even with the fader pulled down.',1,'The signal is too strong at the input. The fader comes later, so it can’t repair it.',-70],
 ['The singer can’t hear the vocal in the stage monitor. The room sounds right.',4,'The monitor send changes the stage mix and leaves the room alone.',70],
 ['People watching online say the host is too quiet. The room is fine.',5,'The stream has its own send, so you can fix it without touching the room.',70],
 ['The host walks off to take a private call and still has the mic on.',7,'Mute it right away. A fader left slightly open can still carry a voice.',1],
 ['The walk-in music is a touch too loud in the room.',8,'The fader is for small level changes during the show.',16],
 ['A condenser mic is plugged in, but nothing comes through.',0,'Condenser mics need power. Keep the channel muted while you switch it on, because it can pop.',1],
 ['The voice sounds thick and boomy.',3,'Turn the low EQ down a little. Boominess lives in the low notes.',-60],
 ['Every S sounds sharp and harsh.',2,'Take a little off the high EQ. Too much makes the voice dull.',-50],
 ['The keyboard should come from the left side.',6,'Pan moves a channel toward the left or right speaker. Keep speech in the center.',-80]]
const face=x=>'<svg viewBox="0 0 120 76" aria-hidden="true">'+x+'</svg>'
const knob=(color,at=0)=>face('<path d="M41 57a27 27 0 1 1 38 0" fill="none" stroke="#c2e0ff" stroke-width="5" stroke-linecap="round"/><g class="turn" style="transform:rotate('+at+'deg)"><circle cx="60" cy="39" r="19" fill="'+color+'"/><path d="M60 33V23" stroke="#ffffff" stroke-width="4.500" stroke-linecap="round"/></g>'.replace('4.500','4.5'))
const key=(text,cls)=>face('<rect class="'+cls+'" x="32" y="20" width="56" height="38" rx="9"/><text class="t" x="60" y="45">'+text+'</text>')
const ICONS=[key('48V','volt'),knob('#b4401f'),knob('#0b5ae8'),knob('#0b5ae8'),knob('#0f1b36',-30),knob('#0f1b36',-30),knob('#4a5a75'),key('M','mute'),face('<path d="M60 10v56" stroke="#0f1b36" stroke-width="5" stroke-linecap="round"/><path d="M40 14h9M40 26h9M40 38h9M40 50h9M40 62h9M71 14h9M71 26h9M71 38h9M71 50h9M71 62h9" stroke="#7488a6" stroke-width="2"/><g class="cap"><rect x="40" y="22" width="40" height="17" rx="5" fill="#0b5ae8"/><path d="M45 30.500h30" stroke="#ffffff" stroke-width="2.500"/></g>'.replace(/\.500/g,'.5'))]
const draw=(ui,r,done)=>{
 if(!done)return
 const el=ui.$$('.picks button')[r[1]],turn=el.querySelector('.turn'),cap=el.querySelector('.cap')
 if(turn)turn.style.transform='rotate('+((parseFloat(turn.style.transform.slice(7))||0)+r[3])+'deg)'
 else if(cap)cap.style.transform='translateY('+r[3]+'px)'
 else el.classList.add('lit'),el.querySelector('rect').classList.add('on')
}
export const mount=host=>rounds(host,()=>({title:'Which Control?',kick:'Picture quiz',total:6,same:NAMES,icons:ICONS,rounds:ROUNDS,draw,plain:true,win:'You know your way around a channel.',
 intro:'One channel on a mixer, nine controls. Read the problem and press the control you’d reach for.',
 style:`.card{background:var(--mist)}.picks svg{max-width:none;margin:0 0 6px;background:none}.picks.pics button{background:var(--white);min-height:112px;font-size:15px}.picks.pics button.yes{background:var(--signal)}.picks.pics button.nope{background:var(--blush)}.yes svg{border-radius:8px;background:var(--white)}
.turn{transform-origin:60px 39px;transition:transform .7s cubic-bezier(.3,1.4,.5,1)}.cap{transition:transform .6s cubic-bezier(.3,1.2,.5,1)}.volt,.mute{fill:var(--white);stroke:var(--ink);stroke-width:3;transition:fill .3s}.t{font:700 17px Inter,Arial,sans-serif;text-anchor:middle;fill:var(--ink)}.on{stroke:#b4401f;fill:#b4401f}.on+.t{fill:var(--white)}
@media(max-width:600px){.picks.pics button{padding:8px 4px 10px;min-height:96px}}@media(min-width:760px){.card .ask{display:grid;grid-template-columns:.8fr 1.2fr;gap:28px;align-items:center}.picks{margin:0}}`}))
