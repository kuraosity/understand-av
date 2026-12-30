// Who Needs to Hear This? Four channels on a belt pack. Pick the ones a message belongs on, then press Talk.
import {game,steps} from './play-kit.js'
const CH=[['Lights','M14 6h20l5 20H9zM12 32l-5 9M36 32l5 9M24 32v11'],['Sound','M6 18h9l12-10v32L15 30H6zM34 17c4 4 4 10 0 14'],['Video','M5 11h38v25H5zM20 18l11 5.500-11 5.500z'],['Stage','M4 33h40v8H4zM17 8c4 5 4 14 0 20M31 8c-4 5-4 14 0 20M9 8h30']]
// The message, who needs it, what happens, and a nudge when it's wrong
const ROUNDS=[
 ['“The keynote speaker is ready to walk on.”','You’re beside the stage. The show caller, lights, sound, and video are all about to start the opening.',[0,1,2,3],'Everybody’s part of the next cue, so everybody hears it.','The opening uses all four. Who did you leave out?'],
 ['“Camera two is a little soft.”','You’re the shader, and the cameras are live.',[2],'The operator fixes it, and nobody else has to stop listening.','Only the camera team can fix that.'],
 ['“We need two more chairs for the panel.”','The panel is in ten minutes.',[3],'Two stagehands are already on the way.','Who carries chairs?'],
 ['“The host’s mic is off, and she’s about to walk on.”','You’re beside her, behind the curtain.',[1,3],'Sound checks the mixer while the stage team checks the pack on her belt.','Two teams can help: one at the mixer, and one beside her.'],
 ['“Hold! There’s someone under the moving screen.”','The screen is coming down.',[0,1,2,3],'Everything stops. That call goes to everyone, every time.','When someone could get hurt, tell everyone.']]
export function mount(host){
 const ui=game(host,{title:'Who Needs to Hear This?',intro:'Turn on the channels this message belongs on, then press Talk. Everyone on those channels has to stop and listen.',
  style:`.say{margin:0 0 14px}.pack{padding:20px 20px 22px;border-radius:14px;background:#0f1b36;color:#fff}.msg{min-height:2.7em;font-size:clamp(20px,2.8vw,25px);line-height:1.35;letter-spacing:-.025em;font-weight:650;text-wrap:balance}.where{margin-top:6px;color:#c2e0ff}
.chs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:18px}.chs button{display:grid;justify-items:center;gap:8px;padding:14px 8px 12px;border:2px solid #4a5a75;border-bottom-width:5px;border-radius:16px;background:#0a1a40;color:#fff;font-size:17px}.chs svg{width:44px;height:44px}.chs path{fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.chs button[aria-pressed=true]{background:var(--signal);border-color:#7ccaff;color:#fff}.chs i{font-style:normal;font-size:14px;font-weight:600;color:#c2e0ff}.chs i::before{content:"Off"}.chs button[aria-pressed=true] i{color:#fff}.chs button[aria-pressed=true] i::before{content:"On"}.chs button.miss{border-color:#ffd27a}
.chs button:disabled{background:#0a1a40;color:#c2e0ff}.chs button[aria-pressed=true]:disabled{background:var(--signal);color:#fff}
@media(hover:hover){.chs button:enabled:hover{background:#0843b3;border-color:#7ccaff}}.talk{min-height:56px;min-width:min(100%,240px);font-size:18px}@media(max-width:600px){.chs{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board pack"><p class="msg"></p><p class="where"></p><div class="chs" role="group" aria-label="Channels"></div></div><div class="row"><button type="button" class="main talk">Talk</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 $('.chs').append(...CH.map(([name,d])=>{const b=document.createElement('button');b.type='button';b.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+d+'"/></svg>';b.append(name);b.insertAdjacentHTML('beforeend','<i aria-hidden="true"></i>');b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');$('.talk').disabled=!on().length;b.classList.remove('miss')};return b}))
 const on=()=>$$('.chs button').flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[i]:[])
 const deal=()=>{const [m,w]=ROUNDS[at];$('.msg').textContent=m;$('.where').textContent=w;$$('.chs button').forEach(b=>{b.setAttribute('aria-pressed','false');b.disabled=false;b.classList.remove('miss')});$('.talk').hidden=false;$('.talk').disabled=true;$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(at).fill('ok'),ROUNDS.length);say('Who needs to hear this?','Turn on their channels.')}
 $('.talk').onclick=()=>{
  const [,,need,why,hint]=ROUNDS[at],have=on(),extra=have.filter(i=>!need.includes(i)),gone=need.filter(i=>!have.includes(i))
  if(gone.length){return say('Someone missed it',hint,true)}
  if(extra.length)return say(CH[extra[0]][0]+' didn’t need that one',CH[extra[0]][0]==='Lights'?'They were listening for a cue. Turn that channel off.':'It got in the way of their own work. Turn that channel off.',true)
  at++;const over=at===ROUNDS.length;$$('.chs button').forEach(b=>{b.disabled=true});$('.talk').hidden=true;steps($('.steps'),Array(at).fill('ok'),ROUNDS.length)
  say('“Copy that.”',why);$('.next').textContent=over?'Play again':'Next';$('.next').hidden=false;if(over)ui.win('Clear, short, and to the right people.','A quiet headset is a good headset.');$('.next').focus({preventScroll:true})
 }
 $('.next').onclick=()=>{if(at===ROUNDS.length)at=0;deal();$('.chs button').focus({preventScroll:true})}
 deal()
}
