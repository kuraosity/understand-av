"""Tests game accounts against the Firebase emulators. It never touches the live project.
In a folder with firebase-tools, account/firestore.rules, and a firebase.json that puts auth on 9099 and firestore on 8085, run:
  firebase emulators:start --only auth,firestore --project understand-av
Then run this from the project root after `npm run build`. Google sign-in needs Google's own window, so check that one on the live site. Run it again with the word games (the header and the button inside a game), phones (signing in inside a game on a phone), profile (saved guides on two devices), and edges (lost connections)."""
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
        q=route.request;u=q.url
        if u.startswith('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'): return route.abort()  # the AdSense code is on every public page
        seen.append(u)
        if block and block(u): return route.abort()
        if 'identitytoolkit' in u or 'securetoken' in u: u=AUTH+'/'+u.split('://')[1]
        elif 'firestore' in u: u=u.replace('https://firestore.googleapis.com','http://127.0.0.1:8085')
        else: return route.abort()
        # A page that moves on mid-request throws its answer away. Nothing is waiting for it then, and the checks still catch a save that never arrived.
        try: r=route.fetch(url=u);route.fulfill(response=r,headers={**r.headers,'access-control-allow-origin':'*'})
        except Exception as e:
            if 'disposed' not in str(e): raise
            print('note: a page left before its answer came')
            try: route.abort()
            except Exception: pass
    c.route(lambda u:not u.startswith(ROOT) and u.startswith('http'),go)
    c.add_init_script("if(!sessionStorage.t0&&location.pathname!=='blank'){sessionStorage.t0=1;if(!localStorage.t0)for(const [k,v] of Object.entries(%s))if(localStorage[k]===undefined)localStorage[k]=JSON.stringify(v)}"%json.dumps(seed))
    c.add_init_script("localStorage.t0=1")
    p=c.new_page();p.set_default_timeout(25000);p.errors=[];p.on('pageerror',lambda e:p.errors.append(str(e)));p.goto(ROOT+('/%s/'%page if page else '/'),wait_until='domcontentloaded',timeout=25000);'play' in page or not page or 'guides' in page or 'profile' in page or 'learn' in page or 'start' in page or 'polls' in page or p.locator('.save-bar').wait_for();p.seen=seen
    return p
get=lambda p,k:json.loads(p.evaluate('k=>localStorage.getItem(k)',k) or 'null')
press=lambda p,n:p.locator('.ac').get_by_role('button',name=n,exact=True).click()
title=lambda p,t:p.locator('.ac h2',has_text=t).wait_for()
status=lambda p,t:p.locator('.save-bar span',has_text=t).wait_for()
def new(p):
    p.locator('.save-bar button').click();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account')
def sign(p,email,pw=PW): p.get_by_label('Email',exact=True).fill(email);p.locator('#ac-password').fill(pw)
def sign_in(p,email):
    p.locator('.save-bar button').click();title(p,'Sign In to Save');sign(p,email);press(p,'Sign in');title(p,'Your Account')
golf=lambda best,rnd={},total=None:{'round':rnd,'best':best,'bestRound':total,'overview':False}
gaff=lambda runs,coins,notes=[]:{'shows':[{'coins':coins,'best':100,'runs':runs}],'notes':notes,'at':0}
def edges(b,done,shot):
    # No connection: nobody loses anything, and signing out waits.
    off=[False];d=device(b,{G:golf({'stage':3})},block=lambda u:off[0]);new(d);sign(d,'three@example.com');press(d,'Create account');title(d,'Your Account');press(d,'Back to the game');status(d,'saved to your account')
    off[0]=True;d.evaluate("k=>{const v=JSON.parse(localStorage[k]);v.best.late=2;localStorage[k]=JSON.stringify(v)}",G);d.locator('.save-bar button').click();press(d,'Sign out');d.locator('.ac-say',has_text='still signed in').wait_for(timeout=40000);assert get(d,G)['best']['late']==2
    off[0]=False;press(d,'Sign out');d.locator('.save-bar',has_text='guest').wait_for();assert any(x[1].get(G,{}).get('best',{}).get('late')==2 for x in saves().values());done('no connection')
    ph=device(b,{G:golf({'stage':3})},viewport={'width':390,'height':780},has_touch=True,is_mobile=True);ph.locator('.save-bar').scroll_into_view_if_needed();shot(ph,'phone-guest');new(ph);title(ph,'Create an Account');shot(ph,'phone-create');assert ph.evaluate('document.documentElement.scrollWidth<=innerWidth')
    done('phone')
    for x in (d,ph): assert not x.errors,x.errors
    b.close();print('edges passed')
PILL='.ac-pill'
def account(p,email):
    title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');sign(p,email);press(p,'Create account');title(p,'Your Account')
def games(b,done,shot):
    # The header: any page opens the window, and Google hears nothing before that.
    h=device(b,page='guides/feedback');h.wait_for_timeout(600);assert not [u for u in h.seen if 'google' in u];door=h.locator('header .door:not(.mine)');assert door.inner_text()=='Sign in';door.click();shot(h,'header');account(h,'head@example.com');h.locator('.ac-games').wait_for();shot(h,'header-in');press(h,'Done');assert door.inner_text()=='My Profile' and door.evaluate('e=>e===document.activeElement')
    h.goto(ROOT+'/tools/');h.wait_for_timeout(500);n=len(h.seen);assert door.inner_text()=='My Profile';h.wait_for_timeout(500);assert len(h.seen)==n,'a plain page contacts nobody';door.click();h.locator('.pm[open]').wait_for();shot(h,'panel');assert 'Saved to your account' in h.locator('.pm').inner_text();h.locator('.pm [data-do=account]').click();title(h,'Your Account');assert 'head@example.com' in h.locator('.ac').inner_text() and h.locator('.me-now svg').count();press(h,'Done');door.click();h.locator('.pm a',has_text='See full profile').click();h.wait_for_url('**/profile/');h.locator('#profile-who',has_text='signed in').wait_for();h.locator('#profile-door').click();title(h,'Your Account');shot(h,'profile-window');h.keyboard.press('Escape');h.locator('.ac').wait_for(state='detached');door.click();h.locator('.pm [data-do=out]').click();h.locator('#profile-who',has_text='this device').wait_for();h.locator('.ac').wait_for(state='detached');assert door.inner_text()=='Sign in';done('header button')
    # Inside a game on a computer: the button in the frame opens the window over it, also in full screen.
    c=device(b,page='mini-golf');c.locator('.golf-play').click();f=c.frame_locator('.golf-stage iframe');f.locator(PILL).wait_for();assert f.locator(PILL).inner_text()=='Sign in to save';c.wait_for_timeout(2500);shot(c,'golf-frame')
    c.locator('[data-golf-full]').click();c.wait_for_timeout(700);f.locator(PILL).click();title(c,'Sign In to Save');shot(c,'golf-full');account(c,'frame@example.com');press(c,'Back to the game');f.locator(PILL,has_text='Progress saved').wait_for();shot(c,'golf-in');assert not c.errors,c.errors;c.context.close();h.context.close()
    done('inside a game, and in full screen');b.close();print('games passed')
def profile(b,done,shot):
    # Saving a guide on one device brings it to another. Two devices apart keep the newest answer, the best scores, and every tool.
    L='uav.guides.v1';Q='uav.quiz.v1';C='uav.crew.v1';P='uav.learn.v1';B='uav.badges.v1';keep=lambda p,w:p.locator('[data-keep=%s]'%w);mine=lambda:next((v[1] for v in saves().values() if L in v[1]),{})
    def until(f,why):
        for _ in range(60):
            if f(): return
            a.wait_for_timeout(250)
        raise AssertionError((why,saves()))
    a=device(b,{Q:{'audio':6},C:['feedback','imag'],P:['run-sound/pa-system'],B:{'medal/audio':[2,900],'medal/video':[1,500]}},page='guides/feedback');keep(a,'s').click();a.wait_for_timeout(1800);assert not [u for u in a.seen if 'google' in u],'a guest contacts nobody'
    a.locator('header .door:not(.mine)').click();account(a,'reader@example.com');press(a,'Done');until(lambda:mine().get(L,{}).get('feedback',{}).get('s',0)>0,'first save');assert mine()[Q]=={'audio':6} and mine()[C]==['feedback','imag'] and mine()[P]==['run-sound/pa-system'];done('a guest list joins the account')
    a.goto(ROOT+'/guides/stage-plot/');keep(a,'s').click();until(lambda:mine()[L].get('stage-plot',{}).get('s',0)>0,'save from a guide');done('a guide saves by itself')
    z=device(b,{B:{'medal/audio':[1,300],'medal/video':[1,400],'path/run-sound':[3,700]},Q:{'audio':4,'video':9},C:['dmx-lighting'],P:['run-sound/feedback','join-a-crew/final']},page='profile');z.locator('#profile-door').click();title(z,'Sign In to Save');sign(z,'reader@example.com');press(z,'Sign in');title(z,'Your Account');press(z,'Done')
    z.locator('#later-list li').nth(1).wait_for();assert z.locator('[data-score=audio]').text_content()=='Best: 6 of 10' and z.locator('[data-score=video]').text_content()=='Best: 9 of 10' and z.locator('[data-stat=guides]').get_attribute('aria-label').startswith('4 of 108') and sorted(get(z,P))==['join-a-crew/final','run-sound/feedback','run-sound/pa-system'];won=get(z,B);assert won['medal/audio']==[2,900] and won['medal/video']==[1,400] and won['path/run-sound']==[3,700],won;shot(z,'profile-in');done('a second device keeps the best of both')
    # The picture and name: picked on one device, shown on the other, and gone from a device after signing out
    z.locator('#me-edit').click();z.locator('input[value=platypus]').check();z.locator('#me-name').fill('Sam');z.locator('.me-box .ac-main').click();assert z.locator('h1').inner_text()=='Sam’s Profile';until(lambda:mine().get('uav.me.v1',{}).get('n')=='Sam','name');z.locator('header .door:not(.mine) .door-pic svg').wait_for();shot(z,'header-pic')
    a.goto(ROOT+'/profile/');a.locator('h1',has_text='Sam’s Profile').wait_for();a.locator('#me-edit').click();a.locator('input[value=robot]').check();a.locator('.me-box .ac-main').click();until(lambda:mine()['uav.me.v1']['a']=='robot' and mine()['uav.me.v1']['n']=='Sam','newest picture');z.reload();z.wait_for_function("()=>JSON.parse(localStorage.getItem('uav.me.v1')).a==='robot'");done('the picture and name follow the account')
    z.locator('#later-list button').first.click();until(lambda:mine()[L]['stage-plot']['s']<0,'remove');a.goto(ROOT+'/profile/');a.wait_for_function("()=>document.querySelectorAll('#later-list li').length===1");done('removing it carries over')
    a.goto(ROOT+'/guides/uplighting/');keep(a,'s').click();a.evaluate("()=>import('/play-kit.js').then(m=>m.crew.add('uplighting'))");until(lambda:'uplighting' in mine()[C] and mine()[L]['uplighting']['s']<0,'finish');a.goto(ROOT+'/profile/');a.locator('#profile-who',has_text='signed in').wait_for();a.locator('#profile-door').click();title(a,'Your Account');press(a,'Sign out');a.locator('#profile-who',has_text='this device').wait_for()
    a.wait_for_function("()=>document.querySelector('#read-count').textContent.startsWith('Choose')");assert not get(a,L) and not get(a,Q) and not get(a,P) and not get(a,B) and not get(a,'uav.me.v1') and a.locator('h1').inner_text()=='My Profile' and mine()[B]['medal/audio']==[2,900];done('sign out clears this device only')
    for x in (a,z): assert not x.errors,x.errors
    b.close();print('profile passed')
def start(b,done,shot):
    # Find Your Starting Point: a guest answers, makes an account from the plan, and finds the plan on another device. The newest answers win, and clearing them clears them everywhere.
    K='uav.start.v1';mine=lambda:next((v[1].get(K,{}) for v in saves().values()),{})
    def until(f,why):
        for _ in range(60):
            if f(): return
            a.wait_for_timeout(250)
        raise AssertionError((why,saves()))
    def answer(p,*words):
        for w in words: p.locator('.start-set button',has_text=w).click()
        p.locator('.start-path').wait_for()
    a=device(b,page='start');a.evaluate("()=>{window.said=[];addEventListener('uav-done',e=>said.push(e.detail))}");answer(a,'planning an event','helped a few','Planning');a.wait_for_timeout(1500);assert not [u for u in a.seen if 'google' in u],'a guest contacts nobody';assert not saves()
    a.locator('.start-join').click();title(a,'Create an Account');sign(a,'start@example.com');press(a,'Create account');title(a,'Your Account');until(lambda:mine().get('why')=='plan','answers saved');press(a,'Done');a.locator('.start-save',has_text='Saved to Your Account').wait_for();shot(a,'start-in');assert a.evaluate('said')==['start/signin/plan'];done('a new account from the plan keeps the answers')
    z=device(b,page='start');z.wait_for_timeout(300);z.evaluate("()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:document.querySelector('header .door')}))");title(z,'Sign In to Save');sign(z,'start@example.com');press(z,'Sign in');title(z,'Your Account');press(z,'Done');z.locator('.start-path[href="/learn/plan-an-event/"]').wait_for();done('the plan shows up on a second device')
    z.locator('.start-back',has_text='Change').click();answer(z,'speaking','None yet','Pick one');until(lambda:mine().get('why')=='speak','newest answers');a.reload();a.locator('.start-path[href="/learn/run-the-screens/"]').wait_for();done('the newest answers win')
    a.locator('.start-back',has_text='Clear').click();until(lambda:'why' not in mine(),'cleared');z.reload();z.locator('.start-set').wait_for();done('clearing works on both')
    answer(z,'already work','all the time','Working on');until(lambda:mine().get('why')=='crew','again');z.goto(ROOT+'/profile/');z.locator('#profile-who',has_text='signed in').wait_for();z.locator('#profile-door').click();title(z,'Your Account');press(z,'Sign out');z.locator('#profile-who',has_text='this device').wait_for();assert not get(z,K) and mine()['why']=='crew';done('signing out clears this device only')
    for x in (a,z): assert not x.errors,x.errors
    b.close();print('start passed')
def rug(b,done,shot):
    # Rug Roll: sign in from inside the game on a phone, save a round, and find it on another device with the best of both.
    K='uav.rugroll.v1';o=lambda n,w,best,met:{'n':n,'wins':w,'modes':{'classic':{'n':n,'w':w,'best':best}},'met':met,'topStreak':w}
    W='av-golf:wavelength';p=device(b,{K:o(1,1,20,['whale']),W:golf({'dock':5,'sting':7})},page='rug-roll/play',viewport={'width':390,'height':780},has_touch=True,is_mobile=True);p.locator(PILL).wait_for();p.evaluate("()=>{window.requestAnimationFrame=()=>0}")
    p.locator(PILL).tap();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');sign(p,'rug@example.com');shot(p,'rug-form');press(p,'Create account');title(p,'Your Account');press(p,'Back to the game');p.locator(PILL,has_text='Progress saved').wait_for()
    for i in range(20):
        if saves(): break
        p.wait_for_timeout(250)
    s=[*saves().values()][0][1];assert s[K]['n']==1 and s[K]['met']==['whale'] and s[W]['best']['dock']==5;assert not p.errors,p.errors;p.context.close();done('a round is saved from the game')
    q=device(b,{K:o(3,1,45,['duck']),W:golf({'dock':4})},page='rug-roll');sign_in(q,'rug@example.com');q.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).met.length===2",arg=K);m=get(q,K);assert m['n']==3 and m['modes']['classic']['best']==45,m;assert get(q,W)['best']=={'dock':4,'sting':7},get(q,W)
    q.goto(ROOT+'/profile/');q.locator('[data-played=rug] .mg-top').wait_for();assert q.locator('[data-played=rug] .mg-top dd').all_inner_texts()[:2]==['1','3'];assert not q.errors,q.errors;done('two devices join');b.close();print('rug passed')
def truck(b,done,shot):
    # Truck Pack: sign in from inside the game, save a level, and find it on another device. Coins come from the save played more, so nothing is paid for twice.
    K='uav.truckpack.v1';o=lambda runs,coins,stars,flips:{'v':1,'runs':runs,'coins':coins,'open':len(stars),'trucks':['red'],'up':{'aim':runs%3},'stars':stars,'tally':{'flips':flips,'perfect':1,'gold':0}}
    p=device(b,{K:o(9,50,{'0':[1,0,1],'1':[1,0,0]},3)},page='truck-pack/play');p.locator(PILL).wait_for();p.evaluate("()=>{window.requestAnimationFrame=()=>0}");p.locator(PILL).click();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');sign(p,'truck@example.com');press(p,'Create account');title(p,'Your Account');press(p,'Back to the game');p.locator(PILL,has_text='Progress saved').wait_for()
    for i in range(20):
        if saves(): break
        p.wait_for_timeout(250)
    assert [*saves().values()][0][1][K]['coins']==50;assert not p.errors,p.errors;p.context.close();done('a level is saved from the game')
    q=device(b,{K:o(2,400,{'0':[0,1,0],'4':[1,1,1]},8)},page='truck-pack');sign_in(q,'truck@example.com');q.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).runs===9",arg=K);m=get(q,K);assert m['coins']==50 and m['stars']=={'0':[1,1,1],'1':[1,0,0],'4':[1,1,1]} and m['tally']['flips']==8 and m['open']==2,m
    q.goto(ROOT+'/profile/');q.locator('[data-played=truck] .mg-top').wait_for();assert q.locator('[data-played=truck] .mg-top dd').all_inner_texts()[0].startswith('3');assert not q.errors,q.errors;done('two devices join');b.close();print('truck passed')
def flip(b,done,shot):
    # Room Flip: sign in from inside the game, save, and find it on another device. The save with more rounds leads, and every beaten level, star, best time, and award stays.
    K='uav.roomflip.v1';o=lambda n,xp,levels,awards:{'n':n,'wins':n-1,'streak':1,'topStreak':n,'xp':xp,'levels':{k:{'n':2,'w':1,'stars':v[0],'best':v[1],'on':[v[2]]} for k,v in levels.items()},'awards':awards}
    p=device(b,{K:o(9,300,{'ballroom-1':(1,40,'easy'),'ballroom-2':(3,50,'easy')},['first'])},page='room-flip/play');p.locator(PILL).wait_for();p.evaluate("()=>{window.requestAnimationFrame=()=>0}");p.locator(PILL).click();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');sign(p,'flip@example.com');press(p,'Create account');title(p,'Your Account');press(p,'Back to the game');p.locator(PILL,has_text='Progress saved').wait_for()
    for i in range(20):
        if saves(): break
        p.wait_for_timeout(250)
    assert [*saves().values()][0][1][K]['xp']==300;p.wait_for_timeout(1500);assert not p.errors,p.errors;p.context.close();done('a level is saved from the game')
    q=device(b,{K:o(2,400,{'ballroom-1':(2,30,'hard'),'theater-1':(3,20,'easy')},['three'])},page='room-flip');sign_in(q,'flip@example.com');q.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).n===9",arg=K);m=get(q,K);l=m['levels'];assert m['xp']==400 and sorted(m['awards'])==['first','three'] and len(l)==3 and l['ballroom-1']['stars']==2 and l['ballroom-1']['best']==30 and sorted(l['ballroom-1']['on'])==['easy','hard'],m
    q.goto(ROOT+'/profile/');q.locator('[data-played=flip] .mg-top').wait_for();assert q.locator('[data-played=flip] .mg-top dd').all_inner_texts()[0].startswith('3');assert not q.errors,q.errors;done('two devices join');b.close();print('flip passed')
def phones(b,done,shot):
    # A phone: the game fills the window. Typing stays in the window, a round saves by itself, and a second phone gets it.
    phone=dict(viewport={'width':390,'height':780},has_touch=True,is_mobile=True)
    p=device(b,page='gaff-roll/play',**phone);p.locator(PILL).wait_for();p.wait_for_timeout(1500);shot(p,'gaff-phone');before=p.evaluate("document.body.className");p.locator(PILL).tap();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');p.get_by_label('Email',exact=True).press_sequentially('phone@example.com');p.locator('#ac-password').press_sequentially('tape and cable 9');shot(p,'gaff-form')
    assert p.evaluate("document.body.className")==before,'typing never plays the game';press(p,'Create account');title(p,'Your Account');press(p,'Back to the game');p.locator(PILL,has_text='Progress saved').wait_for();shot(p,'gaff-in')
    p.evaluate("()=>{window.same=1}");p.locator('#play').tap();assert not p.locator(PILL).is_visible()
    for _ in range(50):
        p.evaluate("k=>localStorage.setItem(k,JSON.stringify({v:2,shows:[{coins:77,best:90,runs:3}],at:0,notes:[]}))",R);p.wait_for_timeout(500);mine=[x for x in saves().values() if x[1].get(R,{}).get('shows',[{}])[0].get('coins')==77]
        if mine: break
    assert mine,(p.url,get(p,R),get(p,'uav.account.v1'),saves());assert p.evaluate('window.same')==1;done('a phone saves while playing');assert not p.errors,p.errors;p.context.close()
    t=device(b,{G:golf({'stage':2})},page='gaff-roll/play',**phone);t.locator(PILL).tap();title(t,'Sign In to Save');sign(t,'phone@example.com','tape and cable 9');press(t,'Sign in')
    t.wait_for_function("k=>JSON.parse(localStorage.getItem(k)||'{}').shows?.[0].coins===77",arg=R);t.locator(PILL,has_text='Progress saved').wait_for();assert get(t,G)['best']=={'stage':2} and t.evaluate("sessionStorage.getItem('uav.account.next')") is None
    t.wait_for_timeout(2500);loads=t.evaluate("performance.timeOrigin");t.wait_for_timeout(2500);assert t.evaluate("performance.timeOrigin")==loads,'it starts again once, not over and over';done('a second phone picks it up')
    # A newer save never stops a round. It waits for the start screen.
    s=saves();uid=[k for k,v in s.items() if v[1].get(R,{}).get('shows',[{}])[0].get('coins')==77][0]
    t.locator('#play').tap();t.wait_for_timeout(500);new={**s[uid][1],R:{'v':2,'shows':[{'coins':500,'best':95,'runs':50}],'at':0,'notes':[]}};rev=saves()[uid][0]+1
    call(DB+'/saves/'+uid,'PATCH',{'fields':{'v':{'integerValue':'1'},'rev':{'integerValue':str(rev)},'at':{'timestampValue':'2026-01-01T00:00:00Z'},'data':{'stringValue':json.dumps(new)}}},'owner')
    t.evaluate("dispatchEvent(new Event('online'))");t.wait_for_timeout(2500);assert t.evaluate("performance.timeOrigin")==loads and get(t,R)['shows'][0]['runs']!=50
    t.evaluate("document.body.className='title'");t.wait_for_function("k=>JSON.parse(localStorage.getItem(k)).shows[0].runs===50",arg=R);t.locator(PILL,has_text='Progress saved').wait_for();done('a round is never stopped')
    t.locator(PILL).tap();title(t,'Your Account');press(t,'Sign out');t.locator(PILL,has_text='Sign in to save').wait_for();t.wait_for_timeout(1000);assert (get(t,R) or {}).get('shows',[{}])[0].get('runs') in (None,0) and saves()[uid][1][R]['shows'][0]['runs']==50;done('sign out inside a game')
    for x in (t,): assert not x.errors,x.errors
    b.close();print('phones passed')
def stay(b,done,shot):
    # Unticked, a visit lasts until the browser closes. Closing it is copied here by keeping the storage and dropping the visit cookie.
    P='uav.learn.v1';A='uav.account.v1';S='uav.account.short'
    def cookies(p): return [c['name'] for c in p.context.cookies() if c['name']=='uav_visit']
    a=device(b,{P:['run-sound/pa-system']},page='learn/run-sound');a.wait_for_timeout(500);line=a.locator('#path-save');assert line.is_visible();shot(a,'path-guest');line.get_by_role('button').click();title(a,'Sign In to Save');a.get_by_label('Keep me signed in').uncheck();press(a,'Create an account');title(a,'Create an Account');assert not a.get_by_label('Keep me signed in').is_checked();shot(a,'create');sign(a,'shared@example.com');press(a,'Create account');title(a,'Your Account');press(a,'Done');assert not line.is_visible() and cookies(a) and get(a,S)==1
    for _ in range(40):
        if saves(): break
        a.wait_for_timeout(250)
    a.goto(ROOT+'/profile/');a.locator('#profile-who',has_text='signed in').wait_for();two=a.context.new_page();two.goto(ROOT+'/profile/');two.locator('#profile-who',has_text='signed in').wait_for();two.close();done('unticked: signed in for the whole visit, in every tab')
    uid=[*saves()][0];a.wait_for_timeout(1500)
    # Something new that wasn't saved yet gets saved on the way out
    a.evaluate("k=>localStorage.setItem(k,JSON.stringify(['run-sound/pa-system','run-sound/feedback']))",P);a.context.clear_cookies();a.goto(ROOT+'/tools/');a.wait_for_function("()=>!localStorage['uav.account.short']");assert get(a,P) is None and get(a,A) is None and len(saves()[uid][1][P])==2;assert a.locator('header .door:not(.mine)').inner_text()=='Sign in'
    a.goto(ROOT+'/profile/');a.wait_for_timeout(1500);assert 'saved on this device' in a.locator('#profile-who').inner_text() and len(saves()[uid][1][P])==2;done('closing the browser signs out, clears the device, and loses nothing')
    # The same inside a full-window game, and the next person's own progress stays theirs
    g=a.context.new_page();g.set_default_timeout(25000);g.goto(ROOT+'/mini-golf/');g.locator('.save-bar button').click();title(g,'Sign In to Save');g.get_by_label('Keep me signed in').uncheck();sign(g,'shared@example.com');press(g,'Sign in');title(g,'Your Account');status(g,'saved to your account');assert len(get(g,P))==2
    g.goto('about:blank');a.close();g.context.clear_cookies();g.goto(ROOT+'/gaff-roll/play/');g.wait_for_function("()=>!localStorage['uav.account.short']");g.locator(PILL,has_text='Sign in to save').wait_for();assert get(g,P) is None and get(g,A) is None and len(saves()[uid][1][P])==2;done('the same inside a game')
    # Ticked: closing the browser changes nothing
    k=device(b);sign_in(k,'shared@example.com');status(k,'saved to your account');assert not cookies(k) and get(k,S) is None;k.context.clear_cookies();k.reload();status(k,'saved to your account');done('ticked: still signed in')
    b.close();print('stay passed')
def polls(b,done,shot):
    KEY='uav.polls.v1';big=lambda p:p.locator('.poll-big')
    def rest(path): return call(DB+path,token='owner')
    def sums(poll):
        c,d=rest('/totals/'+poll);return ''.join(d['fields'][k]['integerValue'] for k in 'abcde') if c==200 else None
    def pick(p,answer): big(p).get_by_label(answer,exact=True).check();big(p).get_by_role('button',name='Vote',exact=True).click()
    def confirm(email):
        c,d=call(AUTH+'/identitytoolkit.googleapis.com/v1/projects/understand-av/accounts:query','POST',{},'owner');u=[x for x in d['userInfo'] if x['email']==email][0]['localId']
        assert call(AUTH+'/identitytoolkit.googleapis.com/v1/projects/understand-av/accounts:update','POST',{'localId':u,'emailVerified':True},'owner')[0]==200;return u
    # A guest can look around and pick, and nothing is sent.
    p=device(b,page='polls');google=lambda p:[u for u in p.seen if 'google' in u or 'firebase' in u]
    assert big(p).get_by_role('button',name='Vote',exact=True).is_disabled() and not p.locator('.poll-card:visible',has_text='best spot').count();shot(p,'polls')
    p.locator('.poll-pet').click();assert p.locator('.poll-say.on').inner_text();pick(p,'Up in the balcony');p.get_by_role('heading',name='Sign In to Count Your Vote').wait_for()
    assert not google(p) and get(p,KEY) is None;done('a guest picks, and nothing is sent')
    # A new address has to be confirmed first. The vote waits for it.
    p.get_by_role('button',name='Sign in free').click();title(p,'Sign In to Save');press(p,'Create an account');title(p,'Create an Account');sign(p,'one@example.com');press(p,'Create account');p.get_by_role('heading',name='Confirm Your Email First').wait_for();assert not p.locator('.ac[open]').count();shot(p,'polls-confirm')
    big(p).get_by_role('button',name='Count my vote').click();p.wait_for_timeout(700);assert p.get_by_role('heading',name='Confirm Your Email First').is_visible() and sums('p1') is None
    one=confirm('one@example.com');big(p).get_by_role('button',name='Count my vote').click();p.locator('.poll-foot p',has_text='Results show at 10 votes').wait_for()
    assert sums('p1')=='00100' and get(p,KEY)['p1'][0]=='c' and p.locator('.poll-bar').all_inner_texts()[0].replace('\n',' ')=='Up in the balcony Your pick';p.wait_for_timeout(500);bear=p.locator('.poll-bear').bounding_box();assert round(bear['width'])==235,bear;done('confirm the email, then the vote counts')
    # Nine more people: the results open, and the shares add up to 100.
    call(DB+'/totals/p1?updateMask.fieldPaths=a','PATCH',{'fields':{'a':{'integerValue':'9'}}},'owner')
    p.goto(ROOT+'/polls/#concert-spot');p.reload();p.locator('.poll-foot p',has_text='10 votes').wait_for();texts=p.locator('.poll-bar b').all_inner_texts();assert sum(int(x.split()[-1][:-1]) for x in texts)==100,texts;p.wait_for_timeout(800);shot(p,'polls-done')
    # Change the vote: one comes off, one goes on.
    p.get_by_role('button',name='Change my vote').click();pick(p,'Side of the stage');p.locator('.poll-bar.on',has_text='Side of the stage').wait_for();assert sums('p1')=='90010',sums('p1');done('results at ten votes, and a changed vote')
    # The next poll opens from the button, a card, and a link.
    p.get_by_role('button',name='Next poll').click();assert big(p).locator('h2').inner_text()=='Which show effect never gets old?' and p.url.endswith('#show-effect');pick(p,'Confetti');p.locator('.poll-foot p',has_text='Results show').wait_for();assert sums('p2')=='10000'
    p.locator('.poll-card',has_text='LED wall or projector').click();assert big(p).get_by_role('radio').count()==2 and p.locator('.poll-card',has_text='best spot').locator('span').inner_text()=='See results';done('next poll, cards, and links')
    # Another device with the same account sees the same votes, and the same person can't be counted twice.
    p.wait_for_timeout(2500);c=device(b,{KEY:{}},page='profile');c.locator('#profile-door').click();title(c,'Sign In');sign(c,'one@example.com');press(c,'Sign in');title(c,'Your Account');press(c,'Done');c.locator('.me-votes a').nth(1).wait_for()
    assert [x.replace('\n',' ') for x in c.locator('.me-votes a').all_inner_texts()]==['Which show effect never gets old? Confetti','Where’s the best spot at a concert? Side of the stage'];c.locator('#my-votes').scroll_into_view_if_needed();shot(c,'my-votes');c.evaluate('k=>localStorage.removeItem(k)',KEY)
    c.goto(ROOT+'/polls/#show-effect');pick(c,'Confetti');c.locator('.poll-bar.on').wait_for();assert sums('p2')=='10000';done('My Votes on another device, and no double count');c.context.close()
    # Today's Poll on the homepage: a guest taps an answer, signs in, and it counts.
    t=device(b,{KEY:{}},page='');box=t.locator('.poll-today');poll=box.get_attribute('data-poll');had=sum(int(x) for x in sums(poll) or '0');assert box.locator('.pt-all').get_attribute('href')=='/polls/';box.scroll_into_view_if_needed();shot(t,'today')
    word=box.locator('.pt-one').nth(1).inner_text();box.locator('.pt-one').nth(1).click();t.get_by_role('heading',name='Sign In to Count Your Vote').wait_for();assert not google(t) and word in box.inner_text();shot(t,'today-door')
    box.get_by_role('button',name='Sign in free').click();title(t,'Sign In to Save');sign(t,'one@example.com');press(t,'Sign in');box.get_by_text('Change my vote').wait_for();assert not t.locator('.ac[open]').count() and sum(int(x) for x in sums(poll))==had+(poll not in ('p1','p2')) and get(t,KEY)[poll][0]=='b',(sums(poll),get(t,KEY));shot(t,'today-voted')
    call(DB+'/totals/%s?updateMask.fieldPaths=a'%poll,'PATCH',{'fields':{'a':{'integerValue':'12'}}},'owner');t.reload();box.locator('.pt-bars').wait_for();assert sum(int(x.split()[-1][:-1]) for x in box.locator('.pt-bars b').all_inner_texts())==100;shot(t,'today-results')
    t.goto(ROOT+'/profile/');t.locator('.mv-count p').wait_for();assert t.locator('.mv-count p').inner_text()=='%d of 10 polls answered'%len(get(t,KEY)) and t.locator('#mv-next').is_visible();done('Today\'s Poll on the homepage, and the count in the profile');assert not t.errors,t.errors;t.context.close()
    # Signing out clears the list here. Closing the account takes the votes out.
    q=device(b,page='profile');q.locator('#profile-door').click();title(q,'Sign In');sign(q,'one@example.com');press(q,'Sign in');title(q,'Your Account');press(q,'Manage account');q.locator('.ac summary').click();assert 'poll votes' in q.locator('.ac').inner_text();press(q,'Delete my account');title(q,'Delete Your Account?');q.locator('#ac-password').fill(PW);press(q,'Delete my account');title(q,'Account Deleted')
    for _ in range(60):
        if sums('p1')=='90000' and sums('p2')=='00000': break
        q.wait_for_timeout(200)
    assert sums('p1')=='90000' and sums('p2')=='00000' and get(q,KEY) is None and not saves() and not rest('/votes/%s/polls'%one)[1].get('documents');done('closing the account takes the votes out');assert not p.errors+q.errors,p.errors+q.errors
    b.close();print('polls passed')
def main(part):
    call(AUTH+'/emulator/v1/projects/understand-av/accounts','DELETE',token='owner');call('http://127.0.0.1:8085/emulator/v1/projects/understand-av/databases/(default)/documents','DELETE')
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);done=lambda t:print('ok  ',t,flush=True)
        shot=lambda p,n:os.environ.get('SHOTS') and p.screenshot(path=os.environ['SHOTS']+'/ac-%s.png'%n)
        if part=='games': return games(b,done,shot)
        if part=='rug': return rug(b,done,shot)
        if part=='truck': return truck(b,done,shot)
        if part=='flip': return flip(b,done,shot)
        if part=='phones': return phones(b,done,shot)
        if part=='profile': return profile(b,done,shot)
        if part=='start': return start(b,done,shot)
        if part=='polls': return polls(b,done,shot)
        if part=='stay': return stay(b,done,shot)
        if part=='edges': return edges(b,done,shot)
        # A guest: nothing is sent.
        p=device(b,{G:golf({'stage':3})});p.wait_for_timeout(500);google=lambda p:[u for u in p.seen if 'google' in u or 'firebase' in u]
        assert not google(p) and 'guest' in p.locator('.save-bar').inner_text();shot(p,'guest')
        p.locator('.save-bar button').click();title(p,'Sign In to Save');assert p.get_by_label('Keep me signed in').is_checked() and 'ages 13 and up' in p.locator('.ac').inner_text() and not p.get_by_text('Born').count();p.context.close();done('guest, and straight to sign in')
        # A new account takes the progress already on the device.
        a=device(b,{G:golf({'stage':3,'lane':5},{'stage':3},{'strokes':50,'holes':18}),R:gaff(4,200,['x'])})
        new(a);title(a,'Create an Account');shot(a,'create');sign(a,'one@example.com');press(a,'Create account');title(a,'Your Account');shot(a,'home');press(a,'Back to the game');status(a,'saved to your account')
        s=saves();assert len(s)==1;uid=[*s][0];assert s[uid][0]==1 and s[uid][1][G]['best']=={'stage':3,'lane':5} and s[uid][1][R]['shows'][0]['coins']==200;shot(a,'saved');done('create account and first save')
        # A second device with its own progress: wrong password first, then the best of both.
        c=device(b,{G:golf({'stage':2,'final':4},{'a':1,'b':2},{'strokes':44,'holes':18}),R:gaff(9,30,['y'])},page='gaff-roll')
        c.locator('.save-bar button').click();title(c,'Sign In to Save');sign(c,'one@example.com','wrong-pass-1');press(c,'Sign in');c.locator('.ac-say',has_text='password').wait_for();shot(c,'wrong')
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
        c.locator('.save-bar button').click();title(c,'Sign In to Save');shot(c,'signin');c.reload();c.locator('.save-bar button').click();press(c,'Forgot password?');c.get_by_label('Email',exact=True).fill('one@example.com');press(c,'Send the link');title(c,'Check Your Email')
        assert any(x['requestType']=='PASSWORD_RESET' for x in call(AUTH+'/emulator/v1/projects/understand-av/oobCodes')[1]['oobCodes']);press(c,'Back to sign in');sign(c,'one@example.com');press(c,'Sign in');title(c,'Your Account');press(c,'Back to the game');status(c,'saved to your account');assert get(c,G)['best']['extra']==1;done('sign out, reset email, sign back in')
        a.locator('.save-bar button').click();press(a,'Manage account');title(a,'Manage Account');assert a.locator('.ac-leave summary').is_visible() and not a.locator('.ac-leave button').is_visible();shot(a,'settings');a.locator('.ac-leave summary').click();press(a,'Delete my account');title(a,'Delete Your Account?');shot(a,'delete');a.locator('#ac-password').fill('nope-nope-1');press(a,'Delete my account');a.locator('.ac-say',has_text='password').wait_for();assert uid in saves()
        a.locator('#ac-password').fill(PW);press(a,'Delete my account');title(a,'Account Deleted');assert uid not in saves() and get(a,G)['best']['stage']==2;c.reload();c.locator('.save-bar',has_text='guest').wait_for();assert uid not in saves();done('delete account')
        for x in (a,c): assert not x.errors,x.errors
        b.close();print('account passed')
main(sys.argv[1] if len(sys.argv)>1 else 'main')
