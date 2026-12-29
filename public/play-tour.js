// Size Up the Show: five crowds, and three choices. Every dot turns blue when it can hear, and dark when it can see too.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6',L='#dae5f3'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>',dot=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'
const SOUND=['On stands','Hung up high','Hung, plus towers'],HEARS=[5,11,18],SEES=7
// name, about how many people, rows, roof, the right sound, screens, and barricade, and what's wrong when they don't match
const SHOWS=[
 ['A jazz trio in a club','150 people. The ceiling is 12 feet high.',4,0,false,false,{high:'There’s no room to hang them. The ceiling is 12 feet up.',screen:'Everyone’s close enough to read the drummer’s watch. Skip the screens.',fence:'It’s a quiet crowd at small tables. They don’t need a fence.'},'Two speakers, and no fuss. That’s a club.'],
 ['A pop singer in a theater','1,800 people in seats, on three levels.',7,1,false,false,{low:'The back half can’t hear.',high:'Towers block the view, and the hung speakers already reach the back.',screen:'They can see her face from the last row. Skip the screens.',fence:'Everyone has a seat, so nobody is pushing forward.'},'Hung speakers reach the balcony. The view is good from every seat.'],
 ['A rock tour in an arena','12,000 people. The floor is standing room.',11,1,true,true,{low:'Most of the room can’t hear.',high:'You don’t need towers indoors here. The hung speakers reach the back.',screen:'From back there, the singer looks like a thumbnail. Add screens.',fence:'A standing crowd is pushing toward the stage. Protect the front row.'},'Now the last row can hear and see, and the front row is safe.'],
 ['The main stage at a festival','30,000 people in a field, all standing.',17,2,true,true,{low:'The back of the field can’t hear.',screen:'Nobody past the food trucks can see. Add screens.',fence:'A standing crowd is pushing toward the stage. Protect the front row.'},'The towers cover the back of the field, and they play a little late on purpose.'],
 ['An orchestra in a concert hall','1,500 people in seats, in a hall built for music.',7,3,false,false,{low:'It works, but listen first. What does this hall do by itself?',high:'It works, but listen first. What does this hall do by itself?',screen:'People come to listen, and every seat has a view.',fence:'The cellos aren’t expecting a rush.'},'The hall carries the music. Sometimes the best sound system is a good room.']]
export function mount(host){
 const ui=game(host,{title:'Size Up the Show',intro:'Five shows, five crowds. Give each one what it needs, and nothing it doesn’t.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.board circle{transition:fill .3s}.key{display:flex;flex-wrap:wrap;gap:4px 18px;margin:10px 0 0;font-size:15px;color:var(--slate)}.key span{display:flex;gap:7px;align-items:center}.key i{width:13px;height:13px;border-radius:50%;background:var(--c)}
.opts{display:grid;gap:12px;margin-top:14px}.opts>div{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.opts b{flex:0 0 92px;font-size:16px}.opts button{flex:1 1 0;min-height:52px;padding:8px 10px;border-width:2px;border-radius:14px}.open{display:block;width:100%;min-height:56px;margin-top:14px;font-size:18px}@media(max-width:600px){.opts b{flex:1 1 100%;margin-bottom:-4px}.opts button{font-size:15px;padding:6px}.opts .two{display:grid;grid-template-columns:1fr 1fr;gap:6px 8px}.opts .two b{grid-row:1;margin:0}}@media(min-width:760px){.opts .two{display:grid;grid-template-columns:92px 1fr 92px 1fr}.opts .two b:nth-of-type(2){padding-left:12px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img"></svg></div><p class="key"><span style="--c:#8fa1b8"><i></i>Can’t hear</span><span style="--c:#3f9dff"><i></i>Can hear</span><span style="--c:#0843b3"><i></i>Can hear and see</span></p><div class="opts"><div class="snd"><b id="s">Speakers</b></div><div class="two"><b>Screens</b><button type="button" data-k="screen"></button><b>Barricade</b><button type="button" data-k="fence"></button></div></div><button type="button" class="main open">Open the doors</button><button type="button" class="main next" hidden>Next show</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0,now,done
 $('.snd').append(...['None',...SOUND].map((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.dataset.s=i-1;b.onclick=()=>{now.sound=i-1;draw()};return b}))
 const draw=()=>{
  const [name,,rows]=SHOWS[at],hall=at===4,gap=Math.min(rows<5?86:62,400/rows),r=Math.min(16,gap*.36),reach=hall?rows:now.sound<0?1:HEARS[now.sound]
  let k=rect(0,0,1000,560,F)+rect(330,18,340,86,at===3?S:D,10)+rect(330,92,340,14,K)+(at===3?'<path d="M300 24L500 -18L700 24Z" fill="'+K+'"/>':'')
   +[[0,1],[1,2],[3,1],[4,1]].slice(0,hall?4:3).map(([i])=>dot(400+i*50,56,12,Y)).join('')+rect(494,46,12,40,W,4)
  if(now.sound===0)k+=[290,710].map(x=>rect(x-20,56,40,54,K,6)+dot(x,90,11,T)+dot(x,70,7,T)).join('')
  if(now.sound>0)k+=[[270,-1],[730,1]].map(([x,s])=>[0,1,2,3,4].map(i=>'<g transform="rotate('+(-s*i*5)+' '+x+' 30)">'+rect(x-24,14+i*20,48,17,K,4)+rect(x-18,24+i*20,36,3,B)+'</g>').join('')).join('')
  if(now.screen)k+=[110,790].map(x=>rect(x,14,120,82,K,6)+rect(x+6,20,108,70,M,3)+dot(x+60,50,16,W)+'<path d="M'+(x+30)+' 90a30 26 0 0 1 60 0z" fill="'+W+'"/>').join('')
  if(now.fence)k+=rect(300,118,400,7,E,3)+Array.from({length:21},(_,i)=>rect(300+i*19.8,114,4,18,E)).join('')
  for(let y=0;y<rows;y++){const n=Math.min(9+Math.round(y*(rows>12?1.3:1.6)),rows>12?30:24),w=Math.min(940,rows<5?400+y*80:rows<8?380+y*76:240+y*(rows>12?48:56));for(let x=0;x<n;x++){const cx=500-w/2+w*x/(n-1),cy=146+y*gap;if(now.sound===2&&Math.abs(cy-(146+9*gap))<gap&&[270,730].some(t=>Math.abs(cx-t)<26))continue;k+=dot(cx.toFixed(1),cy.toFixed(1),r.toFixed(1),y>=reach?'#8fa1b8':y<SEES||now.screen?D:M)}}
  if(now.sound===2)k+=[270,730].map(x=>{const y=146+Math.min(9,rows-1)*gap;return rect(x-22,y-34,44,52,K,6)+[0,1,2].map(i=>rect(x-16,y-26+i*13,32,4,B)).join('')}).join('')
  $('svg').innerHTML=k;$('svg').setAttribute('aria-label',name+', seen from above. '+(reach>=rows?'Everyone':'Only the front')+' can hear. '+(now.screen||rows<=SEES?'Everyone':'Only the front')+' can see.')
  $$('.snd button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===now.sound))
  for(const b of $$('[data-k]')){const on=now[b.dataset.k];b.setAttribute('aria-pressed',on);b.textContent=on?'Yes':'No';b.setAttribute('aria-label',(b.dataset.k==='screen'?'Screens':'Barricade')+': '+(on?'yes':'no'))}
 }
 for(const b of $$('[data-k]'))b.onclick=()=>{now[b.dataset.k]=!now[b.dataset.k];draw()}
 const lock=v=>{for(const b of $$('.opts button'))b.disabled=v;$('.open').hidden=v}
 const open=()=>{now={sound:-1,screen:false,fence:false};done=false;lock(false);$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),SHOWS.length);say(SHOWS[at][0],SHOWS[at][1]);draw()}
 $('.open').onclick=()=>{
  const [,,,want,screen,fence,why,good]=SHOWS[at],w=want===3?-1:want
  if(now.sound!==w)return say('Not quite',now.sound<0?'Nobody can hear past the front row.':now.sound<w?why.low:why.high||why.low,true)
  if(now.screen!==screen)return say('Not quite',why.screen,true)
  if(now.fence!==fence)return say('Not quite',why.fence,true)
  at++;lock(true);steps($('.steps'),Array(at).fill('ok'),SHOWS.length);const last=at===SHOWS.length;at--;draw();at++
  say('Great show',good);$('.next').textContent=last?'Play again':'Next show';$('.next').hidden=false;$('.next').focus({preventScroll:true})
  if(last)ui.win('You can size up any show.','Ask how far the last person is, and whether they’re standing.')
 }
 $('.next').onclick=()=>{if(at===SHOWS.length){at=0;ui.unwin()}open();$('.snd button').focus({preventScroll:true})}
 open()
}
