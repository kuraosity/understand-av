// Puts a new version of AV Mini Golf on the site. Run: node QA/install-golf.mjs path/to/av-mini-golf.html
// Give it the one-file version of the game. It writes public/mini-golf/play/: the page, plus one script and one picture for each later course, so a course downloads only when someone picks it.
// It also makes the changes this site needs: every course is open from the start, and tips never talk about money. If the game's code changed too much for one of them, it stops and says which.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
let game=fs.readFileSync(process.argv[2],'utf8')
const OUT='public/mini-golf/play/',LATER=['white-balance','dry-run','wavelength']
const swap=(from,to,why)=>{assert.equal(game.split(from).length,2,'the game changed here: '+why);game=game.replace(from,()=>to)}
const cut=(pattern,why)=>{const m=game.match(pattern);assert(m,'not found: '+why);game=game.replace(m[0],()=>'');return m[1]}
// The buttons for testing are not for visitors.
cut(/<div id="tester">[\s\S]*?<\/div>\n<style>#tester[\s\S]*?<\/style>\n<script>\ndocument\.getElementById\('tester'\)[\s\S]*?<\/script>\n/,'the test buttons');assert(!/tester/.test(game))
// What search engines and browsers read.
const icon=game.indexOf('<meta name="viewport"'),head=game.indexOf('<title>')
game=game.slice(0,head)+`<title>AV Mini Golf | Understand AV</title>
<meta name="description" content="Play free 3D mini golf on four 18-hole courses: Patch Bay, White Balance, Dry Run and Wavelength.">
<meta name="robots" content="noindex"><link rel="canonical" href="https://understandav.com/mini-golf/">
`+game.slice(icon)
// Every course is open. Holes inside a course still open one at a time.
swap('// needs: finish every hole of that course to open this one','// after: the course to suggest this one after. Every course is open from the start.\n// level: how hard it is, shown on its card','the note about needs')
const LEVEL={'patch-bay':'Easy','white-balance':'Medium','dry-run':'Hard','wavelength':'Expert'}
swap('{...patchBay,holes:patchBayHoles}',`{...patchBay,holes:patchBayHoles,level:'${LEVEL['patch-bay']}'}`,'the first course')
for(const [name,needs,id] of [['whiteBalance','patch-bay','white-balance'],['dryRun','white-balance','dry-run'],['wavelength','dry-run','wavelength']])swap(`{...${name},holes:${name}Holes,needs:'${needs}'}`,`{...${name},holes:${name}Holes,after:'${needs}',level:'${LEVEL[id]}'}`,'the order of courses')
swap("// A course stays open once it has been opened or played. Dry Run used to be the second course, so some players have it already.\nconst isOpen=c=>c.draft||!c.needs||met(c.id)||holesDone(c.id)>0||holesDone(c.needs)===courseOf(c.needs).holes.length",'const isOpen=()=>true','which courses are open')
swap('// Finishing the last hole for the first time opens the next course.','// Finishing the last hole for the first time suggests the next course.','the note at the end of a course')
swap('COURSES.find(c=>c.needs===COURSE.id)','COURSES.find(c=>c.after===COURSE.id)','the next course')
swap('`${opening.name} is open!`','`Next Up: ${opening.name}`','the message at the end of a course')
swap("if(!shut&&c.needs&&!mine&&!holesDone(c.id))words.firstChild.append(make('em','New'))\n",'\n','the New label on a course card')
swap("(full?`Best round ${log.bestRound.strokes}`:t.holes?`${t.holes} of ${c.holes.length} played`:`${c.holes.length} holes`)+`, par ${parOf(c)}`","`${c.level}, par ${parOf(c)}`+(full?`. Best round ${log.bestRound.strokes}`:t.holes?`. ${t.holes} of ${c.holes.length} played`:'')",'the words on a course card')
// The cup is drawn above the patches of grass on White Balance. Lower than that, the grass hides it on holes 5 and 18.
if(!game.includes("CUP,40),flat('#02060e'),x,Y+.036,z)"))swap("lay(new T.CircleGeometry(CUP+.07,40),flat('#e8f4ff'),x,Y+.012,z);lay(new T.CircleGeometry(CUP,40),flat('#02060e'),x,Y+.02,z);glow(2.6,2.6,'#8fd0ff',x,Y+.03,z,.18)","lay(new T.CircleGeometry(CUP+.07,40),flat('#e8f4ff'),x,Y+.03,z);lay(new T.CircleGeometry(CUP,40),flat('#02060e'),x,Y+.036,z);glow(2.6,2.6,'#8fd0ff',x,Y+.042,z,.18)",'how the cup is drawn')
// Understand AV does not give advice about money.
swap("learn:'Small extras add up on a quote. Read it line by line.',guide:['compare-av-quotes','Comparing AV quotes']","learn:'Small changes add up on show day. Tell the whole crew about each one.',guide:['run-of-show','Run of show']",'the tip at Snowball')
swap("learn:'A contingency is money held back for surprises. Keep it on its own line, so nobody spends it early.',guide:['event-av-cost','Event AV cost']","learn:'A contingency is a backup plan. Decide who does what before you need it.',guide:['run-of-show','Run of show']",'the tip at Contingency')
swap(`fact:'Small extras add up on a quote. Read it line by line.',link:['compare-av-quotes','Comparing AV quotes']`,`fact:'Small changes add up on show day. Tell the whole crew about each one.',link:['run-of-show','Run of show']`,'the message after Snowball')
swap(`fact:'A contingency is money held back for surprises. Keep it on its own line, so nobody spends it early.',link:['event-av-cost','Event AV cost']`,`fact:'A contingency is a backup plan. Decide who does what before you need it.',link:['run-of-show','Run of show']`,'the message after Contingency')
assert(!/compare-av-quotes|event-av-cost/.test(game),'no tip links to a guide about cost')
// Each later course goes in its own files, next to the page.
const files={};for(const id of LATER){files[id+'.js']=cut(new RegExp('<script data-course="'+id+'">\\n?([\\s\\S]*?)<\\/script>\\n?'),id);files[id+'.webp']=Buffer.from(cut(new RegExp('<script type="text/plain" data-photo="'+id+'">([\\s\\S]*?)<\\/script>\\n?'),id+' picture').trim(),'base64');assert(files[id+'.webp'].subarray(8,12).toString()==='WEBP')}
const v=createHash('sha256').update(LATER.map(id=>files[id+'.js']).join('')).digest('hex').slice(0,8);assert(/\.js\?v=\w+'/.test(game));game=game.replace(/\.js\?v=\w+'/,()=>`.js?v=${v}'`)
files['index.html']=game
for(const [name,data] of Object.entries(files)){fs.writeFileSync(OUT+name,data);console.log(OUT+name,Math.round(data.length/1024)+' KB')}
