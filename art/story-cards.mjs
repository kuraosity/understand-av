// Homepage pictures for the cartoons, one scene each, and the pictures the games use. After changing any of them, run:
//   node art/story-cards.mjs
// It needs Playwright. The build only compares the scenes with art/story-cards.lock.json.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {stories,gameArt,castArt,toolArt} from '../src/lib/stories.js'
export const picks={feedback:4,'color-temperature':3,'event-power':4,'signal-flow':1,'led-pixel-pitch':0,'show-calling':3,'wireless-microphones':0,'hybrid-events':0,'slide-size':3,'dmx-lighting':0,'hdmi-vs-sdi':1,'breakout-rooms':1,'live-streaming':0,'live-stream-sound':2}
export const lock=()=>Object.fromEntries(Object.entries(picks).map(([s,i])=>[s,createHash('sha256').update(stories[s][1][i][0]).digest('hex').slice(0,16)]).concat(Object.entries({...gameArt,...castArt}).concat(Object.entries(toolArt).map(([k,v])=>['tool-'+k,v])).map(([k,v])=>[k,createHash('sha256').update(v).digest('hex').slice(0,16)])))
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const {createRequire}=await import('node:module')
 let chromium,sharp
 const need=createRequire(import.meta.url)
 try{({chromium}=need('playwright'))}catch{({chromium}=createRequire(process.env.PLAYWRIGHT_FROM||'/opt/node22/lib/node_modules/')('playwright'))}
 sharp=need('sharp')
 const font=fs.readFileSync(new URL('./inter700.ttf',import.meta.url)).toString('base64')
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:720,height:450}})
 const jobs=Object.entries(picks).map(([slug,i])=>['story-'+slug,stories[slug][1][i][0],720,450]).concat(Object.entries(gameArt).map(([k,v])=>['shot-'+k,`<svg viewBox="0 0 1200 675">${v}</svg>`,960,540])).concat(Object.entries(toolArt).map(([k,v])=>['tool-'+k,v,800,450]))
 for(const [name,svg,w,h] of jobs){
  await p.setViewportSize({width:w,height:h})
  await p.setContent(`<style>@font-face{font-family:Inter;font-weight:700;src:url(data:font/ttf;base64,${font})}body{margin:0}svg{display:block;width:${w}px;height:${h}px;font-family:Inter,Arial,sans-serif;font-weight:700;letter-spacing:-.03em}</style>${svg}`)
  await p.evaluate(()=>document.fonts.ready)
  const shot=await p.screenshot();await sharp(shot).webp({quality:84,effort:6}).toFile(`public/${name}.webp`)
  // The homepage cards use a smaller copy.
  if(name.startsWith('story-'))await sharp(shot).resize(480).webp({quality:84,effort:6}).toFile(`public/${name}-480.webp`)
 }
 await b.close()
 for(const [k,v] of Object.entries(castArt))fs.writeFileSync('public/'+k+'.svg',v)
 fs.writeFileSync('art/story-cards.lock.json',JSON.stringify(lock(),null,1)+'\n')
}
