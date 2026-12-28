import fs from 'node:fs'
const pages={},titles={}
let shell=''
const safeJson=x=>JSON.stringify(x).replace(/</g,'\\u003c')
for(const file of fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html')&&!/^(mini-golf|patch-bay|gaff-roll|rug-roll|truck-pack|room-flip)\/play\/index\.html$/.test(f))){
 const html=fs.readFileSync('dist/'+file,'utf8')
 if(file==='index.html')shell=html.split(/<body[^>]*>/)[0].replace(/<script[^>]*src="\/(?:choices|search|reader|fit-lab)\.js"[^>]*><\/script>/g,'')
 const path='/'+file.replace('index.html','')
 pages[path]=html.split(/<body[^>]*>/)[1].split('</body>')[0].replaceAll(' src=', ' data-src=').replaceAll('href="#','href="#'+path+'#').replaceAll('href="/','href="#/')
 titles[path]=html.match(/<title>(.*?)<\/title>/)[1]
}
const assets={}
for(const f of fs.readdirSync('public').filter(x=>/\.(png|webp|woff2)$/.test(x))){
 assets['/'+f]='data:'+(f.endsWith('woff2')?'font/':'image/')+f.split('.')[1]+';base64,'+fs.readFileSync('public/'+f).toString('base64')
}
const index=JSON.parse(fs.readFileSync('dist/search-index.json','utf8'))
shell=shell.replace('/inter.woff2',assets['/inter.woff2']).replace('/icon.png',assets['/icon.png'])
let result=shell+'<body><div id="app"></div><script>window.UAV_PREVIEW_INDEX='+safeJson(index)+';const assets='+safeJson(assets)+',pages='+safeJson(pages)+',titles='+safeJson(titles)+';let visibleRoute;function show(){const [route,anchor]=location.hash.slice(1).split("#");const key=route.split("?")[0]||"/";if(key===visibleRoute&&anchor){document.getElementById(anchor)?.scrollIntoView();return}visibleRoute=key;document.title=titles[key]||titles["/404.html"];document.getElementById("app").innerHTML=pages[key]||pages["/404.html"];for(const img of document.images)img.src=assets[img.getAttribute("data-src")];window.refreshLibrary?.();window.initVisitor?.();if(anchor)document.getElementById(anchor)?.scrollIntoView();else scrollTo(0,0)}onhashchange=show;show()</script>'
result+='<script>'+fs.readFileSync('public/visitor.js','utf8')+'</script><script>'+fs.readFileSync('public/reader.js','utf8')+'</script><script>'+fs.readFileSync('public/basics-lab.js','utf8')+'</script><script>'+fs.readFileSync('public/planning-lab.js','utf8')+'</script><script>'+fs.readFileSync('public/stage-lab.js','utf8')+'</script><script>'+fs.readFileSync('public/video-lab.js','utf8')+'</script><script>'+fs.readFileSync('public/audio-lab.js','utf8')+'</script><script>'+fs.readFileSync('public/guide-tools.js','utf8')+'</script><script>'+fs.readFileSync('public/search.js','utf8')+'</script></body></html>'
for(const file of ['av-budget.xlsx','av-checklist.pdf','av-rfp.docx']) result=result.replaceAll('#/'+file,'data:application/octet-stream;base64,'+fs.readFileSync('public/'+file).toString('base64'))
fs.writeFileSync('preview.html',result+'<!--'+fs.readFileSync('public/font-license.txt','utf8')+'-->')
