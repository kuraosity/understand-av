// Draws every logo file from public/logo.js. Run "npm run logo" after changing the shape there.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {mark,tile,shape,blue,white} from '../public/logo.js'
const root=fileURLToPath(new URL('..',import.meta.url))
export const drawings={'public/logo.svg':mark(blue),'public/logo-white.svg':mark(white),'public/favicon.svg':tile()}
export const pictures=['public/favicon.ico','public/icon.png','art/umark.png','art/lecmark.png']
export const hash=x=>createHash('sha256').update(x).digest('hex').slice(0,16)
export const lock=()=>({shape:hash(tile()+mark(blue)),...Object.fromEntries(pictures.map(f=>[f,hash(fs.readFileSync(root+f))]))})
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {default:sharp}=await import('sharp')
 const png=(svg,w,h=w,over=4)=>sharp(Buffer.from(svg),{density:72*over*w/svg.match(/viewBox="0 0 (\d+)/)[1]}).resize(w,h).png({compressionLevel:9}).toBuffer()
 for(const [f,text] of Object.entries(drawings))fs.writeFileSync(root+f,text+'\n')
 // Browser tab, bookmarks and Google results
 const sizes=[16,32,48],icons=await Promise.all(sizes.map(s=>png(tile(),s))),head=Buffer.alloc(6+16*sizes.length)
 head.writeUInt16LE(1,2);head.writeUInt16LE(sizes.length,4)
 let at=head.length
 icons.forEach((b,i)=>{const o=6+16*i;head[o]=head[o+1]=sizes[i];head.writeUInt16LE(1,o+4);head.writeUInt16LE(32,o+6);head.writeUInt32LE(b.length,o+8);head.writeUInt32LE(at,o+12);at+=b.length})
 fs.writeFileSync(root+'public/favicon.ico',Buffer.concat([head,...icons]))
 // Phone home screens, which round the corners themselves
 fs.writeFileSync(root+'public/icon.png',await png(tile(0),512))
 // Slides and lecterns in the rendered pictures
 fs.writeFileSync(root+'art/umark.png',await png(mark(white),512))
 fs.writeFileSync(root+'art/lecmark.png',await png('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 744"><path fill="'+blue+'" d="M0 0h600v744H0z"/><g transform="translate(109 206) scale(5.97)">'+shape(white)+'</g></svg>',600,744,2))
 fs.writeFileSync(root+'art/logo.lock.json',JSON.stringify(lock(),null,1)+'\n')
 console.log('Drew '+(Object.keys(drawings).length+pictures.length)+' logo files. Rendered pictures and 3D previews listed in LOGO.md need rendering again if the shape changed.')
}
