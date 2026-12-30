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

# These guides open with a small game that the learning paths share.
def slide(g,v,i=0): g.locator('input').nth(i).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));e.dispatchEvent(new Event('change'))}",v)
OWNED=('cameras-for-live-events','live-stream-sound','live-streaming','remote-speakers','captions','record-an-event','pa-system','stage-plot','stage-lighting','uplighting','slide-size','confidence-monitor')
def own(p,slug):
    g=p.locator('av-play')
    if slug=='pa-system':
        g.get_by_role('button',name='Monitor').click();assert 'Not that one' in g.locator('.say').inner_text()
        for n in ('Main speakers','Front fill','Delay speaker','Monitor'): g.get_by_role('button',name=n).click()
    elif slug=='stage-lighting':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click()
        tap('House lights');assert 'not the stage' in g.locator('.say').inner_text();tap('Front light')
        for v,t in ((80,'too high'),(20,'Keep raising')): slide(g,v);assert t in g.locator('.say').inner_text()
        slide(g,45);tap('Back light');tap('Side light')
    elif slug=='uplighting':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click()
        tap('Window');assert 'Glass' in g.locator('.say').inner_text();tap('Pale wall');g.locator('input').wait_for()
        for v,t in ((9,'trip'),(2,'gaps')): slide(g,v);assert t in g.locator('.say').inner_text()
        slide(g,5);tap('First light');assert 'door' in g.locator('.say').inner_text();tap('Third light, in front of the door')
    elif slug=='event-power':
        line=lambda n:g.get_by_role('button',name='Circuit '+n).click()
        line('A');line('A');line('A');assert 'breaker trips' in g.locator('.say').inner_text()
        for n in 'BACC': line(n)
        assert 'Nothing tripped' in g.locator('.say').inner_text()
    elif slug=='cameras-for-live-events':
        # Where each shot has to end up: left, top, and width of the picture
        said=lambda t:t in g.locator('.say').inner_text()
        for n,(x,y,wide) in enumerate(((-20,20,1640),(90,318,480),(920,212,700),(590,486,640))):
            g.locator('.take').click();assert not g.locator('.next').is_visible(),'an unframed shot passed'
            g.locator('input').evaluate("(e,w)=>{e.value=100*Math.log(w/1700)/Math.log(340/1700);e.dispatchEvent(new Event('input',{bubbles:true}))}",wide)
            for _ in range(60):
                v=[float(k) for k in g.locator('.cam svg').first.get_attribute('viewBox').split()];dx,dy=x-v[0],y-v[1];hit=False
                if abs(dx)>v[2]*.031: g.locator('.pad button').nth(0 if dx<0 else 3).click();hit=True
                if abs(dy)>v[2]*.0226: g.locator('.pad button').nth(1 if dy<0 else 2).click();hit=True
                if not hit: break
            g.locator('.take').click()
            if n<3: g.locator('.next').click()
    elif slug=='live-stream-sound':
        for n,keys in enumerate((('film',),('crowd',),('drums',),('crew',),('mic','crowd'))):
            if not n: g.locator('[data-k=crew]').click();assert not g.locator('.next').is_visible()
            for k in keys: g.locator('[data-k=%s]'%k).click()
            if n<4: g.locator('.next').click()
    elif slug=='live-streaming':
        for n,keys in enumerate(((1,),(1,3),(0,))):
            if not n: g.locator('.items button').nth(0).click();assert not g.locator('.next').is_visible()
            for k in keys: g.locator('.items button').nth(k).click()
            if n<2: g.locator('.next').click()
    elif slug=='remote-speakers':
        fix=lambda n:g.locator('.fixes').get_by_role('button',name=n).click()
        fix('Talk louder')
        for n in ('Close the curtain','Raise the laptop','Plug in a network cable','Put in earbuds','Turn off pop-ups'): p.wait_for_timeout(700);fix(n)
    elif slug=='captions':
        wrong=('sell','new','fawns','Read','write','bike','hour')
        for n in range(6):
            if not n: g.locator('.cap button').first.click();assert not g.locator('.next').is_visible()
            next(w for w in g.locator('.cap button').all() if w.inner_text().strip(' .,') in wrong).click()
            if n<5: g.locator('.next').click()
    elif slug=='record-an-event':
        pick=lambda *l:[g.locator('.grid button',has_text=n).click() for n in l]
        for n,keys in enumerate((('nice poster','Fog','Spare battery'),('Spare battery','Second recorder','Empty memory'),('Second internet','Spare computer','Back Soon'),('phone number','copy of','extra question'))):
            pick(*keys);g.locator('.go').click()
            if n<3: g.locator('.next').click()
    elif slug=='slide-size':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click()
        tap('Stretch');assert 'egg' in g.locator('.say').inner_text();tap('Fit');tap('Next');tap('Fit');assert 'bars' in g.locator('.say').inner_text();tap('Fill');tap('Next');tap('Square');tap('16:9, wide')
    elif slug=='confidence-monitor':
        tap=lambda n:g.locator('.screens button[data-at=%s]'%n).click()
        tap('stage');assert 'crowd can see' in g.locator('.say').inner_text();tap('room');g.get_by_role('button',name='Next',exact=True).click()
        tap('room');tap('stage');assert 'recording' in g.locator('.say').inner_text();tap('record');g.get_by_role('button',name='Next',exact=True).click()
        tap('room');tap('stage')
    else:
        spot=lambda c,r:g.locator('.spot[data-c="%d"][data-r="%d"]'%(c,r)).click()
        spot(1,1);spot(1,2);spot(0,1);assert 'flip it' in g.locator('.say').inner_text()
        for c,r in ((2,1),(0,0),(2,2)): spot(c,r)
def solve(p,slug):
    if slug in OWNED: own(p,slug);return after(p,slug)
    g=p.locator('av-play');say=g.locator('.say strong');b=lambda n,**k:g.get_by_role('button',name=n,**k)
    f=lambda i,v:p.locator('#workshop-field-%d'%i).fill(str(v))
    c=lambda i,v:p.locator('#workshop-field-%d'%i).select_option(label=v)
    tick=lambda i,v=True:p.locator('#workshop-field-%d'%i).set_checked(v)
    if slug in ('feedback','audio-mixers'):
        # Answers come from the file the visitor gets, so this also checks that every round can be won.
        src=open('public/play-'+('feedback' if slug=='feedback' else 'mixer')+'.js',encoding='utf-8').read()
        names=re.findall(r"'([^']+)'",re.search(r"NAMES=\[(.*?)\]",src).group(1)) if slug=='audio-mixers' else None
        key={q:(names[int(a)] if a.isdigit() else a.strip("'")) for q,a in re.findall(r"^ \['([^']+)',(\d+|'[^']+'),",src,re.M)}
        assert len(key)>8
        for r in range(6):
            q=g.locator('.q').inner_text()
            g.locator('.picks button').nth([x.strip().split('\n')[-1].strip() for x in g.locator('.picks button').all_inner_texts()].index(key[q])).click();b(re.compile('Next|Play again')).click() if r<5 else None
    elif slug in ('conference-av','av-rfp','compare-av-quotes','conference-av-equipment-checklist'):
        src=open('public/play-plan.js',encoding='utf-8').read();won=g.locator('.won')
        for _ in range(12):
            q=g.locator('.q').inner_text();x=re.match(r"(\d)|'([^']*)'",src[src.index("['"+q+"'")+len(q)+4:]);picks=g.locator('.picks button')
            (picks.nth(int(x[1])) if x[1] else picks.filter(has_text=re.compile('^\\s*'+re.escape(x[2])+'\\s*$'))).click()
            if won.count() and won.is_visible(): break
            b('Next').click()
    elif slug=='venue-walkthrough':
        g.locator('[data-k=screen]').click(position={'x':10,'y':10});assert 'is fine' in say.inner_text();b('Give me a hint').click()
        for k in ('lamp','window','column','cable','exit'): g.locator('[data-k=%s]'%k).click(position={'x':10,'y':10})
    elif slug=='breakout-rooms':
        lane=g.locator('.lane button')
        def give(*who):
            for i,n in enumerate(who): [lane.nth(i).click() for _ in range(n)]
        give(1,1,1);assert 'overlap' in say.inner_text();lane.nth(2).click();b('Next').click();give(1,2,1,2);b('Next').click();give(1,1,2);g.locator('.job p button').nth(1).click()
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
    elif slug in ('microphone-choice','di-box','run-of-show','hdmi-vs-sdi','av-glossary','event-wifi','who-runs-the-show','ways-to-call-a-show','room-layouts','support-presenters','trade-show-av','booth-power','show-floor-stage'):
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
    elif slug=='how-to-use-a-microphone':
        r=g.locator('input');near=lambda key:[r.press(key) for _ in range(30) if r.is_enabled()]
        assert 'Too soft' in r.get_attribute('aria-valuetext');near('ArrowLeft');b('Next').click()
        assert 'Popping' in r.get_attribute('aria-valuetext');near('ArrowRight');b('Next').click()
        b('Handle').click();b('Next').click()
        b('At his mouth').click();assert 'Muffled' in say.inner_text();b('Handle').click();assert 'Too soft' in say.inner_text();near('ArrowLeft')
    elif slug=='no-signal':
        for i in range(5):
            see=g.locator('.board svg').first.get_attribute('aria-label')
            part=next(b for k,b in (('HDMI 2','TV'),('gap','Adapter'),('menu','Laptop'),('floor','Cable'),('black','TV')) if k in see)
            if i==0:
                wrong='Laptop' if part!='Laptop' else 'Cable';g.locator('.parts button',has_text=wrong).click();assert 'is fine' in say.inner_text()
            g.locator('.parts button',has_text=part).click()
            if i<4: g.locator('.next').click()
    elif slug=='av-cables':
        known={}
        for _ in range(60):
            q=g.locator('.job p').inner_text();opts=g.locator('.plugs button');ks=opts.evaluate_all('l=>l.map(x=>x.dataset.k)')
            opts.nth(ks.index(known[q]) if q in known else 0).click();known[q]=g.locator('.plugs .yes').get_attribute('data-k')
            if g.locator('.won').is_visible(): break
            g.locator('.next').click()
    elif slug=='video-switchers':
        quote=g.locator('.host strong');tile=lambda k:g.locator('.tiles [data-k=%s]'%k)
        heard=lambda q:quote.filter(has_text=q).wait_for()
        # Round one, with one wrong picture first.
        tile('film').click();assert 'Now the crowd sees the film' in say.inner_text()
        for q,k in (('Please welcome','wide'),('that face','close'),('chart says','slides'),('Roll the film','film')): heard(q);tile(k).click()
        b('Start round two').click();heard('Back to the stage');tile('wide').click();b('Cut').click()
        heard('that chart again');tile('slides').click();b('Cut').click();assert 'Not yet' in say.inner_text()
        g.get_by_text('It’s gone').wait_for();b('Cut').click()
        heard('one more time');tile('close').click();b('Cut').click()
        b('Start round three').click();heard('sit back');b('Cut').click();assert 'sudden' in say.inner_text();b('Fade').click()
        heard('As I was saying');b('Fade').click();assert 'Too slow' in say.inner_text();b('Cut').click()
        heard('Good night');b('Fade').click()
    elif slug=='projection-screen-size':
        w=g.locator('input');b('Hang this screen').click();assert 'bigger' in say.inner_text()
        for top in (10,16,12.5):
            w.fill(w.get_attribute('max'));b('Hang this screen').click();assert 'won’t fit' in say.inner_text()
            for _ in range(80):
                w.press('ArrowLeft')
                if 'to spare' in w.get_attribute('aria-valuetext'): break
            b('Hang this screen').click()
            if top!=12.5: b('Next room').click()
    elif slug=='led-vs-projection':
        # Drag with the mouse in the first round, then use the arrow keys.
        grab=g.locator('.grab');q=grab.locator('.halo').bounding_box();x,y=q['x']+q['width']/2,q['y']+q['height']/2
        p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+30,y,steps=4);p.mouse.up();assert 'Still a shadow' in say.inner_text()
        q=grab.locator('.halo').bounding_box();x,y=q['x']+q['width']/2,q['y']+q['height']/2
        p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+190,y,steps=6);p.mouse.up();b('Next').click()
        for key in ('ArrowUp','ArrowDown'):
            for _ in range(30):
                if not grab.count(): break
                grab.press(key)
            if key=='ArrowUp': b('Next').click()
    elif slug=='how-to-mix-sound':
        row=lambda n:g.get_by_role('group',name=n,exact=True)
        def to(n,want):
            r=row(n).locator('input')
            for _ in range(60):
                t=r.get_attribute('aria-valuetext')
                if not r.is_enabled() or want in t: break
                r.press('ArrowLeft' if 'too loud' in t else 'ArrowRight')
        r=row('Host').locator('input');assert 'too soft' in r.get_attribute('aria-valuetext');r.press('End');assert 'Too much' in say.inner_text();to('Host',', clear');b('Next').click()
        b('Mute Host').click();assert 'muted the host' in say.inner_text();b('Unmute Host').click();b('Mute Guest').click();b('Mute Video').click();b('Next').click()
        row('Host').locator('input').press('ArrowRight');row('Host').locator('input').press('ArrowRight');assert 'host’s fader' in say.inner_text()
        [row('Host').locator('input').press('ArrowLeft') for _ in range(2)];to('Guest',', clear');b('Next').click()
        for n in ('Mute Host','Unmute Video','Mute Guest'): b(n).click()
        b('Next').click()
        r=row('Guest').locator('input')
        for _ in range(60):
            if not r.is_enabled(): break
            r.press('ArrowLeft')
    elif slug=='wireless-microphones':
        r=g.locator('input');b('Use this channel').click();assert 'already there' in say.inner_text()
        for i in range(3):
            for _ in range(140):
                if 'quiet' in r.get_attribute('aria-valuetext'): break
                r.press('ArrowRight')
            b('Use this channel').click();b('Next').click()
        b('Behind the LED wall').click();assert 'can’t see' in say.inner_text();b('On a stand by the control desk').click()
    elif slug=='first-day-on-a-crew':
        over,under=b('Over',exact=True),b('Under',exact=True)
        for x in (over,over,under,over): x.click()
        b('Coil it again').click()
        for n,first in ((4,0),(6,0),(6,1)):
            for i in range(n): (under if (i+first)%2 else over).click()
            if n!=6 or not first: b('Next cable').click()
    elif slug=='load-in-and-load-out':
        for i in range(9):
            for _ in range(3):
                g.locator('.picks button:enabled').first.click()
                if g.locator('.picks .yes').count(): break
            if i<8: g.locator('.next').click()
    elif slug=='types-of-stage-lights':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click()
        tap('LED bar');assert 'colors the wall' in g.locator('.say').inner_text()
        for i,n in enumerate(('Spotlight','Fresnel','LED bar','Follow spot','Moving light')):
            tap(n)
            if i<4: tap('Next')
    elif slug=='how-to-focus-stage-lights':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click();said=lambda t:t in g.locator('.say').inner_text()
        slide(g,150);assert said('Too far left');slide(g,370);slide(g,100);assert said('in the dark');slide(g,330);assert said('half the screen');slide(g,190)
        tap('Sharp edge');assert said('patterns');tap('Soft edge');tap('Right blade');assert said('cut the left side');tap('Left blade')
    elif slug=='small-stage-lighting':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click();said=lambda t:t in g.locator('.say').inner_text()
        tap('On the floor, left side');assert said('spooky');tap('Behind him, left side');assert said('save it')
        for n in ('Front, far left','Front, right of center','Front, left of center','Front, far right','Behind him, left side','Behind him, right side'): tap(n)
    elif slug=='connect-laptop-to-projector':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click();said=lambda t:t in g.locator('.say').inner_text()
        tap('USB drive');assert said('holds files');tap('USB-C to HDMI adapter')
        for wrong,t,right in (('HDMI 1','plugged in there','HDMI 2'),('Extend','empty desktop','Duplicate'),('Laptop speakers','back row','The TV'),('Duplicate','read your notes','Extend')): tap('Next');tap(wrong);assert said(t);tap(right)
    elif slug=='projector-setup':
        put=lambda v:g.locator('input').evaluate("(e,v)=>{e.value=v;for(const t of ['input','change'])e.dispatchEvent(new Event(t))}",v);said=lambda t:t in g.locator('.say').inner_text()
        for wrong,t,right in ((8,'Too close',15),(-3,'too far left',0),(2,'A bit higher',3),(20,'Still fuzzy',62)): put(wrong);assert said(t);put(right)
    elif slug=='sound-check':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click();said=lambda t:t in g.locator('.say').inner_text()
        for i in range(5):
            seen=g.locator('.scene>svg').get_attribute('aria-label');who=re.search('says (.+?) into',seen)[1];at=re.search('labeled (.+?) moves',seen)
            call='Nothing arrives' if not at else 'Wrong channel' if at[1]!=who else 'Too loud' if 'red' in seen else 'It works'
            tap('It works' if call!='It works' else 'Too loud');assert said('Not this time');tap(call);assert said('Good call')
            if i<4: tap('Next')
    elif slug=='follow-spot':
        tap=lambda n:g.get_by_role('button',name=n,exact=True).click();said=lambda t:t in g.locator('.say').inner_text()
        put=lambda v:g.locator('input').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",v)
        tap('Open the light');assert said('stage right');put(80);tap('Open the light')
        p.wait_for_timeout(300);put(10);p.wait_for_timeout(200);assert said('in the dark')
        for _ in range(300):
            if g.get_by_role('button',name='Waist up').count(): break
            put(round(float(g.locator('.scene').get_attribute('data-bear'))));p.wait_for_timeout(50)
        tap('Head');assert said('Too tight');tap('Waist up');tap('Switch the lamp off');assert said('douser');tap('Slowly, over three seconds')
    elif slug=='presenting-on-stage':
        b('Clicker').click();assert 'That’s fine' in say.inner_text()
        for n in ('Name badge','Clip-on microphone','Phone in his pocket','Dangling cable','Where he’s standing'): b(n).click()
    elif slug=='av-technician':
        for i in range(4): f(i,'Audio lead')
    elif slug in ('wedding-sound','video-call-room','outdoor-events'):
        # Every wrong spot says why, and the right one moves on.
        for wrong,right in {'wedding-sound':(('A guest in the front row','The person leading the ceremony'),('Beside the arch','Beside the front row'),('By the kitchen door','Beside the mixer, behind the speakers'),('The table next to a speaker','The table in the far corner')),
          'video-call-room':(('On the side wall','Right under the screen'),('By the door','In the middle of the table'),('The door','The blinds on the window'),('The closed laptop','The open laptop at the side')),
          'outdoor-events':(('The speaker','The laptop on the desk'),('The umbrella','The banner on the roof'),('The desk','The generator'),('The stage roof','The cable connection in the grass'),('Under the umbrella','Into the building'))}[slug]:
            g.locator('.at').first.wait_for();b(wrong).click();assert 'Not there' in g.locator('.say').inner_text();b(right).click();assert 'That works' in g.locator('.say').inner_text();again=g.locator('.next').inner_text()
            if again=='Next': g.locator('.next').click()
    elif slug=='stages-truss-drape':
        b('A skirt').click();assert 'Not that one' in g.locator('.say').inner_text()
        for n in ('Legs','Stairs with a handrail','A railing','A skirt','Base plates with weight','A safety cable on each light','A qualified rigger'): b(n).click()
    elif slug=='lighting-cues':
        save=lambda:b('Save this look').click()
        save();assert 'Not yet' in g.locator('.say').inner_text()
        b('Room lights').click();b('Wall color').click();save()
        b('Room lights').click();b('Front light').click();b('Back light').click();save()
        b('Front light').click();b('Back light').click();save()
        b('Room lights').click();save()
        b('1 minute').click();assert 'Not quite' in g.locator('.say').inner_text()
        b('3 seconds').click();b('Stand by for the next one').click();g.get_by_role('button',name='0 seconds',exact=True).click();b('Stand by for the next one').click();b('5 seconds').click()
    elif slug=='gobos-and-haze':
        b('Wash light').click();assert 'Not that one' in g.locator('.say').inner_text();b('Ellipsoidal').click()
        b('Turn it around').click();b('Flip it top to bottom').click();g.locator('input').wait_for()
        slide(g,30);assert 'Still soft' in g.locator('.say').inner_text();slide(g,62)
        b('Turn it on').click();assert 'Wait' in g.locator('.say').inner_text();b('Ask the venue').click()
        slide(g,95);assert 'Too much' in g.locator('.say').inner_text();slide(g,45)
    elif slug=='concert-crew':
        for wrong,right in (('The sound desk','The guitar station'),('The light desk','The monitor desk'),('The guitar station','The sound desk'),('The light desk','The motor controls'),('The monitor desk','The stage manager')):
            g.locator('.at').first.wait_for();b(wrong).click();assert 'Not there' in g.locator('.say').inner_text();b(right).click();assert 'That works' in g.locator('.say').inner_text()
            if g.locator('.next').inner_text()=='Next': g.locator('.next').click()
    elif slug=='types-of-concerts':
        go=lambda:b('Open the doors').click();q=lambda:g.locator('.say').inner_text()
        for i,(snd,more) in enumerate((('On stands',()),('Hung up high',()),('Hung up high',('screen','fence')),('Hung, plus towers',('screen','fence')),('None',()))):
            b('Hung, plus towers' if i<3 else 'On stands').click();go();assert 'Not quite' in q()
            b(snd).click()
            for k in more:
                go();assert 'Not quite' in q();g.locator(f'[data-k={k}]').click()
            go();assert 'Great show' in q()
            if i<4: b('Next show').click()
    elif slug=='artist-riders':
        q=lambda:g.locator('.say').inner_text();line=lambda n:g.locator('.lines button').filter(has=p.get_by_text(n,exact=True)).click()
        line('Mixer');assert 'is fine' in q()
        for n in ('Monitors','Drum kit','Sound check'): line(n);assert 'good catch' in q()
        b('Next rider').click()
        for n in ('Haze','Flames','Power'): line(n)
    elif slug=='concert-speakers':
        q=lambda:g.locator('.say').inner_text()
        for i,(t,c) in enumerate(((17,58),(9,64))):
            slide(g,t,0);slide(g,c,1);g.locator('.next').wait_for(timeout=3000);b('Next').click()
        slide(g,300);assert 'late' in q();slide(g,205);p.wait_for_timeout(600)
    elif slug=='stage-monitors':
        q=lambda:g.locator('.say').inner_text();ask=lambda:b('How’s that?').click()
        ask();assert 'Not yet' in q();slide(g,10,0);ask();assert 'Squeal' in q()
        for vals in ((7,4,4),(8,7,2),(7,5,3),(6,4,4)):
            for i,v in enumerate(vals): slide(g,v,i)
            ask();assert 'That’s the one' in q(),(vals,q())
            if b('Next').count(): b('Next').click()
    elif slug=='concert-lighting':
        q=lambda:g.locator('.say').inner_text()
        for wrong,right in (('Everything','Almost dark'),('Everything','Just the singer'),('Everything','Open up'),('Open up','One color'),('Open up','Everything')):
            b(wrong).click();assert 'Try another look' in q();b(right).click()
        b('Play the song').click();p.wait_for_timeout(12000)
    elif slug=='stage-effects':
        for i,go in enumerate((1,0,0,1,0,1)):
            b('Hold' if go else 'Go').click();assert g.locator('.next').is_hidden();b('Go' if go else 'Hold').click()
            if i<5: b('Next effect').click()
    elif slug=='projection-mapping':
        T=[[[300,140],[720,140],[720,400],[300,400]],[[330,90],[680,170],[680,410],[330,490]],[[260,220],[500,70],[740,220],[500,470]]]
        g.locator('.grip').first.press('ArrowRight')
        for r,q in enumerate(T):
            for i,(x,y) in enumerate(q):
                g.locator('svg').scroll_into_view_if_needed();box=g.locator('svg').bounding_box();h=g.locator('.grip .ring').nth(i).bounding_box();sx=box['width']/1000
                if box['y']<0 or box['y']+box['height']>850: p.mouse.wheel(0,box['y']-100);p.wait_for_timeout(150);box=g.locator('svg').bounding_box();h=g.locator('.grip .ring').nth(i).bounding_box()
                p.mouse.move(h['x']+h['width']/2,h['y']+h['height']/2);p.mouse.down()
                if r==0 and i==0: p.mouse.move(box['x']+500*sx,box['y']+300*sx);p.mouse.up();assert 'Not quite' in g.locator('.say').inner_text();h=g.locator('.grip .ring').nth(i).bounding_box();p.mouse.move(h['x']+h['width']/2,h['y']+h['height']/2);p.mouse.down()
                p.mouse.move(box['x']+x*sx,box['y']+y*sx,steps=3);p.mouse.up()
            assert 'It fits' in g.locator('.say').inner_text()
            if r<2: b('Next shape').click()
    elif slug=='media-servers':
        b('Check it').click();assert 'too thin' in g.locator('.say').inner_text();slide(g,40);b('Check it').click();assert 'more than' in g.locator('.say').inner_text();slide(g,15);b('Check it').click();b('Next').click()
        slide(g,50);b('Check it').click();assert 'bright band' in g.locator('.say').inner_text();slide(g,100);b('Check it').click();b('Next').click();b('Three').click();assert 'Not quite' in g.locator('.say').inner_text();b('Two').click()
    elif slug=='teleprompters':
        for i,n in enumerate(('Scroll','Hold','Slow down','Hold','Jump ahead','Scroll')):
            b('Jump ahead' if n!='Jump ahead' else 'Hold').click();assert 'Look at' in g.locator('.say').inner_text();b(n).click();assert 'That’s it' in g.locator('.say').inner_text()
            if i<5: b('Next moment').click()
    elif slug=='live-interpretation':
        def set_(*k):
            for who,src in k: g.get_by_role('group',name=who).get_by_role('button',name=src,exact=True).click()
            b('Check the sound').click()
        set_(('Spanish booth','English booth'),('French booth','The stage'));assert 'Nobody' in g.locator('.say').inner_text();set_(('Spanish booth','The stage'));b('Next speaker').click()
        set_(('English booth','The stage'),('Spanish booth','The stage'),('French booth','English booth'));assert 'lost' in g.locator('.say').inner_text();set_(('Spanish booth','English booth'));b('Next speaker').click()
        set_(('English booth','The stage'),('French booth','English booth'),('The speaker’s earpiece','English booth'))
    elif slug=='stages-in-the-round':
        b('The floor mark').click();assert 'can stay' in g.locator('.say').inner_text()
        for n in ('The big screen','The backdrop','The tall lectern','The speakers','The high-back chairs'): b(n).click()
    elif slug=='big-show-power':
        L=lambda x:g.get_by_role('button',name='Leg '+x,exact=True).click()
        for x in 'AAA': L(x)
        assert 'past 80' in g.locator('.say').inner_text();g.get_by_role('button',name='Take back Sound system').click()
        for x in 'BBBB': L(x)
        assert b('Turn on the power').is_enabled();b('Turn on the power').click();q=g.locator('.say').inner_text();assert 'trip' in q or 'lopsided' in q,q
        while g.get_by_role('button',name=re.compile('^Take back')).count(): g.get_by_role('button',name=re.compile('^Take back')).first.click()
        for x in 'ABCCBA': L(x)
        b('Turn on the power').click()
    elif slug=='wireless-frequency-plan':
        go=lambda v:(slide(g,v),b('Use this channel').click())
        go(5330);assert 'TV station' in g.locator('.say').inner_text();go(5246);assert 'Too close' in g.locator('.say').inner_text();go(5273);assert 'extra signal' in g.locator('.say').inner_text()
        for v in range(5270,5420):
            if not b('Use this channel').is_visible(): break
            go(v)
        assert 'Five mics' in g.locator('.say').inner_text()
    elif slug=='rigging-plan':
        b('Point P1').click();assert 'fine' in g.locator('.say').inner_text()
        for n in ('Point P2','Point P3','Point P5','The date'): b(n).click()
    elif slug=='av-networks':
        for i,(no,yes) in enumerate((('Mixer','Spare stage box'),('Mixer','Lighting desk'),('Blue cable','Yellow cable'),('Camera','Guest’s laptop'))):
            b(no).click();assert 'looks fine' in g.locator('.say').inner_text();b(yes).click();assert 'Fixed' in g.locator('.say').inner_text()
            if i<3: b('Next problem').click()
    elif slug=='av-troubleshooting':
        t=lambda i:g.locator('.line button').nth(i).click()
        for i in (0,1,2,3): t(i)
        assert 'Out of tests' in g.locator('.say').inner_text()
        for r,f in enumerate((5,1,6)):
            lo,hi=0,7
            while lo<hi: m=(lo+hi)//2;t(m);lo,hi=(m+1,hi) if m<f else (lo,m)
            assert 'Found it' in g.locator('.say').inner_text()
            if r<2: b('Next system').click()
    elif slug=='gain-structure':
        for r,(gain,sp) in enumerate(((54,0),(30,0),(48,6))):
            b('Listen').click();slide(g,gain,0);slide(g,-20,1);b('Listen').click();assert 'nearly closed' in g.locator('.say').inner_text();slide(g,0,1);slide(g,20,2);b('Listen').click();assert 'Too loud' in g.locator('.say').inner_text();slide(g,sp,2);b('Listen').click();assert 'Clean and clear' in g.locator('.say').inner_text()
            if r<2: b('Next voice').click()
    elif slug=='panel-microphones':
        for i,(bad,good) in enumerate((('Handheld','Lavalier'),('Handheld','Headset'),(None,'Handheld'),(None,'Handheld'),(None,'Handheld'))):
            if bad: g.locator('.picks button',has_text=bad).click()
            g.locator('.picks button',has_text=good).click();b('Next').click()
        b('Check it').click();assert 'still hear' in g.locator('.say').inner_text();slide(g,10);b('Check it').click();b('Next').click()
        b('Change the battery on stage').click();b('Hand over the spare').click()
    elif slug=='live-captions-setup':
        for i,n in enumerate(('Turn on their mic','Turn up the captioner','Reconnect the laptop','Turn off the screen saver','Fix the big screen')):
            for k in range(3): g.locator('.checks button').nth(k).click()
            if i: g.locator('.fixes button').first.click();assert 'not it' in say.inner_text()
            g.locator('.fixes button',has_text=n).click()
            if i<4: b('Next problem').click()
    elif slug=='choose-captions':
        for _ in range(5): g.locator('.opts button').first.click()
        assert g.locator('.paper li').count()>=10
    elif slug=='captioners-and-interpreters':
        for i,k in enumerate((0,1,2,0,0)):
            g.locator('.picks button').nth((k+1)%3).click();g.locator('.picks button').nth(k).click()
            if i<4: g.locator('.next').click()
    elif slug=='accessible-events':
        g.locator('.picks button',has_text='The captions').click();assert 'are on' in say.inner_text()
        for k in range(6): g.locator('.picks button').nth(k).click()
    elif slug=='edid-explained':
        b('Connect').click();assert 'Still' in g.locator('.say').inner_text();b('1080p').click();b('Connect').click();b('Next').click()
        b('50').click();b('Connect').click();b('Next').click()
        b('1080p').click();b('Connect').click();b('Next').click()
        b('A converter').click();b('A scaler').click()
    elif slug=='gear-testing':
        for i,n in enumerate(('Tag it out','Pack it','Clean it','Tag it out','Clean it','Pack it','Tag it out','Pack it')):
            b('Clean it' if n!='Clean it' else 'Pack it').click();b(n).click()
            if i<7: b('Next item').click()
    elif slug=='lighting-for-cameras':
        q=lambda:g.locator('.say').inner_text();slide(g,60,0);slide(g,40,1);slide(g,50,2);b('Turn on the LED wall').click();slide(g,35,1);slide(g,55,2)
    elif slug=='black-backdrop':
        q=lambda:g.locator('.say').inner_text();b('Turn up the front light').click();assert 'worse' in q()
        for i,n in enumerate(('Add a light behind him','Light the curtain','Try the gray hoodie','Front light down, camera open')):
            b(n).click()
            if i<3: b('Next').click()
    elif slug=='camera-focus-and-exposure':
        b('Finish the lights').click();slide(g,3);b('Zoom in on his eyes').click();slide(g,50);b('Turn up the gain').click();b('Add light, close the lens a little').click()
    elif slug=='projecting-from-a-balcony':
        q=lambda:g.locator('.say').inner_text();b('1.5 to 1',exact=True).click();assert 'big' in q();b('5 to 1',exact=True).click();slide(g,6);slide(g,11);b('Tilt the projector down more').click();b('Use lens shift').click()
    elif slug=='air-walls':
        g.get_by_role('button',name='Lectern').click()
        for n in ('Speaker on a stand','Long cable','Spare stage piece','Last row of chairs','Road cases'): g.get_by_role('button',name=n).click()
    elif slug=='crew-headsets':
        q=lambda:g.locator('.say').inner_text();b('Lights').click();b('Talk').click();assert 'missed it' in q();[b(n).click() for n in ('Sound','Video','Stage')];b('Talk').click();b('Next').click()
        b('Video').click();b('Lights').click();b('Talk').click();assert 'didn’t need' in q();b('Lights').click();b('Talk').click();b('Next').click()
        for need in (['Stage'],['Sound','Stage'],['Lights','Sound','Video','Stage']): [b(n).click() for n in need];b('Talk').click();b('Next').click() if len(need)<4 else None
    elif slug=='cue-to-cue':
        q=lambda:g.locator('.say').inner_text();a=lambda n:g.get_by_role('button',name=n).click();a('The keynote');a('The host’s ten');assert b('Run the rehearsal').is_disabled();a('The keynote');a('The host’s ten')
        a('Opening:');b('Run the rehearsal').click();assert 'one surprise' in q();a('Four chairs');a('Award winners');a('The last song');b('Run the rehearsal').click()
    elif slug in ('event-floor-plan','tech-table'):
        q=lambda:g.locator('.say').inner_text();t=lambda i:g.locator('.spot[data-id=%s]'%i).click()
        order=('stage','load','foh','truss','screen','drape') if slug=='event-floor-plan' else ('sound','slides','video','lights','caller','sound')
        t(order[1]);assert 'That’s' in q()
        for k,i in enumerate(order):
            t(i);assert ('Found it' if k==0 else 'Right') in q()
            if k<5: b('Next').click()
    elif slug=='crew-schedule':
        q=lambda:g.locator('.say').inner_text();a=lambda n,k,d='later':[g.get_by_role('button',name=n+' '+d,exact=True).click() for _ in range(k)]
        b('Try this plan').click();assert 'Not under the lights' in q();a('Stage and screens',2);a('Cameras and desk',2);b('Try this plan').click();assert 'nothing to test' in q()
        a('Test everything',4);b('Try this plan').click();assert 'Test first' in q();a('Rehearsal',4);b('Try this plan').click();assert 'Test first' in q();a('Rehearsal',1);b('Try this plan').click();assert '2 spare hours' in q();b('Show day').click()
        b('Try this plan').click();assert 'isn’t here yet' in q();a('Hang the lights',2);a('Stage and screens',2);a('Cameras and desk',2);a('Test everything',2);a('Rehearsal',2);b('Try this plan').click()
    elif slug=='booth-sound':
        q=lambda:g.locator('.say').inner_text();v=lambda n:g.locator('input').evaluate("(e,n)=>{e.value=n;e.dispatchEvent(new Event('input',{bubbles:true}))}",n)
        b('Start the demo').click();assert 'walked over' in q();b('Front edge, facing in').click();v(62);b('Start the demo').click();assert 'can’t hear' in q();v(78);b('Start the demo').click();b('Next').click()
        v(80);b('Start the demo').click();b('Next').click();v(84);b('Start the demo').click();assert 'limit' in q();b('Two small ones, right beside guests').click();v(80);b('Start the demo').click()
    elif slug=='trade-show-move-in':
        q=lambda:g.locator('.say').inner_text();b('Carpet').click();assert 'aren’t down' in q()
        for n in ('Power and internet cables','Carpet','Back wall','Lights and screen','Counter and products','Label the empty cases'): b(n).click()
    elif slug=='digital-signs':
        q=lambda:g.locator('.say').inner_text();a=lambda n:g.get_by_role('button',name=n).first.click();b('Walk past it').click();assert 'walked past' in q();a('Take off: Registration');b('Walk past it').click();assert 'check in' in q();a('Put back: Registration')
        for k,off in enumerate((('Welcome','Please','Sponsored'),('We’re','A look','Phones'),('Lighting','Thank','Follow'))):
            for n in off: a('Take off: '+n)
            b('Walk past it').click()
            if k<2: b('Next').click()
    elif slug=='festival-changeovers':
        q=lambda:g.locator('.say').inner_text();b('Start the changeover').click();assert 'Too much' in q()
        g.get_by_role('button',name='Line check').click();assert 'wait' in q()
        for n in ('Build the next drum kit','Put mics on the new kit','Tune the guitars','Put fresh batteries in the mics'): g.get_by_role('button',name=n).click()
        assert 'It fits' in q();b('Start the changeover').click()
    elif slug=='event-av-cost': f(3,2)
    elif slug=='hybrid-events': tick(1);tick(3,False)
    elif slug=='in-house-av': [c(i,'Venue') for i in range(6)]
    elif slug=='what-is-av': [c(0,x) for x in ('Audience screen','Remote guest','Recording')]
    after(p,slug)
def after(p,slug):
    p.locator('av-play .won, av-goal .won').first.wait_for(timeout=8000)
    # The offer to save sits right under the win, before anything else in the tool.
    if '/guides/' in p.url:
        p.locator('.save-now[data-kind=tool]').wait_for();assert p.evaluate("()=>{const b=document.querySelector('.save-now');return b.previousElementSibling.matches('av-play,av-goal')&&b.offsetHeight<150&&getComputedStyle(b.querySelector('button')).color==='rgb(255, 255, 255)'}"),'the offer is out of place'
        if os.environ.get('SHOTS') and slug in ('feedback','in-house-av','video-switchers'): p.locator('.save-now').scroll_into_view_if_needed();p.wait_for_timeout(500);p.screenshot(path=os.environ['SHOTS']+'/win-'+slug+'.png')
    more=p.locator('#workshop>.deeper')
    if more.count():
        # The second tool stays out of the way until someone asks for it.
        assert not p.locator('#workshop>h2').is_visible(),'second tool shows too early'
        more.click();p.locator('#workshop>h2').wait_for();assert p.locator('#workshop>output').count()
        if slug in ('video-switchers','projection-screen-size','led-vs-projection','stage-lighting','uplighting','pa-system','stage-plot'): p.locator('#workshop .r3-host canvas').first.wait_for(timeout=30000)
        more.click();assert not p.locator('#workshop>h2').is_visible()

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
                tall=p.evaluate("()=>document.querySelector('av-play')?.shadowRoot?.querySelector('.say')?.offsetHeight||0")
                assert tall<340,'the message box is %d pixels tall'%tall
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
