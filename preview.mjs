import fs from 'node:fs'
const pages={}
let shell=''
for(const file of fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('html'))){
 const html=fs.readFileSync('dist/'+file,'utf8')
 if(file==='index.html')shell=html.split('<body>')[0]
 pages['/'+file.replace('index.html','')]=html.split('<body>')[1].split(/<script[^>]*src="\/choices\.js"[^>]*>/)[0].replaceAll(' src=', ' data-src=').replaceAll('href="/','href="#/')
}
let result=shell+'<body><div id="app"></div><script>const pages='+JSON.stringify(pages)+';function show(){document.getElementById("app").innerHTML=pages[location.hash.slice(1)||"/"]||pages["/404.html"];scrollTo(0,0)}onhashchange=show;show()</script></body></html>'
const assets={}
for(const file of fs.readdirSync('public').filter(x=>/\.(png|webp|woff2)$/.test(x))){
 assets['/'+file]='data:'+(file.endsWith('woff2')?'font/':'image/')+file.split('.')[1]+';base64,'+fs.readFileSync('public/'+file).toString('base64')
}
result=result.replace('/inter.woff2',assets['/inter.woff2']).replace('/icon.png',assets['/icon.png']).replace('const pages=', 'const assets='+JSON.stringify(assets)+';const pages=').replace('scrollTo(0,0)','for(const img of document.images)img.src=assets[img.getAttribute("data-src")];scrollTo(0,0)')
fs.writeFileSync('preview.html',result+'<!--'+fs.readFileSync('public/font-license.txt','utf8')+'-->')