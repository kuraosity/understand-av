// What the polls page (polls.js) and Today's Poll on the homepage (today-poll.js) both use.
export const NEED=10,KEY='uav.polls.v1',HELD='uav.vote.held'
export const read=(k,s)=>{try{const v=JSON.parse(s.getItem(k));return v&&typeof v==='object'?v:{}}catch{return {}}}
export const letter=i=>'abcde'[i],mine=id=>{const at='abcde'.indexOf(read(KEY,localStorage)[id]?.[0]);return at<0?null:at}
export const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
export const button=(cls,text,go)=>{const b=el('button',cls,text);b.type='button';b.addEventListener('click',go);return b}
// Whole numbers that always add up to 100.
export function shares(counts){
 const all=counts.reduce((a,b)=>a+b,0);if(!all)return counts.map(()=>0)
 const raw=counts.map(n=>n*100/all),out=raw.map(Math.floor);let left=100-out.reduce((a,b)=>a+b,0)
 raw.map((x,i)=>[x-out[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left-->0)out[i]++})
 return out
}
export const tally=(poll,sum)=>{const counts=poll.answers.map((_,i)=>Math.max(0,sum?.[letter(i)]||0)),all=counts.reduce((a,b)=>a+b,0);return {all,show:all>=NEED,part:shares(counts)}}
