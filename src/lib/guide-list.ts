import {categoryPosts} from './content'
import {topics} from './topics'
// Every guide in reading order. My Profile and the homepage use it to suggest what to read next.
export const minutes=(g:any)=>Math.ceil(g.body.split(/\s+/).length/200)
export const guideList=topics.flatMap(t=>categoryPosts(t.key).map((g:any)=>({slug:g.slug,title:g.title,cat:g.cat,label:g.label,min:minutes(g)})))
