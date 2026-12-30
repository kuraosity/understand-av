// Find It on the Plan: read the shapes on a floor plan.
import {find} from './play-find.js'
const chair=(x,y)=>`<rect x="${x}" y="${y}" width="15" height="13" rx="3" fill="#7ccaff"/>`
const rows=[0,1,2,3].flatMap(r=>[...Array(13)].map((_,c)=>chair(222+c*22+(c>6?22:0),226+r*28))).join('')
const table=(x,y)=>`<circle cx="${x}" cy="${y}" r="25" fill="#ffffff" stroke="#0f1b36" stroke-width="3"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${(x+37*Math.cos(i*Math.PI/3)-7).toFixed(1)}" y="${(y+37*Math.sin(i*Math.PI/3)-7).toFixed(1)}" width="14" height="14" rx="3" fill="#7ccaff"/>`).join('')
const door=(x,y,d)=>`<path d="${d}" transform="translate(${x} ${y})" fill="#f1f7ff" stroke="#0b5ae8" stroke-width="3"/>`
const art=`<svg viewBox="0 0 760 470"><rect width="760" height="470" fill="#ffffff"/><path d="M20 0V470M60 0V470M100 0V470M140 0V470M180 0V470M220 0V470M260 0V470M300 0V470M340 0V470M380 0V470M420 0V470M460 0V470M500 0V470M540 0V470M580 0V470M620 0V470M660 0V470M700 0V470M740 0V470M0 30H760M0 70H760M0 110H760M0 150H760M0 190H760M0 230H760M0 270H760M0 310H760M0 350H760M0 390H760M0 430H760" stroke="#f1f7ff" stroke-width="2"/>
<path d="M40 210V36H720V60M720 130V430H640M604 430H40V246" fill="none" stroke="#0f1b36" stroke-width="9"/>
${door(40,210,'M0 36H-36A36 36 0 0 1 0 0Z')}${door(640,430,'M0 0V36A36 36 0 0 1 -36 0Z')}${door(720,60,'M0 0H35A35 35 0 0 1 0 35A35 35 0 0 1 35 70H0Z')}
<path d="M548 408q12-14 24 0t24 0t24 0t24 0t24 0" fill="none" stroke="#8b6cf0" stroke-width="8" stroke-linecap="round"/>
<path d="M280 58H500" stroke="#0b5ae8" stroke-width="9" stroke-linecap="round"/><rect x="270" y="76" width="240" height="84" rx="4" fill="#f1f7ff" stroke="#0f1b36" stroke-width="4"/><text x="390" y="125" text-anchor="middle" font-size="22" font-weight="650" fill="#0f1b36">24′ × 8′ × 2′</text>
<path d="M200 186H580V204H200Z" fill="none" stroke="#ff5a36" stroke-width="4" stroke-dasharray="12 8"/>${rows}
<rect x="318" y="362" width="150" height="42" rx="6" fill="#0a1a40"/><text x="393" y="391" text-anchor="middle" font-size="22" font-weight="650" fill="#ffffff">FOH</text>${table(120,350)}${table(660,250)}</svg>`
const S=[
 ['door','A quarter circle in the left wall',0,196,60,62,'a door','The curve shows which way it swings. This one opens out of the room.'],
 ['tables','A circle with squares around it',72,302,96,96,'a round table','The small squares are chairs.'],
 ['screen','A thick line at the top',268,8,244,62,'the screen','From above, a screen is only a line.'],
 ['stage','A rectangle marked with numbers',268,74,244,88,'the stage','The numbers are its width, depth, and height.'],
 ['truss','A long dashed rectangle',194,163,392,59,'something overhead','Dashed lines often mean it hangs above you.'],
 ['chairs','Rows of small squares',214,224,322,102,'the seating','Each square is a chair.'],
 ['foh','A dark box marked F O H',312,352,162,62,'the control desk','FOH is short for front of house.'],
 ['drape','A wavy line near the lower right door',540,378,136,62,'a curtain','Wavy lines are usually fabric.'],
 ['load','Two small curves in the right wall',700,52,60,86,'a double door','That one’s wide enough for cases.']]
export const mount=host=>find(host,{title:'Find It on the Plan',intro:'You’re looking down through the ceiling. Tap the right shape.',art,label:'A floor plan of a room, seen from above',w:760,h:470,spots:S,rounds:[
 ['Where does the presenter stand?','stage','24 feet wide, 8 feet deep, and 2 feet high.'],
 ['Which way in is wide enough for a big road case?','load','Two curves, so two doors. That’s the loading door.'],
 ['Where will the sound operator sit?','foh','FOH is front of house: the control desk.'],
 ['What’s hanging over the front row?','truss','Dashed lines are often overhead. This one holds the lights.'],
 ['Guests will look at this all day. Where’s the screen?','screen','Seen from above, it’s only a line.'],
 ['One thing on this plan shouldn’t be there. What is it?','drape','That curtain covers a door people need. Ask the venue before anything goes up.']],
 win:['You can read a floor plan.','Next time, check the exits first.']})
