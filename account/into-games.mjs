// Runs after the site builds. Adds sign-in to the built copy of each game, so the files in public/ stay exactly as their maker sent them.
import fs from 'node:fs'
import assert from 'node:assert/strict'
const GAMES=['mini-golf','gaff-roll','rug-roll','truck-pack','room-flip']
// A save that arrived from another device goes in before the game reads its storage. public/account.js writes it.
const early="<script>try{const k='uav.account.next',n=JSON.parse(sessionStorage.getItem(k));if(n){sessionStorage.removeItem(k);for(const [a,b] of Object.entries(n))b===null?localStorage.removeItem(a):localStorage.setItem(a,b)}}catch{}</script>"
// Whose game it is, and where to find the notices for the fonts and code inside it.
const note='<!-- (c) 2026 Understand AV. All rights reserved. Fonts and code by others keep their own licenses: https://understandav.com/licenses.txt -->'
const added=note+early+'<script type="module" src="/account.js"></script>'
for(const game of GAMES){
 const file='dist/'+game+'/play/index.html',html=fs.readFileSync(file,'utf8'),at=html.indexOf('</title>')+8
 assert(at>8&&at<html.indexOf('<body')&&!html.slice(0,at).includes('<script'),file+': sign-in goes right after the title, before any script')
 assert(!html.includes('/account.js'),file+' already has sign-in')
 assert(/<(section|div) id="(title|home)"/.test(html)&&/class="(title|at-home)"/.test(html),file+': the start screen has a new name. Update join() in public/account.js')
 fs.writeFileSync(file,html.slice(0,at)+added+html.slice(at))
}
// The same window styles as the site, with the brand colors they use.
const brand=fs.readFileSync('src/styles/brand.css','utf8'),css=fs.readFileSync('src/styles/account.css','utf8')
const names=[...new Set(css.match(/var\((--[a-z]+)\)/g).map(v=>v.slice(4,-1)))]
const colors=names.map(n=>{const v=brand.match(new RegExp(n+':([^;}]+)'))?.[1];assert(v,'no color for '+n);return n+':'+v}).join(';')
fs.writeFileSync('dist/game-account.css',':host{'+colors+';-webkit-user-select:text;user-select:text}*{box-sizing:border-box}'+css)
console.log('Sign-in added to '+GAMES.length+' games')
