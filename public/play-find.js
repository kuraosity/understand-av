// A picture you tap to answer. Used by the floor plan and the tech table.
import {game,steps} from './play-kit.js'
export function find(host,{title,intro,art,label,w,h,night,spots,rounds,win}){
 const ui=game(host,{title,intro,
  style:`.ask{min-height:3em;margin:0 0 14px;font-size:clamp(20px,2.8vw,24px);line-height:1.35;letter-spacing:-.025em;font-weight:650;text-wrap:balance}.board svg{display:block;width:100%;height:auto}.board{touch-action:manipulation}.spot{position:absolute;min-height:0;padding:0;border:3px solid transparent;border-radius:14px;background:none;box-shadow:none}.spot:focus-visible{outline-color:${night?'var(--beam)':'var(--signal)'}}@media(hover:hover){.spot:enabled:hover{background:none;border-color:${night?'var(--beam)':'#3f9dff'}}}.spot.yes{border-color:#2fb57c}.spot.nope{border-color:#b4401f}.spot:disabled{background:none;border-color:transparent}.spot.yes:disabled{border-color:#2fb57c}`,
  html:'<div class="steps"></div><p class="ask"></p><div class="board'+(night?' night':'')+'">'+art+'</div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,board=$('.board');$('.board svg').setAttribute('role','img');$('.board svg').setAttribute('aria-label',label)
 let at=0,marks=[],slip
 for(const [id,name,x,y,sw,sh] of spots){const b=document.createElement('button');b.type='button';b.className='spot';b.dataset.id=id;b.setAttribute('aria-label',name);b.style.cssText=`left:${x/w*100}%;top:${y/h*100}%;width:${sw/w*100}%;height:${sh/h*100}%`;b.onclick=()=>tap(b,id);board.append(b)}
 const draw=()=>{const [q]=rounds[at];slip=false;$('.ask').textContent=q;$('.next').hidden=true;ui.unwin();steps($('.steps'),marks,rounds.length);$$('.spot').forEach(b=>{b.disabled=false;b.classList.remove('yes','nope')});say('Tap the picture.','')}
 const tap=(b,id)=>{
  const [,ids,why]=rounds[at];$$('.spot').forEach(x=>x.classList.remove('nope'))
  if(![].concat(ids).includes(id)){slip=true;b.classList.add('nope');const s=spots.find(x=>x[0]===id);return say('That’s '+s[6]+'.',s[7],true)}
  b.classList.add('yes');marks.push(slip?'miss':'ok');at++;steps($('.steps'),marks,rounds.length);$$('.spot').forEach(x=>{x.disabled=true});say(slip?'Found it.':'Right.',why)
  const over=at===rounds.length;$('.next').hidden=false;$('.next').textContent=over?'Play again':'Next';if(over)ui.win(...win);$('.next').focus({preventScroll:true})
 }
 $('.next').onclick=()=>{if(at===rounds.length){at=0;marks=[]}draw();$('.spot').focus({preventScroll:true})}
 draw()
}
