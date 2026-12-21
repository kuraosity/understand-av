import {topics} from './topics'
export interface Guide {
 id:string
 cat:string
 label:string
 slug:string
 title:string
 desc:string
 source:string
 url:string
 author:string
 date:string
 updated?:string
 draft:boolean
 featured:boolean
 related:string[]
 credit:string
 ads:boolean
 flow?:string
 body:string
 html:string
 href:string
}
const files=import.meta.glob('../guides/*.md',{eager:true})
const all=Object.entries(files).map(([file,module])=>{
 const m=module as any
 return {...m.frontmatter,body:m.rawContent(),html:m.compiledContent(),href:'/guides/'+m.frontmatter.slug+'/',file} as Guide & {file:string}
})
const dateOK=(v:string)=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v
const unique=(key:keyof Guide)=>{if(new Set(all.map(p=>p[key])).size!==all.length)throw Error('Duplicate guide '+key)}
unique('id')
unique('slug')
for(const p of all){
 const topic=topics.find(t=>t.key===p.cat)
 if(!topic||p.label!==topic.label)throw Error('Invalid category: '+p.file)
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug))throw Error('Invalid slug: '+p.file)
 if(!dateOK(p.date)||(p.updated&&(!dateOK(p.updated)||p.updated<p.date)))throw Error('Invalid publication/revision date: '+p.file)
 if(typeof p.draft!=='boolean'||typeof p.featured!=='boolean'||typeof p.ads!=='boolean')throw Error('Invalid publication flags: '+p.file)
 for(const key of ['id','title','desc','author','credit','source','url'] as const)if(typeof p[key]!=='string'||!p[key].trim())throw Error('Missing '+key+': '+p.file)
 if(!/^https?:\/\//.test(p.url))throw Error('Invalid source URL: '+p.file)
 if(!Array.isArray(p.related)||new Set(p.related).size!==p.related.length||p.related.includes(p.slug))throw Error('Invalid related guides: '+p.file)
}
export const posts=all.filter(p=>!p.draft).sort((a,b)=>Number(b.featured)-Number(a.featured)||b.date.localeCompare(a.date)||a.id.localeCompare(b.id))
const bySlug=new Map(posts.map(p=>[p.slug,p]))
if(posts.filter(p=>p.featured).length!==1)throw Error('Choose exactly one published featured guide')
for(const p of posts){
 if(p.related.some(s=>!bySlug.has(s)))throw Error('Related guide is missing or unpublished: '+p.slug)
}
for(const t of topics){
 if(bySlug.get(t.pillar)?.cat!==t.key)throw Error('Published category pillar is missing: '+t.key)
}
export function categoryPosts(key:string){
 const pillar=topics.find(t=>t.key===key)?.pillar
 return posts.filter(p=>p.cat===key).sort((a,b)=>Number(b.slug===pillar)-Number(a.slug===pillar))
}
export function relatedPosts(p:Guide){
 const slugs=[...new Set([...p.related,topics.find(t=>t.key===p.cat)!.pillar,...categoryPosts(p.cat).map(g=>g.slug)])]
 return slugs.filter(s=>s!==p.slug).slice(0,4).map(s=>bySlug.get(s)!).filter(Boolean)
}
