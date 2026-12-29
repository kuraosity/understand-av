// Put it where it works: a picture of the place, three spots, and one of them is right. Used by the wedding, video call, outdoor, and concert crew guides.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',C='#ff5a50',G='#3cd296',T='#4a5a75',E='#7488a6'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>'
const dot=(x,y,r,f,k='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+k+'/>'
const fill=(d,f,k='')=>'<path d="'+d+'" fill="'+f+'" '+k+'/>'
const line=(d,c,w,k='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+k+'/>'
const word=(x,y,t,c=K,s=38)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="700" fill="'+c+'">'+t+'</text>'
const put=(t,k)=>'<g transform="'+t+'">'+k+'</g>'
const waves=(x,y,a,c=S)=>put('translate('+x+' '+y+') rotate('+a+')',line('M34 -22a32 32 0 0 1 0 44M58 -40a58 58 0 0 1 0 80',c,8))
// From above. A speaker's cone faces right before it's turned.
const speaker=(x,y,a)=>put('translate('+x+' '+y+') rotate('+a+')',rect(-34,-30,52,60,K,8)+fill('M18 -30L34 -38V38L18 30Z',T))+waves(x,y,a)
const clip=(x,y)=>'<g class="new">'+dot(x,y,26,W)+rect(x-8,y-18,16,24,K,8)+line('M'+(x-13)+' '+(y+1)+'a13 13 0 0 0 26 0M'+x+' '+(y+14)+'v5',K,5)+'</g>'
const seat=(x,y,c=S)=>rect(x-19,y-17,38,34,c,9)+rect(x-19,y+9,38,10,D,5)
const seats=[355,425,495,565,635].map(y=>[170,230,290,350,410,590,650,710,770,830].map(x=>seat(x,y)).join('')).join('')
const lawn=on=>rect(0,0,1000,700,F)+rect(455,190,90,510,P)+line('M375 120Q375 24 500 24T625 120',G,18)+[392,430,500,570,608].map((x,i)=>dot(x,[72,40,26,40,72][i],15,[Y,C,Y,C,Y][i])).join('')
 +dot(500,96,32,K)+dot(456,166,32,S)+dot(544,166,32,M)+word(735,112,'Officiant')+word(735,184,'The couple')+seats+(on>0?clip(500,96)+clip(456,166):'')+(on>1?'<g class="new">'+speaker(90,290,28)+speaker(910,290,152)+'</g>':'')
const party=on=>rect(0,0,1000,700,F)+rect(330,210,340,250,P,12)+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>(r+c)%2?rect(330+c*68,210+r*62.5,68,62.5,W):'').join('')).join('')+word(500,350,'Dance floor',D)
 +rect(420,86,160,54,K,10)+[450,490,530].map(x=>rect(x,100,14,26,B,4)).join('')+speaker(270,130,52)+speaker(730,130,128)
 +rect(955,330,45,140,E)+word(880,412,'Kitchen',K,32)
 +[[130,300],[130,520],[330,585],[640,585],[870,600]].map(([x,y],i)=>[0,1,2,3,4,5].map(k=>dot(Math.round(x+72*Math.cos(k*1.047)),Math.round(y+72*Math.sin(k*1.047)),17,S)).join('')+dot(x,y,50,W,'stroke="'+P+'" stroke-width="6"')).join('')
 +(on>2?'<g class="new">'+dot(500,44,30,S)+put('translate(530 48) rotate(40)',rect(-6,-4,12,38,K,5)+dot(0,-10,13,T))+'</g>':'')+(on>3?'<g class="new">'+dot(858,592,17,C)+dot(886,592,17,C)+fill('M841 598h62l-31 36z',C)+'</g>':'')
const chair=(x,y,a)=>put('translate('+x+' '+y+') rotate('+a+')',rect(-34,-30,68,60,S,16)+rect(-34,18,68,16,D,8))
const book=(x,y,a,lit)=>put('translate('+x+' '+y+') rotate('+a+')',rect(-40,-6,80,46,T,6)+rect(-40,-30,80,26,lit?B:K,5))
const room=on=>rect(0,0,1000,700,F)+rect(40,30,920,640,W,10,'stroke="'+E+'" stroke-width="14"')+rect(330,40,340,24,K,6)+word(760,72,'Screen',K,34)
 +rect(338,220,324,360,P,60)+[[290,290,90],[290,400,90],[290,510,90],[710,290,-90],[710,400,-90],[710,510,-90],[500,632,0]].map(c=>chair(...c)).join('')
 +(on>2?rect(938,230,30,280,T)+[250,290,330,370,410,450,490].map(y=>line('M940 '+y+'H966',W,5)).join(''):fill('M938 230L752 170V570L938 510Z',Y,'opacity=".6"')+rect(938,230,30,280,Y))+word(870,212,'Window')
 +rect(34,470,20,130,E)+word(118,548,'Door')
 +(on>0?'<g class="new">'+rect(470,66,60,30,S,10)+dot(500,88,12,K)+fill('M488 100L170 600H830L512 100Z',B,'opacity=".2"')+'</g>':'')
 +(on>1?'<g class="new">'+dot(500,390,36,K)+dot(500,390,12,G)+line('M452 350a62 62 0 0 0 0 80M548 350a62 62 0 0 1 0 80',S,8)+'</g>':'')
 +(on>2?line('M500 354V262',K,6)+book(500,240,0,true)+book(395,510,90,true)+book(605,400,-90,false)+(on>3?'<g class="new">'+dot(395,510,30,C)+line('M383 498L407 522',W,8)+'</g>':waves(392,470,-90,C)):'')
// The outdoor stage, from the side
const sky=[['#7ccaff','#f1f7ff'],['#7ccaff','#c2e0ff'],['#7488a6','#c2e0ff'],['#7488a6','#dae5f3'],['#4a5a75','#7488a6']]
const field=on=>{const wind=on===1,rain=on===3,storm=on>3
 return '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sky[Math.min(on,4)][0]+'"/><stop offset="1" stop-color="'+sky[Math.min(on,4)][1]+'"/></linearGradient></defs>'+rect(0,0,1000,700,'url(#sky)')
 +(on===0?dot(860,110,62,Y)+[0,45,90,135,180,225,270,315].map(a=>put('translate(860 110) rotate('+a+')',line('M84 0H112',Y,12))).join(''):[[120,90,1],[830,120,1.1],...(rain||storm?[[480,60,1.3],[660,80,1]]:[])].map(([x,y,s])=>put('translate('+x+' '+y+') scale('+s+')',rect(-90,-10,190,50,rain||storm?T:W,25)+dot(-30,-10,42,rain||storm?T:W)+dot(36,-16,52,rain||storm?T:W))).join(''))
 +fill('M0 520Q250 488 500 520T1000 516V700H0Z',G)+fill('M0 520Q250 488 500 520T1000 516V700H0Z',K,'opacity=".12"')
 // the building
 +rect(0,330,130,210,P)+fill('M-10 330L65 270L142 330Z',D)+rect(44,440,46,100,S,4)+rect(18,362,32,40,W,4)+rect(82,362,32,40,W,4)
 // stage, roof, and wall
 +rect(210,250,16,250,E)+rect(604,250,16,250,E)+fill('M186 262L415 176L644 262Z',S)+rect(186,254,458,18,D)+rect(300,300,230,132,K,8)+fill('M308 308H522V424H308Z',M)+line('M330 390Q370 330 412 372T500 350',W,8)+rect(196,480,438,54,K,6)
 +rect(232,372,42,108,K,8)+dot(253,448,14,T)+dot(253,412,9,T)+rect(556,372,42,108,K,8)+dot(577,448,14,T)+dot(577,412,9,T)
 +[218,612].map(x=>fill('M'+(x-40)+' 536h80l-8 -26h-64z',T)).join('')
 +(on<2?'<g class="'+(wind?'flap':'')+'">'+fill('M262 190H568V250H262Z',Y)+word(415,234,'Music Day')+'</g>':'')
 // desk, laptop, and shade
 +(on>0?'<g class="new">'+line('M812 552V330',T,9)+fill('M692 344Q712 262 812 252Q912 262 932 344Z',S)+fill('M752 344Q764 266 812 252Q860 266 872 344Z',W)+'</g>':'')+rect(736,470,150,14,K,5)+line('M756 484V556M866 484V556',K,10)+rect(776,432,62,38,K,5)+rect(781,437,52,28,B,3)
 // cables in the grass
 +line('M560 534C590 600 640 640 730 ' +(on>3?'600':'648')+'S860 640 880 '+(on>3?'600':'600'),K,9)+(on>3?'<g class="new">'+rect(700,606,86,46,S,12)+rect(690,650,106,12,K,4)+'</g>':rect(700,628,40,30,C,8)+rect(738,628,40,30,K,8))
 // the generator, beside the desk at first and far away later
 +(on>2?put('translate(960 502) scale(.42)',gen(0,0)):'')+(on<3?gen(655,612)+(on===2?line('M700 566q24 -24 48 -8t52 -14M706 590q26 -18 50 -4t60 -12',T,9,'class="fume"'):''):'')
 +(rain||storm?[...Array(26).keys()].map(i=>line('M'+(i*41+((i%3)*9))+' '+(120+(i*97)%360)+'l-12 44',W,5,'opacity=".7" class="rain"')).join(''):'')+(wind?line('M640 130H800q40 0 40 -34t-34 -30M700 170H900M60 180H180q30 0 30 -26',W,10,'class="gust"'):'')
 +(on===4?fill('M700 110L640 230H690L664 330L770 196H716L744 110Z',Y,'class="flash"'):'')}
const gen=(x,y)=>rect(x-46,y-34,92,62,Y,10)+rect(x-34,y-22,40,34,K,5)+dot(x+24,y-6,11,K)+rect(x-34,y+26,16,12,K)+rect(x+18,y+26,16,12,K)
// what to do, what it says underneath, and three spots: name, x and y in percent, and why not (the right one has no reason)
// A concert from above: the stage at the top, the crew around it, and the crowd below
const post=(x,y,t,k,done)=>rect(x-86,y-44,172,88,W,16,'stroke="'+E+'" stroke-width="4"')+k+word(x,y+99,t,K,33)+(done?'<g class="new">'+dot(x+74,y-36,20,G)+line('M'+(x+65)+' '+(y-36)+'l7 7l12 -14',K,6)+'</g>':'')
const desk=(x,y,c)=>rect(x-62,y-22,124,44,K,8)+[-44,-22,0,22,44].map((d,i)=>line('M'+(x+d)+' '+(y-12)+'v24',T,5)+rect(x+d-7,y-8+[4,-4,8,0,6][i],14,9,c,3)).join('')
const gig=on=>rect(0,0,1000,700,F)+rect(290,40,420,270,P,10)+rect(290,296,420,14,D)+rect(290,104,420,10,E)+word(500,156,'Stage',D)
 +rect(440,180,120,84,W,10)+[[470,208,18],[530,208,18],[500,232,24]].map(d=>dot(...d,S)+dot(d[0],d[1],d[2]-7,M)).join('')+[340,380].map(x=>rect(x-16,196,32,44,K,5)).join('')+line('M500 278V290',K,6)+dot(500,276,9,K)
 +speaker(330,338,90)+speaker(670,338,90)
 +Array.from({length:5},(_,r)=>Array.from({length:15},(_,c)=>(r>1&&c>2&&c<12)?'':dot(150+c*50,446+r*52,15,r%2?M:S)).join('')).join('')
 +post(132,90,'Guitar station',rect(80,66,104,48,T,6)+[96,120,144,168].map(x=>dot(x,96,9,Y)+line('M'+x+' 88V72',Y,5)).join(''),on>0)
 +post(132,276,'Monitor desk',desk(132,276,B),on>1)
 +post(385,580,'Sound desk',desk(385,580,G),on>2)+post(615,580,'Light desk',desk(615,580,Y),0)
 +post(868,90,'Motor controls',rect(818,66,100,48,T,8)+[838,868,898].map((x,i)=>dot(x,90,11,[G,G,C][i])).join(''),on>3)
 +post(868,276,'Stage manager','<g transform="translate(-2 20)">'+rect(826,228,48,56,W,6,'stroke="'+S+'" stroke-width="5"')+line('M836 244h28M836 256h28M836 268h18',S,4)+line('M892 266c-6 -40 34 -40 28 0',K,7)+rect(886,258,12,20,K,4)+rect(914,258,12,20,K,4)+'</g>',on>4)
const from='A concert from above. The stage is at the top, with a guitar station and a monitor desk on the left, and motor controls and the stage manager on the right. The sound desk and the light desk are out in the crowd.'
const SETS={
 'concert-crew':{title:'Who Do You Call?',intro:'Five things go wrong during one concert. Send each one to the right person.',win:'The whole crew knows your name.',more:'At a small show, one person may do three of these jobs.',rounds:[
  [gig,'A guitar string snaps','The next song starts in 20 seconds. Who has a spare guitar?',from,[['The guitar station',13,10],['The sound desk',38.5,79.5,'They can mute the guitar, but they can’t change a string.'],['The stage manager',87,36.6,'They’ll call for help. Someone closer already has a guitar in hand.']],'The backline tech had one tuned and ready.'],
  [gig,'The singer points at her ear, then up','She wants more of her own voice. Who sees it?',from,[['The sound desk',38.5,79.5,'That desk mixes for the crowd. She needs the other one.'],['The monitor desk',13,36.6],['The light desk',61.5,79.5,'They can see her very well. They can’t make her louder.']],'The monitor engineer mixes for the stage, and watches it all night.'],
  [gig,'The crowd can’t hear the words','The band is louder than the singer. Who fixes that?',from,[['The monitor desk',13,36.6,'That one only changes what the band hears.'],['The guitar station',13,10,'Turning down one amp might help a little. Start with the mix.'],['The sound desk',38.5,79.5]],'The front of house engineer mixes for everyone out here.'],
  [gig,'A motor above the stage is grinding','Something overhead sounds wrong. Who needs to know now?',from,[['The light desk',61.5,79.5,'Their lights hang from it, but they don’t run it.'],['The motor controls',87,10],['The guitar station',13,10,'They should move out from under it. Someone else looks after it.']],'Tell the rigger, and keep everyone out from under it.'],
  [gig,'Empty cases are blocking the way on','The headliner walks on in five minutes. Who clears the path?',from,[['The stage manager',87,36.6],['The motor controls',87,10,'Busy with what’s overhead. This is on the floor.'],['The monitor desk',13,36.6,'Right beside the stage, but they can’t leave the desk.']],'The stage manager runs the stage, so they send the right hands.']]},
 'wedding-sound':{title:'Sound for the Big Day',intro:'Two microphones, two speakers, and one long day. Tap the spot that works.',win:'Every row heard the vows.',more:'Microphones behind the speakers, and the quiet table far away.',rounds:[
  [lawn,'Clip on the first microphone','Vows are quiet. Who needs it most?','A garden ceremony from above. Three people stand under a flower arch, facing ten rows of chairs.',[['The person leading the ceremony',50,13],['A guest in the front row',29,51,'That one would hear the guests. Go where the talking is.'],['The end of the aisle',50,93,'Too far away. It would hear birds, not vows.']],'The officiant talks the most. The second one goes on one of the couple.'],
  [lawn,'Now a pair of speakers','They should reach the guests without squealing.','The same garden. Small microphones are on two of the people under the arch.',[['Beside the arch, behind the microphones',30,11,'Squeal! They would point right at the microphones.'],['Beside the front row',9,42],['Behind the last row',9,91,'The vows would come from behind. People should hear them from the front.']],'The microphones are behind the speakers now, so they stay calm.'],
  [party,'Dinner is over. Where do toasts happen?','The speakers are on. Pick a spot for the person talking.','A reception from above, with a dance floor, two speakers aimed at it, five round tables, and a kitchen door.',[['On the dance floor, in front of the speakers',50,64,'Squeal! The speakers point right there.'],['Beside the mixer, behind the speakers',50,6.5],['By the kitchen door',89,42,'Nobody can see them, and the plates are loud.']],'Everyone can see them, and you can reach the volume.'],
  [party,'Two guests want to talk, not dance','Which table do you save for them?','The same reception. The spot for toasts is beside the mixer.',[['The table next to a speaker',13,43,'That’s the loudest seat in the room.'],['The table at the edge of the dance floor',33,84,'Close to the music, and people will bump into it.'],['The table in the far corner',87,86]],'It’s the farthest from both speakers.']]},
 'video-call-room':{title:'Set Up the Call',intro:'Seven people are here, and two are at home. Help the ones at home see and hear.',win:'It’s like they’re in the room.',more:'One camera, one microphone, and one laptop with its sound on.',rounds:[
  [room,'Where does the camera go?','People at home want to see faces.','A meeting room from above. There’s a screen on one wall, a table with seven chairs, a bright window, and a door.',[['Right under the screen',50,12],['On the side wall',9,40,'At home, they’d see ears.'],['Behind the last chair',76,91,'At home, they’d see the backs of heads.']],'When people look at the screen, they look at the camera too.'],
  [room,'Now the microphone','They should hear every seat.','The same room, with a camera under the screen.',[['In the middle of the table',50,56],['On the window sill',90,54,'It would hear traffic, and one side of the table.'],['By the door',13,61,'It would hear the hallway.']],'It’s close to everyone. Keep papers off it.'],
  [room,'Half the table looks like shadows','What would you change?','The same room, with a microphone on the table and sun coming through the window.',[['The screen',50,7,'It’s fine. The light behind people is the problem.'],['The blinds on the window',94,53],['The door',6,76,'Closing it helps the sound, not the picture.']],'Now the camera sees faces, not a bright window.'],
  [room,'Now everyone hears an echo','Two laptops are on the call. Which one goes silent?','Three laptops sit on the table. One is plugged into the microphone. One at the side is open. One is closed.',[['The laptop plugged into the microphone',50,33,'That one runs the call. Leave it on.'],['The open laptop at the side',39.5,73],['The closed laptop',60.5,57,'It’s closed, so it isn’t making a sound.']],'One room, one laptop with sound. The echo is gone.']]},
 'outdoor-events':{title:'Beat the Weather',intro:'It’s Music Day in the park, and the sky keeps changing. Tap what needs your help.',win:'Everyone went home safe.',more:'Wait at least 30 minutes after the last thunder before anyone goes back.',rounds:[
  [field,'Noon, and it’s hot','What won’t last an hour in this sun?','A sunny park with a stage, a video wall, a banner on the roof, a desk with a laptop, a generator, and a building.',[['The laptop on the desk',80.5,64],['The sandbag on the tower',21.8,75,'It’s a bag of sand. It’s having a nice day.'],['The speaker',57.5,60,'Outdoor speakers can take the heat. Look for something smaller.']],'Shade first. A laptop that gets too hot shuts itself off.'],
  [field,'The wind is close to the limit','The wind plan has a page for this. What comes down?','The same park on a windy day. The banner on the stage roof is flapping.',[['The speaker',25.3,60,'It’s heavy and tied down. Look for the biggest sail.'],['The umbrella',81,45,'Fold it, sure. Something bigger is pulling on the roof.'],['The banner on the roof',41.5,31.5]],'It was pulling on the roof like a sail. The stage crew took it down.'],
  [field,'The crew smells exhaust','What has to move?','The same park, cloudy now. A generator is running right beside the desk.',[['The generator',65.5,87],['The desk',87,68,'The desk isn’t making the smoke.'],['The video wall',41.5,53,'It’s warm, but it doesn’t burn anything.']],'It’s far from people now. Its exhaust can hurt you before you notice.'],
  [field,'Here comes the rain','Turn off the power to it, then cover it. Which one is first?','The same park in the rain. A red cable connection lies in the wet grass.',[['The stage roof',30,34,'It’s a roof. This is its big moment.'],['The cable connection in the grass',73.9,92],['The sandbag',61.2,75,'Wet sand still weighs the same.']],'It’s off the ground and covered. Water and plugs don’t mix.'],
  [field,'You hear thunder','The show stops. Where does everyone go?','A storm over the park, with lightning.',[['Under the stage roof',41.5,60,'All that metal is a bad place to stand.'],['Under the umbrella',81,45,'An umbrella or a tent won’t protect anyone.'],['Into the building',6.5,56]],'A solid building is safe. So is a car with a metal roof.']]}}
export function mount(host,_,slug){
 const set=SETS[slug]
 const ui=game(host,{title:set.title,intro:set.intro,
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.at{position:absolute;translate:-50% -50%;display:grid;place-items:center;width:52px;height:52px;min-height:0;padding:0;border:3px solid var(--white);border-radius:50%;background:var(--signal);color:var(--white);font-size:20px;box-shadow:0 0 0 2px var(--ink),0 6px 14px #0f1b3659}.at:enabled:hover{background:var(--deep)}.at:focus-visible{outline:3px solid #ffd27a;outline-offset:3px}.at.nope,.at.nope:disabled{background:#b4401f;border-color:var(--white);color:var(--white)}.at.yes{display:none}
@media(max-width:600px){.say{display:flex}.say .next{width:auto;min-width:88px;margin:0}.at{width:44px;height:44px;font-size:17px}}@media(prefers-reduced-motion:no-preference){.new{animation:new .5s cubic-bezier(.2,1.5,.4,1) both;transform-box:fill-box;transform-origin:center}@keyframes new{from{opacity:0;transform:scale(.6)}}.at:enabled{animation:ask 2.4s ease-in-out infinite}@keyframes ask{50%{box-shadow:0 0 0 2px var(--ink),0 0 0 9px #ffd27a99}}.flap{animation:flap .5s ease-in-out infinite alternate;transform-origin:415px 220px}@keyframes flap{from{transform:skewY(-2deg)}to{transform:skewY(3deg) translateY(-6px)}}.rain{animation:rain .7s linear infinite}@keyframes rain{from{transform:translate(18px,-66px)}to{transform:translate(-18px,66px)}}.gust{animation:gust 1.6s ease-in-out infinite}@keyframes gust{from{transform:translateX(-60px);opacity:0}50%{opacity:1}to{transform:translateX(80px);opacity:0}}.fume{animation:gust 2.4s linear infinite}.flash{animation:flash 3.2s linear infinite}@keyframes flash{0%,60%,100%{opacity:1}66%,72%{opacity:.25}}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 700" role="img"></svg><div class="spots"></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,say}=ui;$('.board').before($('.say'));const svg=$('svg');let at=0,done=false
 const draw=(n,scene,alt)=>{svg.innerHTML=scene(n);svg.setAttribute('aria-label',alt)}
 const open=()=>{
  const [scene,ask,hint,alt,spots]=set.rounds[at];done=false;draw(at,scene,alt);svg.querySelectorAll('.new').forEach(x=>x.classList.remove('new'));steps($('.steps'),Array(at).fill('ok'),set.rounds.length);say(ask,hint);$('.next').hidden=true
  $('.spots').replaceChildren(...spots.map(([name,x,y,why],i)=>{const b=document.createElement('button');b.type='button';b.className='at';b.textContent='ABC'[i];b.setAttribute('aria-label',name);b.style.left=x+'%';b.style.top=y+'%';b.onclick=()=>why?no(b,why):yes();return b}))
 }
 const no=(b,why)=>{b.classList.add('nope');b.disabled=true;say('Not there',why,true)}
 const yes=()=>{
  const [scene,,,alt,,good]=set.rounds[at];if(done)return;done=true;at++;$('.spots').replaceChildren();draw(at,scene,alt);steps($('.steps'),Array(at).fill('ok'),set.rounds.length)
  const last=at===set.rounds.length;say('That works',good);$('.next').textContent=last?'Play again':'Next';$('.next').hidden=false;$('.next').focus({preventScroll:true});if(last)ui.win(set.win,set.more)
 }
 $('.next').onclick=()=>{if(at===set.rounds.length){at=0;ui.unwin()}open();$('.at').focus({preventScroll:true})}
 open()
}
