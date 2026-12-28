"""Plays The AV Quiz from start to finish on a laptop and a phone, with two wrong answers on purpose.
Serve dist first: python3 -m http.server 8640 --directory dist. Then: CHROME=/path/to/chromium python QA/quiz-test.py"""
import json,os
from playwright.sync_api import sync_playwright
SHOTS=os.environ.get('SHOTS')
ROOT=os.environ.get('ROOT','http://localhost:8640')
key={r[1]:r[2] for g in json.load(open('dist/quiz.json')) for r in g['list']}
def play(p,miss):
    q=p.locator('av-quiz');q.locator('.big').click();n=0
    while not q.locator('.end').count():
        ask=q.locator('.q').inner_text();names=q.locator('.pick span').all_inner_texts()
        assert key[ask] in names,ask
        at=next(i for i,x in enumerate(names) if (x==key[ask])!=(n in miss))
        q.locator('.pick').nth(at).click();q.locator('.dock.%s'%('bad' if n in miss else 'good')).wait_for()
        q.locator('.dock button').click();n+=1;assert n<20,'the quiz never ends'
    p.wait_for_timeout(1300);# A perfect round shows the bear in place of the score.
    s=q.locator('.ring text');return n,s.first.text_content() if s.count() else ''
def bear(p): return p.locator('av-quiz .end').evaluate("e=>e.innerHTML.includes('bear.svg')")
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for name,o in(('laptop',{'viewport':{'width':1366,'height':768}}),('phone',{'viewport':{'width':390,'height':844},'has_touch':True,'is_mobile':True})):
        c=b.new_context(**o);p=c.new_page();p.set_default_timeout(6000);er=[];p.on('pageerror',lambda e:er.append(str(e)))
        p.goto(ROOT+'/quiz/');p.locator('av-quiz .big').wait_for()
        assert p.evaluate("localStorage.getItem('uav.quiz.v1')") is None,'saved before a round'
        n,score=play(p,{2,4});assert n==12 and '8' in score,(n,score)
        assert not bear(p),'the bear is only for ten out of ten'
        a=p.locator('av-quiz .end a').first;assert a.get_attribute('href').startswith('/guides/') and 'Read This Next' in p.locator('av-quiz .end').inner_text(),'a missed question leads to its guide'
        if SHOTS: p.locator('av-quiz').screenshot(path=SHOTS+'/quiz-end-'+name+'.png')
        assert json.loads(p.evaluate("localStorage.getItem('uav.quiz.v1')"))=={'all':8}
        p.reload();p.locator('av-quiz .big').wait_for();n,score=play(p,set());assert n==10,n
        assert bear(p),'a perfect round shows the bear'
        assert not er,er;print('ok  ',name,flush=True);c.close()
    b.close()
