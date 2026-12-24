from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (360,1280):
  p=b.new_page(viewport=dict(width=width,height=900));p.set_default_timeout(3500)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for i,start in enumerate(['7,600','200.00 lower','To confirm','No buffer','6 open','6 open','10 min short']):
   p.goto(Path('preview.html').resolve().as_uri()+'#/event-planning/')
   p.locator('a[href$="#workshop"]').nth(i).click()
   p.wait_for_selector('planning-lab output')
   get=lambda s:p.locator('planning-lab '+s)
   out=get('output').inner_text
   assert start in out(),out()
   if i in [0,1,3,6]:
    x=get('input').first;x.fill('');assert 'Pending' in out()
    x.fill('-1');assert 'Check' in out()
    get('button').last.click()
    if i==0:
     get('input').nth(1).fill('1');get('input').nth(4).fill('10');assert '7,650' in out()
    if i==1:x.fill('4600');assert 'Equal' in out()
    if i==3:x.fill('2');assert '1 min short' in out()
    if i==6:x.fill('80');assert '10 min available' in out()
   elif i==2:
    get('input').first.fill('<i>sample</i>');assert '<i>' in out() and not get('output i').count()
   else:
    for x in get('select').all():x.select_option(index=1)
    assert '0 open' in out()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   get('button').last.click();assert start in out()
  assert not errors,errors
  print(width,'planning passed')
