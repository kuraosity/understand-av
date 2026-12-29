// Catch the Wrong Word: captions are live, and one word came out wrong. Tap it. Used by the captions guide and the Stream an Event path.
import {game,steps,shuffle} from './play-kit.js'
// What’s on the slide, the caption with its wrong word, what they said, and how to avoid it.
const LINES=[
 ['How Cells Grow','Our next guest is a famous *sell* biologist.','cell','It sounds the same. Send the captioner your special words early.'],
 ['Lunch 12:00','Lunch is in the lobby at *new* today.','noon','Times matter. A clear mic makes them easier to catch.'],
 ['Welcome','Before we start, please silence your *fawns*.','phones','Captions can only be as good as the sound they get.'],
 ['Dr. Maya Reed','Please welcome our speaker, Doctor Maya *Read*.','Reed','Names go wrong the most. Send a list with the right spelling.'],
 ['Exits on the Right','In an emergency, the exits are on your *write*.','right','Safety words come first. Fix those right away.'],
 ['Questions?','Raise your hand, and wait for the *bike*.','mic','No mic, no caption. Wait for it before you speak.'],
 ['Thank You!','A big thank you to *hour* sponsors.','our','Someone should watch the captions all through the show.']
]
export function mount(host){
 const ui=game(host,{title:'Catch the Wrong Word',intro:'The captions are live, and one word is wrong. Tap it.',
  style:`.board{padding:0;background:var(--ink);border-color:var(--ink)}.slide{display:grid;place-items:center;aspect-ratio:16/5.6;padding:14px;margin:14px 14px 0;border-radius:8px 8px 0 0;background:var(--signal);color:var(--white);font-size:clamp(28px,6vw,54px);font-weight:750;letter-spacing:-.045em;line-height:1.05;text-align:center;text-wrap:balance}.cap{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 0;min-height:150px;align-content:center;margin:0 14px 14px;padding:14px 10px;background:#0a1a40;border-radius:0 0 8px 8px}.cap button{min-height:50px;padding:4px 8px;border:0;border-radius:10px;background:none;color:var(--white);font-size:clamp(22px,3.6vw,31px);font-weight:600;letter-spacing:-.025em}@media(hover:hover){.cap button:enabled:hover{background:var(--signal);color:var(--white)}}.cap button:disabled{background:none;color:var(--white)}.cap button:focus-visible{outline-color:var(--white);outline-offset:-3px}.cap .fixed,.cap .fixed:disabled{background:#ffbe50;color:var(--ink);animation:in .4s cubic-bezier(.2,1.8,.4,1)}@keyframes in{from{scale:.6}}.cap .no{animation:shake .3s}@keyframes shake{25%{translate:-4px}75%{translate:4px}}@media(max-width:560px){.slide{margin:8px 8px 0;aspect-ratio:16/7}.cap{margin:0 8px 8px;min-height:172px}}`,
  html:'<div class="steps"></div><div class="board"><div class="slide"></div><div class="cap" role="group" aria-label="Caption"></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,TOTAL=6;let deck,n=0,miss=0
 const begin=()=>{deck=shuffle(LINES).slice(0,TOTAL);n=0;start()}
 const start=()=>{const [slide,text]=deck[n];miss=0;$('.slide').textContent=slide;$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(n).fill('ok'),TOTAL)
  $('.cap').replaceChildren(...text.split(' ').map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t.replaceAll('*','');b.onclick=()=>tap(b,t.includes('*'));return b}))
  say('Which word is wrong?','Read it out loud. You’ll hear what they meant.')}
 const tap=(b,hit)=>{
  const [,,word,why]=deck[n]
  if(!hit){miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return say('That one’s right',miss>1?'What would make more sense with “'+deck[n][0].replace(/[?!.]$/,'')+'” on the screen?':'Which word doesn’t belong?',true)}
  b.textContent=word+(b.textContent.match(/[.,]$/)||'');b.className='fixed';$$('.cap button').forEach(x=>{x.disabled=true});say('They said “'+word+'”',why);n++;steps($('.steps'),Array(n).fill('ok'),TOTAL);const go=$('.next');go.hidden=false;go.textContent=n<TOTAL?'Next':'Play again'
  if(n===TOTAL)ui.win('Sharp eyes.','Clear sound and a word list prevent most of these.')
  go.focus({preventScroll:true})
 }
 $('.next').onclick=()=>{n===TOTAL?begin():start();$('.cap button').focus({preventScroll:true})}
 begin()
}
