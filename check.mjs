import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(f,'utf8')
const files=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')).sort()
const production=process.env.CONTEXT==='production'&&process.env.PUBLIC_LAUNCH!=='no'
const cmp=production&&process.env.UAV_GOOGLE_CMP==='enabled'
const analytics=production&&process.env.UAV_ANALYTICS!=='disabled'
const site='https://understandav.com'
const titles=new Set(),descriptions=new Set(),canonical=new Set(),ids=new Set(),slugs=new Set(),published=new Map(),urls=[],graph=new Map()
const route=file=>file==='index.html'?'/':file==='404.html'?'/404.html':'/'+file.replace(/index\.html$/,'')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for(const f of fs.readdirSync('src/guides').filter(f=>f.endsWith('.md'))){
 const data=read('src/guides/'+f)
 const get=k=>data.match(new RegExp('^'+k+': (.+)$','m'))?.[1]
 for(const k of ['title','desc','slug','label','cat','source','url','credit','date','author','id'])assert(get(k),f+k)
 assert(!ids.has(get('id'))&&!slugs.has(get('slug')),f+' duplicate slug/id')
 ids.add(get('id'));slugs.add(get('slug'))
 const date=JSON.parse(get('date')),updated=get('updated')?JSON.parse(get('updated')):date
 assert.equal(date,new Date(date).toISOString().slice(0,10))
 assert(updated>=date&&updated===new Date(updated).toISOString().slice(0,10))
 assert(fs.existsSync('public/'+get('cat')+'.webp'))
 assert.equal(files.includes('guides/'+get('slug')+'/index.html'),get('draft')==='false')
 if(get('draft')==='false')published.set('/guides/'+get('slug')+'/',{lastmod:updated,cat:get('cat')})
}
for(const file of files){
 const html=read('dist/'+file),r=route(file),error=file==='404.html',expectedIndex=production&&!error
 const title=html.match(/<title>(.+?)<\/title>/)?.[1],description=html.match(/name="description" content="([^"]+)"/)?.[1]
 assert(title&&!titles.has(title),file+' duplicate or missing title');titles.add(title)
 assert(description&&!descriptions.has(description),file+' duplicate or missing description');descriptions.add(description)
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' h1 count')
 assert.equal(html.includes('content="noindex"'),!expectedIndex,file+' indexing')
 assert(!html.includes('name="referrer" content="no-referrer"'),file+' incompatible CMP referrer policy')
 const head=html.split('</head>')[0]
 assert.equal((html.match(/src="\/choices\.js"/g)||[]).length,1,file+' consent script count')
 assert(head.includes('src="/choices.js"'),file+' consent bootstrap absent from head')
 assert(head.includes('data-analytics="'+(analytics&&!error?'enabled':'disabled')+'"'),file+' analytics launch gate')
 assert(head.includes('data-cmp="'+(cmp&&!error?'enabled':'disabled')+'"'),file+' CMP launch gate')
 assert(!/<script[^>]+src="https?:\/\//.test(html),file+' direct external script (must use guarded loader)')
 assert(!html.includes('GTM-K8VWCZT7'),file+' duplicate GTM container')
 assert(!html.includes('data-search="'),file+' repeated full-text index')
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
 const article=schema.find(n=>n['@type']==='Article')
 assert.equal(Boolean(article),published.has(r),file+' Article schema')
 if(article){
   assert.equal(article.mainEntityOfPage['@id'],site+r+'#page')
   assert.equal(article.articleSection,schema.find(n=>n['@type']==='BreadcrumbList').itemListElement[1].name)
 }
 if(!error){
   const url=html.match(/rel="canonical" href="([^"]+)"/)?.[1]
   assert.equal(url,site+r,file+' canonical mismatch')
   assert(!canonical.has(url),file+' duplicate canonical');canonical.add(url)
   const image=html.match(/property="og:image" content="([^"]+)"/)?.[1]
   if(published.has(r)){
    const hero=html.match(/<img[^>]*fetchpriority="high"[^>]*>/)?.[0]||''
    assert(/alt="[^"]{20,160}"/.test(hero),file+' cover needs a picture description')
   }
   urls.push({url,lastmod:published.get(r)?.lastmod,image:published.has(r)?image:undefined})
 }
 const links=new Set()
 for(const [,raw] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
   const url=raw.split(/[?#]/)[0]
   const local='dist'+url+(url.endsWith('/')?'index.html':'')
   assert(fs.existsSync(local),file+' broken link '+raw)
   if(url.endsWith('/'))links.add(url)
 }
 graph.set(r,links)
}
// Ensure all public pages (including every published guide) can be reached from the homepage.
const visited=new Set(),queue=['/']
while(queue.length){
 const r=queue.shift()
 if(visited.has(r))continue
 visited.add(r)
 for(const next of graph.get(r)||[])if(!visited.has(next))queue.push(next)
}
for(const url of urls)assert(visited.has(url.url.slice(site.length)),url.url+' orphan page')
const search=JSON.parse(read('dist/search-index.json'))
assert.equal(search.length,published.size,'search index count')
assert.equal(new Set(search.map(p=>p.href)).size,published.size,'duplicate search records')
for(const p of search)assert(published.has(p.href)&&p.title&&p.body&&p.desc,'invalid/draft search record')
assert.equal(read('dist/ads.txt').trim(),'google.com, pub-4028590679673254, DIRECT, f08c47fec0942fa0','publisher record changed')
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+urls.map(({url,lastmod,image})=>'<url><loc>'+esc(url)+'</loc>'+(lastmod?'<lastmod>'+esc(lastmod)+'</lastmod>':'')+(image?'<image:image><image:loc>'+esc(image)+'</image:loc></image:image>':'')+'</url>').join('\n')+'\n</urlset>\n')
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(production?'Sitemap: '+site+'/sitemap.xml\n':''))
console.log(files.length+' HTML pages, '+urls.length+' public canonical URLs, '+published.size+' guides and '+search.length+' search records passed')
const covers=new Set()
for(const path of published.keys()){
 const html=read('dist'+path+'index.html')
 const image=html.match(/property="og:image" content="([^"]+)"/)?.[1]
 const slug=path.split('/')[2]
 assert.equal(image,site+'/'+slug+'-cover.webp')
 assert(html.includes('src="/'+slug+'-cover.webp"'))
 assert(!covers.has(image))
 covers.add(image)
}
// Every guide's tool opens under a line that names the guide. Picture stories keep their words as page text.
for(const d of fs.readdirSync('dist/guides').filter(d=>fs.existsSync('dist/guides/'+d+'/index.html'))){
 const h=read('dist/guides/'+d+'/index.html'),story=h.match(/<figure class="story"[\s\S]*?<\/figure>/)?.[0]
 if(h.includes('id="workshop"'))assert(h.includes('class="tool-from"'),d+' lost the line above its tool')
 if(story)assert((story.match(/<li>/g)||[]).length===6&&(story.match(/<\/svg><p>[^<]{12,90}<\/p>/g)||[]).length===6,d+' story needs six pictures with captions')
}
console.log(covers.size+' article covers matched')

// Editorial and privacy regression checks run at build time.
const exceptions=new Set('a an the of in at as by on for or and to vs with from into through without before after between over'.split(' '))
let checked=0
for(const file of files){
 const html=read('dist/'+file)
 for(const [,text] of html.matchAll(/<h[1-6]\b[^>]*>(.*?)<\/h[1-6]>/gs)){
  const words=text.replace(/<[^>]+>/g,'').trim().split(/\s+/)
  for(const [i,w] of words.entries()){
   if(/^[a-z]/.test(w))assert(i>0&&i<words.length-1&&exceptions.has(w.replace(/[.,]$/,'')),file+' check heading '+text)
  }
  checked++
 }
 assert(html.includes('href="/cookies/#preferences"')&&html.includes('href="/privacy/"'),file+' missing privacy links')
 assert(html.includes('name="uav-release" content="github-13"'),file+' release marker')
 for(const [,href] of html.matchAll(/href="(\/[^"#]*#[^"]+|#[^"]+)"/g)){
  const [path,id]=href.split('#')
  const target=path?read('dist'+path+'index.html'):html
  assert(target.includes('id="'+id+'"'),file+' missing target '+href)
 }
}
console.log(checked+' headings checked, section links and privacy entry points verified')
// Both menus must land on the resource page, with real download targets.
for (const file of files) {
 const header=read('dist/'+file).split('</header>')[0]
 assert.equal(header.match(/href="\/downloads\/"/g)?.length,2,file+' Downloads navigation')
}
const downloads14=['av-venue-walkthrough.pdf','av-stage-plot.pdf','av-power-worksheet.xlsx','av-run-of-show.xlsx','av-call-sheet.docx','av-checklist.pdf','av-budget.xlsx','av-quote-comparison.xlsx','av-rfp.docx']
const saved14=(page,file)=>[...read('dist/'+page).matchAll(/<a [^>]+>/g)].some(([a])=>a.includes('href="/'+file+'"')&&a.includes('download="'+file+'"'))
for(const file of downloads14){
 assert(fs.statSync('dist/'+file).size>5000,file+' is empty')
 assert(fs.existsSync('dist/file-'+file.split('.')[0]+'.webp'),file+' has no preview')
 assert(saved14('downloads/index.html',file),'Downloads page is missing '+file)
 // Every file needs a guide that offers it.
 assert([...published.keys()].some(r=>saved14(r.slice(1)+'index.html',file)),'No guide links to '+file)
}
assert.equal(downloads14.filter(f=>saved14('index.html',f)).length,3,'Homepage shows three downloads')

// Batch 13 • keep each workshop reachable by task, with a working next step.
const directory13=read('dist/tools/index.html')
assert.equal((directory13.match(/data-task="/g)||[]).length,published.size)
for(const route13 of published.keys()){
 const markup=read('dist'+route13+'index.html')
 assert(directory13.includes('href="'+route13+'#workshop"'),route13+' absent from workshop directory')
 assert(markup.includes('class="next13"')&&markup.includes('/contact/?topic=issue'),route13+' missing workshop links')
 assert(!/\b(?:real|human)\b/i.test(markup.replace(/<[^>]+>/g,'')),route13+' review editorial wording')
}
const contact13=read('dist/contact/index.html')
for(const s of ['name="email"','name="form-name"','name="message"','name="bot-field"','data-netlify="true"','data-live="'+(production?'yes':'no')+'"'])assert(contact13.includes(s),s)
// Brand colors live in src/styles/brand.css. 3D files may also use the few natural colors listed here, such as sunlight and sound meter lights.
const palette=new Set([...read('src/styles/brand.css').matchAll(/#[0-9a-f]{6}\b/g)].map(m=>m[0]).concat('#b9dcf8'))
const natural=new Set(['#3cd296','#ffbe50','#ff5a50','#fff1dc','#ffd27a','#fff4dc','#000000'])
const wide=h=>(h.length<6?[...h].slice(0,3).map(c=>c+c).join(''):h.slice(0,6)).toLowerCase()
const styled=['src/pages/style.css',...fs.readdirSync('src/styles').map(f=>'src/styles/'+f),...fs.readdirSync('public').filter(f=>f.endsWith('.js')&&f!=='three.js').map(f=>'public/'+f),'public/logo.svg','public/favicon.svg','public/stage-plot-example.svg']
for(const f of styled)for(const [,hex] of read(f).matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g)){
 const c='#'+wide(hex)
 assert(palette.has(c)||natural.has(c),f+' uses '+c+', which is not a brand color. See src/styles/brand.css')
}
console.log(styled.length+' style and drawing files use brand colors')
// The bear is an Easter egg: the page-not-found screen and a perfect quiz score, always at one size.
for(const f of files){
 const bears=[...read('dist/'+f).matchAll(/<img[^>]*bear\.svg[^>]*>/g)].map(m=>m[0])
 assert(bears.length<=(f==='404.html'?1:0),f+' should not show the bear')
 for(const b of bears)assert(/class="bear"/.test(b)&&/width="112" height="112"/.test(b),f+' has a bear in a size that is not standard')
}
for(const f of fs.readdirSync('public').filter(f=>f.endsWith('.js')&&f!=='play-quiz.js'))assert(!read('public/'+f).includes('bear.svg'),f+' adds the bear')
console.log('Workshop navigation, editorial vocabulary and form markup passed')

// No sounds anywhere on the site. A zip upload can leave the retired play-audio.js behind, which is fine if nothing loads it.
for(const f of fs.readdirSync('public').filter(f=>/\.(js|html)$/.test(f)&&f!=='play-audio.js'))assert(!read('public/'+f).includes('play-audio')&&!/AudioContext|new Audio\(|createOscillator|<audio/i.test(read('public/'+f)),f+' plays sound')

// The AV Quiz: every question has one right answer, two different wrong ones, a reason, and a guide that exists.
const quiz15=JSON.parse(read('dist/quiz.json')),asked15=new Set()
for(const {slug,list} of quiz15){
 assert(published.has('/guides/'+slug+'/'),slug+' has questions but no guide')
 for(const [level,q,right,a,b,why,pic] of list){
  assert([1,2,3].includes(level)&&/[?.]$/.test(q)&&why.length>9,slug+' question: '+q)
  assert.equal(new Set([right,a,b]).size,3,'Repeated answer: '+q)
  assert(!asked15.has(q),'Repeated question: '+q);asked15.add(q)
  if(pic)assert(fs.existsSync('dist/'+pic+'-card.webp')||fs.existsSync('dist/'+pic+'-cover.webp'),'Quiz picture missing: '+pic)
 }
}
console.log(asked15.size+' quiz questions checked')
