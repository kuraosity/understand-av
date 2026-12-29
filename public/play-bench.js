// Pass or Pull? Eight things on the workbench. Pack it, clean it, or tag it and take it out of use.
import {game,steps} from './play-kit.js'
import {S,D,B,M,W,P,K,Y,O,T,E,C,G,L,rect,dot,line,fill,word,base} from './play-art.js'
const loops=c=>[0,1,2].map(i=>'<ellipse cx="500" cy="'+(196-i*16)+'" rx="'+(170-i*4)+'" ry="70" fill="none" stroke="'+c+'" stroke-width="22"/><ellipse cx="500" cy="'+(192-i*16)+'" rx="'+(170-i*4)+'" ry="70" fill="none" stroke="#ffffff" stroke-width="4" opacity=".25"/>').join('')
const plug=pins=>rect(330,120,210,130,K,30)+line('M330 185H60',K,34)+pins.map(([y,w,round])=>round?rect(540,y-13,w,26,E,13):rect(540,y-9,w,18,Y,3)).join('')
const mic='<g transform="translate(500 186) rotate(-24)">'+rect(-20,-26,230,52,K,22)+rect(-34,-36,26,72,E,8)+dot(-78,0,62,E)+line('M-124 -22H-32M-134 0H-22M-124 22H-32M-100 -48V48M-78 -58V58M-56 -48V48',T,5)
const ITEMS=[
 ['A power cord with a cut in its cover',loops(O)+fill('M628 238L672 214L690 236L648 262Z','#02040b')+line('M640 244L676 226',G,7)+line('M646 252L682 234',W,6),2,'Tape would only hide it. Tag it, and let a qualified person repair or replace it.'],
 ['A microphone cable, coiled and tested',loops(S)+rect(312,150,44,86,K,8)+word(500,214,'',W),0,'Good cover, solid ends, and it passed the tester while you wiggled it.'],
 ['A mic that works, with lipstick on the grille',mic+fill('M-116 -30C-96 -44 -84 -30 -76 -36C-66 -44 -54 -40 -46 -26C-62 -4 -96 -6 -116 -30Z',C,'opacity=".85"')+'</g>',1,'Wipe it down the way the maker recommends, then pack it.'],
 ['A power cord with only two of its three pins',plug([[152,86],[188,86]])+dot(556,226,9,'#02040b')+line('M612 226H690',C,6,'stroke-dasharray="10 10"'),2,'The round pin keeps people safe if something goes wrong. Without it, the cord is done.'],
 ['A projector with a dusty filter',rect(300,100,400,176,W,26,'stroke="'+E+'" stroke-width="6"')+dot(400,188,58,K)+dot(400,188,40,M)+rect(500,136,166,110,T,10)+Array.from({length:26},(_,i)=>dot(512+(i*37)%144,148+(i*23)%90,6+(i%3)*2,L,'opacity=".9"')).join('')+rect(330,276,50,18,K,5)+rect(620,276,50,18,K,5),1,'Dust makes it run hot. Clean the filter, then check the picture.'],
 ['A stage light with its safety cable attached',line('M440 60H560',E,16)+rect(484,52,32,56,T,6)+line('M418 190V108H582V190',T,13)+rect(420,128,160,120,K,26)+dot(500,188,46,Y)+dot(500,188,30,W)+line('M530 66C640 70 640 170 582 172',B,8),0,'The clamp is tight, the lens is clean, and the safety cable is on.'],
 ['A cable that crackles when you bend it',loops('#4a5a75')+[[720,96],[766,140],[742,186]].map(([x,y])=>line('M'+x+' '+y+'l22 -10l-6 18l22 -8',O,8)).join(''),2,'A wire is breaking inside. It works today, and it’ll fail during the show.'],
 ['The show laptop, updated and charged',rect(350,70,300,186,K,14)+rect(364,84,272,158,S,6)+fill('M300 256H700L726 286H274Z',E)+line('M464 164L490 190L540 136',W,15),0,'Updates are done days ahead, and the charger is in the case.']]
const CALLS=['Pack it','Clean it','Tag it out'],TIP=[['It’s ready to go','Nothing’s wrong with this one, so it can go in the case.'],['It just needs a clean','It works. Give it a clean, and it can go to the show.'],['Don’t send that to a show','Look again. Would you trust it in front of 400 people?']]
export function mount(host){
 const ui=game(host,{title:'Pass or Pull?',intro:'Eight things are on the bench. Decide what goes to the show, what needs a clean, and what stays behind.',
  style:base+`.board{background:#fff2e4}.next{width:100%;margin-top:14px;min-height:54px}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 330" role="img"></svg></div><div class="picks" style="--n:3;--m:3"></div><button type="button" class="main next" hidden>Next item</button>'})
 const {$,$$,say}=ui;$('.board').before($('.say'));let at=0
 const draw=done=>{const i=ITEMS[done?at-1:at];$('svg').innerHTML=rect(0,0,1000,330,'#fff2e4')+[82,164,246].map(y=>line('M0 '+y+'H1000','#d8935a',3,'opacity=".6"')).join('')+'<ellipse cx="500" cy="272" rx="290" ry="30" fill="#0f1b36" opacity=".14"/>'+i[1]+(done?'<g transform="translate(850 60) rotate(8)">'+rect(-90,0,180,120,[G,B,C][i[2]],14)+dot(0,20,9,'#fff2e4')+word(0,84,['Packed','Clean','Don’t use'][i[2]],i[2]===2?W:K,32)+'</g>':'');$('svg').setAttribute('aria-label',i[0])}
 const open=()=>{draw();$('.picks').hidden=false;$('.next').hidden=true;steps($('.steps'),Array(at).fill('ok'),8);say(ITEMS[at][0],'What do you do with it?')}
 const pick=n=>{const i=ITEMS[at];if(n!==i[2])return say(...TIP[i[2]],true);at++;draw(true);const last=at===8;steps($('.steps'),Array(at).fill('ok'),8);say(['In the case','Good as new','Out of use'][n],i[3]);$('.picks').hidden=true;$('.next').textContent=last?'Play again':'Next item';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win('Three to pack, two to clean, three left behind.','You found all of it in the shop, days before the show.')}
 $('.picks').append(...CALLS.map((t,n)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>pick(n);return b}))
 $('.next').onclick=()=>{if(at===8){at=0;ui.unwin()}open();$('.picks button').focus({preventScroll:true})}
 open()
}
