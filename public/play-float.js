// Save the Floating Head: a bear in a black hoodie, in front of a black curtain, on camera. Pick what brings the rest of him back.
import {game,steps,shuffle} from './play-kit.js'
// what he looks like, the problem, the choices: [name, look, what happens, right]
const ROUNDS=[
 ['dark','Where did the rest of him go?','Black hoodie, black curtain. What brings him back?',[['Add a light behind him','rim','Back light draws a bright edge around his head and shoulders.',1],['Turn up the front light','burn','His face gets whiter, the camera closes down, and everything else gets darker.'],['Zoom in on his face','near','Now it’s a bigger floating head.']]],
 ['dark','Next venue, and there’s nowhere to hang a back light','The lights on the floor still work.',[['Light the curtain','cloth','The curtain is lighter than his hoodie now, so you can see his shape.',1],['Turn up the front light','burn','That’s the trap again. The face was never the problem.'],['Turn all the lights off','off','Well, his head isn’t floating anymore.']]],
 ['dark','This room has no spare lights at all','He did bring a suitcase.',[['Try the gray hoodie','gray','A mid-tone stands out by itself. No lights needed.',1],['Try the navy hoodie','navy','Navy this dark looks black on camera.'],['Hang a darker curtain','dark','It’s as dark as it gets already.']]],
 ['burn','Somebody turned the front light all the way up','His face is nearly white, and the rest is gone.',[['Front light down, camera open','soft','The face is natural, and the camera can see into the dark again.',1],['Close the camera more','off','The face is better. Everything else is gone.'],['Add more front light','burn','Whiter still.']]]]
const LOOKS={dark:'His head and paws float in a black picture.',rim:'A bright edge outlines his head and shoulders.',burn:'His face is almost white, and the rest is black.',near:'A large floating head fills the picture.',cloth:'The curtain glows blue behind him, and his whole shape is clear.',off:'The picture is black.',gray:'His gray hoodie stands out from the curtain.',navy:'His navy hoodie looks black.',soft:'His face looks natural, and you can see his hoodie and the curtain.'}
const bear=(c,f)=>'<img class="b '+c+'" src="'+f+'" width="400" height="420" alt="">'
export function mount(host){
 const ui=game(host,{title:'Save the Floating Head',intro:'You’re looking at the camera’s picture. Tap an idea to see what it does.',
  style:`.say{margin:0 0 14px}.cam{position:relative;aspect-ratio:1.9;overflow:hidden;background:#02040b}.cloth{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#3f9dff 0 4%,#0843b3 7%,#3f9dff 11%);opacity:0;transition:opacity .4s}
.b{position:absolute;left:50%;bottom:-6%;width:46%;height:auto;translate:-50% 0;transition:opacity .4s,filter .4s,scale .4s}.edge{filter:brightness(0) invert(1) blur(2px);transform:scale(1.03);transform-origin:50% 60%;opacity:0}.lightgray{opacity:0}
.rim .edge{opacity:.95}.burn .black{filter:brightness(2.6) saturate(.55)}.near .b{scale:1.5;transform-origin:50% 20%}.cloth-on .cloth{opacity:.8}.off .black{filter:brightness(.04)}.gray .lightgray{opacity:1}.gray .black{opacity:0}.soft .cloth{opacity:.22}.soft .edge{opacity:.25}
.mark{position:absolute;inset:16px;pointer-events:none;background:linear-gradient(#fff,#fff) 0 0/26px 3px,linear-gradient(#fff,#fff) 0 0/3px 26px,linear-gradient(#fff,#fff) 100% 0/26px 3px,linear-gradient(#fff,#fff) 100% 0/3px 26px,linear-gradient(#fff,#fff) 0 100%/26px 3px,linear-gradient(#fff,#fff) 0 100%/3px 26px,linear-gradient(#fff,#fff) 100% 100%/26px 3px,linear-gradient(#fff,#fff) 100% 100%/3px 26px;background-repeat:no-repeat;opacity:.7}
.picks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.picks button{min-height:66px;padding:10px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);font-size:17px}.picks button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.picks button.yes{background:var(--signal);border-color:var(--deep);color:var(--white)}@media(max-width:600px){.picks{grid-template-columns:1fr;gap:8px}.picks button{min-height:54px}}`,
  html:'<div class="steps"></div><div class="board night"><div class="cam" role="img"><div class="cloth"></div>'+bear('edge','/cast-black.svg')+bear('black','/cast-black.svg')+bear('lightgray','/cast-gray.svg')+'<div class="mark"></div></div></div><div class="picks"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 const show=k=>{$('.cam').className='cam '+(k==='cloth'?'cloth-on':k);$('.cam').setAttribute('aria-label',LOOKS[k])}
 const deal=()=>{
  const [first,head,text,picks]=ROUNDS[at];show(first);say(head,text);$('.next').hidden=true;ui.unwin();steps($('.steps'),Array(at).fill('ok'),ROUNDS.length)
  $('.picks').replaceChildren(...shuffle(picks).map(([name,look,why,right])=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>{
   show(look);$$('.picks button').forEach(x=>x.classList.remove('nope'))
   if(!right){b.className='nope';return say(look==='off'||look==='near'?'Not quite':'That makes it worse',why+' Try another.',true)}
   b.className='yes';$$('.picks button').forEach(x=>{x.disabled=true});at++;steps($('.steps'),Array(at).fill('ok'),ROUNDS.length);const over=at===ROUNDS.length
   say('There he is',why);$('.next').textContent=over?'Play again':'Next';$('.next').hidden=false;if(over)ui.win('The whole bear is back.','Give the camera an edge to see, and leave the face alone.');$('.next').focus({preventScroll:true})};return b}))
 }
 $('.next').onclick=()=>{if(at===ROUNDS.length)at=0;deal();$('.picks button').focus({preventScroll:true})}
 deal()
}
