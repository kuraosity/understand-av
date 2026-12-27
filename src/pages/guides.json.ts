// The guide list as a small file. The homepage fetches it only for readers who have saved or finished a guide.
import {guideList} from '../lib/guide-list'
export const GET=()=>new Response(JSON.stringify(guideList),{headers:{'Content-Type':'application/json'}})
