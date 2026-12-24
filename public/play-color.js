// Match the Camera: the light changes, and you bring the picture back to white.
import {game,sound,steps,pick} from './play-kit.js'
// Approximate color of a white light at a given temperature.
const rgb=k=>{const t=k/100,c=v=>Math.max(1,Math.min(255,v));return t<=66?[255,c(99.47*Math.log(t)-161.12),c(138.52*Math.log(t-10)-305.04)]:[c(329.7*Math.pow(t-60,-.1332)),c(288.12*Math.pow(t-60,-.0755)),255]}
export function mount(host){
 const ui=game(host,{title:'Match the Camera by Eye',noise:false,
  intro:'The stage light just changed and the camera’s picture has a color cast. Move the camera setting until the curtain looks white.',
  style:`.shot{position:relative;aspect-ratio:1.9;overflow:hidden}.shot img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.shot i{position:absolute;inset:0;mix-blend-mode:multiply}.card{position:absolute;right:12px;bottom:12px;padding:10px 14px;border-radius:9px;background:#ffffff;color:var(--ink);font-size:14px;font-weight:600}.set{margin-top:14px}.ends{display:flex;justify-content:space-between;font-size:14px;color:var(--slate)}`,
  html:'<div class="board"><div class="shot"><img src="/stage-lighting-cover.webp" width="1280" height="720" alt="A lectern in front of a white curtain, seen through the camera" loading="lazy"><i></i><span class="card">True white</span></div></div><div class="set"><label>Camera white balance <b></b><input type="range" min="2800" max="7000" step="100" value="5600"></label><div class="ends" aria-hidden="true"><span>2800 K</span><span>7000 K</span></div></div><div class="row"><button type="button" class="main lock">Lock it in</button><div class="steps"></div></div>'})
 const {$,say}=ui,cam=$('input'),tint=$('.shot i')
 let light,marks=[],done=false
 const paint=()=>{
  const l=rgb(light),c=rgb(+cam.value),r=l.map((v,i)=>v/c[i]),top=Math.max(...r)
  tint.style.background='rgb('+r.map(v=>Math.round(255*Math.pow(v/top,.85)))+')'
  cam.previousElementSibling.textContent=cam.value+' K';cam.setAttribute('aria-valuetext',cam.value+' kelvin. '+(Math.abs(light-cam.value)<250?'The picture looks neutral.':light<cam.value?'The picture looks warm.':'The picture looks cool.'))
 }
 const begin=()=>{
  done=false;ui.unwin();cam.disabled=false
  const from=+cam.value;light=pick([2900,3200,3600,4300,5000,5600,6200,6700].filter(k=>Math.abs(k-from)>900))
  steps($('.steps'),marks,3);$('.lock').textContent='Lock it in';paint()
  say(light<from?'The picture went warm':'The picture went cool','Compare the curtain with the true white card in the corner.')
 }
 cam.oninput=paint
 $('.lock').onclick=()=>{
  if(done){if(marks.length===3)marks=[];return begin()}
  done=true;cam.disabled=true
  const off=Math.abs(light-cam.value),ok=off<=500
  marks.push(ok?'ok':'miss');steps($('.steps'),marks,3)
  say(off===0?'Exactly right':off<=200?'You can’t tell them apart':ok?'Close enough for a second camera to match':'Still a color cast','The light was '+light+' K and you set '+cam.value+' K, so you were '+off+' K off.',!ok)
  $('.lock').textContent=marks.length===3?'Play again':'Next light'
  const n=marks.filter(m=>m==='ok').length
  if(marks.length===3&&n>=2)ui.win('You have a camera eye.',n+' of 3 lights matched within 500 K.');else ok?sound.good():sound.bad()
 }
 begin()
}
