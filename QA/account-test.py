"""Tests game accounts against the Firebase emulators. It never touches the live project.
In a folder with firebase-tools, account/firestore.rules, and a firebase.json that puts auth on 9099 and firestore on 8085, run:
  firebase emulators:start --only auth,firestore --project understand-av
Then run this from the project root after `npm run build`. Google sign-in needs Google's own window, so check that one on the live site. Run it again with the word edges for lost connections and phones."""
import json, os, sys, threading, time, urllib.request, urllib.error
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
ROOT='http://127.0.0.1:%d'%server.server_port
AUTH='http://127.0.0.1:9099';DB='http://127.0.0.1:8085/v1/projects/understand-av/databases/(default)/documents'
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def call(url,method='GET',body=None,token=None):
    r=urllib.request.Request(url,method=method,data=json.dumps(body).encode() if body is not None else None,headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+token} if token else {})})
    try:
        with opener.open(r,timeout=10) as x: return x.status,json.loads(x.read() or '{}')
    except urllib.error.HTTPError as e: return e.code,e.read().decode()
def saves():
    c,b=call(DB+'/saves',token='owner');return {d['name'].split('/')[-1]:(int(d['fields']['rev']['integerValue']),json.loads(d['fields']['data']['stringValue'])) for d in b.get('documents',[])}
G='av-golf:patch-bay';R='uav.gaff.v1';PW='tape-and-cable-9'
def device(b,seed={},page='mini-golf',block=None,**o):
    c=b.new_context(**({'viewport':{'width':1280,'height':900}}|o));seen=[]
    def go(route):
        q=route.request;seen.append(q.url);u=q.url
        if block and block(u): return route.abort()
        if 'identitytoolkit' in u or 'securetoken' in u: u=AUTH+'/'+u.split('://')[1]
        elif 'firestore' in u: u=u.replace('https://firestore.googleapis.com','http://127.0.0.1:8085')
        else: return route.abort()
        r=route.fetch(url=u);route.fulfill(response=r,headers={**r.headers,'access-control-allow-origin':'*'})
    c.route(lambda u:not u.startswith(ROOT) and u.startswith('http'),go)
    c.add_init_script("if(!sessionStorage.t0&&location.pathname!=='blank'){sessionStorage.t0=1;for(const [k,v] of Object.entries(%s))if(localStorage[k]===undefined&&!localStorage['uav.account.seen'])localStorage[k]=JSON.stringify(v)}"%json.dumps(seed))
    p=c.new_page();p.set_default_timeout(9000);p.errors=[];p.on('pageerror',lambda e:p.errors.append(str(e)));p.goto(ROOT+'/%s/'%page);p.locator('.save-bar').wait_for();p.seen=seen
    return p
get=lambda p,k:json.loads(p.evaluate('k=>localStorage.getItem(k)',k) or 'null')
press=lambda p,n:p.locator('.ac').get_by_role('button',name=n,exact=True).click()
title=lambda p,t:p.locator('.ac h2',has_text=t).wait_for()
status=lambda p,t:p.locator('.save-bar span',has_text=t).wait_for()
def age(p,year,month='January'):
    p.locator('.save-bar button').click();title(p,'When Were You Born?');p.get_by_label('Month').select_option(label=month);p.get_by_label('Year').fill(str(year));press(p,'Continue')
def sign(p,email,pw=PW): p.get_by_label('Email',exact=True).fill(email);p.locator('#ac-password').fill(pw)
def sign_in(p,email):
    age(p,1990);title(p,'Create an Account');press(p,'I already have an account');title(p,'Sign In to Save');sign(p,email);press(p,'Sign in');title(p,'Your Account')
golf=lambda best,rnd={},total=None:{'round':rnd,'best':best,'bestRound':total,'overview':False}
gaff=lambda runs,coins,notes=[]:{'shows':[{'coins':coins,'best':100,'runs':runs}],'notes':notes,'at':0}
def edges(b,done,shot):
    # No connection: nobody loses anything, and signing out waits.
    off=[False];d=device(b,{G:golf({'stage':3})},block=lambda u:off[0]);age(d,1990);sign(d,'three@example.com');press(d,'Create account');title(d,'Your Account');press(d,'Back to the game');status(d,'saved to your account')
    off[0]=True;d.evaluate("k=>{const v=JSON.parse(localStorage[k]);v.best.late=2;localStorage[k]=JSON.stringify(v)}",G);d.locator('.save-bar button').click();press(d,'Sign out');d.locator('.ac-say',has_text='still signed in').wait_for(timeout=40000);assert get(d,G)['best']['late']==2
    off[0]=False;press(d,'Sign out');d.locator('.save-bar',has_text='guest').wait_for();assert any(x[1].get(G,{}).get('best',{}).get('late')==2 for x in saves().values());done('no connection')
    ph=device(b,{G:golf({'stage':3})},viewport={'width':390,'height':780},has_touch=True,is_mobile=True);ph.locator('.save-bar').scroll_into_view_if_needed();shot(ph,'phone-guest');age(ph,1990);title(ph,'Create an Account');shot(ph,'phone-create');assert ph.evaluate('document.documentElement.scrollWidth<=innerWidth')
    done('phone')
    for x in (d,ph): assert not x.errors,x.errors
    b.close();print('edges passed')
def main(part):
    call(AUTH+'/emulator/v1/projects/understand-av/accounts','DELETE',token='owner');call('http://127.0.0.1:8085/emulator/v1/projects/understand-av/databases/(default)/documents','DELETE')
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);done=lambda t:print('ok  ',t,flush=True)
        shot=lambda p,n:os.environ.get('SHOTS') and p.screenshot(path=os.environ['SHOTS']+'/ac-%s.png'%n)
        if part=='edges': return edges(b,done,shot)
        # A guest: nothing is sent, and a child stays a guest until the tab closes.
        p=device(b,{G:golf({'stage':3})});p.wait_for_timeout(500);google=lambda p:[u for u in p.seen if 'google' in u or 'firebase' in u]
        assert not google(p) and 'guest' in p.locator('.save-bar').inner_text();shot(p,'guest')
        year=time.localtime().tm_year
        age(p,year-10);title(p,'Keep Playing as a Guest');shot(p,'young');press(p,'Back to the game');p.reload();p.locator('.save-bar button').click();title(p,'Keep Playing as a Guest')
        assert not google(p) and str(year-10) not in p.evaluate('JSON.stringify([localStorage,sessionStorage])');p.context.close()
        p=device(b);age(p,1200);p.locator('.ac-say',has_text='Check the year').wait_for();p.context.close();done('guest and age check')
        # A new account takes the progress already on the device.
        a=device(b,{G:golf({'stage':3,'lane':5},{'stage':3},{'strokes':50,'holes':18}),R:gaff(4,200,['x'])})
        age(a,1990);title(a,'Create an Account');shot(a,'create');sign(a,'one@example.com');press(a,'Create account');title(a,'Your Account');shot(a,'home');press(a,'Back to the game');status(a,'saved to your account')
        s=saves();assert len(s)==1;uid=[*s][0];assert s[uid][0]==1 and s[uid][1][G]['best']=={'stage':3,'lane':5} and s[uid][1][R]['shows'][0]['coins']==200;shot(a,'saved');done('create account and first save')
        # A second device with its own progress: wrong password first, then the best of both.
        c=device(b,{G:golf({'stage':2,'final':4},{'a':1,'b':2},{'strokes':44,'holes':18}),R:gaff(9,30,['y'])},page='gaff-roll')
        age(c,1990);press(c,'I already have an account');sign(c,'one@example.com','wrong-pass-1');press(c,'Sign in');c.locator('.ac-say',has_text='password').wait_for();shot(c,'wrong')
        c.locator('#ac-password').fill(PW);press(c,'Sign in');title(c,'Your Account');status(c,'saved to your account')
        g=get(c,G);assert g['best']=={'stage':2,'lane':5,'final':4} and g['bestRound']['strokes']==44 and len(g['round'])==2,g
        assert get(c,R)['shows'][0]['coins']==30 and sorted(get(c,R)['notes'])==['x','y'];assert saves()[uid][0]==2;done('second device keeps the best of both')
        # The first device has not played since, so it takes the newer save. Then a reset there stays a reset.
        a.reload();status(a,'saved to your account');assert get(a,G)==get(c,G)
        a.evaluate("localStorage.removeItem('uav.gaff.v1')");a.reload();status(a,'saved to your account');assert get(a,R) is None and R not in saves()[uid][1];done('newer save arrives, reset stays reset')
        # Playing in the frame saves by itself.
        a.evaluate("()=>{const f=document.createElement('iframe');f.src='/404.html';f.id='t';document.body.append(f);return new Promise(r=>f.onload=r)}")
        rev=saves()[uid][0];a.evaluate("k=>{const w=document.querySelector('#t').contentWindow,v=JSON.parse(w.localStorage.getItem(k));v.best.extra=1;w.localStorage.setItem(k,JSON.stringify(v))}",G)
        for _ in range(60):
            a.wait_for_timeout(500)
            if saves()[uid][0]>rev: break
        assert saves()[uid][0]==rev+1 and saves()[uid][1][G]['best']['extra']==1;done('saves while playing')
        # The game itself is open while a newer save arrives: it closes, updates, and comes back.
        press(c,'Back to the game');c.locator('.golf-play').click();c.locator('.golf-stage iframe').wait_for();c.wait_for_timeout(2500);c.evaluate("dispatchEvent(new Event('online'))")
        for _ in range(30):
            c.wait_for_timeout(300)
            if (get(c,G)['best'].get('extra')==1): break
        assert get(c,G)['best']['extra']==1;c.wait_for_timeout(1500);assert c.locator('.golf-stage iframe').get_attribute('src')=='/gaff-roll/play/';done('open game picks up a newer save')
        # The rules: strangers and other people get nothing, and odd shapes are refused.
        key='?key=x';_,two=call(AUTH+'/identitytoolkit.googleapis.com/v1/accounts:signUp'+key,'POST',{'email':'two@example.com','password':PW,'returnSecureToken':True});tok=two['idToken'];mine=two['localId']
        put=lambda who,f,t:call(DB+'/saves/'+who,'PATCH',{'fields':f},t)[0]
        doc={'v':{'integerValue':'1'},'rev':{'integerValue':'1'},'at':{'timestampValue':'2026-01-01T00:00:00Z'},'data':{'stringValue':'{}'}}
        assert call(DB+'/saves/'+uid)[0]==403 and call(DB+'/saves/'+uid,token=tok)[0]==403 and call(DB+'/saves',token=tok)[0]==403 and call(DB+'/saves/'+uid,'DELETE',token=tok)[0]==403
        assert put(uid,doc,tok)==403 and put(mine,doc,tok)==403 and put(mine,{**doc,'x':{'stringValue':'y'}},tok)==403 and call(DB+'/other/x','PATCH',{'fields':doc},tok)[0]==403
        commit=lambda n,rev:call(DB+':commit','POST',{'writes':[{'update':{'name':'projects/understand-av/databases/(default)/documents/saves/'+mine,'fields':{'v':doc['v'],'rev':{'integerValue':str(rev)},'data':{'stringValue':'{}'+' '*n}}},'updateTransforms':[{'fieldPath':'at','setToServerValue':'REQUEST_TIME'}]}]},tok)[0]
        assert commit(10,1)==200 and commit(10,5)==403 and commit(50000,2)==403 and commit(10,2)==200;done('rules keep saves private')
        # Reset, sign out, sign back in, delete.
        c.locator('.save-bar button').click();title(c,'Your Account');press(c,'Sign out');c.locator('.save-bar',has_text='guest').wait_for();assert get(c,G) is None and get(c,'uav.account.v1') is None
        c.locator('.save-bar button').click();title(c,'Sign In to Save');shot(c,'signin');c.reload();c.locator('.save-bar button').click();press(c,'Create an account');title(c,'When Were You Born?');press(c,'Close');c.locator('.save-bar button').click();press(c,'Continue with Google');title(c,'When Were You Born?');press(c,'Close');c.locator('.save-bar button').click();press(c,'Forgot password?');c.get_by_label('Email',exact=True).fill('one@example.com');press(c,'Send the link');title(c,'Check Your Email')
        assert any(x['requestType']=='PASSWORD_RESET' for x in call(AUTH+'/emulator/v1/projects/understand-av/oobCodes')[1]['oobCodes']);press(c,'Back to sign in');sign(c,'one@example.com');press(c,'Sign in');title(c,'Your Account');press(c,'Back to the game');status(c,'saved to your account');assert get(c,G)['best']['extra']==1;done('sign out, reset email, sign back in')
        a.locator('.save-bar button').click();press(a,'Delete my account');title(a,'Delete Your Account?');shot(a,'delete');a.locator('#ac-password').fill('nope-nope-1');press(a,'Delete my account');a.locator('.ac-say',has_text='password').wait_for();assert uid in saves()
        a.locator('#ac-password').fill(PW);press(a,'Delete my account');title(a,'Account Deleted');assert uid not in saves() and get(a,G)['best']['stage']==2;c.reload();c.locator('.save-bar',has_text='guest').wait_for();assert uid not in saves();done('delete account')
        for x in (a,c): assert not x.errors,x.errors
        b.close();print('account passed')
main(sys.argv[1] if len(sys.argv)>1 else 'main')
