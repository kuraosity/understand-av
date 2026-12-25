// Grab the Cable: a job comes up, and you pick the plug by its picture. The names appear after you choose.
import {game,steps,shuffle} from './play-kit.js'
const NAME={hdmi:'HDMI','usb-c':'USB-C',displayport:'DisplayPort',bnc:'BNC, for SDI',xlr:'XLR',xlr5:'Five-pin XLR, for DMX',jack:'Quarter-inch TS',mini:'Mini plug',rca:'RCA',speakon:'speakON',ethernet:'Ethernet'}
const JOBS=[
 ['The singer’s microphone needs to reach the mixer.','xlr',['hdmi','rca'],'Three pins and a lock. It’s the standard plug for microphones.'],
 ['Put a laptop’s slides on the TV beside it.','hdmi',['bnc','xlr'],'One cable carries the picture and the sound.'],
 ['A camera at the back of the ballroom feeds the switcher.','bnc',['hdmi','mini'],'SDI goes a long way, and the collar twists to lock.'],
 ['The amplifier has to drive a big passive speaker.','speakon',['xlr','jack'],'It carries plenty of power and twists to lock. Never use a guitar cable here.'],
 ['Tell the stage lights what to do.','xlr5',['xlr','speakon'],'Five pins carry DMX. Some lights use a three-pin version, so read the label.'],
 ['A guitar player walks up and looks for a DI box.','jack',['mini','xlr5'],'One black ring means one signal, straight from the instrument.'],
 ['Play music from a laptop’s headphone socket.','mini',['jack','usb-c'],'It’s the small one. Two black rings split it into left and right.'],
 ['The streaming laptop needs a wired internet connection.','ethernet',['usb-c','rca'],'It has a clear plug with a clip. A wire is steadier than Wi-Fi.'],
 ['A DJ’s old turntable has a red and white pair of plugs.','rca',['jack','bnc'],'Each plug carries one side: red for right, white for left.'],
 ['A new laptop has only small oval sockets.','usb-c',['displayport','hdmi'],'It fits either way up. Check that the socket can send video.']]
const TOTAL=6
export function mount(host){
 const ui=game(host,{title:'Grab the Right Cable',intro:'Six jobs on a busy show day. Pick the plug by its picture.',
  style:`.job{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;min-height:96px;padding:14px 20px}.job img{width:74px;height:78px}.job p{font-size:clamp(19px,2.6vw,23px);line-height:1.38;letter-spacing:-.025em;font-weight:650;text-wrap:pretty}
.plugs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}.plugs button{display:block;padding:8px 8px 10px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:16px;color:var(--ink);opacity:1}.plugs button:disabled{background:var(--white);color:var(--slate)}.plugs button:active:enabled{scale:1;translate:0 3px;border-bottom-width:2px;margin-bottom:3px}.plugs img{display:block;width:100%;height:auto;aspect-ratio:1.6;border-radius:10px}.plugs b{display:grid;place-items:center;min-height:42px;margin-top:6px;font-size:16px;line-height:1.25}
.plugs button.yes{background:var(--signal);border-color:var(--deep);color:var(--white)}.plugs button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}
@media(max-width:560px){.job{padding:12px 14px;gap:12px}.job img{width:56px;height:60px}.plugs{grid-template-columns:1fr;gap:9px}.plugs button{display:grid;grid-template-columns:132px 1fr;align-items:center;padding:7px}.plugs b{margin:0}}`,
  html:'<div class="steps"></div><div class="board job"><img src="/cast-bear.svg" alt="" width="74" height="78"><p></p></div><div class="plugs" role="group" aria-label="Plugs"></div><button type="button" class="main next" hidden>Next job</button>'})
 const {$,$$,say}=ui
 let deck,marks,row
 const deal=()=>{
  const [job,right,wrong,why]=deck[marks.length]
  $('.job p').textContent=job;$('.job img').src='/cast-bear.svg';$('.next').hidden=true;ui.unwin();steps($('.steps'),marks,TOTAL)
  $('.plugs').replaceChildren(...shuffle([right,...wrong]).map((k,i)=>{
   const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML='<img src="/plug-'+k+'.svg" width="320" height="200" alt=""><b>Plug '+'ABC'[i]+'</b>';b.setAttribute('aria-label','Plug '+'ABC'[i]+': '+LOOK[k])
   b.onclick=()=>{
    const ok=k===right;row=ok?row+1:0;marks.push(ok?'ok':'miss')
    $$('.plugs button').forEach(x=>{x.disabled=true;x.querySelector('b').textContent=NAME[x.dataset.k];x.setAttribute('aria-label',NAME[x.dataset.k]);if(x.dataset.k===right)x.className='yes'});if(!ok){b.className='nope';$('.job img').src='/cast-oops.svg'}
    steps($('.steps'),marks,TOTAL);say(ok?(row>2?'Yes. '+row+' in a row':'Yes, '+NAME[k]):'It’s '+NAME[right],why,!ok)
    const n=marks.filter(m=>m==='ok').length,over=marks.length===TOTAL
    $('.next').textContent=over?'Play again':'Next job';$('.next').hidden=false
    if(over){if(n>=5)ui.win('You know your cables.',n+' of '+TOTAL+' right.');else say(n+' of '+TOTAL+' this time',why+' Get 5 right to finish this one.')}
    $('.next').focus({preventScroll:true})
   }
   return b}))
  say('Which plug would you grab?',row>1?row+' in a row so far.':'Look at the side view and the face.')
 }
 const begin=()=>{deck=shuffle(JOBS).slice(0,TOTAL);marks=[];row=0;deal()}
 $('.next').onclick=()=>{marks.length===TOTAL?begin():deal();$('.plugs button').focus({preventScroll:true})}
 begin()
}
// What each picture shows, for people who listen to the page.
const LOOK={hdmi:'flat, with two cut corners','usb-c':'small oval',displayport:'flat, with one cut corner',bnc:'round, with a twist collar and one center pin',xlr:'round metal, three pins',xlr5:'round metal, five pins',jack:'large round shaft, one black ring',mini:'small round shaft, two black rings',rca:'center pin inside a metal ring',speakon:'fat round plug with a twist lock',ethernet:'clear square plug with a clip'}
