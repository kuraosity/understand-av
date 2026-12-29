// Makes the homepage's first picture out of the first frame of its moving stage, so the change from one to the other can't be seen.
// Run after npm run build whenever stage-live.js, home-still.webp, or home-phone-still.webp changes, then build again: node art/hero.cjs
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),http=require('http'),fs=require('fs'),path=require('path'),os=require('os')
const root=path.join(__dirname,'..'),out=path.join(root,'public'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'hero-'))
const type={'.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.html':'text/html'}
const page=`<body style="margin:0"><div class="show"><h1><em></em></h1><div class="show-frame"><div class="stage"><picture></picture></div><div class="cue"><div class="tint"></div><button data-room></button><button data-room></button><button class="hold"></button></div></div></div><style>.live{display:block;width:100vw;aspect-ratio:10/7}</style>`
const srv=http.createServer((q,r)=>{const f=path.join(out,q.url);if(q.url==='/')return r.setHeader('content-type','text/html'),r.end(page);fs.readFile(f,(e,d)=>{if(e)return r.writeHead(404).end();r.setHeader('content-type',type[path.extname(f)]||'');r.end(d)})}).listen(0,async()=>{
 const b=await chromium.launch()
 for(const [name,w,h,phone] of [['home-show',1680,1176],['home-show-1280',1280,896],['home-phone',1080,756,true],['home-phone-750',750,525,true]]){
  // Phones get their own still. It is asked for by width, so the phone picture is drawn at 540 points and twice the detail.
  const p=await b.newPage({viewport:{width:phone?540:w,height:900},deviceScaleFactor:phone?2:1})
  // Time stands still: nothing moves past the first frame. The full show is drawn, whatever this computer can do.
  await p.addInitScript(d=>{window.requestAnimationFrame=()=>1;const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl'?{getExtension:()=>null}:g.call(this,t,...a)};Object.defineProperty(window,'devicePixelRatio',{value:1})},0)
  await p.goto('http://127.0.0.1:'+srv.address().port+'/')
  const data=await p.evaluate(async([w,h])=>{const {start}=await import('/stage-live.js'),show=document.querySelector('.show');show.querySelector('.show-frame').style.width=w+'px'
   const css=document.createElement('style');css.textContent='.live{width:'+w+'px!important}';document.head.append(css);await start(show,show.querySelector('.hold'));const c=show.querySelector('.live');return [c.width,c.height,c.toDataURL('image/png')]},[w,h])
  console.log(name,data[0],data[1]);const f=path.join(tmp,name+'.png');fs.writeFileSync(f,Buffer.from(data[2].split(',')[1],'base64'))
  execFileSync(process.env.PY||'python3',['-c',"import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert('RGB').resize((int(sys.argv[3]),int(sys.argv[4])),Image.LANCZOS);i.save(sys.argv[2],quality=int(sys.argv[5]),method=6)",f,path.join(out,name+'.webp'),w,h,phone?80:84]);await p.close()
 }
 await b.close();srv.close()})
