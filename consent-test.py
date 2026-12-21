"""Local Chromium smoke test. AdSense requests intercepted, never sent."""
import os, subprocess, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

def test(browser, enabled):
    env=dict(os.environ,CONTEXT="production",UAV_GOOGLE_CMP="enabled" if enabled else "disabled")
    subprocess.run(["npm","run","build"],env=env,check=True,stdout=subprocess.DEVNULL)
    for origin in ("https://understandav.com","https://understand-av.netlify.app"):
        context=browser.new_context(viewport={"width":375,"height":812})
        requests=[]
        def route(r):
            u=r.request.url
            if not u.startswith(origin+"/"):
                requests.append(u)
                return r.fulfill(content_type="application/javascript",body="")
            path=Path("dist"+u[len(origin):].split("?")[0])
            if path.is_dir(): path=path/"index.html"
            return r.fulfill(path=path)
        context.route("**/*",route)
        page=context.new_page()
        page.add_init_script('localStorage.setItem("uav.privacy.v1","legacy");')
        for path in ("","privacy/","cookies/","guides/pa-system/"):
            requests.clear()
            page.goto(origin+"/"+path)
            assert not page.locator("#choices").count()
            assert page.evaluate("localStorage.getItem('uav.privacy.v1')===null")
            assert page.evaluate("document.body.scrollWidth<=innerWidth")
            assert page.locator('meta[name="google-adsense-account"]').get_attribute("content")=="ca-pub-4028590679673254"
            expected=enabled and origin=="https://understandav.com"
            assert len(requests)==int(expected), (origin,path,requests)
            assert not context.cookies()
        context.close()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROME") or None,args=["--no-sandbox"])
    test(browser,False)
    test(browser,True)
    print("Default, enabled, alternate origin, policy routes and legacy cleanup passed")
