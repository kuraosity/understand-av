// Inside an app's own browser, Google sign-in is blocked, so email comes first with a link to copy. Normal browsers keep the Google button.
const {chromium}=require('playwright'),assert=require('assert/strict'),U='http://127.0.0.1:8640',S=process.env.SHOTS
const ios='Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ',and='Mozilla/5.0 (Linux; Android 15; Pixel 9'
const app={instagram:ios+'Mobile/22B83 Instagram 360.0.0.30 (iPhone17,1)',tiktok:and+'; wv) AppleWebKit/537.36 Version/4.0 Chrome/131.0 Mobile Safari/537.36 musical_ly_2024 BytedanceWebview',facebook:ios+'Mobile/22B83 [FBAN/FBIOS;FBAV/490.0]',plain:ios+'Mobile/22B83'}
const full={safari:ios+'Version/18.1 Mobile/15E148 Safari/604.1',chromeIos:ios+'CriOS/131.0 Mobile/15E148 Safari/604.1',android:and+') AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',mac:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.1 Safari/605.1.15',windows:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'}
async function look(b,name,ua,inside){
 const c=await b.newContext({userAgent:ua,viewport:{width:390,height:844},permissions:name==='facebook'?[]:['clipboard-read','clipboard-write']}),p=await c.newPage();p.setDefaultTimeout(8000)
 if(name==='facebook')await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
 await p.goto(U+'/learn/run-sound/');await p.evaluate(()=>localStorage.setItem('uav.learn.v1','["run-sound/pa-system"]'));await p.reload();await p.locator('#path-save button').click();await p.locator('.ac h2').waitFor()
 for(const view of ['enter','create']){assert.equal(await p.locator('.ac-google').count(),inside?0:1,name+view);assert.equal(await p.locator('.ac-way').count(),inside?1:0,name+view);if(view==='enter')await p.getByRole('button',{name:'Create an account'}).click()}
 if(inside){if(S&&name==='instagram')await p.screenshot({path:S+'/inapp.png'});await p.locator('.ac-way button').click();if(name==='facebook')await p.locator('.ac-way p',{hasText:'/learn/run-sound/'}).waitFor();else await p.locator('.ac-way button',{hasText:'Link copied'}).waitFor()}
 await c.close();console.log('ok  ',name)
}
async function main(){const b=await chromium.launch();try{for(const [n,u] of Object.entries(app))await look(b,n,u,true);await Promise.all(Object.entries(full).map(([n,u])=>look(b,n,u,false)));console.log('in-app passed')}catch(e){console.log(e);process.exitCode=1}await b.close()}
main()
