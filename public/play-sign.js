// Fix the Sign: take words off until someone can read it as they walk by.
import {game,steps} from './play-kit.js'
// Each line: words, is it needed, what a guest asks when it's gone
const SIGNS=[
 {ask:'This sign is by the front door.',lines:[['Welcome to our annual meeting',0],['Registration',1,'“Where do I check in?”'],['Please have your confirmation ready',0],['To the left  ←',1,'“Which way?”'],['Sponsored by twelve partners',0]]},
 {ask:'This one is in the lobby, before the keynote.',lines:[['Keynote',1,'“What’s on now?”'],['We’re delighted to have you with us',0],['9:00',1,'“When does it start?”'],['A look back, and a look ahead',0],['Hall A  →',1,'“Which room?”'],['Phones on silent, please',0]]},
 {ask:'And this one is outside a session that’s full.',lines:[['Lighting for Beginners',0],['Session full',1,'“Can I still go in?”'],['Thank you for your interest',0],['Repeats at 2:00',1,'“Is there another one?”'],['Room 4',1,'“Where?”'],['Follow us for more',0]]}]
export function mount(host){
 const ui=game(host,{title:'Fix the Sign',intro:'Tap a line to take it off. Keep only what a guest needs as they walk past.',
  style:`.board{display:grid;place-items:center;padding:20px}.sign{display:flex;flex-direction:column;justify-content:center;gap:8px;width:min(100%,330px);min-height:430px;padding:18px 14px;border:10px solid var(--ink);border-radius:18px;background:var(--deep)}.sign button{width:100%;min-height:44px;padding:8px 10px;border:2px dashed #7ccaff;border-radius:10px;background:transparent;color:var(--white);font-weight:650;line-height:1.15;letter-spacing:-.02em;white-space:pre-line;text-wrap:balance;transition:font-size .2s,background-color .16s}.sign button:focus-visible{outline-color:var(--beam)}@media(hover:hover){.sign button:enabled:hover{background:#0b5ae8;border-color:var(--white)}}.sign button:disabled{border-color:transparent;background:transparent;color:var(--white)}.off{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.off button{min-height:44px;font-size:15px;border-color:var(--edge,#7488a6);color:var(--slate)}.check{min-width:min(100%,220px);min-height:56px;font-size:18px}`,
  html:'<div class="steps"></div><div class="board"><div class="sign" role="group" aria-label="The sign"></div></div><div class="off" role="group" aria-label="Taken off. Tap to put back"></div><div class="row"><button type="button" class="main check">Walk past it</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let round=0,on,done
 const make=(i,back)=>{const b=document.createElement('button');b.type='button';b.textContent=(back?'+ ':'')+SIGNS[round].lines[i][0];b.setAttribute('aria-label',(back?'Put back: ':'Take off: ')+SIGNS[round].lines[i][0]);b.onclick=()=>{on[i]=back;draw();say(SIGNS[round].ask,'What does a guest need to know right here?');($('.sign button')||$('.off button'))?.focus({preventScroll:true})};b.disabled=done;return b}
 const draw=()=>{const L=SIGNS[round].lines.map((_,i)=>i),left=L.filter(i=>on[i]);$('.sign').replaceChildren(...left.map(i=>make(i,false)));$('.sign').style.fontSize='16px';$$('.sign button').forEach(b=>{b.style.fontSize=[0,40,38,34,24,20,17][left.length]+'px'});$('.off').replaceChildren(...L.filter(i=>!on[i]).map(i=>make(i,true)));$('.check').disabled=!left.length}
 $('.check').onclick=()=>{
  const lines=SIGNS[round].lines,gone=lines.findIndex((l,i)=>l[1]&&!on[i]),extra=lines.findIndex((l,i)=>!l[1]&&on[i])
  if(gone>=0)return say(lines[gone][2],'A guest had to ask. Put that line back.',true)
  if(extra>=0){const n=lines.filter((_,i)=>on[i]).length;return say(n>4?'You walked past before you finished.':'Nearly. One look isn’t enough yet.','Does anyone need “'+lines[extra][0]+'” right here?',true)}
  done=true;round++;$$('.sign button,.off button').forEach(b=>{b.disabled=true});$('.off').replaceChildren();$('.check').hidden=true;$('.next').hidden=false;steps($('.steps'),Array(round).fill('ok'),3);const over=round===3;$('.next').textContent=over?'Play again':'Next'
  say('One look was enough.',['Fewer words, bigger letters.','What, when, and where. That’s all.','Good news belongs on a sign, too.'][round-1]);if(over)ui.win('Nobody had to ask.','A sign gets a glance, so make the glance count.');$('.next').focus({preventScroll:true})
 }
 const begin=()=>{if(round===3)round=0;done=false;on=SIGNS[round].lines.map(()=>true);ui.unwin();$('.check').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(round).fill('ok'),3);draw();say(SIGNS[round].ask,'What does a guest need to know right here?')}
 $('.next').onclick=()=>{begin();$('.sign button').focus({preventScroll:true})}
 begin()
}
