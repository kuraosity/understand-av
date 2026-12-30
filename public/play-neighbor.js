// Keep the Neighbors Happy: place a speaker, set the volume, and keep the sound in your booth.
import {game,steps} from './play-kit.js'
// Simple sound: 6 decibels quieter for each doubling of distance, 10 quieter behind the speaker.
const at=(v,ft,behind)=>v-20*Math.log10(ft/3)-(behind?10:0)
const SPOTS=[['Back wall, facing the aisle',v=>[at(v,6),at(v,20),at(v,10)]],['Front edge, facing in',v=>[at(v,3),at(v,12,1),at(v,3,1)]],['Two small ones, right beside guests',v=>[at(v,2),at(v,14,1),at(v,5,1)]]]
const ROUNDS=[
 {ask:'9 a.m. The hall is quiet.',more:'Three guests, and a neighbor on the phone.',need:66,most:59},
 {ask:'Noon. The hall is packed.',more:'Your guests are leaning in, and your neighbor is giving a talk.',need:78,most:62},
 {ask:'The show’s sound team is here with a meter.',more:'They’re standing at the edge of your booth.',need:82,most:66,edge:70}]
const spk=(x,y,a,on)=>`<g class="spk" opacity="${on?1:0}" transform="translate(${x} ${y}) rotate(${a})"><path d="M20-30a46 46 0 0 1 0 60M36-44a68 68 0 0 1 0 88" fill="none" stroke="#0b5ae8" stroke-width="5" stroke-linecap="round"/><rect x="-16" y="-20" width="30" height="40" rx="6" fill="#0f1b36"/><circle cx="2" cy="0" r="10" fill="#7ccaff"/></g>`
const guest=(x,y,h)=>`<image href="${h}" x="${x-28}" y="${y-36}" width="56" height="72"/>`
export function mount(host){
 const ui=game(host,{title:'Keep the Neighbors Happy',intro:'Your guests want to hear you. The booth across the aisle doesn’t.',
  style:`.board svg{display:block;width:100%}.wheres{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.wheres button{border-radius:16px;min-height:60px}.vol{margin-top:14px}.levels{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px}.level{padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--white);font-weight:600}.level span{display:block;font-size:15px;font-weight:500;color:var(--slate)}.level.ok{border-color:#2fb57c}.level.no{border-color:#b4401f}.level[hidden]+*{grid-column:auto}.levels:has(.edge:not([hidden])){grid-template-columns:repeat(3,1fr)}.check{min-width:min(100%,220px);min-height:56px;font-size:18px}@media(max-width:600px){.wheres,.levels,.levels:has(.edge:not([hidden])){grid-template-columns:1fr;gap:8px}.wheres button{min-height:52px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 760 270" role="img" aria-label="Two booths seen from above, with an aisle between them"></svg></div><div class="wheres" role="group" aria-label="Where the speaker goes"></div><label class="vol">Volume<b class="num"></b><input type="range" min="60" max="100" step="1" value="92"></label><div class="levels"><div class="level mine">Your guests<span></span></div><div class="level next-door">The neighbor<span></span></div><div class="level edge" hidden>The show’s meter<span></span></div></div><div class="row"><button type="button" class="main check">Start the demo</button></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let round=0,spot=0,done
 $('.wheres').append(...SPOTS.map(([n],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{spot=i;draw();if(!done)say(ROUNDS[round].ask,ROUNDS[round].more)};return b}))
 const now=()=>SPOTS[spot][1](+$('input').value)
 const tell=(el,ok,t)=>{el.classList.toggle('ok',ok);el.classList.toggle('no',!ok);el.querySelector('span').textContent=t}
 const draw=()=>{
  const r=ROUNDS[round],[g,n,e]=now(),v=+$('input').value
  $$('.wheres button').forEach((b,i)=>b.setAttribute('aria-pressed',i===spot));$('.num').textContent=v<72?'Low':v<84?'Medium':v<93?'High':'Very high';$('input').setAttribute('aria-valuetext',$('.num').textContent)
  tell($('.mine'),g>=r.need,g<r.need-6?'Can’t hear you':g<r.need?'Straining to hear':'Can hear you');tell($('.next-door'),n<=r.most,n>r.most+6?'Can’t think':n>r.most?'Annoyed':'Not bothered')
  $('.edge').hidden=!r.edge;if(r.edge)tell($('.edge'),e<=r.edge,e>r.edge?'Over the limit':'Under the limit')
  $('.board svg').innerHTML='<rect width="760" height="270" fill="#f1f7ff"/><rect x="330" width="110" height="270" fill="#dae5f3"/><text x="385" y="142" text-anchor="middle" font-size="19" font-weight="600" fill="#4a5a75">Aisle</text><rect x="26" y="26" width="300" height="218" rx="8" fill="#ffffff"/><path d="M322 30H30V240H322" fill="none" stroke="#0b5ae8" stroke-width="8"/><rect x="444" y="26" width="290" height="218" rx="8" fill="#ffffff"/><path d="M448 30H730V240H448" fill="none" stroke="#7488a6" stroke-width="8"/><text x="50" y="66" font-size="20" font-weight="650" fill="#0843b3">Your booth</text><text x="560" y="66" font-size="20" font-weight="650" fill="#4a5a75">Next door</text>'+guest(166,104,'/cast-bear.svg')+guest(212,148,'/cast-bear.svg')+guest(166,192,'/cast-bear.svg')+guest(560,148,n>r.most?'/cast-oops.svg':'/cast-bear.svg')+(spot===0?spk(56,148,0,1):spot===1?spk(296,148,180,1):spk(270,104,180,1)+spk(270,192,180,1))+(r.edge?'<g transform="translate(330 226)"><rect x="-13" y="-30" width="26" height="46" rx="6" fill="#0f1b36"/><rect x="-8" y="-24" width="16" height="13" rx="2" fill="'+(e>r.edge?'#ff5a36':'#2fb57c')+'"/></g>':'')
 }
 $('input').oninput=()=>{draw();if(!done)say(ROUNDS[round].ask,ROUNDS[round].more)}
 $('.check').onclick=()=>{
  const r=ROUNDS[round],[g,n,e]=now()
  if(g<r.need&&(n>r.most||r.edge&&e>r.edge))return say('Too loud next door, and too quiet here.','Volume can’t fix this one. Move the speaker.',true)
  if(g<r.need)return say('Your guests can’t hear you.','Turn it up, or move it closer.',true)
  if(r.edge&&e>r.edge)return say('Over the show’s limit.','Closer to your guests means you can turn it down.',true)
  if(n>r.most)return say('Your neighbor just walked over.',spot?'Bring it down a little.':'The speaker is pointing right at them. Try another spot.',true)
  round++;done=true;$$('.wheres button').forEach(b=>{b.disabled=true});$('input').disabled=true;$('.check').hidden=true;$('.next').hidden=false;steps($('.steps'),Array(round).fill('ok'),3);const over=round===3;$('.next').textContent=over?'Play again':'Next'
  say('Everyone’s happy.',['Quiet halls are easy. Now it fills up.','Pointing inward did most of the work.','Close, aimed in, and turned down.'][round-1]);if(over)ui.win('Your booth sounds great.','And the neighbors brought you coffee.');$('.next').focus({preventScroll:true})
 }
 const begin=()=>{done=false;if(round===3){round=0;spot=0;$('input').value=92}ui.unwin();$$('.wheres button').forEach(b=>{b.disabled=false});$('input').disabled=false;$('.check').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(round).fill('ok'),3);draw();say(ROUNDS[round].ask,ROUNDS[round].more)}
 $('.next').onclick=()=>{begin();$('.wheres button').focus({preventScroll:true})}
 begin()
}
