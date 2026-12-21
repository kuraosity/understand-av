from playwright.sync_api import sync_playwright
from pathlib import Path
import os, mimetypes
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.getenv('CHROME') or None,args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':740})
 p.set_default_timeout(2500)
 p.on('pageerror',lambda e: print('ERROR',e))
 p.goto(Path('preview.html').resolve().as_uri())
 p.click('[data-no]')
 p.reload()
 assert not p.is_visible('#choices')
 p.click('footer [data-privacy]')
 p.click('[data-yes]')
 p.click('footer [data-privacy]')
 assert 'allowed' in p.inner_text('[data-status]')
 p.click('#choices a')
 p.wait_for_selector('article [data-privacy]')
 print('offline pass')
 for mode in ['disabled','enabled','gpc','blocked']:
  c=b.new_context()
  hits=[]
  base='https://understandav.com'
  def route(r):
   url=r.request.url
   if not url.startswith(base+'/'):
    hits.append(url)
    return r.fulfill(content_type='application/javascript',body='document.cookie="_ga=mock; path=/; Secure";')
   path=Path('dist'+url[len(base):])
   if path.is_dir():path=path/'index.html'
   if path.suffix=='.html' and mode!='disabled':
    data=path.read_text().replace('data-ga','data-ga="G-TEST123456"')
    assert 'G-TEST' in data
    return r.fulfill(content_type='text/html',body=data)
   return r.fulfill(path=path)
  c.route('**/*',route)
  if mode=='gpc':c.add_init_script('Object.defineProperty(navigator,"globalPrivacyControl",{value:true})')
  if mode=='blocked':c.add_init_script('Object.defineProperty(window,"localStorage",{get(){throw Error("blocked")}})')
  p=c.new_page()
  p.set_default_timeout(2500)
  p.goto(base)
  assert not hits
  if mode in ('disabled','gpc'):
   for f in Path('dist').rglob('*.html'):
    p.goto(base+'/'+str(f.relative_to('dist')))
    assert not p.is_visible('#choices')
    p.click('footer [data-privacy]')
    assert not p.is_visible('[data-yes]') and not p.evaluate('localStorage.length')
   assert not hits and not c.cookies()
  elif mode=='blocked':
   p.click('[data-yes]')
   assert 'could not' in p.inner_text('[data-status]') and not hits
  else:
   p.click('[data-no]');p.reload()
   assert not hits and not p.is_visible('#choices')
   p.click('footer [data-privacy]');p.click('[data-yes]')
   p.wait_for_function('document.cookie.includes("_ga")')
   assert len(hits)==1
   p.reload()
   assert len(hits)==2
   t=c.new_page();t.goto(base+'/audio/')
   t.click('footer [data-privacy]');t.click('[data-no]')
   p.wait_for_function('!document.cookie')
   p.reload()
   assert len(hits)==3 and not c.cookies()
   for val in ['bad','{"choice":"yes","service":"G-TEST123456","at":1}']:
    p.evaluate('(x)=>localStorage.setItem("uav.privacy.v1",x)',val);p.reload()
    assert p.is_visible('#choices') and len(hits)==3
  print(mode,'pass')
