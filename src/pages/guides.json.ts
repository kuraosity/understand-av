// The guide list as a small file, in reading order. The homepage fetches it only for readers who have saved or finished a guide, and public/next.js uses it to suggest one next step.
import {guideList} from '../lib/guide-list'
import {tools} from '../lib/workshops'
export const GET=()=>new Response(JSON.stringify(guideList.map(g=>({...g,tool:tools[g.slug]}))),{headers:{'Content-Type':'application/json'}})
