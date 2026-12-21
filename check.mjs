import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(f,'utf8')
const files=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'))
const titles=new Set,urls=[],ids=new Set,slugs=new Set
for(const f of fs.readdirSync('src/guides')){
 const data=read('src/guides/'+f)
 const get=k=>data.match(new RegExp('^'+k+': (.+)$','m'))?.[1]
 for(const k of ['title','desc','slug','label','cat','source','url','credit','date','author','id'])assert(get(k),f+k)
 assert(!ids.has(get('id'))&&!slugs.has(get('slug')))
 ids.add(get('id'));slugs.add(get('slug'))
 assert.equal(JSON.parse(get('date')),new Date(JSON.parse(get('date'))).toISOString().slice(0,10))
 assert(fs.existsSync('public/'+get('cat')+'.webp'))
 assert.equal(files.includes('guides/'+get('slug')+'/index.html'),get('draft')==='false')
}
for(const file of files){
 const html=read('dist/'+file)
 const title=html.match(/<title>(.+?)<\/title>/)[1]
 assert(!titles.has(title));titles.add(title)
 assert(html.includes('name="description" content="')&&html.includes('<h1'))
 assert.equal(html.includes('content="noindex"'),file==='404.html'||!(process.env.CONTEXT==='production' && process.env.PUBLIC_LAUNCH!=='no'))
 for(const [,url] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g))assert(fs.existsSync('dist'+url+(url.endsWith('/')?'index.html':'')),file+url)
 if(file!=='404.html')urls.push(html.match(/rel="canonical" href="([^"]+)"/)[1])
}
fs.writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>')
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(process.env.CONTEXT==='production' && process.env.PUBLIC_LAUNCH!=='no'?'Sitemap: https://understandav.com/sitemap.xml\n':''))
console.log(files.length+' pages passed')
