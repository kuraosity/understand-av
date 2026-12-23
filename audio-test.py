from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 for width in [360,1280]:
  p=b.new_page(viewport={'width':width,'height':900})
  p.set_default_timeout(3500)
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(Path('preview.html').resolve().as_uri()+'#/audio/')
  assert p.locator('a[href$="#workshop"]').count()==5
  for i in range(5):
   p.locator('a[href$="#workshop"]').nth(i).click()
   p.wait_for_selector('audio-lab output')
   out=p.locator('audio-lab output')
   before=out.inner_text()
   if i in (0,4):
    p.locator('audio-lab input').first.press('End')
    assert ('At unity' if i==0 else 'Inside') in out.inner_text()
    if i==4:assert 'Outside' in before
   else:
    for j in range(3):
     p.locator('.picks button').nth(j).click()
     assert ('Recommended' in out.inner_text())==(j==[0,2,1][i-1])
   p.click('.resetlab')
   assert out.inner_text()==before
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
   p.go_back()
   p.wait_for_selector('a[href$="#workshop"]')
  assert not errors,errors
  print(width,'passed')
