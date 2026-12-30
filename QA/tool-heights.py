"""Measures each guide's tool on a phone and on a desktop, so the page can hold the space before the tool draws.
Run from the project root after `npm run build`, then build again. Writes src/lib/tool-heights.ts."""
import os, threading, json
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
guides=[d for d in sorted(os.listdir('dist/guides')) if os.path.isfile('dist/guides/%s/index.html'%d)]
lessons=[d for d in sorted(os.listdir('dist/learn')) if os.path.isfile('dist/learn/%s/index.html'%d)]
# Four browsers share the work.
def part(n):
  out={};paths={}
  with sync_playwright() as pw:
      b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
      for slug in guides[n::4]:
          row=[]
          for w in (390,1280):
              p=b.new_page(viewport={'width':w,'height':850});p.goto('http://127.0.0.1:%d/guides/%s/'%(server.server_port,slug))
              p.locator('av-play[data-ready],av-goal').first.wait_for(state='attached');p.wait_for_timeout(150)
              row+=p.evaluate("()=>[document.querySelector('#workshop').offsetHeight,document.querySelector('av-play')?.offsetHeight||0]");p.close()
          out[slug]=row
      for path in lessons[n::4]:
          for w in (390,1280):
              p=b.new_page(viewport={'width':w,'height':850});p.goto('http://127.0.0.1:%d/learn/%s/'%(server.server_port,path))
              for i in range(p.locator('.trail .stop').count()):
                  stop=p.locator('.trail .stop').nth(i)
                  if not stop.locator('details').evaluate('d=>d.open'): stop.locator('summary').click()
                  stop.locator('av-play[data-ready]').wait_for(state='attached');p.wait_for_timeout(200)
                  paths.setdefault(path+'/'+(stop.get_attribute('data-step') or 'final'),[]).append(stop.locator('.stop-play').evaluate('e=>e.firstElementChild.offsetHeight'))
              p.close()
      b.close()
  return out,paths
with ThreadPoolExecutor(4) as pool: done=list(pool.map(part,range(4)))
out={k:v for k,v in sorted(x for o,_ in done for x in o.items())}
paths={k:v for l in lessons for _,q in done for k,v in q.items() if k.startswith(l+'/')}
row=lambda k,v:' '+json.dumps(k)+': '+json.dumps(v)
with open('src/lib/tool-heights.ts','w') as f:
    f.write('// Made by QA/tool-heights.py. Phone tool, phone hands-on part, desktop tool, desktop hands-on part, in pixels.\nexport const toolHeights:Record<string,number[]>={\n'+',\n'.join(row(k,v) for k,v in out.items())+'\n}\n// Learning paths: each game on a phone and on a desktop.\nexport const pathHeights:Record<string,number[]>={\n'+',\n'.join(row(k,v) for k,v in paths.items())+'\n}\n')
print(len(out),'tools measured')
