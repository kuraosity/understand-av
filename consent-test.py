"""Chromium integration smoke tests. Google requests are intercepted, never sent.
Requires a working Chromium/Playwright installation. Run from project root."""
import os, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

def run(browser, enabled):
    env=dict(os.environ,CONTEXT="production",UAV_GOOGLE_CMP="enabled" if enabled else "disabled")
    env.pop("PUBLIC_LAUNCH",None)
    env.pop("UAV_ANALYTICS",None)
    subprocess.run(["npm","run","build"],env=env,check=True,stdout=subprocess.DEVNULL)
    for origin in ("https://understandav.com","https://understand-av.netlify.app"):
        context=browser.new_context(viewport={"width":375,"height":812})
        requests=[]
        def route(r):
            u=r.request.url
            if not u.startswith(origin+"/"):
                requests.append(u)
                return r.fulfill(content_type="application/javascript",body="window.googlefc.ConsentModePurposeStatusEnum={CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE:3};window.googlefc.getGoogleConsentModeValues=()=>({analyticsStoragePurposeConsentStatus:3});window.googlefc.callbackQueue[0].CONSENT_MODE_DATA_READY()" if "adsbygoogle" in u else "" )
            path=Path("dist"+u[len(origin):].split("?")[0])
            if path.is_dir(): path=path/"index.html"
            if not path.exists(): path=Path("dist/404.html")
            return r.fulfill(path=path)
        context.route("**/*",route)
        page=context.new_page()
        errors=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        canonical=origin=="https://understandav.com"
        for path in ("","privacy/","cookies/","guides/pa-system/"):
            requests.clear()
            page.goto(origin+"/"+path)
            page.wait_for_load_state("networkidle")
            assert page.evaluate("document.body.scrollWidth<=innerWidth")
            assert page.locator('meta[name="google-adsense-account"]').get_attribute("content")=="ca-pub-4028590679673254"
            assert len(requests)==int(enabled and canonical),(origin,path,requests)
            assert not context.cookies()
        if canonical and enabled:
            requests.clear()
            page.get_by_role("button",name="Allow analytics").click()
            page.wait_for_load_state("networkidle")
            assert len([u for u in requests if "gtag/js?id=G-RET23VR5ZG" in u])==1
            assert page.evaluate("dataLayer.filter(x=>x[0]==='config').length") == 1
            assert not page.locator("[data-analytics-panel]").is_visible()
            page.goto(origin+"/audio/")
            page.wait_for_load_state("networkidle")
            assert page.evaluate("window['ga-disable-G-RET23VR5ZG']") is False
            page.get_by_role("button",name="Analytics choices").click()
            page.get_by_role("button",name="Turn off analytics").click()
            page.wait_for_load_state("networkidle")
            assert page.evaluate("window['ga-disable-G-RET23VR5ZG']") is True
            page.get_by_role("button",name="Analytics choices").click()
            assert page.get_by_text("Analytics is off.",exact=True).is_visible()
        else:
            assert not page.locator("[data-analytics-panel]").is_visible()
        page.get_by_role("button",name="Search guides").click()
        page.get_by_role("searchbox").fill("240-pixel")
        page.locator("dialog").get_by_role("link",name="How to fit 4:3 slides on a 16:9 event screen").click()
        assert "/guides/slide-size/" in page.url
        assert not errors,errors
        context.close()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("CHROME") or None,args=["--no-sandbox"])
    run(browser,False)
    run(browser,True)
    print("Consent and search Chromium interception tests passed")
