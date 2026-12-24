"""Plays every hands-on tool and challenge in Chromium, with the keyboard-reachable controls a visitor uses.
Run from the project root after `npm run build`. Set CHROME to a Chromium path if Playwright has none of its own."""
import os, re, sys, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
ROOT='http://127.0.0.1:%d'%server.server_port
KEY='uav.crew.v1'

def solve(p,slug):
    g=p.locator('av-play');say=g.locator('.say strong');b=lambda n,**k:g.get_by_role('button',name=n,**k)
    f=lambda i,v:p.locator('#workshop-field-%d'%i).fill(str(v))
    c=lambda i,v:p.locator('#workshop-field-%d'%i).select_option(label=v)
    tick=lambda i,v=True:p.locator('#workshop-field-%d'%i).set_checked(v)
    if slug=='feedback':
        bands=g.locator('.bands button')
        for r in range(3):
            # Use the lower and higher hints, the way a visitor would.
            lo,hi,i=0,6,3
            for _ in range(20):
                if g.locator('.next').is_visible(): break
                bands.nth(i).click();t=g.locator('.say').inner_text()
                if 'higher' in t: lo=i+1;i=min(6,i+1)
                elif 'lower' in t: hi=i-1;i=max(0,i-1)
                elif 'already fixed' in t: i+=1
                elif 'fixed' in t.split('\n')[0]: i=0
            assert g.locator('.next').is_visible(),t
            if r<2: g.locator('.next').click()
    elif slug=='audio-mixers':
        s=g.locator('input')
        for i in (1,2,3): s.nth(i).fill('-28')
        s.nth(0).fill('0');b('Next moment').click()
        b('Mute Host').click()
        for i,v in ((1,0),(2,-1),(3,-2)): s.nth(i).fill(str(v))
        b('Next moment').click();b('Mute Host').click()
        s.nth(0).fill('0')
        for i in (1,2,3): s.nth(i).fill('-60')
        b('Run it again').wait_for()
    elif slug=='show-calling':
        # Press the button on the last cue word by watching the page itself.
        p.evaluate("""()=>{const r=document.querySelector('av-play').shadowRoot,c=r.querySelector('.call');c.click()
          window.__t=setInterval(()=>{if(/Standby/.test(c.textContent))c.click();else if(/, go/.test(c.textContent)&&r.querySelector('.script .cue:last-of-type.now'))setTimeout(()=>/, go/.test(c.textContent)&&c.click(),160)},30)}""")
        b('Run it again').wait_for(timeout=60000);p.evaluate('clearInterval(window.__t)')
    elif slug=='signal-flow':
        for r in range(3):
            lo,hi=-1,7
            while hi-lo>1:
                m=(lo+hi)//2;n=g.locator('.chain button').nth(m);n.click()
                if 'live' in (n.get_attribute('class') or ''): lo=m
                else: hi=m
            if r<2: b('Next fault').click()
    elif slug=='imag':
        b('Start the test').click()
        for _ in range(20):
            if g.locator('.won').is_visible(): break
            if b('Try again').is_visible(): b('Try again').click()
            b('Left screen is late').click()
    elif slug=='event-power':
        for n in ('Unplug one speaker','Unplug one led light','Unplug one led light','Unplug one led light','Unplug one led light','Unplug one laptop','Unplug one laptop'): b(n).click()
        b('Plug in one coffee urn').click();b('Plug in one projector').click()
        assert 'tripped' in say.inner_text();b('Unplug it and reset the breaker').click()
        assert p.locator('#workshop-field-3').input_value()=='0'
    elif slug=='dmx-lighting':
        for i,a in enumerate((11,37,85,213)):
            if not i: b('10',exact=True).click();assert 'Still dark' in say.inner_text()
            b(str(a),exact=True).click()
            if i<3: b('Next rig').click()
    elif slug=='led-pixel-pitch':
        for n in ('6 mm','2.5 mm','3.9 mm','6 mm'): b(n).click();b('Choose this wall').click()
    elif slug=='color-temperature':
        # Read the picture's color cast from the page and steer until it is neutral.
        for r in range(3):
            v=p.evaluate("""()=>{const r=document.querySelector('av-play').shadowRoot,s=r.querySelector('input');let best=1e9,at;
              for(let k=2800;k<=7000;k+=100){s.value=k;s.dispatchEvent(new Event('input'));const c=r.querySelector('.shot i').style.background.match(/\\d+/g).map(Number),d=Math.max(...c)-Math.min(...c);if(d<best){best=d;at=k}}
              s.value=at;s.dispatchEvent(new Event('input'));return at}""")
            b('Lock it in').click()
            if r<2: b('Next light').click()
    elif slug in ('microphone-choice','di-box','run-of-show','hdmi-vs-sdi','av-glossary'):
        known={}
        for _ in range(60):
            q=g.locator('.q').inner_text();picks=g.locator('.picks button')
            names=[x.strip() for x in picks.all_inner_texts()]
            picks.nth(names.index(known[q]) if q in known else 0).click()
            known[q]=g.locator('.picks .yes').inner_text().strip()
            if g.locator('.won').is_visible(): break
            if slug=='av-glossary' and len(known)>7:
                # The list on the page is the answer key.
                rows=p.locator('.term-list li').evaluate_all("l=>l.map(x=>[x.querySelector('strong').textContent.trim(),x.textContent])")
            g.locator('.next').click()
            if slug=='av-glossary' and g.locator('.q').inner_text() not in known:
                rows=p.locator('.term-list li').evaluate_all("l=>l.map(x=>[x.querySelector('strong').textContent.trim(),x.textContent])")
                q=g.locator('.q').inner_text();known[q]=next(n for n,t in rows if q.strip('“”') in t)
    elif slug=='av-rfp':
        for i in range(5): f(i,'Hall B test')
    elif slug=='av-technician':
        for i in range(4): f(i,'Audio lead')
    elif slug=='breakout-rooms': f(0,5)
    elif slug=='captions': f(0,251);assert p.locator('#workshop-result strong').inner_text()=='11 receivers';f(0,250);assert p.locator('#workshop-result strong').inner_text()=='10 receivers'
    elif slug=='compare-av-quotes': f(3,350);f(5,450);assert p.locator('#workshop-result strong').inner_text()=='A is $600.00 lower'
    elif slug=='conference-av': [tick(i) for i in range(6)]
    elif slug=='conference-av-equipment-checklist': [c(i,'Passed') for i in range(6)]
    elif slug=='confidence-monitor': c(1,'Presenter notes')
    elif slug=='event-av-cost': f(3,2)
    elif slug=='hybrid-events': tick(1);tick(3,False)
    elif slug=='in-house-av': [c(i,'Venue') for i in range(6)]
    elif slug=='live-streaming': f(0,12);f(3,0)
    elif slug=='slide-size': c(0,'16:9')
    elif slug=='venue-walkthrough': f(0,80)
    elif slug=='what-is-av': [c(0,x) for x in ('Audience screen','Remote guest','Recording')]
    else:
        # Wide screens open the room when it scrolls into view.
        box=p.locator('#workshop');box.locator('.r3-host canvas').first.wait_for(timeout=30000)
        r=box.locator('.projection-room')
        if slug=='projection-screen-size':
            w=r.locator('input[type=range]').first
            w.focus()
            for _ in range(200):
                if p.locator('av-goal .won').is_visible(): break
                w.press('ArrowRight')
        elif slug=='pa-system':
            r.get_by_role('button',name='Add a second speaker').click()
            r.locator('.pa-compare button').nth(1).click()
            r.get_by_role('button',name='Aim for the most seats').click()
        elif slug=='led-vs-projection': r.get_by_role('button',name='Raise the projector until it clears').click()
        elif slug=='stage-lighting': r.locator('.challenge button').first.click()
        elif slug=='uplighting':
            r.get_by_role('button',name='Show an even wall').click()
            for _ in range(12):
                if p.locator('av-goal .won').is_visible(): break
                r.locator('.r3-quick input[type=range]').first.press('ArrowRight');p.wait_for_timeout(120)
        elif slug=='stage-plot':
            # Learn each mark from the answers, then name three in a row.
            where={};ask=r.locator('.r3-quiz>span');said=r.locator('[role=status]')
            for k in range(30):
                if p.locator('av-goal .won').is_visible(): break
                name=re.search(r'which mark is (.+)\?',ask.inner_text(),re.I)[1]
                r.get_by_role('button',name='Mark %d'%where.get(name,k%4+1),exact=True).click()
                m=re.search(r'Mark (\d) is (.+)\.',said.inner_text());where[m[2]]=int(m[1])
        elif slug=='video-switchers':
            for i,n in enumerate(('Camera 1','Camera 2','Slides','Video')):
                if i: box.locator('.sw-row button',has_text=n).click()
                box.locator('.sw-cut').click()
    p.locator('av-play .won, av-goal .won').first.wait_for(timeout=8000)

def main():
    slugs=sys.argv[1:] or [d for d in sorted(os.listdir('dist/guides')) if os.path.isfile('dist/guides/%s/index.html'%d)]
    bad=[]
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
        for slug in slugs:
            c=b.new_context(viewport={'width':1280,'height':900});p=c.new_page();p.set_default_timeout(6000)
            errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            p.goto(ROOT+'/guides/%s/'%slug);p.locator('av-play[data-ready],av-goal').first.wait_for()
            try:
                assert p.evaluate('localStorage.getItem("%s")'%KEY) is None,'stored before solving'
                p.locator('av-play,av-goal').first.scroll_into_view_if_needed()
                solve(p,slug)
                assert p.evaluate('localStorage.getItem("%s")'%KEY)=='["%s"]'%slug,'not on the crew pass'
                assert not errors,errors
                print('ok  ',slug,flush=True)
            except Exception as e:
                bad.append(slug);print('FAIL',slug,str(e).split('\n')[0][:200],errors,flush=True)
                p.screenshot(path=os.environ.get('SHOTS','/tmp')+'/fail-%s.png'%slug)
            c.close()
        b.close()
    if bad: raise SystemExit('Failed: '+', '.join(bad))
    print(len(slugs),'tools solved')
main()
