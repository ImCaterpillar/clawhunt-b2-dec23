"""Offline WebGL run. Touch mode sends native multi-touch events via Chromium."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
OUT = ROOT/'checks'
VIEW = "JSON.parse(document.querySelector('canvas').dataset.run)"


def exercise(browser, touch):
    label = 'touch' if touch else 'desktop'
    size = {'width':844,'height':390} if touch else {'width':1280,'height':800}
    page=browser.new_page(viewport=size,has_touch=touch,is_mobile=touch)
    page.context.set_offline(True)
    failures=[]
    page.on('pageerror',lambda error: failures.append(str(error)))
    traces={}
    session=page.context.new_cdp_session(page)
    active={}
    def snapshot(name):
        page.screenshot(path=OUT/f'{label}-{name}.png')
    def observe(name):
        traces[name]=page.evaluate(VIEW)
        print(label,name,traces[name],flush=True)
    def wait(test):
        try:
            page.wait_for_function(f'()=>{{const s={VIEW};return {test}}}',timeout=5000)
        except Exception:
            observe('unexpected')
            raise
    def down(code):
        if not touch:
            page.keyboard.down(code)
            return
        selector='#action' if code=='Enter' else f'[data-code="{code}"]'
        area=page.locator(selector).bounding_box()
        active[code]={'x':area['x']+area['width']/2,'y':area['y']+area['height']/2,'id':len(active)+1}
        session.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':list(active.values())})
    def up(code):
        if not touch:
            page.keyboard.up(code)
            return
        if len(active)>1 and code!='ArrowRight':
            return
        active.clear()
        session.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':list(active.values())})
    def tap(code):
        down(code)
        up(code)
    def walk(x):
        down('ArrowRight')
        wait(f's.x>={x} || s.mode!=="play"')
        up('ArrowRight')
    def leap(start, destination, swap=False, dash=False):
        if page.evaluate(VIEW)['x'] < start - (0.28 if touch else 0):
            walk(start - (0.32 if touch else 0))
        down('ArrowRight')
        tap('Space')
        if swap: tap('KeyC')
        if dash: tap('KeyD')
        wait('s.land===-1')
        wait('s.land>=0 || s.mode==="dead"')
        up('ArrowRight')
        state=page.evaluate(VIEW)
        assert state['land']==destination,state
    page.goto((ROOT/'start/index.html').as_uri())
    page.wait_for_function('window.pc && pc.version==="2.25.0"')
    page.wait_for_timeout(500)
    snapshot('start')
    page.goto((ROOT/'game/index.html').as_uri())
    page.wait_for_function('document.querySelector("canvas").dataset.run')
    wait('s.mode==="title"')
    snapshot('title')
    tap('Enter')
    wait('s.mode==="play"')
    tap('KeyP')
    wait('s.mode==="pause"')
    tap('KeyP')
    wait('s.mode==="play"')
    tap('KeyC')
    walk(-8.3)
    down('ArrowRight')
    tap('Space')
    wait('s.mode==="dead"')
    up('ArrowRight')
    observe('wrongPhase')
    assert traces['wrongPhase']['reason']=='落点颜色不符'
    snapshot('wrong')
    tap('Enter')
    wait('s.mode==="play" && s.phase===1')
    leap(-8.3,1)
    walk(-4.25)
    down('ArrowRight')
    tap('Space')
    tap('KeyC')
    wait('s.mode==="dead"')
    up('ArrowRight')
    observe('noDash')
    assert traces['noDash']['errors']==2
    tap('KeyR')
    wait('s.land===0 && s.mode==="play"')
    for level in [1,2]:
        if level==2:
            tap('KeyC')
            leap(-8.3,1)
            wait('s.mode==="dead"')
            observe('crumble')
            assert traces['crumble']['broken']==[1]
            snapshot('broken')
            tap('Enter')
            wait('s.mode==="play" && !s.broken.length')
            tap('KeyC')
        leap(-8.3,1)
        observe(f'first{level}')
        leap(-4.24,2,True,True)
        observe(f'dash{level}')
        snapshot(f'middle{level}')
        leap(1.35,3,True)
        observe(f'last{level}')
        leap(5.4,4,level==2)
        walk(9.38)
        wait('s.mode==="next" || s.mode==="won"')
        observe(f'end{level}')
        assert traces[f'end{level}']['count']==2
        snapshot(f'end{level}')
        tap('Enter')
        wait('s.mode==="play"')
    wait('s.errors===0 && s.level===1 && s.count===0')
    observe('reset')
    assert not failures,failures
    page.close()
    return {'input':label,'viewport':size,'states':traces,'pageErrors':failures}


if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as p:
        browser=p.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
        report={'chrome':browser.version,'offline':True,'cases':[exercise(browser,t) for t in (False,True)]}
        browser.close()
    (OUT/'results.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
