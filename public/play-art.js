// Shared shapes and brand colors for the tool drawings.
export const S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',W='#ffffff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',O='#ffbe50',T='#4a5a75',E='#7488a6',C='#ff5a50',G='#3cd296',N='#0a1a40',L='#dae5f3'
export const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>'
export const dot=(x,y,r,f,k='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+k+'/>'
export const line=(d,c,w,k='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+k+'/>'
export const fill=(d,f,k='')=>'<path d="'+d+'" fill="'+f+'" '+k+'/>'
export const word=(x,y,t,f,s=30,k='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="650" fill="'+f+'" '+k+'>'+t+'</text>'
// The message sits above the picture, and buttons share one look.
export const base='.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.picks{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:10px;margin-top:14px}.picks button{min-height:58px;padding:9px 14px;border:2px solid #c2e0ff;border-bottom-width:4px;border-radius:14px;color:var(--ink);font-size:17px;line-height:1.25}.picks button[aria-pressed=true]{background:var(--signal);border-color:var(--signal);color:var(--white)}@media(max-width:600px){.picks{gap:8px;grid-template-columns:repeat(var(--m,2),minmax(0,1fr))}.picks button{padding:8px;font-size:16px}}'
