from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in [360,1280]:
  p=b.new_page(viewport=dict(width=width,height=900));p.set_default_timeout(3500)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(Path('preview.html').resolve().as_uri()+'#/fundamentals/')
  p.locator('a[href$="#workshop"]').first.click()
  p.wait_for_selector('basics-lab select')
  for i,answer in enumerate(['Mixer','Video switcher','Call audio share','Recording mix']):
   p.select_option('basics-lab select',index=i)
   assert answer in p.inner_text('basics-lab output')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  p.go_back()
  p.locator('a[href$="#workshop"]').nth(1).click()
  p.wait_for_selector('basics-lab input')
  rows=p.locator('.term-list li:visible')
  assert rows.count()==50,rows.count()
  p.fill('basics-lab input','F.O.H.')
  assert rows.count()==1 and 'Front of house' in rows.first.inner_text()
  p.select_option('basics-lab select','Video')
  assert rows.count()==0
  p.click('basics-lab button')
  assert rows.count()==50 and p.evaluate('document.documentElement.scrollWidth<=innerWidth')
  p.fill('basics-lab input','DSM')
  rows.first.locator('a').click()
  p.wait_for_selector('video-lab select')
  assert not errors,errors
  print('Fundamentals passed',width)
 p=b.new_page(java_script_enabled=False)
 p.goto(Path('dist/guides/av-glossary/index.html').resolve().as_uri())
 assert p.locator('.term-list li:visible').count()==50
 print('Static glossary passed')
