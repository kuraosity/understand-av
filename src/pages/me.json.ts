// Every topic and path with its badge, for public/progress.js and public/gains.js. It loads after a win, or when someone opens a page or panel that counts badges.
import {topics} from '../lib/topics'
import {categoryPosts} from '../lib/content'
import {pathData,medalArt} from '../lib/paths'
export const GET=()=>new Response(JSON.stringify({topics:topics.map(t=>({key:t.key,label:t.label,guides:categoryPosts(t.key).map((g:any)=>g.slug),art:medalArt(t)})),paths:pathData.map(p=>({slug:p.slug,badge:p.badge,steps:p.steps}))}),{headers:{'Content-Type':'application/json'}})
