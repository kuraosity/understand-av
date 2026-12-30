// At the Tech Table: something happens in the show, and you reach for the right gear.
import {find} from './play-find.js'
const r=(x,y,w,h,f,k=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="${f}"/>`
const line=(d,s,w)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const mixer=r(34,250,150,92,'#0f1b36',10)+r(34,250,150,92,'#4a5a75',10)+[0,1,2,3,4,5].map(i=>line(`M${52+i*23} 268v56`,'#0f1b36',5)+r(45+i*23,[300,284,306,278,296,288][i],14,16,i===2?'#ffbe50':'#ffffff',3)).join('')
const laptop=r(204,232,122,84,'#0f1b36',8)+r(211,239,108,70,'#0b5ae8',4)+r(224,254,62,9,'#ffffff',4)+r(224,272,82,6,'#7ccaff',3)+r(224,286,70,6,'#7ccaff',3)+r(194,318,142,24,'#7488a6',7)+r(240,324,50,9,'#4a5a75',4)
const video=r(350,196,134,92,'#0f1b36',8)+[0,1,2,3].map(i=>r(357+i%2*62,203+Math.floor(i/2)*41,58,37,['#0b5ae8','#ff5a36','#2fb57c','#8b6cf0'][i],3)).join('')+r(346,300,142,42,'#4a5a75',8)+[0,1,2,3,4].map(i=>r(356+i*25,311,19,20,i===1?'#ff5a36':'#dae5f3',4)).join('')
const lights=r(508,250,128,92,'#4a5a75',10)+r(516,258,112,34,'#0f1b36',5)+[0,1,2,3].map(i=>`<circle cx="${532+i*27}" cy="275" r="9" fill="${['#ffbe50','#7ccaff','#f0509e','#2fb57c'][i]}"/>`).join('')+[0,1,2,3,4].map(i=>r(518+i*22,304,15,26,'#dae5f3',3)).join('')
const script=`<path d="M658 260h84v82h-84z" fill="#ffffff"/>`+line('M670 276h58M670 290h44M670 304h58M670 318h36','#7488a6',5)+r(714,284,20,12,'#0b5ae8',3)+line('M664 250a36 32 0 0 1 72 0','#7ccaff',7)+r(656,242,15,26,'#0b5ae8',6)+r(729,242,15,26,'#0b5ae8',6)
const art=`<svg viewBox="0 0 780 400"><rect width="780" height="400" fill="#0a1a40"/><path d="M190 0h400l46 118H144z" fill="#0843b3"/><rect x="286" y="20" width="208" height="70" rx="5" fill="#7ccaff"/><path d="M170 118h440v13H170z" fill="#7488a6"/><image href="/cast-bear.svg" x="160" y="48" width="200" height="290" preserveAspectRatio="xMidYMid meet"/><rect x="16" y="342" width="748" height="26" rx="8" fill="#0b5ae8"/><path d="M52 368v32M728 368v32" stroke="#0843b3" stroke-width="16"/>${mixer}${laptop}${video}${lights}${script}</svg>`
const S=[
 ['sound','A row of sliders',26,240,166,108,'the sound mixer','One slider for each microphone.'],
 ['slides','A laptop',196,224,140,124,'the graphics laptop','It runs the slides and the timer.'],
 ['video','Four small pictures above a row of buttons',342,188,150,160,'the video switcher','It chooses which picture is on the big screen.'],
 ['lights','A desk with colored dials',500,242,144,106,'the lighting console','It changes the light on the stage.'],
 ['caller','A script and a headset',648,212,104,136,'the show caller’s seat','They say “go” when several things change at once.']]
export const mount=host=>find(host,{title:'At the Tech Table',intro:'The show is on, and you’re sitting at the desk. Tap what you’d reach for.',art,label:'A bear sits at a desk with five pieces of equipment, facing a stage',w:780,h:400,night:true,spots:S,rounds:[
 ['The speaker is too quiet at the back.','sound','Find their slider and bring it up a little.'],
 ['“Can we go back one slide?”','slides','The graphics operator is already on it.'],
 ['Put the camera on the big screen.','video','Pick the camera, check it, then switch.'],
 ['The speaker walked into the dark.','lights','Bring up the light on that side of the stage.'],
 ['The music, the lights, and the video all change on the next word.','caller','One voice, one “go,” and everyone moves together.'],
 ['The panel is over. Four mics are still on.','sound','Bring them down before anybody says something they shouldn’t.']],
 win:['You kept the show running.','And nobody in the seats noticed. That’s the job.']})
