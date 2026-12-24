// The questions as a small file, so only visitors who open the quiz download them.
import {quiz} from '../lib/quiz'
import {posts} from '../lib/content'
export const GET=()=>new Response(JSON.stringify(Object.entries(quiz).map(([slug,list])=>{const g=posts.find(p=>p.slug===slug)!;return {slug,topic:g.cat,title:g.title,list}})),{headers:{'Content-Type':'application/json'}})
