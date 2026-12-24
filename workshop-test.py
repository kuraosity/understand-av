from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in [390,1280]:
  p=b.new_page(viewport={'width':width,'height':860});p.set_default_timeout(2800)
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(Path('preview.html').resolve().as_uri())
  for i in range(5):
   p.goto(Path('preview.html').resolve().as_uri()+'#/guides/'+['led-pixel-pitch','dmx-lighting','signal-flow','run-of-show','conference-av'][i]+'/')
   p.wait_for_selector('guide-tool output')
   out=p.locator('output');ins=p.locator('guide-tool input')
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),i
   if i<2:
    assert ('1536 × 768' if i==0 else '25–504') in out.inner_text()
    ins.first.fill('0');assert 'whole number' in out.inner_text()
    if i==1:ins.first.fill('508');assert 'Exceeds' in out.inner_text()
   elif i<4:
    p.locator('.labgrid button').nth(1).click();assert 'Recommended' in out.inner_text()
   else:
    for x in ins.all():x.check()
    assert '6 of 6' in out.inner_text()
   p.click('.restart');p.click('a.brand')
  assert not errors,errors
  print(width,'OK')
