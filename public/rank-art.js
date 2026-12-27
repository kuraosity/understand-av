// The seven rank emblems. Each one is a shield with a piece of the job on it, and higher ranks grow stripes at the sides.
const hole='#0b5ae8'
// Rim, face, then the picture
const looks=[
 ['#c2e0ff','#7488a6','<path d="M39 25l11 15 11-15" fill="none" stroke="#c2e0ff" stroke-width="4" stroke-linejoin="round"/><rect x="33" y="39" width="34" height="40" rx="5"/><circle cx="50" cy="54" r="7" fill="#7488a6"/><path d="M41 69h18" stroke="#7488a6" stroke-width="4" stroke-linecap="round"/>'],
 ['#7ccaff','#3f9dff','<path d="M50 72h27v-9H60z"/><circle cx="50" cy="51" r="21"/><circle cx="50" cy="51" r="11" fill="#c2e0ff"/><circle cx="50" cy="51" r="8" fill="#3f9dff"/>'],
 ['#7ccaff',hole,'<g transform="rotate(45 50 53)"><rect x="44.5" y="45" width="11" height="37" rx="5.5"/><path d="M44 24.5v13h12v-13a14 14 0 1 1-12 0z"/></g>'],
 ['#3f9dff','#0843b3','<path d="M34 31v44M50 31v44M66 31v44" fill="none" stroke="#7ccaff" stroke-width="4" stroke-linecap="round"/><rect x="27" y="56" width="14" height="10" rx="3"/><rect x="43" y="36" width="14" height="10" rx="3"/><rect x="59" y="47" width="14" height="10" rx="3"/>'],
 [hole,'#0a1a40','<path d="M31 55v-5a19 19 0 0 1 38 0v5" fill="none" stroke="#ffffff" stroke-width="5"/><rect x="25" y="49" width="13" height="21" rx="6"/><rect x="62" y="49" width="13" height="21" rx="6"/><path d="M31 68c0 9 5 11 12 11" fill="none" stroke="#7ccaff" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="79" r="4.5" fill="#7ccaff"/>'],
 ['#ffbe50',hole,'<path d="M31 62a19 19 0 0 1 38 0"/><path d="M45 39h10v21H45z" fill="#7ccaff"/><rect x="26" y="61" width="48" height="9" rx="4.5"/>'],
 ['#ffbe50','#0a1a40','<path d="M50 27l7 15.5 17 2-12.5 11.5 3.300 16.700L50 64.5l-14.800 8.200L38.5 56 26 44.5l17-2z" fill="#ffbe50"/>']
]
const shield='M50 4l40 13v37c0 26-17 43-40 54C27 97 10 80 10 54V17z'
export const emblem=i=>{
 const [rim,face,art]=looks[i],n=[0,0,1,2,3,3,3][i]
 const stripes=[...Array(n).keys()].map(k=>'<path d="M'+(3-k*2)+' '+(34+k*15)+'l-'+(17-k*3)+'-9v9l'+(17-k*3)+' 9z"/>').join('')
 return '<svg viewBox="-20 0 140 112" aria-hidden="true">'+(n?'<g fill="'+rim+'">'+stripes+'<g transform="matrix(-1 0 0 1 100 0)">'+stripes+'</g></g>':'')+'<path d="'+shield+'" fill="'+rim+'"/><path d="'+shield+'" fill="'+face+'" transform="translate(6.5 7) scale(.87)"/><g fill="#ffffff">'+art+'</g></svg>'
}
