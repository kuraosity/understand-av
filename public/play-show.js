// Call the Show Live: standby, wait, go. The clock keeps running, like it does on the night.
import {game,sound,steps,loop,calm} from './play-kit.js'
import {talker} from './play-audio.js'
const PART=[
 {say:'Good morning, everyone. Please find a seat. We’re about to begin. Please welcome our host, Rosa Lane.',cue:'Lights 1',on:'Rosa Lane',scene:'show',ok:'The stage lights come up as Rosa walks on.'},
 {say:'Thank you. Last year our volunteers planted four hundred trees. One of them let us follow him for a day. Here’s his story.',cue:'Video 3',on:'his story',scene:'film',ok:'The film starts as the sentence ends.'},
 {say:'(Film) … and that is why I plant trees. (Music fades) … (Black)',cue:'Lights 2',on:'(Black)',scene:'house',ok:'The room lights return on black. Nobody sat in the dark.'}]
export function mount(host){
 const ui=game(host,{title:'Call the Show Live',
  intro:'Three cues, one clock. Call the standby early, then say go on the words marked in blue. The closer you are, the better it looks.',
  style:`.pic{position:relative;aspect-ratio:1.846;overflow:hidden;background:var(--ink)}.in{position:absolute;width:150%;left:-46.5%;top:-12%;aspect-ratio:1.846}.in>*{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .45s}.pic[data-s=house] .house,.pic[data-s=show] .stage,.pic[data-s=film] .stage,.pic[data-s=film] .film{opacity:1}
.in .film{inset:35.3% auto auto 50.6%;width:32.5%;height:22.4%;clip-path:polygon(0 0,100% 0,100% 88%,88.8% 88%,88.8% 100%,84% 100%,84% 88%,73.2% 88%,73.2% 100%,68% 100%,68% 88%,56.5% 88%,56.5% 100%,19.8% 100%,19.8% 78%,8.8% 78%,8.8% 100%,0 100%)}.tag{position:absolute;left:12px;top:12px;padding:6px 12px;border-radius:9px;background:var(--white);color:var(--signal);font-size:14px;font-weight:650}
.script{min-height:112px;margin-top:14px;font-size:clamp(18px,2.6vw,21px);line-height:1.5;color:var(--slate);letter-spacing:-.015em}.script span{transition:color .12s}.script .cue{color:var(--signal);font-weight:650;border-bottom:2px solid var(--beam)}.script .gone{color:var(--ink)}.script .cue.gone{color:var(--signal)}.script .now{background:var(--beam);border-radius:4px;color:var(--ink)}
.call{min-width:min(100%,280px);min-height:58px;font-size:18px}.marks{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}.marks div{padding:10px 12px;border:1px solid var(--line);border-radius:10px;font-size:14px;color:var(--slate)}.marks b{display:block;font-size:16px;color:var(--ink)}`,
  html:'<div class="board night"><div class="pic" data-s="house"><div class="in"><img class="house" src="/stage-house.webp" alt="" loading="lazy"><img class="stage" src="/stage-show.webp" alt="" loading="lazy"><svg class="film" viewBox="0 0 320 124" preserveAspectRatio="none" aria-hidden="true"><path fill="#8fd0ff" d="M0 0h320v124H0z"/><circle cx="250" cy="34" r="15" fill="#fff4dc"/><path fill="#56a9e8" d="M0 86Q80 52 160 82T320 70v54H0z"/><path fill="#1255a8" d="M0 104Q90 84 190 102T320 96v28H0z"/><g fill="#0d4488"><circle cx="62" cy="70" r="17"/><path d="M59 80h6v28h-6z"/><circle cx="118" cy="60" r="22"/><path d="M114 74h8v34h-8z"/><circle cx="196" cy="74" r="15"/><path d="M193 82h6v24h-6z"/></g></svg></div><span class="tag">House lights</span></div></div><p class="script"></p><div class="row"><button type="button" class="main call">Start the show</button><button type="button" class="slow" aria-pressed="false">Slower pace</button><div class="steps"></div></div><div class="marks">'+PART.map(p=>'<div>'+p.cue+'<b>–</b></div>').join('')+'</div>'})
 const {$,$$,say}=ui,script=$('.script'),call=$('.call'),pic=$('.pic'),boxes=$$('.marks b')
 let part=-1,marks=[],errors=[],words=[],clock=0,at=-1,due=0,ready=null,state='idle',slow=calm.matches,voice
 $('.slow').setAttribute('aria-pressed',String(slow))
 const scene=s=>{pic.dataset.s=s;$('.tag').textContent={house:'House lights',show:'Stage lights',film:'Film playing'}[s]}
 const load=i=>{
  part=i;const p=PART[i],list=p.say.split(' '),cue=p.on.split(' ').length;let t=.6
  words=list.map((w,k)=>{const len=(.2+w.replace(/\W/g,'').length*.036+(/[.,…)]/.test(w)?.42:0)+(/\(/.test(w)?.5:0))*(slow?1.45:1),o={w,t,len,cue:k>=list.length-cue};t+=len;return o})
  const last=words.at(-1);due=last.t+Math.min(last.len,.34)
  script.replaceChildren(...words.flatMap(o=>{const s=document.createElement('span');s.textContent=o.w;if(o.cue)s.className='cue';o.el=s;return [s,' ']}))
  clock=0;at=-1;ready=null;state='run'
  call.textContent='“Standby '+p.cue.toLowerCase()+'”';steps($('.steps'),marks,3)
  say('Cue '+(i+1)+': '+p.cue,'Warn the operator now, then wait for the blue words.')
 }
 const grade=e=>e===null?['miss','Missed']:Math.abs(e)<=.25?['ok','On the dot']:Math.abs(e)<=.6?['ok',e<0?'A touch early':'A touch late']:['miss',e<0?'Too early':'Late']
 const end=e=>{
  const p=PART[part],[m,word]=ready===null&&e!==null?['miss','No standby']:grade(e)
  marks.push(m);errors.push(e===null?2:Math.abs(e));state='rest'
  boxes[part].textContent=word+(e===null?'':' · '+(e>=0?'+':'−')+Math.abs(e).toFixed(2)+' s')
  scene(p.scene);m==='ok'?sound.good():sound.bad()
  say(word,m==='ok'?p.ok:word==='No standby'?'The operator wasn’t ready, so the change came late. Always warn first.':e===null?'The room waited and nothing happened. Say go on the last blue word.':e<0?'The change landed on top of the speaker.':'The audience saw a gap.',m==='miss')
  steps($('.steps'),marks,3);call.disabled=true;call.textContent=part<2?'Get ready…':'Show over'
  setTimeout(()=>{call.disabled=false;if(part<2)load(part+1);else finish()},2600)
 }
 const finish=()=>{
  state='idle';call.textContent='Run it again'
  const good=marks.filter(m=>m==='ok').length,avg=errors.reduce((a,b)=>a+b,0)/3
  if(good===3)ui.win('Clean show.','Your calls were '+avg.toFixed(2)+' seconds off on average.')
  say(good===3?'Three clean cues':good+' of 3 cues landed',good===3?(avg<.2?'That’s sharp. Turn the sound on and try it with a voice.':'Try to get your average under 0.20 seconds.'):'Listen for the end of the sentence, not the start of the last word.')
 }
 call.onclick=()=>{
  if(state==='idle'){marks=[];errors=[];boxes.forEach(b=>b.textContent='–');scene('house');ui.unwin();load(0);return}
  if(state!=='run')return
  if(ready===null){ready=clock;sound.click();call.textContent='“'+PART[part].cue+', go”';say('“'+PART[part].cue+' standing by”','Now wait for it…');return}
  end(clock-due)
 }
 $('.slow').onclick=()=>{slow=!slow;$('.slow').setAttribute('aria-pressed',String(slow))}
 sound.watch(v=>{if(v&&!voice){const g=sound.ctx.createGain();g.gain.value=.6;g.connect(sound.out);voice=talker(sound.ctx,g,{auto:false})}})
 loop(pic,(_,dt)=>{
  if(state!=='run')return
  clock+=dt
  const k=words.findLastIndex(o=>clock>=o.t)
  if(k!==at){at=k;words.forEach((o,i)=>{o.el.classList.toggle('gone',i<=k);o.el.classList.toggle('now',i===k)});if(k>=0&&sound.on&&voice&&!/[(…]/.test(words[k].w))voice.word(undefined,Math.min(.3,words[k].len*.8))}
  if(clock>due+2.2)end(null)
 })
 script.textContent='The host’s words will appear here, one at a time.';scene('house');say('Press start when you’re ready','You’ll use one button for everything. The space bar works too.');steps($('.steps'),marks,3,'Three cues')
}
