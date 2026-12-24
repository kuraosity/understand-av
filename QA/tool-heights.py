"""Measures each guide's tool on a phone and on a desktop, so the page can hold the space before the tool draws.
Run from the project root after `npm run build`, then build again. Writes src/lib/tool-heights.ts."""
import os, threading, json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory='dist'))
threading.Thread(target=server.serve_forever,daemon=True).start()
out={}
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    for slug in [d for d in sorted(os.listdir('dist/guides')) if os.path.isfile('dist/guides/%s/index.html'%d)]:
        row=[]
        for w in (390,1280):
            p=b.new_page(viewport={'width':w,'height':850});p.goto('http://127.0.0.1:%d/guides/%s/'%(server.server_port,slug))
            p.locator('av-play[data-ready],av-goal').first.wait_for(state='attached');p.wait_for_timeout(150)
            row+=p.evaluate("()=>[document.querySelector('#workshop').offsetHeight,document.querySelector('av-play')?.offsetHeight||0]");p.close()
        out[slug]=row
    b.close()
with open('src/lib/tool-heights.ts','w') as f:
    f.write('// Made by QA/tool-heights.py. Phone tool, phone hands-on part, desktop tool, desktop hands-on part, in pixels.\nexport const toolHeights:Record<string,number[]>={\n'+',\n'.join(' '+json.dumps(k)+': '+json.dumps(v) for k,v in out.items())+'\n}\n')
print(len(out),'tools measured')
