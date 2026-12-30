import {createHash} from 'node:crypto'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=f=>fs.readFileSync(f,'utf8')
// The games fill the window and have their own markup. Their pages on the site, /mini-golf/, /gaff-roll/, /rug-roll/, /truck-pack/, and /room-flip/, are checked like the rest.
const files=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&!/^(mini-golf|patch-bay|gaff-roll|rug-roll|truck-pack|room-flip)\/play\/index\.html$/.test(f)).sort()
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
 // The end of a guide lists its sources, and at least one is linked where its claim is.
 assert(/\]\(https?:|href="https?:/.test(data.split(/^---$/m).slice(2).join('')),f+' needs a source linked beside a claim')
 assert(!ids.has(get('id'))&&!slugs.has(get('slug')),f+' duplicate slug/id')
 ids.add(get('id'));slugs.add(get('slug'))
 const date=JSON.parse(get('date')),updated=get('updated')?JSON.parse(get('updated')):date
 assert.equal(date,new Date(date).toISOString().slice(0,10))
 assert(updated>=date&&updated===new Date(updated).toISOString().slice(0,10))
 assert(fs.existsSync('public/'+get('cat')+'.webp'))
 // Two lines in a quote run together on the page unless the first one ends in a backslash.
 const lines=data.split('\n'),said=l=>/^> *(?!\d+[.)] |[-*] )[^\s>]/.test(l||'');lines.forEach((l,i)=>assert(!said(l)||!said(lines[i+1])||l.endsWith('\\'),f+' lines run together: '+l))
 assert.equal(files.includes('guides/'+get('slug')+'/index.html'),get('draft')==='false')
 if(get('draft')==='false')published.set('/guides/'+get('slug')+'/',{lastmod:updated,cat:get('cat')})
}
for(const file of files){
 const html=read('dist/'+file),r=route(file),error=file==='404.html',own=['/profile/','/updates/','/polls/'].includes(r),expectedIndex=production&&!error&&!own
 const title=html.match(/<title>(.+?)<\/title>/)?.[1],description=html.match(/name="description" content="([^"]+)"/)?.[1]
 assert(title&&!titles.has(title),file+' duplicate or missing title');titles.add(title)
 assert(description&&!descriptions.has(description),file+' duplicate or missing description');descriptions.add(description)
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,file+' h1 count')
 assert.equal(html.includes('content="noindex"'),!expectedIndex,file+' indexing')
 // Find Your Starting Point is in search, but it has no ads, so nothing sits beside the questions.
 const noAds=own||r==='/start/'
 assert(!html.includes('name="referrer" content="no-referrer"'),file+' incompatible CMP referrer policy')
 const head=html.split('</head>')[0]
 assert.equal((html.match(/src="\/choices\.js"/g)||[]).length,1,file+' consent script count')
 assert(head.includes('src="/choices.js"'),file+' consent bootstrap absent from head')
 assert(head.includes('data-analytics="'+(analytics&&!error&&r!=='/updates/'?'enabled':'disabled')+'"'),file+' analytics launch gate')
 assert(head.includes('data-cmp="'+(cmp&&!error&&!noAds?'enabled':'disabled')+'"'),file+' CMP launch gate')
 // Google's own AdSense code sits in the head of every public page, after the consent defaults, exactly once.
 const ad='<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4028590679673254" crossorigin="anonymous"></script>'
 assert.equal(html.split(ad).length-1,cmp&&!error&&!noAds?1:0,file+' AdSense code')
 if(cmp&&!error&&!noAds)assert(head.indexOf(ad)>head.indexOf('/choices.js'),file+' AdSense code comes before the consent defaults')
 assert(!/<script[^>]+src="https?:\/\//.test(html.replace(ad,'')),file+' external script other than the AdSense code')
 assert(!html.includes('GTM-K8VWCZT7'),file+' duplicate GTM container')
 assert(!html.includes('data-search="'),file+' repeated full-text index')
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
 const article=schema.find(n=>n['@type']==='Article')
 // A careers page is an article too, though it isn't a guide.
 const career=/^\/careers\/./.test(r)
 assert.equal(Boolean(article),published.has(r)||career,file+' Article schema')
 if(career)assert(article.citation?.length&&html.includes('id="sources"')&&html.includes('src="/'+r.split('/')[2]+'-cover.webp"'),file+' needs sources and a cover')
 if(article){
   assert.equal(article.mainEntityOfPage['@id'],site+r+'#page')
   assert.equal(article.articleSection,schema.find(n=>n['@type']==='BreadcrumbList').itemListElement[1].name)
 }
 if(!error){
   const url=html.match(/rel="canonical" href="([^"]+)"/)?.[1]
   assert.equal(url,site+r,file+' canonical mismatch')
   assert(!canonical.has(url),file+' duplicate canonical');canonical.add(url)
   const image=html.match(/property="og:image" content="([^"]+)"/)?.[1]
   assert(/property="og:image:alt" content="[^"]{10,}"/.test(html)&&/og:image:width/.test(html),file+' share picture needs a description and a size')
   for(const tag of html.replace(/<script[\s\S]*?<\/script>/g,'').match(/<img\b[^>]*>/g)||[])assert(/\salt(=|\s|>)/.test(tag)&&/\swidth=/.test(tag),file+' picture needs a description and a size: '+tag)
   if(published.has(r)){
    const hero=html.match(/<img[^>]*fetchpriority="high"[^>]*>/)?.[0]||''
    assert(/alt="[^"]{20,160}"/.test(hero),file+' cover needs a picture description')
   }
   if(!own)urls.push({url,lastmod:published.get(r)?.lastmod,image:published.has(r)?image:undefined})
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
const search=JSON.parse(read('dist/search-index.json')),searchKind=k=>search.filter(p=>p.k===k)
assert.equal(new Set(search.map(p=>p.href)).size,search.length,'duplicate search records')
for(const k of ['guide','tool'])assert.equal(searchKind(k).length,published.size,'search index '+k+' count')
for(const p of searchKind('guide'))assert(published.has(p.href)&&p.body,'invalid/draft search record')
assert(searchKind('file').length===17&&searchKind('term').length>130&&searchKind('page').length>10,'search index is missing a kind')
// Every result must open a page, a section on it, or a file.
for(const p of search){
 const [path,id]=p.href.split('#'),local='dist'+path+(path.endsWith('/')?'index.html':'')
 assert(p.title&&p.desc&&p.label&&fs.existsSync(local)&&(!id||read(local).includes('id="'+id+'"')),'search result goes nowhere: '+p.href)
}
assert.equal(read('dist/ads.txt').trim(),'google.com, pub-4028590679673254, DIRECT, f08c47fec0942fa0','publisher record changed')
fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+urls.map(({url,lastmod,image})=>'<url><loc>'+esc(url)+'</loc>'+(lastmod?'<lastmod>'+esc(lastmod)+'</lastmod>':'')+(image?'<image:image><image:loc>'+esc(image)+'</image:loc></image:image>':'')+'</url>').join('\n')+'\n</urlset>\n')
// A short mark of each page's words. netlify/functions/tell-bing.mjs compares them each morning and reports only the pages that changed.
const wordsOf=h=>(h.match(/<main[\s\S]*<\/main>/)?.[0]||h).replace(/<(script|style|svg)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
if(production)fs.writeFileSync('dist/page-marks.json',JSON.stringify(Object.fromEntries(urls.map(({url})=>[url,createHash('sha1').update(wordsOf(read('dist'+url.slice(site.length)+'index.html'))).digest('hex').slice(0,12)]))))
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
  // A poll question is a sentence, so it keeps its own capitals.
  if(['polls/index.html','index.html'].includes(file)&&text.trim().endsWith('?'))continue
  const words=text.replace(/<[^>]+>/g,'').trim().split(/\s+/)
  for(const [i,w] of words.entries()){
   if(w!=='speakON'&&/^[a-z]/.test(w))assert(i>0&&i<words.length-1&&exceptions.has(w.replace(/[.,]$/,'')),file+' check heading '+text)
  }
  checked++
 }
 assert(html.includes('href="/cookies/#preferences"')&&html.includes('href="/privacy/"'),file+' missing privacy links')
 assert(html.includes('name="uav-release" content="github-13"'),file+' release marker')
 for(const [,href] of html.matchAll(/href="(\/[^"#]*#[^"]+|#[^"]+)"/g)){
  const [from,id]=href.split('#'),path=from.split('?')[0]
  const target=path?read('dist'+path+'index.html'):html
  assert(target.includes('id="'+id+'"'),file+' missing target '+href)
 }
}
console.log(checked+' headings checked, section links and privacy entry points verified')
// Both menus must land on the resource page, with real download targets.
for (const file of files) {
 const header=read('dist/'+file).split('</header>')[0]
 for(const page of ['tools','games','downloads','articles'])assert.equal(header.match(new RegExp('href="/'+page+'/"','g'))?.length,2,file+' '+page+' navigation')
 // At most one place is marked as the current page in each menu.
 assert((header.match(/aria-current="page"/g)||[]).length<=2,file+' marks two current pages')
}
const downloads14=['av-venue-walkthrough.pdf','av-stage-plot.pdf','av-power-worksheet.xlsx','av-run-of-show.xlsx','av-call-sheet.docx','av-checklist.pdf','av-live-stream-checklist.pdf','av-budget.xlsx','av-quote-comparison.xlsx','av-rfp.docx','av-channel-list.xlsx','av-wireless-sheet.xlsx','av-troubleshooting.pdf','av-access-checklist.pdf','av-cue-sheet.pdf','av-strike-checklist.pdf','av-booth-planner.pdf']
const saved14=(page,file)=>[...read('dist/'+page).matchAll(/<a [^>]+>/g)].some(([a])=>a.includes('href="/'+file+'"')&&a.includes('download="'+file+'"'))
for(const file of downloads14){
 assert(fs.statSync('dist/'+file).size>5000,file+' is empty')
 assert(fs.existsSync('dist/file-'+file.split('.')[0]+'.webp'),file+' has no preview')
 assert(saved14('downloads/index.html',file),'Downloads page is missing '+file)
 // Every file needs a guide that offers it.
 assert([...published.keys()].some(r=>saved14(r.slice(1)+'index.html',file)),'No guide links to '+file)
}
assert.equal(downloads14.filter(f=>saved14('index.html',f)).length,3,'Homepage shows three downloads')

// Following "Next guide" from any guide visits all of them once.
const nextOf=r=>read('dist'+r+'index.html').match(/<a class="next-card" href="([^"]+)"/)?.[1],walked=new Set()
for(let r=[...published.keys()][0];!walked.has(r);r=nextOf(r)){assert(published.has(r),'Next guide leads nowhere: '+r);walked.add(r)}
assert.equal(walked.size,published.size,'Next guide skips some guides')

// Batch 13 • keep each workshop reachable by task, with a working next step.
const directory13=read('dist/tools/index.html')
assert.equal((directory13.match(/data-tool="/g)||[]).length,published.size)
for(const route13 of published.keys()){
 const markup=read('dist'+route13+'index.html')
 assert(directory13.includes('href="'+route13+'#workshop"'),route13+' absent from workshop directory')
 assert(markup.includes('class="next-up"')&&markup.includes('/contact/?topic=issue')&&/href="\/quiz\/\?topic=[a-z-]+"/.test(markup),route13+' missing a next step')
 assert(!/\b(?:real|human)\b/i.test(markup.replace(/<[^>]+>/g,'').replaceAll('Department of Human Services','')),route13+' review editorial wording')
}
// Updates by email show on every page when Netlify has the mailing address and the key, and nowhere until then. Neither one may end up in a page.
const mail=production&&!!process.env.RESEND_API_KEY&&!!process.env.MAIL_ADDRESS
for(const file of files){const h=read('dist/'+file);assert.equal((h.match(/<form data-updates/g)||[]).length,mail?1:0,file+' sign-up box');assert(!/kuraosity/i.test(h),file+' shows the old email address');if(mail)assert(!h.includes(process.env.RESEND_API_KEY)&&!h.includes(process.env.MAIL_ADDRESS),file+' shows a private setting')}
const contact13=read('dist/contact/index.html')
for(const s of ['name="email"','name="form-name"','name="message"','name="bot-field"','data-netlify="true"','data-live="'+(production?'yes':'no')+'"'])assert(contact13.includes(s),s)
// Brand colors live in src/styles/brand.css. 3D files may also use the few natural colors listed here, such as sunlight and sound meter lights.
const palette=new Set([...read('src/styles/brand.css').matchAll(/#[0-9a-f]{6}\b/g)].map(m=>m[0]).concat('#c2e0ff'))
// The bear's own colors, used only where he is drawn.
const fur=new Set(['#865331','#a8734a','#6f4327','#b57f55','#e8c8a2','#1d1512']),bearFiles=/stories\.js|play-(?:beam|mic)\.js|cast-[a-z]+\.svg/
const natural=new Set(['#3cd296','#ffbe50','#ff5a50','#fff1dc','#ffd27a','#fff4dc','#000000'])
// The profile pictures are characters with their own colors, and only that file may use them.
const cast=/avatars\.js$/
const wide=h=>(h.length<6?[...h].slice(0,3).map(c=>c+c).join(''):h.slice(0,6)).toLowerCase()
const styled=['src/pages/style.css',...fs.readdirSync('src/styles').map(f=>'src/styles/'+f),...fs.readdirSync('public').filter(f=>f.endsWith('.js')&&!['three.js','account-sdk.js'].includes(f)).map(f=>'public/'+f),'public/logo.svg','public/favicon.svg','public/stage-plot-example.svg']
for(const f of styled)for(const [,hex] of read(f).matchAll(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g)){
 const c='#'+wide(hex)
 assert(palette.has(c)||natural.has(c)||fur.has(c)&&bearFiles.test(f)||cast.test(f),f+' uses '+c+', which is not a brand color. See src/styles/brand.css')
}
console.log(styled.length+' style and drawing files use brand colors')

// One logo. Every copy is drawn from public/logo.js, and LOGO.md lists where it shows.
{
 const {arcs}=await import('./public/logo.js'),{drawings,lock}=await import('./art/logo.mjs'),register=read('LOGO.md')
 for(const [f,text] of Object.entries(drawings))assert.equal(read(f).trim(),text,f+' is not the current logo. Run "npm run logo"')
 assert.deepEqual(JSON.parse(read('art/logo.lock.json')),lock(),'A logo picture is out of date. Run "npm run logo"')
 const code=fs.readdirSync('src',{recursive:true}).map(f=>'src/'+f.replaceAll('\\','/')).concat(fs.readdirSync('public').map(f=>'public/'+f)).filter(f=>/\.(astro|css|js|mjs|ts|md|svg)$/.test(f)&&f!=='public/logo.js'&&!(f in drawings))
 const pieces=[...arcs.join(' ').matchAll(/a[\d.]+ [\d.]+ 0 0 0 [\d.]+ 0/g)].map(m=>m[0]).concat('a21 21 0 0 0 42 0')
 for(const f of code){
  const text=read(f)
  assert(!pieces.some(p=>text.includes(p)),f+' has its own copy of the logo. Use public/logo.js or /logo.svg')
  if(/(?:logo|logo-white|favicon)\.svg|logo\.js/.test(text))assert(register.includes('`'+f+'`'),f+' shows the logo. Add it to LOGO.md')
 }
 for(const [,f] of register.matchAll(/`((?:public|src|art)\/[^`]+)`/g))assert(fs.existsSync(f),'LOGO.md lists a missing file: '+f)
 console.log('One logo in every place listed in LOGO.md')
}
{// The homepage links to each guide only once, so no topic feels repeated.
 const seen=[...fs.readFileSync('dist/index.html','utf8').split('<main')[1].split('</main>')[0].matchAll(/href="\/guides\/([a-z0-9-]+)\//g)].map(m=>m[1])
 assert.deepEqual(seen.filter((s,i)=>seen.indexOf(s)!==i),[],'The homepage links to a guide twice')
}
{// The homepage story pictures match the stories.
 const {picks,lock}=await import('./art/story-cards.mjs'),{stories}=await import('./src/lib/stories.js')
 assert.deepEqual(Object.keys(picks).sort(),Object.keys(stories).sort(),'Every picture story needs a homepage picture in art/story-cards.mjs')
 for(const s in picks)assert(fs.existsSync(`public/story-${s}.webp`),'Missing homepage picture for the '+s+' story')
 assert.deepEqual(JSON.parse(fs.readFileSync('art/story-cards.lock.json','utf8')),lock(),'A homepage story picture is out of date. Run "node art/story-cards.mjs"')
}
// The bear stars in the cartoons and games. His badge, bear.svg, is an Easter egg: the page-not-found screen and a perfect quiz score, always at one size.
for(const f of files){
 const bears=[...read('dist/'+f).matchAll(/<img[^>]*bear\.svg[^>]*>/g)].map(m=>m[0])
 assert(bears.length<=(f==='404.html'?1:0),f+' should not show the bear')
 for(const b of bears)assert(/class="bear"/.test(b)&&/width="112" height="112"/.test(b),f+' has a bear in a size that is not standard')
}
for(const f of fs.readdirSync('public').filter(f=>f.endsWith('.js')&&f!=='play-quiz.js'))assert(!read('public/'+f).includes('/bear.svg'),f+' adds the bear')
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
// Badges grow with the site. A new guide joins its topic's medal by itself, so these make sure nothing is left behind.
const all=JSON.parse(read('dist/me.json')),counted=all.topics.flatMap(t=>t.guides),learnJs=read('public/learn.js'),faces=read('public/avatars.js'),finals=read('public/play-final.js'),caseHtml=read('dist/badges/index.html'),kit=read('public/play.js')+learnJs
assert.deepEqual([...counted].sort(),[...published.keys()].map(r=>r.split('/')[2]).sort(),'every guide counts toward one topic medal')
for(const slug of counted)assert(new RegExp("['\\s,{]"+slug+"'?:").test(kit)||read('dist/guides/'+slug+'/index.html').includes('id="workshop"'),slug+' needs a tool, because solving it finishes the guide')
for(const p of all.paths){
 for(const s of p.steps)assert(counted.includes(s)&&new RegExp("[{,]'?"+s+"'?:'").test(learnJs.split('const PLAY=')[1].split('\n')[0]),p.slug+': '+s+' needs a game in PLAY in learn.js')
 assert(faces.includes("earn:'"+p.slug+"'"),p.slug+' needs a profile picture in avatars.js');assert(finals.includes("'"+p.slug+"'"),p.slug+' needs a last challenge in play-final.js')
}
for(const b of [...all.topics.map(t=>'data-medal="'+t.key),...all.paths.map(p=>'data-badge="'+p.slug)])assert(caseHtml.includes(b+'"'),b+' is missing from the Badge Case')
{const {RANKS}=await import('./public/levels.js'),{emblem}=await import('./public/rank-art.js');RANKS.forEach((r,i)=>assert(emblem(i).length>200,r[1]+' needs an emblem in rank-art.js'));assert(RANKS.at(-1)[0]<=counted.length+all.topics.length+all.paths.length,'the top rank can be reached')}
{const mine=read('dist/profile/index.html');for(const t of all.topics)assert(mine.includes('data-topic-card="'+t.key+'"'),t.key+' is missing from My Profile')}
// Anything that teaches with equipment overhead says it's for education, not to scale, and not a rigging plan.
{const over=/\brigg|\btruss\b|\bhung\b|\bhang(s|ing)?\b|line array|chain motor/i,money=['event-av-cost','compare-av-quotes','av-rfp','in-house-av']
let n=0;for(const dir of ['guides','learn'])for(const x of fs.readdirSync('dist/'+dir)){const file='dist/'+dir+'/'+x+'/index.html';if(!fs.existsSync(file))continue;const h=read(file),m=h.slice(h.indexOf('<main'),h.indexOf('</main>')).replace(/<script[\s\S]*?<\/script>|<[^>]+>/g,' ')
 if(over.test(m)){n++;assert(m.includes('For education only')&&m.includes('Only qualified riggers should hang equipment overhead')&&(money.includes(x)||m.includes('not to scale')),dir+'/'+x+' talks about equipment overhead and needs the rigging note')}}
for(const x of ['guides/event-power','guides/big-show-power','learn/light-a-stage','learn/run-a-big-show'])assert(read('dist/'+x+'/index.html').includes('Leave electrical work to a qualified electrician'),x+' needs the electrical note')
// Every page with a footer sends people to their venue or AV partner, and no page shows a tag as text.
for(const x of fs.readdirSync('dist',{recursive:true}).filter(x=>String(x).endsWith('index.html'))){const h=read('dist/'+x);if(h.includes('class="foot-legal"'))assert(h.includes('Please check your plans with your venue or AV partner'),x+' needs the education line');assert(!/&lt;a href/.test(h),x+' shows a link as code')}
for(const t of all.topics){const h=read('dist/'+t.key+'/index.html');assert(h.includes('class="topic-notice"'),t.key+' needs the education note')}
console.log(n+' pages about equipment overhead carry the rigging note')}
for(const x of ['','learn/','profile/']){const h=read('dist/'+x+'index.html');for(const c of h.split('class="path-badge"').slice(1))assert(!c.slice(0,c.indexOf('</svg>')).includes('class="lit"'),'/'+x+' shows a badge as earned before anyone earns it')}
console.log('Every guide, path, and rank has its badge pieces')
