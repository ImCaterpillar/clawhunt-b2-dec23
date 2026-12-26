const {chromium}=require('playwright');
const {join}=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const folder=join(__dirname,'evidence');
const file=name=>pathToFileURL(join(__dirname,name,'index.html')).href;
async function run(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page=await browser.newPage({viewport:{width:1100,height:880},hasTouch:true});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.context().setOffline(true);fs.mkdirSync(folder,{recursive:true});
    await page.goto(file('starter'));
    const graphics=await page.evaluate(()=>({revision:THREE.REVISION,webgl:document.querySelector('canvas').getContext('webgl2').getParameter(7938)}));
    assert.equal(graphics.revision,'160');
    await page.clock.install({time:new Date('2026-01-01T00:00:00Z')});
    await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
    await page.goto(file('reference'));
    const report={graphics,chrome:browser.version(),node:process.version,playwright:require('playwright/package.json').version,offline:true,route:[]};
    const click=id=>page.locator('#'+id).click();
    const read=id=>page.locator('#'+id).textContent();
    const forward=ms=>page.clock.runFor(ms);
    await click('right');await click('start');await forward(3000);
    assert.match(await read('status'),/深渊/);report.gap=await read('stats');
    await click('restart');await click('start');await forward(4500);await click('left');await forward(1500);
    assert.match(await read('status'),/塌陷/);report.phaseLoss=await read('stats');
    await click('restart');await page.keyboard.press('ArrowLeft');await page.keyboard.press('Space');
    await forward(550);await page.keyboard.press('Space');const paused=await read('stats');await forward(3100);assert.equal(await read('stats'),paused);
    await page.screenshot({path:join(folder,'desktop.png')});
    await page.keyboard.press('Space');await forward(950);
    const path=[0,0,1,1,2,1,1,2,1,1,1,1];
    for(let i=0;i<path.length;i++) {
      if(i===5){await page.setViewportSize({width:390,height:844});await page.locator('#view').tap();}
      if(i>0) {
        if(path[i]!==path[i-1]) {
          const side=path[i]>path[i-1]?'right':'left';
          if(i<5) await page.keyboard.press(side==='right'?'ArrowRight':'ArrowLeft');
          else await page.locator('#'+side).tap();
        }
        await forward(1500);
      }
      if(i===6) await page.screenshot({path:join(folder,'overhead.png')});
      const expected=`第 ${i+1} / 12 跳　金环 ${i<1?0:i<7?1:2}/2　${[2,3,4,8,9,10,11].includes(i)?'橙':'蓝'}台实心`;
      assert.equal(await read('stats'),expected);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));report.route.push(expected);
    }
    report.result=await read('status');assert.match(report.result,/通关/);
    assert(await page.locator('#start').isDisabled());await click('restart');assert.match(await read('stats'),/第 0 .*金环 0/);
    await click('start');await forward(6000);await click('right');await forward(1500);await click('left');await forward(10500);
    report.missing=await read('status');assert.match(report.missing,/缺少金环/);
    assert.deepEqual(errors,[]);report.errors=errors;
    fs.writeFileSync(join(folder,'results.json'),JSON.stringify(report,null,2));console.log(report);
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
