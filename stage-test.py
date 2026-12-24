from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (360,1280):
  p=b.new_page(viewport=dict(width=width,height=900)); p.set_default_timeout(3500)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  for i,start in enumerate(['Warmer','0 of 4','8 fixtures','Moderator at P5','Draft handoff']):
   cat='lighting' if i<3 else 'production'
   p.goto(Path('preview.html').resolve().as_uri()+'#/'+cat+'/')
   p.locator('a[href$="#workshop"]').nth(i%3).click()
   p.wait_for_selector('stage-lab output')
   get=lambda s:p.locator('stage-lab '+s)
   out=get('output').inner_text
   assert start in out(),out()
   if i==0:
    get('input').first.press('End');assert 'Cooler' in out()
   if i==1:
    for x in get('select').all():x.select_option('Even')
    assert '4 of 4' in out()
   if i==2:
    get('input').nth(1).fill('13');assert 'overlap' in out()
    get('input').nth(1).fill('12');assert '2 fixtures' in out()
    get('input').nth(2).fill('0');assert 'Check' in out()
   if i==3:
    get('select').first.select_option('Performer');assert get('.plan span').first.inner_text()=='P5'
    get('select').nth(1).select_option('Keynote');assert 'L1' in out()
   if i==4:
    for x in get('input').all():x.fill('<i>test</i>')
    assert 'ready' in out() and get('output i').count()==0
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   get('button').last.click();assert start in out()
  assert not errors,errors
  print(width,'stage passed')
