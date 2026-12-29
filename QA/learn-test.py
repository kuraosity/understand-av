"""Learning paths, played from start to finish as a guest: every game on the page, the quick choices, the final, the badge, and the profile.
Needs a server on port 8640: python3 -m http.server 8640 -d dist"""
import os,re,sys,json
src=open(os.path.join(os.path.dirname(__file__),'play-test.py')).read()
exec(compile(src.split("\ndef main")[0] if "\ndef main" in src else src.split("\nwith sync_playwright")[0],'play-test.py','exec'))
U='http://127.0.0.1:8640';SHOTS=os.environ.get('SHOTS')
final=open(os.path.join(os.path.dirname(__file__),'../public/play-final.js')).read();final,hard=final.split('const TOUGH=')
FIRST={};GOLD={}
for name in ('run-sound','join-a-crew','light-a-stage','run-the-screens','plan-an-event','stream-an-event'):
    part=final[final.index("'"+name+"':{"):];part=part[:part.index(']]}')+3]
    FIRST[name]=[(re.search(r"\[\['[a-z-]+','([^']+)'",x)[1],re.search(r",\['([^']+)','([^']+)','([^']+)'\],'[^']*'\]",x).groups()) for x in part.split('\n  [')[1:]]
    part=hard[hard.index("'"+name+"':{"):];part=part[:part.index(']]}')+3]
    GOLD[name]=[(re.findall(r"\['[a-z-]+','([^']+)'\]",x)[:2],re.search(r",\['([^']+)','([^']+)','([^']+)'\],'[^']*'\]",x).groups()) for x in part.split('\n  [')[1:]];assert len(GOLD[name])==3 and all(len(x[0])==2 for x in GOLD[name])
# event-power has its own small game here. Every other step plays the same game as its guide.
OWN=('event-power',)
def run(b,path,phone):
    c=b.new_context(**({'viewport':{'width':390,'height':844},'has_touch':True,'is_mobile':True} if phone else {'viewport':{'width':1280,'height':900}}),reduced_motion='reduce')
    p=c.new_page();bad=[];p.on('pageerror',lambda e:bad.append(str(e)));p.set_default_timeout(8000)
    p.goto(U+'/learn/'+path+'/');tag=path+('-phone' if phone else '-pc')
    data=json.loads(p.locator('#learn-data').text_content());info=data['paths'][0]
    assert p.evaluate('localStorage.length')==0,'nothing is saved before anyone plays'
    assert p.locator('.learn-go').inner_text()=='Start playing'
    for i,slug in enumerate(info['steps']):
        el=p.locator('#step-%d'%(i+1));el.locator('av-play').wait_for();assert p.locator('av-play').count()==1
        assert el.locator('quick-ask').is_hidden()
        own(p,slug) if slug in OWN+OWNED else solve(p,slug)
        ask=el.locator('quick-ask');ask.wait_for()
        if SHOTS and i==1: p.wait_for_timeout(300);p.screenshot(path=SHOTS+'/ask-'+tag+'.png')
        for n,(q,yes,no,why) in enumerate(data['questions'][slug]):
            assert ask.locator('h4').inner_text()==q
            if n==0: ask.get_by_role('button',name=no,exact=True).click();assert 'Tempting' in ask.locator('p').inner_text()
            ask.get_by_role('button',name=yes,exact=True).click()
        assert 'done' in el.get_attribute('class');assert p.locator('.learn-badge .rim.on').count()==i+1 and p.locator('.badge-pop').count()==1,'the badge gains a piece'
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),slug+' is wider than the page'
    f=p.locator('#final av-play');f.locator('.needs button').first.wait_for()
    assert not p.locator('.learn-badge.earned').count()
    # Run out of patience once, then finish without a miss.
    say=f.locator('.say')
    for n,(first,fixes) in enumerate(FIRST[path]):
        if n==0:
            if SHOTS: p.wait_for_timeout(300);p.screenshot(path=SHOTS+'/final-'+tag+'.png')
            for x in f.locator('.needs button').all():
                if x.inner_text().strip()!=first: x.click()
            assert 'more urgent' in say.inner_text()
            f.get_by_role('button',name=first,exact=True).click()
            for w in fixes[1:]: f.get_by_role('button',name=w,exact=True).click()
            f.get_by_role('button',name=fixes[0],exact=True).click()
        else:
            f.get_by_role('button',name=first,exact=True).click()
            if n==1:
                f.get_by_role('button',name=fixes[1],exact=True).click();assert 'restless' in say.inner_text();f.get_by_role('button',name='Try again').click()
                f.get_by_role('button',name=first,exact=True).click()
            f.get_by_role('button',name=fixes[0],exact=True).click()
    assert re.search(r'You earned the .* Ready badge',f.locator('.won').inner_text());assert p.locator('.learn-badge.earned').count()==1
    assert p.locator('[data-badge-pic]').is_visible() and p.locator('[data-badge-share]').is_visible()
    # Silver takes a clean run. Then the tough show opens, for Gold.
    small=p.locator('.learn-badge small');assert small.inner_text()=='Bronze earned' and p.locator('.levels .on').count()==1
    f.get_by_role('button',name='Go for Silver').click()
    for first,fixes in FIRST[path]: f.get_by_role('button',name=first,exact=True).click();f.get_by_role('button',name=fixes[0],exact=True).click()
    assert 'in Silver' in f.locator('.won').inner_text() and small.inner_text()=='Silver earned' and p.locator('.learn-go').inner_text()=='Go for Gold'
    f.get_by_role('button',name='Go for Gold').click();assert 'tough show' in f.locator('.head').inner_text()
    for n,(jobs,fixes) in enumerate(GOLD[path]):
        if SHOTS and n==0: p.wait_for_timeout(300);f.screenshot(path=SHOTS+'/tough-'+tag+'.png')
        if n==1:
            f.get_by_role('button',name=jobs[1],exact=True).click();assert 'more urgent' in say.inner_text()
        for x in (*jobs,fixes[0]): f.get_by_role('button',name=x,exact=True).click()
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert 'in Gold' in f.locator('.won').inner_text() and small.inner_text()=='Gold earned' and p.locator('.levels .on').count()==3
    if SHOTS: p.evaluate('scrollTo(0,0)');p.wait_for_timeout(300);p.screenshot(path=SHOTS+'/done-'+tag+'.png')
    assert len(json.loads(p.evaluate("localStorage.getItem('uav.learn.v1')")))==9,'seven steps and two levels'
    assert len(json.loads(p.evaluate("localStorage.getItem('uav.crew.v1')")))==len([x for x in info['steps'] if x not in OWN]),'a game made for a path and the final are not on the crew pass'
    # Coming back keeps the place, and the badge shows everywhere the path does.
    for u in ('/learn/'+path+'/','/learn/','/profile/','/'):
        p.goto(U+u)
        if u=='/profile/': assert p.locator('[data-badge="%s"].won'%path).get_attribute('data-level')=='3',u
        elif u!='/learn/'+path+'/': assert 'Gold earned' in p.locator('[data-path-card="%s"]'%path).inner_text(),u
        else: assert p.locator('.stop.done').count()==7
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),u
    if phone: p.locator('header .menu>summary').click();assert p.locator('.menu-me').is_visible()
    else: assert p.locator('header .door.mine').is_visible()
    p.goto(U+'/profile/');p.locator('.rank-bar i').first.wait_for();assert p.locator('#rank-name').inner_text()=='Technician' and p.locator('.rank-bar i.on').count()==1,'six guides and one path, each counted once'
    p.goto(U+'/tools/');assert 'Technician' in p.locator('#crew-pass').inner_text()
    # With motion on, finishing a step still lands on the next one.
    m=c.browser.new_context(viewport={'width':1280,'height':900}).new_page();m.goto(U+'/learn/'+path+'/');s=info['steps'][1]
    m.evaluate("([a,b])=>{localStorage.setItem('uav.learn.v1',JSON.stringify([a]));localStorage.setItem('uav.crew.v1',JSON.stringify([b]))}",[path+'/'+info['steps'][0],s]);m.reload()
    for q,yes,no,why in data['questions'][s]: m.locator('#step-2 quick-ask').get_by_role('button',name=yes,exact=True).click()
    m.wait_for_timeout(1500);y=m.locator('#step-3').bounding_box()['y'];assert 60<y<260,'the page stops at the next step, not at %d'%y;m.context.close()
    # A guide in a path points back to its step.
    p.goto(U+'/guides/'+info['steps'][3]+'/');assert p.locator('[data-path-step]').get_attribute('href')=='/learn/'+path+'/#step-4'
    p.locator('[data-path-step]').click();p.locator('#step-4 av-play').wait_for()
    assert not bad,bad
    c.close();print('ok  ',tag,flush=True)
if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROME'))
        for path in (sys.argv[1:2] or ['run-sound','join-a-crew','light-a-stage','run-the-screens','plan-an-event','stream-an-event']):
            for phone in {'pc':[False],'phone':[True]}.get(''.join(sys.argv[2:3]),(False,True)): run(b,path,phone)
        p=b.new_page();p.goto(U+'/');assert not p.locator('header .door.mine').is_visible(),'no profile link before anything is saved'
        b.close()
    print('Learning paths passed')
