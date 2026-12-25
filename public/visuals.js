// Pictures for the practice workshops. The buttons and text still work without them.
const ink='#0b5ae8',blue='#0b5ae8',sky='#7ccaff',red='#b4401f',green='#0b5ae8',soft='#dae5f3'
const card=art=>'<svg viewBox="0 0 120 92" aria-hidden="true">'+art+'</svg>'
export const mics=[
 card('<g transform="rotate(38 60 46)"><path d="M51 40h18l-3 46H54z" fill="'+ink+'"/><path d="M50 36h20v7H50z" fill="'+sky+'"/><circle cx="60" cy="22" r="16" fill="'+blue+'"/><path d="M46 16h28M44 22h32M46 28h28" stroke="'+sky+'" stroke-width="2"/><rect x="57" y="54" width="6" height="11" rx="3" fill="'+sky+'"/></g>'),
 card('<path d="M34 52a27 30 0 0154 0" fill="none" stroke="'+ink+'" stroke-width="5" stroke-linecap="round"/><path d="M34 50c-6 0-8 5-8 10M88 50c6 0 8 5 8 10" fill="none" stroke="'+ink+'" stroke-width="5" stroke-linecap="round"/><path d="M34 54c0 16 6 22 20 24" fill="none" stroke="'+ink+'" stroke-width="3.500" stroke-linecap="round"/><rect x="51" y="71" width="20" height="13" rx="6.500" fill="'+blue+'"/><path d="M58 72v11M63 72v11" stroke="'+sky+'" stroke-width="1.500"/>'),
 card('<path d="M20 0h62L60 92H20z" fill="'+sky+'"/><path d="M82 0L60 92h14L98 0z" fill="#7ccaff"/><rect x="60" y="30" width="15" height="27" rx="7.500" fill="'+ink+'"/><path d="M62 37h11M62 42h11" stroke="#0b5ae8" stroke-width="1.500"/><rect x="54" y="47" width="30" height="7" rx="3" fill="'+blue+'"/><path d="M67 57c1 16-6 20-4 35" fill="none" stroke="'+ink+'" stroke-width="2.500"/><path d="M89 34l10-6M92 43h12M90 52l10 5" stroke="'+red+'" stroke-width="3" stroke-linecap="round"/>')]
const node=(x,y,w,label,note='',id='')=>'<g'+(id?' data-n="'+id+'"':'')+'><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(note?46:34)+'" rx="9" fill="#ffffff" stroke="'+soft+'" stroke-width="1.500"/><text x="'+(x+w/2)+'" y="'+(y+(note?20:22))+'" text-anchor="middle" font-size="13" font-weight="650" fill="'+ink+'">'+label+'</text>'+(note?'<text x="'+(x+w/2)+'" y="'+(y+36)+'" text-anchor="middle" font-size="11.500" fill="#4a5a75">'+note+'</text>':'')+'</g>'
const wire=(d,id)=>'<path class="wire" data-w="'+id+'" d="'+d+'"/>'
const scenes={
 feedback:{label:'A panel microphone feeds a mixer. The mixer feeds the house speaker, a recorder, and a stage monitor. Sound from the stage monitor returns to the microphone.',
  body:wire('M106 40H138','in')+wire('M222 34H254','house')+wire('M222 48H238V112H254','rec')+wire('M180 63V170','mon')+wire('M134 190H60V66','air')+node(8,17,98,'Panel mic','On')+node(138,17,84,'Mixer')+node(254,11,98,'House','Turned down','house')+node(254,89,98,'Recorder','No speaker')+node(134,170,104,'Stage monitor','Ringing','mon')+'<text class="air" x="70" y="140" font-size="12.500" font-weight="650">Sound returns</text>',
  start:{in:'bad',mon:'bad',air:'bad'},
  picks:[[{in:'bad',mon:'bad',air:'bad',house:'bad'},{house:'Louder',mon:'Ringing'}],[{in:'bad',mon:'bad',air:'bad',rec:'ok'},{mon:'Ringing'}],[{in:'ok',mon:'low',air:'off'},{mon:'Turned down'}]]},
 'signal-flow':{label:'A laptop and a lectern microphone feed a mixer. The mixer feeds the room and the recording. The laptop is missing from the recording.',
  body:wire('M106 40H138','lap')+wire('M106 150H122V104H138','mic')+wire('M222 74H238V34H254','room')+wire('M222 96H238V156H254','recmic')+wire('M222 84H246V143H254','reclap')+node(8,17,98,'Laptop','Video clip','lap')+node(8,127,98,'Lectern mic','Speech')+'<rect x="138" y="17" width="84" height="106" rx="9" fill="#ffffff" stroke="'+soft+'" stroke-width="1.500"/><text x="180" y="75" text-anchor="middle" font-size="13" font-weight="650" fill="'+ink+'">Mixer</text>'+node(254,11,98,'Room','Hears both','room')+node(254,127,98,'Recording','No laptop','rec'),
  start:{lap:'ok',mic:'ok',room:'ok',recmic:'ok',reclap:'gap'},
  picks:[[{lap:'pick',mic:'ok',room:'ok',recmic:'ok',reclap:'gap'},{lap:'Working',rec:'No laptop'}],[{lap:'ok',mic:'ok',room:'ok',recmic:'ok',reclap:'pick'},{rec:'Hears both'}],[{lap:'ok',mic:'ok',room:'pick',recmic:'ok',reclap:'gap'},{room:'Working',rec:'No laptop'}]]}
}
export function show(box,topic){
 const picks=[...box.querySelectorAll('button[aria-pressed]')]
 if(topic==='microphone-choice'){
  picks[0].parentElement.classList.add('mic-cards')
  picks.forEach((b,i)=>b.insertAdjacentHTML('afterbegin',mics[i]))
  return
 }
 const scene=scenes[topic],fig=document.createElement('div')
 fig.className='signal-picture'
 fig.innerHTML='<svg viewBox="0 0 360 '+(topic==='feedback'?222:182)+'" role="img" aria-label="'+scene.label+'">'+scene.body+'</svg>'
 picks[0].parentElement.before(fig)
 const notes=[...fig.querySelectorAll('[data-n]')].map(g=>[g.dataset.n,g.lastElementChild,g.lastElementChild.textContent])
 const set=(state,text={})=>{
  fig.querySelectorAll('.wire').forEach(w=>{w.dataset.s=state[w.dataset.w]||''})
  notes.forEach(([id,el,first])=>{el.textContent=text[id]||first})
  fig.dataset.air=state.air||''
 }
 set(scene.start)
 box.addEventListener('click',e=>{
  const b=e.target.closest('button'),i=picks.indexOf(b)
  if(i>=0)set(...scene.picks[i])
  else if(b)set(scene.start)
 })
}
