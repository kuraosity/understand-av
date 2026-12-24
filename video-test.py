from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in (360,1280):
  p=b.new_page(viewport=dict(width=width,height=900))
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(3500)
  p.goto(Path('preview.html').resolve().as_uri()+'#/video/')
  for i,start in enumerate(['Timing mismatch','Speaker needs notes','50 ms','6.75 ft','1,440','Inside']):
   p.locator('a[href$="#workshop"]').nth(i).click()
   p.wait_for_selector('video-lab output')
   get=lambda s:p.locator('video-lab '+s)
   out=get('output').inner_text
   assert start in out(),out()
   if i==0:
    get('select').first.select_option(index=1);assert 'matches' in out()
    get('select').nth(1).select_option(index=1);assert 'direction' in out()
   elif i==1:
    get('select').nth(1).select_option(index=1);assert 'ready' in out()
    get('select').last.select_option(index=1);assert 'exposed' in out()
   elif i==4:
    get('select').last.select_option(index=1);assert '180 px cropped' in out()
   else:
    get('input').first.fill('-1');assert 'Check' in out()
    get('input').first.fill('10')
    assert {2:'83.33 ms',3:'5.63 ft',5:'Outside'}[i] in out(),out()
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   get('button').last.click();assert start in out()
   p.go_back();p.wait_for_selector('a[href$="#workshop"]')
  assert not errors,errors
  print(width,'video passed')
