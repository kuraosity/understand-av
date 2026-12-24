// Glossary terms, read from the guide so search and the page always agree.
import {posts} from './content'
export const termId=(name:string)=>'term-'+name.toLowerCase().replace(/&amp;|&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const terms=[...posts.find(p=>p.slug==='av-glossary')!.body.matchAll(/^- \[\*\*(.+?)\*\*\]\([^)]+\) · (\w+) — (.+)$/gm)].map(([,name,team,text])=>({name,team,text,id:termId(name)}))
if(terms.length<130||new Set(terms.map(t=>t.id)).size!==terms.length)throw Error('Check the glossary list')
