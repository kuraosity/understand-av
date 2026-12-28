// The Take a Break cards on the homepage, Tools, and Quiz. If this device has saved progress, Play becomes Keep Playing. It only reads, and sends nothing.
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}},any=o=>Object.keys(o||{}).length>0
const played={
 golf:()=>['patch-bay','dry-run','white-balance','wavelength'].some(id=>{const b=read('av-golf:'+id);return any(b.round)||any(b.best)}),
 flip:()=>read('uav.roomflip.v1').n>0,
 truck:()=>read('uav.truckpack.v1').runs>0,
 rug:()=>read('uav.rugroll.v1').n>0,
 gaff:()=>[].concat(read('uav.gaff.v1').shows||[]).some(s=>s?.runs>0)
}
const show=()=>document.querySelectorAll('[data-game]').forEach(b=>b.textContent=played[b.dataset.game]()?'Keep Playing':'Play')
show();addEventListener('pageshow',show)
