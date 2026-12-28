// What the profile panel needs to count guides and badges. It loads only when someone opens the panel.
import {topics} from '../lib/topics'
import {categoryPosts} from '../lib/content'
import {pathData} from '../lib/paths'
export const GET=()=>new Response(JSON.stringify({topics:topics.map(t=>({key:t.key,guides:categoryPosts(t.key).map((g:any)=>g.slug)})),paths:pathData.map(p=>({slug:p.slug,badge:p.badge,steps:p.steps}))}),{headers:{'Content-Type':'application/json'}})
