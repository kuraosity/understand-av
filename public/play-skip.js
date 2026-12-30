// Twenty Minutes to Rehearse: pick the moments worth the time, and skip the rest.
import {game,steps} from './play-kit.js'
const FULL=20
// name, minutes, does it need rehearsing, what happened on the night
const ITEMS=[
 ['Opening: music, video, and the host walks on',5,1,'The lights, the video, and the host all landed together.','The video started late, and the host walked on in the dark.'],
 ['The host’s ten-minute welcome',10,0,'','It went fine. It’s one person at a lectern.'],
 ['Four chairs come on for the panel',4,1,'The chairs were set before the applause ended.','The crew met in the middle, and nobody knew whose chairs were whose.'],
 ['Housekeeping: Wi-Fi and lunch',3,0,'','It went fine. It’s one slide.'],
 ['Award winners come up and go off',5,1,'Up one side, a photo, and off the other.','Two winners met on the stairs, going opposite ways.'],
 ['The keynote, every slide',18,0,'','It went fine. She clicked through her slides before breakfast.'],
 ['The last song, with confetti',4,1,'It landed right on the last note.','The confetti fell during the thank-yous.'],
 ['A long group photo',6,0,'','It went fine. That’s after the show.']]
export function mount(host){
 const ui=game(host,{title:'Twenty Minutes to Rehearse',intro:'The stage is yours for twenty minutes, and the show is three hours long. Choose the moments to run.',
  style:`.say{margin:0 0 14px}.time{display:flex;gap:14px;align-items:center;margin:0 0 14px;font-weight:650;font-variant-numeric:tabular-nums}.bar{flex:1;height:16px;overflow:hidden;border-radius:30px;background:var(--line)}.bar i{display:block;height:100%;width:0;border-radius:30px;background:var(--signal);transition:width .25s}.time.over{color:#b4401f}.time.over .bar i{background:#b4401f}
.list{display:grid;grid-template-columns:1fr 1fr;gap:10px}.list button{display:flex;gap:12px;align-items:center;min-height:68px;padding:10px 16px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:16px;color:var(--ink);font-size:17px;line-height:1.3;text-align:left}.list button::before{content:"";flex:none;width:24px;height:24px;border:2px solid #7488a6;border-radius:8px;background:var(--white)}.list button span{flex:1}.list button b{flex:none;color:var(--signal);font-size:15px}.list button[aria-pressed=true]{background:var(--signal);border-color:var(--deep);color:var(--white)}.list button[aria-pressed=true] b{color:var(--white)}.list button[aria-pressed=true]::before{border-color:var(--white);background:var(--white) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.500l4 4 8-9' fill='none' stroke='%230b5ae8' stroke-width='3.200' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100%}.list button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}
.go{min-height:56px;min-width:min(100%,240px);font-size:18px}@media(max-width:600px){.list{grid-template-columns:1fr;gap:8px}.list button{min-height:58px}}`,
  html:'<div class="time"><span class="used"></span><div class="bar"><i></i></div></div><div class="list" role="group" aria-label="Moments in the show"></div><div class="row"><button type="button" class="main go">Run the rehearsal</button></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;$('.time').before($('.say'));let done
 $('.list').append(...ITEMS.map(([name,min])=>{const b=document.createElement('button');b.type='button';b.innerHTML='<span></span><b></b>';b.firstChild.textContent=name;b.lastChild.textContent=min+' min';b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');$$('.list button').forEach(x=>x.classList.remove('nope'));tally()};return b}))
 const on=i=>$$('.list button')[i].getAttribute('aria-pressed')==='true'
 const tally=()=>{const t=ITEMS.reduce((a,x,i)=>a+(on(i)?x[1]:0),0);$('.used').textContent=t+' of '+FULL+' minutes';$('.bar i').style.width=Math.min(100,t/FULL*100)+'%';$('.time').classList.toggle('over',t>FULL);$('.go').disabled=!t||t>FULL||done;return t}
 const begin=()=>{done=false;$$('.list button').forEach(b=>{b.setAttribute('aria-pressed','false');b.disabled=false;b.classList.remove('nope')});$('.go').hidden=false;$('.next').hidden=true;ui.unwin();tally();say('What could go wrong in front of everyone?','Pick those moments. Skip the rest.')}
 $('.go').onclick=()=>{
  const missed=ITEMS.findIndex((x,i)=>x[2]&&!on(i))
  if(missed>=0){$$('.list button')[missed].classList.add('nope');return say('Show night: one surprise',ITEMS[missed][4]+' Change your list and try again.',true)}
  done=true;const t=tally();$$('.list button').forEach(b=>{b.disabled=true});$('.go').hidden=true;$('.next').hidden=false;say('Show night: no surprises','The speeches took care of themselves. '+(t<FULL?'You even had '+(FULL-t)+' minutes to run the opening again.':''));ui.win('You rehearsed the changes.','That’s a cue-to-cue: the ten seconds before, and the ten after.');$('.next').focus({preventScroll:true})
 }
 $('.next').onclick=()=>{begin();$('.list button').focus({preventScroll:true})}
 begin()
}
