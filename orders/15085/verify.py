"""Run with Python 3.12 and Playwright, using installed Chrome."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'evidence'
STATE = "JSON.parse(document.querySelector('#stage').dataset.state)"


def run(browser, width, height):
    page = browser.new_page(viewport={'width':width, 'height':height})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    def capture(name):
        page.screenshot(path=OUT / f'{width}-{name}.png')
    def state():
        return page.evaluate(STATE)
    def until(condition):
        page.wait_for_function(f'() => {{const s={STATE}; return {condition}}}', timeout=6500)
    def press(key):
        page.keyboard.press(key)
    def travel(actions):
        # Dispatch keyboard events when the visible actor passes each marker.
        return page.evaluate('''async actions => {
          const read = () => JSON.parse(document.querySelector('#stage').dataset.state);
          const key = (code, type) => window.dispatchEvent(new KeyboardEvent(type,
            {code, keyCode:{ArrowRight:39, Space:32, KeyX:88}[code], bubbles:true}));
          const route = [];
          key('ArrowRight','keydown');
          const start = performance.now();
          while(performance.now()-start < 8000) {
            await new Promise(requestAnimationFrame);
            const s = read();
            if (s.mode !== 'play' || (s.x>=935 && s.grounded)) break;
            if (actions.length && s.x>=actions[0][0] && s.grounded) {
              const [x,code] = actions.shift();
              key(code,'keydown'); key(code,'keyup');
              route.push([s.x,code]);
            }
          }
          key('ArrowRight','keyup');
          return {state:read(), route};
        }''',actions)
    page.goto((ROOT/'starter/index.html').as_uri())
    page.wait_for_selector('canvas')
    page.wait_for_function('Phaser.VERSION === "3.90.0"')
    page.keyboard.down('ArrowRight')
    page.wait_for_timeout(350)
    page.keyboard.up('ArrowRight')
    capture('starter')
    page.goto((ROOT/'game/index.html').as_uri())
    page.wait_for_function('document.querySelector("#stage").dataset.state')
    until("s.mode==='title'")
    capture('title')
    press('Enter')
    until("s.mode==='play'")
    press('p')
    until("s.mode==='pause'")
    press('p')
    until("s.mode==='play'")
    fail = travel([])
    assert fail['state']['reason']=='触碰红刺', fail
    capture('loss')
    press('Enter')
    until("s.mode==='play' && s.keys===0")
    press('x')
    until("s.mode==='lost' && s.reason==='跌出航道'")
    press('r')
    until("s.mode==='play'")
    locked = travel([[115,'Space'],[337,'KeyX'],[489,'Space'],[634,'KeyX']])
    assert locked['state']['mode']=='play' and locked['state']['x']>=912 and locked['state']['keys']<3, locked
    capture('locked')
    press('r')
    until('s.x<60 && s.keys===0')
    wins = []
    for level in (1,2,3):
        actions = [[113,'Space'],[291,'KeyX'],[478,'Space'],[636,'KeyX']]
        if level==2:
            actions = [[157,'Space'],[322,'KeyX'],[521,'Space'],[657,'KeyX'],[820,'Space']]
        if level==3:
            actions.append([803,'Space'])
        capture(f'room{level}')
        result = travel(actions)
        print(width, level, result,flush=True)
        assert result['state']['mode']==('win' if level==3 else 'clear'), result
        assert result['state']['keys']==3 and result['state']['level']==level
        wins.append(result)
        if level<3:
            press('Enter')
            until(f's.mode==="play" && s.level==={level+1}')
    capture('win')
    press('Enter')
    until("s.mode==='play' && s.level===1 && s.falls===0 && s.keys===0")
    assert not errors, errors
    page.close()
    return dict(width=width,height=height,spikes=fail,missed_gate=locked,rooms=wins,
                checked=['title','pause/resume','fall','restart','replay'],errors=errors)


if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    with sync_playwright() as playwright:
        chrome = playwright.chromium.launch(channel='chrome', headless=True)
        report = {'chrome':chrome.version,'runs':[run(chrome,*size) for size in [(1280,800),(760,560)]]}
        chrome.close()
    (OUT/'checks.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
